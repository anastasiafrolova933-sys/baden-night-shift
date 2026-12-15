// Клавиатура + мышь с pointer lock. Дельты мыши копятся за кадр и сбрасываются в endFrame().

const clampAbs = (v: number, lim: number): number => Math.max(-lim, Math.min(lim, v));
const MOUSE_PREF_KEY = 'ns_mouse';

function loadPreferFree(): boolean {
  try { return localStorage.getItem(MOUSE_PREF_KEY) === 'free'; } catch { return false; }
}

export class Input {
  private keys = new Set<string>();
  private pressed = new Set<string>(); // нажатия ровно в этом кадре
  mouseDX = 0;
  mouseDY = 0;
  fireHeld = false;
  aimHeld = false;
  locked = false;
  /**
   * Браузер запрещает захват мыши (встроенное окно приложения, iframe без
   * allow="pointer-lock"): камера крутится обычным движением мыши, а у левого/
   * правого края окна доворачивает сама (edgeTurn). Курсор при этом виден.
   */
  freeMouse = false;
  /**
   * Выбор игрока «мышь без захвата» (кнопка на заставке/паузе, хранится в
   * localStorage): для удалённого рабочего стола и окон, где захват сбоит.
   */
  preferFree = loadPreferFree();
  private everLocked = false;
  private lockErrors = 0; // отказы в захвате подряд
  private cursorX = -1;   // последняя позиция курсора; −1 — курсор вне окна
  private cursorY = -1;
  /** Аналоговый вектор виртуального джойстика (сенсорное управление). */
  readonly touchMove = { x: 0, z: 0 };
  /** «Обзор» с сенсорной кнопки (переключатель) — то же, что удерживать C. */
  orbitToggle = false;
  /** Колесо мыши за кадр: +1 — вниз (следующее оружие), −1 — вверх. */
  wheel = 0;

  constructor(private lockTarget: HTMLElement) {
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.code === 'Space' && !(e.target instanceof HTMLButtonElement)) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('mousemove', (e) => {
      const prevX = this.cursorX;
      const prevY = this.cursorY;
      this.cursorX = e.clientX;
      this.cursorY = e.clientY;
      if (!this.locked && !this.freeMouse) return;
      // При свободном курсоре переход на кнопку не должен сдвигать камеру с дома.
      if (!this.locked && e.target instanceof Element && e.target.closest('#rpg')) return;
      let dx = e.movementX;
      let dy = e.movementY;
      // встроенные окна без захвата могут отдавать movementX/Y = 0 — тогда
      // смещение считаем сами по позиции курсора
      if (!this.locked && dx === 0 && dy === 0 && prevX >= 0) {
        dx = e.clientX - prevX;
        dy = e.clientY - prevY;
      }
      // без захвата первый move после входа курсора в окно бывает со скачком
      const lim = this.locked ? Infinity : 200;
      this.mouseDX += clampAbs(dx, lim);
      this.mouseDY += clampAbs(dy, lim);
    });
    window.addEventListener('mouseout', (e) => { if (!e.relatedTarget) this.cursorX = this.cursorY = -1; });
    window.addEventListener('blur', () => { this.cursorX = this.cursorY = -1; });
    window.addEventListener('mousedown', (e) => {
      if (!this.locked && !this.freeMouse) return;
      if (e.button === 0) this.fireHeld = true;
      if (e.button === 2) this.aimHeld = true;
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.fireHeld = false;
      if (e.button === 2) this.aimHeld = false;
    });
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('wheel', (e) => {
      if ((this.locked || this.freeMouse) && e.deltaY !== 0) this.wheel += Math.sign(e.deltaY);
    }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.lockTarget;
      if (this.locked) {
        this.everLocked = true;
        this.lockErrors = 0;
        this.freeMouse = false;
      } else {
        this.fireHeld = false;
        this.aimHeld = false;
        this.keys.clear();
      }
    });
    document.addEventListener('pointerlockerror', () => {
      // Chrome отклоняет один повторный запрос сразу после выхода по Esc — это не запрет.
      // Запрет — захват не удался ни разу за сессию или отказ два раза подряд.
      this.lockErrors++;
      if (!this.everLocked || this.lockErrors >= 2) this.enableFreeMouse();
    });
  }

  private enableFreeMouse(): void {
    this.freeMouse = true;
    this.lockTarget.style.cursor = 'crosshair';
  }

  /** Переключатель «с захватом / без захвата» (запоминается). */
  setPreferFree(on: boolean): void {
    this.preferFree = on;
    try { localStorage.setItem(MOUSE_PREF_KEY, on ? 'free' : 'lock'); } catch { /* некритично */ }
    if (on) {
      if (document.pointerLockElement) document.exitPointerLock();
      this.enableFreeMouse();
    } else {
      this.freeMouse = false;
      this.lockErrors = 0;
      this.lockTarget.style.cursor = '';
    }
  }

  /**
   * Доворот камеры у края окна в режиме freeMouse: −1…1 (влево/вправо),
   * глубже в краевую зону — быстрее. Вне режима и вне окна — 0.
   */
  edgeTurn(): number {
    if (!this.freeMouse || this.cursorX < 0) return 0;
    const w = window.innerWidth;
    const zone = Math.max(24, w * 0.07);
    if (this.cursorX < zone) return -(1 - this.cursorX / zone);
    if (this.cursorX > w - zone) return 1 - (w - this.cursorX) / zone;
    return 0;
  }

  isDown(code: string): boolean { return this.keys.has(code); }
  wasPressed(code: string): boolean { return this.pressed.has(code); }

  /** Программное «нажатие» (сенсорные кнопки). */
  press(code: string): void { this.pressed.add(code); }

  endFrame(): void {
    this.pressed.clear();
    this.wheel = 0;
    this.mouseDX = 0;
    this.mouseDY = 0;
  }

  async requestLock(): Promise<void> {
    if (this.preferFree) {
      this.enableFreeMouse();
      return;
    }
    if (!this.everLocked) {
      // бывает, что окно не отвечает на запрос ни захватом, ни ошибкой —
      // тогда не висим в «паузе», а играем без захвата
      window.setTimeout(() => {
        if (!this.locked && !this.everLocked && !this.freeMouse) this.enableFreeMouse();
      }, 600);
    }
    try {
      // Chrome может отклонить повторный запрос сразу после выхода из lock — это не ошибка.
      await (this.lockTarget.requestPointerLock() as unknown as Promise<void>);
    } catch { /* пользователь кликнет ещё раз */ }
  }
}
