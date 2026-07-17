// Клавиатура + мышь с pointer lock. Дельты мыши копятся за кадр и сбрасываются в endFrame().
export class Input {
  private keys = new Set<string>();
  private pressed = new Set<string>(); // нажатия ровно в этом кадре
  mouseDX = 0;
  mouseDY = 0;
  fireHeld = false;
  aimHeld = false;
  locked = false;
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
      if (!this.locked) return;
      this.mouseDX += e.movementX;
      this.mouseDY += e.movementY;
    });
    window.addEventListener('mousedown', (e) => {
      if (!this.locked) return;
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
      if (!this.locked) {
        this.fireHeld = false;
        this.aimHeld = false;
        this.keys.clear();
      }
    });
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
