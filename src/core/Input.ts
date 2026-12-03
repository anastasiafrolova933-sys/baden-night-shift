// Клавиатура + мышь с pointer lock. Дельты мыши копятся за кадр и сбрасываются в endFrame().

const clampAbs = (v: number, lim: number): number => Math.max(-lim, Math.min(lim, v));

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
  private everLocked = false;
  private cursorX = -1;   // последняя позиция курсора; −1 — курсор вне окна
  /** Аналоговый вектор виртуального джойстика (сенсорное управление). */
  readonly touchMove = { x: 0, z: 0 };

  constructor(private lockTarget: HTMLElement) {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space') e.preventDefault();
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('mousemove', (e) => {
      this.cursorX = e.clientX;
      if (!this.locked && !this.freeMouse) return;
      // без захвата первый move после входа курсора в окно бывает со скачком
      const lim = this.locked ? Infinity : 200;
      this.mouseDX += clampAbs(e.movementX, lim);
      this.mouseDY += clampAbs(e.movementY, lim);
    });
    window.addEventListener('mouseout', (e) => { if (!e.relatedTarget) this.cursorX = -1; });
    window.addEventListener('blur', () => { this.cursorX = -1; });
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
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.lockTarget;
      if (this.locked) {
        this.everLocked = true;
        this.freeMouse = false;
      } else {
        this.fireHeld = false;
        this.aimHeld = false;
        this.keys.clear();
      }
    });
    document.addEventListener('pointerlockerror', () => {
      // Chrome отклоняет повторный запрос сразу после выхода по Esc — это не запрет.
      // Запрет — когда захват не удался ни разу за сессию.
      if (this.everLocked) return;
      this.freeMouse = true;
      this.lockTarget.style.cursor = 'crosshair';
    });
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
    this.mouseDX = 0;
    this.mouseDY = 0;
  }

  async requestLock(): Promise<void> {
    try {
      // Chrome может отклонить повторный запрос сразу после выхода из lock — это не ошибка.
      await (this.lockTarget.requestPointerLock() as unknown as Promise<void>);
    } catch { /* пользователь кликнет ещё раз */ }
  }
}
