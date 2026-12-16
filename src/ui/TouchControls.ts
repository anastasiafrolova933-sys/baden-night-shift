import type { Input } from '../core/Input';

// Сенсорное управление: виртуальный джойстик слева, обзор свайпом по остальному
// экрану, кнопки ОГОНЬ (удержание) / ПРИЦЕЛ (переключатель) / ПРЫЖОК / R /
// ОБЗОР (переключатель: свайп облетает камерой героя — аналог клавиши C) /
// ДВЕРЬ (только рядом с дверью — аналог клавиши E) / ОРУЖИЕ (меню оружия — аналог B).
// Создаётся только в touch-режиме; DOM вставляется ПОД оверлеи (меню кликается).
const JOY_RADIUS = 50;
const LOOK_SENS = 2.4; // свайп «медленнее» мыши — компенсируем

export class TouchControls {
  private joyTouch = -1;
  private joyOrigin = { x: 0, y: 0 };
  private lookTouch = -1;
  private lookLast = { x: 0, y: 0 };

  private joyBase!: HTMLElement;
  private joyStick!: HTMLElement;
  private aimBtn!: HTMLElement;
  private lookBtn!: HTMLElement;

  constructor(private input: Input, private onWeapon: () => void = () => {}) {
    document.body.classList.add('touch');
    this.buildDom();
    this.rewriteHints();
  }

  private buildDom(): void {
    const hud = document.getElementById('hud')!;
    const ui = document.createElement('div');
    ui.id = 'touch-ui';
    ui.innerHTML = `
      <div id="look-zone"></div>
      <div id="joy-zone">
        <div id="joy-base"></div>
        <div id="joy-stick"></div>
      </div>
      <div class="tbtn" id="btn-fire">ОГОНЬ</div>
      <div class="tbtn" id="btn-aim">ПРИЦЕЛ</div>
      <div class="tbtn" id="btn-jump">ПРЫЖОК</div>
      <div class="tbtn" id="btn-reload">R</div>
      <div class="tbtn" id="btn-look">ОБЗОР</div>
      <div class="tbtn" id="btn-door">ДВЕРЬ</div>
      <div class="tbtn" id="btn-weapon">ОРУЖИЕ</div>
    `;
    hud.insertBefore(ui, hud.firstChild); // оверлеи остаются поверх

    this.joyBase = document.getElementById('joy-base')!;
    this.joyStick = document.getElementById('joy-stick')!;
    const joyZone = document.getElementById('joy-zone')!;
    const lookZone = document.getElementById('look-zone')!;

    const opts = { passive: false } as AddEventListenerOptions;

    // джойстик: появляется там, где коснулись
    joyZone.addEventListener('touchstart', (e) => {
      e.preventDefault();
      for (const t of Array.from(e.changedTouches)) {
        if (this.joyTouch !== -1) continue;
        this.joyTouch = t.identifier;
        this.joyOrigin = { x: t.clientX, y: t.clientY };
        this.showJoy(t.clientX, t.clientY, t.clientX, t.clientY);
      }
    }, opts);
    joyZone.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of Array.from(e.changedTouches)) {
        if (t.identifier !== this.joyTouch) continue;
        let dx = t.clientX - this.joyOrigin.x;
        let dy = t.clientY - this.joyOrigin.y;
        const len = Math.hypot(dx, dy);
        if (len > JOY_RADIUS) {
          dx *= JOY_RADIUS / len;
          dy *= JOY_RADIUS / len;
        }
        this.input.touchMove.x = dx / JOY_RADIUS;
        this.input.touchMove.z = dy / JOY_RADIUS; // вверх по экрану = вперёд (−z)
        this.showJoy(this.joyOrigin.x, this.joyOrigin.y, this.joyOrigin.x + dx, this.joyOrigin.y + dy);
      }
    }, opts);
    const joyEnd = (e: TouchEvent) => {
      for (const t of Array.from(e.changedTouches)) {
        if (t.identifier !== this.joyTouch) continue;
        this.joyTouch = -1;
        this.input.touchMove.x = 0;
        this.input.touchMove.z = 0;
        this.joyBase.style.display = 'none';
        this.joyStick.style.display = 'none';
      }
    };
    joyZone.addEventListener('touchend', joyEnd);
    joyZone.addEventListener('touchcancel', joyEnd);

    // обзор свайпом
    lookZone.addEventListener('touchstart', (e) => {
      e.preventDefault();
      for (const t of Array.from(e.changedTouches)) {
        if (this.lookTouch !== -1) continue;
        this.lookTouch = t.identifier;
        this.lookLast = { x: t.clientX, y: t.clientY };
      }
    }, opts);
    lookZone.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of Array.from(e.changedTouches)) {
        if (t.identifier !== this.lookTouch) continue;
        this.input.mouseDX += (t.clientX - this.lookLast.x) * LOOK_SENS;
        this.input.mouseDY += (t.clientY - this.lookLast.y) * LOOK_SENS;
        this.lookLast = { x: t.clientX, y: t.clientY };
      }
    }, opts);
    const lookEnd = (e: TouchEvent) => {
      for (const t of Array.from(e.changedTouches)) {
        if (t.identifier === this.lookTouch) this.lookTouch = -1;
      }
    };
    lookZone.addEventListener('touchend', lookEnd);
    lookZone.addEventListener('touchcancel', lookEnd);

    // кнопки
    // огонь и прицел выключают «обзор»: камера сама вернётся за спину
    const fire = document.getElementById('btn-fire')!;
    fire.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.setOrbit(false);
      this.input.fireHeld = true;
    }, opts);
    fire.addEventListener('touchend', () => { this.input.fireHeld = false; });
    fire.addEventListener('touchcancel', () => { this.input.fireHeld = false; });

    for (const [id,code] of [['zoom-less','Minus'],['zoom-more','Equal']]) {
      const button = document.getElementById(id)!;
      button.addEventListener('mousedown', e => e.stopPropagation());
      button.addEventListener('pointerdown', e => {
        e.preventDefault();
        e.stopPropagation();
        this.input.press(code);
      });
    }
    this.aimBtn = document.getElementById('btn-aim')!;
    this.aimBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.setOrbit(false);
      this.input.aimHeld = !this.input.aimHeld;
      this.aimBtn.classList.toggle('on', this.input.aimHeld);
    }, opts);

    this.lookBtn = document.getElementById('btn-look')!;
    this.lookBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (!this.input.orbitToggle && this.input.aimHeld) {
        this.input.aimHeld = false;
        this.aimBtn.classList.remove('on');
      }
      this.setOrbit(!this.input.orbitToggle);
    }, opts);

    document.getElementById('btn-jump')!.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.input.press('Space');
    }, opts);
    document.getElementById('btn-reload')!.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.input.press('KeyR');
    }, opts);
    document.getElementById('btn-weapon')!.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.input.fireHeld = false;
      this.onWeapon();
    }, opts);
    // появляется только рядом с дверью (класс near-door на body ставит Hud)
    document.getElementById('btn-door')!.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.input.press('KeyE');
    }, opts);
  }

  private setOrbit(on: boolean): void {
    this.input.orbitToggle = on;
    this.lookBtn.classList.toggle('on', on);
  }

  /** Новая игра: переключатели ПРИЦЕЛ и ОБЗОР — в исходное. */
  resetToggles(): void {
    this.input.aimHeld = false;
    this.aimBtn.classList.remove('on');
    this.setOrbit(false);
  }

  private showJoy(bx: number, by: number, sx: number, sy: number): void {
    this.joyBase.style.display = 'block';
    this.joyStick.style.display = 'block';
    this.joyBase.style.left = `${bx}px`;
    this.joyBase.style.top = `${by}px`;
    this.joyStick.style.left = `${sx}px`;
    this.joyStick.style.top = `${sy}px`;
  }

  private rewriteHints(): void {
    const controls = document.getElementById('overlay-controls');
    if (controls) {
      controls.innerHTML =
        'Левая половина — джойстик · свайп справа — камера<br />ОГОНЬ · ПРИЦЕЛ · ПРЫЖОК · R<br />' +
        'ОБЗОР — включить и свайпом облететь героя, ещё раз — камера за спину<br />' +
        'у двери появляется кнопка ДВЕРЬ — закрыть или открыть<br />' +
        'ОРУЖИЕ — выбор из шести моделей<br />«Полюс» — ПРИЦЕЛ, затем − / + для зума';
    }
  }
}
