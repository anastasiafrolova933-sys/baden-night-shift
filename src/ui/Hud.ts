import { CONFIG } from '../core/config';
import { events } from '../core/EventBus';

type OverlayMode = 'start' | 'pause' | 'gameover' | null;

export interface HudState {
  hp: number;
  maxHp: number;
  /** Строка патронов: «30 / ∞», «ПЕРЕЗАРЯДКА…», у дробовика — «ЗАРЯЖАЮ 3 / 7». */
  ammo: string;
  reloading: boolean;
  weaponName: string;
  /** Диаметр круга прицела, px — по текущему разбросу. */
  crossPx: number;
  /** В оптике снайперской винтовки: кольцо прицела вместо круга. */
  scoped: boolean;
  wave: number;
  score: number;
  threat: number;
  aiming: boolean;
  inGame: boolean;
  /** Модель зомби ещё качается (телефон): первая волна ждёт её. */
  zombiesLoading: boolean;
}

// HTML-оверлей поверх канваса: прицел, HP, патроны, волны, баннеры, экраны меню.
export class Hud {
  private el = {
    crosshair: document.getElementById('crosshair')!,
    hpFill: document.getElementById('hp-fill')!,
    hpText: document.getElementById('hp-text')!,
    ammo: document.getElementById('ammo')!,
    weaponName: document.getElementById('weapon-name')!,
    scope: document.getElementById('scope')!,
    wave: document.getElementById('wave')!,
    score: document.getElementById('score')!,
    banner: document.getElementById('banner')!,
    vignette: document.getElementById('vignette')!,
    overlay: document.getElementById('overlay')!,
    overlayTitle: document.getElementById('overlay-title')!,
    overlaySub: document.getElementById('overlay-sub')!,
    overlayHint: document.getElementById('overlay-hint')!,
    keys: document.getElementById('keys')!,
    doorHint: document.getElementById('door-hint')!,
    doorHintText: document.getElementById('door-hint-text')!,
  };
  private doorState: boolean | null | undefined = undefined;
  /** Подсказка клавиш внизу экрана скрыта игроком (H). */
  private keysHidden = false;
  toggleKeys(): void { this.keysHidden = !this.keysHidden; }

  /** Сенсорный режим — меняет подсказки «кликните» → «коснитесь». */
  touchMode = false;
  private mode: OverlayMode = null;
  get overlayMode(): OverlayMode { return this.mode; }
  private bannerTimer = 0;
  private hurt = 0;
  private lastText = new Map<HTMLElement, string>();
  private lastCross = '';

  constructor() {
    events.on('playerDamaged', () => { this.hurt = Math.min(this.hurt + 0.7, 1); });
    events.on('waveStarted', (w, n) => this.showBanner(`ВОЛНА ${w}`, `зомби: ${n}`));
    events.on('waveCleared', () =>
      this.showBanner('ВОЛНА ЗАЧИЩЕНА', `бонус +${CONFIG.waves.clearBonus} · лечение +${CONFIG.waves.clearHeal} HP`)
    );
  }

  update(dt: number, s: HudState): void {
    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) this.el.banner.classList.remove('show');
    }

    this.hurt = Math.max(0, this.hurt - this.hurt * 3 * dt);
    const lowHp = s.hp / s.maxHp < 0.3 ? 0.25 : 0;
    this.el.vignette.style.opacity = String(Math.min(this.hurt * 0.9 + lowHp, 1));

    this.setText(this.el.hpText, String(Math.ceil(s.hp)));
    this.el.hpFill.style.width = `${(Math.max(s.hp, 0) / s.maxHp) * 100}%`;
    this.el.hpFill.classList.toggle('low', s.hp / s.maxHp < 0.35);
    this.setText(this.el.ammo, s.ammo);
    this.el.ammo.classList.toggle('reloading', s.reloading);
    this.setText(this.el.weaponName, s.weaponName);
    this.setText(
      this.el.wave,
      s.wave > 0 ? `ВОЛНА ${s.wave} · ЗОМБИ ${s.threat}` : s.zombiesLoading && s.inGame ? 'ВОЛНА — · ЗОМБИ В ПУТИ…' : 'ВОЛНА —'
    );
    this.setText(this.el.score, `СЧЁТ ${s.score}`);
    this.el.crosshair.classList.toggle('aiming', s.aiming);
    this.el.crosshair.classList.toggle('hidden', !s.inGame || s.scoped);
    this.el.scope.classList.toggle('hidden', !s.inGame || !s.scoped);
    const px = `${Math.round(s.crossPx)}px`;
    if (this.lastCross !== px) {
      this.lastCross = px;
      this.el.crosshair.style.width = px;
      this.el.crosshair.style.height = px;
    }
    // на телефоне подсказок не нужно — там подписанные кнопки
    this.el.keys.classList.toggle('hidden', !s.inGame || this.keysHidden || this.touchMode);
  }

  /** Подсказка у двери: open — дверь сейчас открыта (E закроет), null — дверей рядом нет. */
  setDoorHint(open: boolean | null): void {
    if (open === this.doorState) return;
    this.doorState = open;
    this.el.doorHint.classList.toggle('hidden', open === null);
    document.body.classList.toggle('near-door', open !== null);
    if (open !== null) this.el.doorHintText.textContent = open ? 'закрыть дверь' : 'открыть дверь';
  }

  showBanner(main: string, sub: string): void {
    this.el.banner.innerHTML = `${main}<small>${sub}</small>`;
    this.el.banner.classList.add('show');
    this.bannerTimer = 2.2;
  }

  showOverlay(mode: Exclude<OverlayMode, null>, data?: { score: number; wave: number; kills?: number }): void {
    if (this.mode === mode) return;
    this.mode = mode;
    this.el.overlay.classList.remove('hidden');
    this.el.overlay.classList.toggle('start', mode === 'start');
    const tap = this.touchMode ? 'Коснитесь' : 'Кликните';
    if (mode === 'start') {
      this.el.overlayTitle.textContent = 'НОЧНАЯ СМЕНА';
      this.el.overlaySub.textContent = 'Термы «Баден-Баден» · Уктус — прототип';
      this.el.overlayHint.textContent = `${tap}, чтобы начать`;
    } else if (mode === 'pause') {
      this.el.overlayTitle.textContent = 'ПАУЗА';
      this.el.overlaySub.textContent = data
        ? `Волна ${data.wave} · счёт ${data.score} · зомби убито ${data.kills ?? 0}`
        : 'Мышь освобождена';
      this.el.overlayHint.textContent = `${tap}, чтобы продолжить`;
    } else {
      this.el.overlayTitle.textContent = 'ВЫ ПОГИБЛИ';
      this.el.overlaySub.textContent = data ? `Счёт: ${data.score} · дожили до волны ${data.wave}` : '';
      this.el.overlayHint.textContent = `${tap}, чтобы начать заново`;
    }
  }

  hideOverlay(): void {
    this.mode = null;
    this.el.overlay.classList.add('hidden');
  }

  private setText(el: HTMLElement, text: string): void {
    if (this.lastText.get(el) === text) return;
    this.lastText.set(el, text);
    el.textContent = text;
  }
}
