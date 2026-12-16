import { CONFIG } from '../core/config';
import { events } from '../core/EventBus';

type OverlayMode = 'start' | 'pause' | 'gameover' | 'victory' | null;

/** Итог для экрана паузы, гибели и конца смены. */
export interface ShiftSummary {
  score: number;
  wave: number;
  kills?: number;
  /** Часы смены: «03:12»; сколько оставалось до рассвета: «2 ч 48 мин». */
  time?: string;
  left?: string;
  /** Лучший счёт (с учётом этой смены) и побит ли он сейчас. */
  best?: number;
  record?: boolean;
  /** Очки за смену, отработанную до утра. */
  bonus?: number;
}

/** «1 234» — тысячи через узкий пробел. */
const fmt = (n: number): string => Math.round(n).toLocaleString('ru-RU');

export interface HudState {
  hp: number;
  maxHp: number;
  /** Строка патронов: «30 / ∞», «ПЕРЕЗАРЯДКА…», у дробовика — «ЗАРЯЖАЮ 3 / 7». */
  ammo: string;
  reloading: boolean;
  weaponName: string;
  weaponClass: string;
  scopeZoom: number;
  zoomable: boolean;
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
  /** Часы смены «23:41» и доля смены 0…1 (полоска до рассвета). */
  clock: string;
  shiftK: number;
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
    weaponClass: document.getElementById('weapon-class')!,
    zoomValue: document.getElementById('zoom-value')!,
    zoomHint: document.getElementById('zoom-hint')!,
    zoomLess: document.getElementById('zoom-less') as HTMLButtonElement,
    zoomMore: document.getElementById('zoom-more') as HTMLButtonElement,
    wave: document.getElementById('wave')!,
    score: document.getElementById('score')!,
    banner: document.getElementById('banner')!,
    vignette: document.getElementById('vignette')!,
    overlay: document.getElementById('overlay')!,
    overlayTitle: document.getElementById('overlay-title')!,
    overlaySub: document.getElementById('overlay-sub')!,
    overlayStats: document.getElementById('overlay-stats')!,
    overlayHint: document.getElementById('overlay-hint')!,
    clock: document.getElementById('clock')!,
    clockTime: document.getElementById('clock-time')!,
    clockBar: document.getElementById('clock-bar')!,
    keys: document.getElementById('keys')!,
    doorHint: document.getElementById('door-hint')!,
    doorHintText: document.getElementById('door-hint-text')!,
  };
  private doorState: boolean | string | null | undefined = undefined;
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
  private lastBar = '';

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
    this.setText(this.el.weaponClass, s.weaponClass);
    this.setText(this.el.zoomValue, s.scopeZoom + '×');
    this.el.zoomHint.hidden = !s.inGame || !s.zoomable || s.scoped || this.touchMode;
    if (s.scoped) {
      this.el.zoomLess.disabled = s.scopeZoom <= 2;
      this.el.zoomMore.disabled = s.scopeZoom >= 8;
    }
    this.setText(
      this.el.wave,
      s.wave > 0 ? `ВОЛНА ${s.wave} · ЗОМБИ ${s.threat}` : s.zombiesLoading && s.inGame ? 'ВОЛНА — · ЗОМБИ В ПУТИ…' : 'ВОЛНА —'
    );
    this.setText(this.el.score, `СЧЁТ ${s.score}`);
    this.setText(this.el.clockTime, s.clock);
    const bar = `${(Math.min(1, s.shiftK) * 100).toFixed(1)}%`;
    if (bar !== this.lastBar) {
      this.lastBar = bar;
      this.el.clockBar.style.width = bar;
      this.el.clock.classList.toggle('dawn', s.shiftK >= 7 / 8); // последний час — часы цвета зари
    }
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
  setDoorHint(open: boolean | string | null): void {
    if (open === this.doorState) return;
    this.doorState = open;
    this.el.doorHint.classList.toggle('hidden', open === null);
    document.body.classList.toggle('near-door', open !== null);
    const action=typeof open==='string'?open:'';
    const button=document.getElementById('btn-door');
    if(button) button.textContent=action.startsWith('Выйти')?'ВЫЙТИ':action.startsWith('Сесть')?'СЕСТЬ':
      action.startsWith('На крышу')?'ВВЕРХ':action.startsWith('Спуститься')?'ВНИЗ':'ДВЕРЬ';
    if (open !== null) this.el.doorHintText.textContent = action ? action : open ? 'закрыть дверь' : 'открыть дверь';
  }

  flash(): void { this.hurt = 1; }

  showBanner(main: string, sub: string): void {
    this.el.banner.innerHTML = `${main}<small>${sub}</small>`;
    this.el.banner.classList.add('show');
    this.bannerTimer = 2.2;
  }

  showOverlay(mode: Exclude<OverlayMode, null>, data?: ShiftSummary): void {
    if (this.mode === mode) return;
    this.mode = mode;
    this.el.overlay.classList.remove('hidden');
    this.el.overlay.classList.toggle('start', mode === 'start');
    this.el.overlay.classList.toggle('victory', mode === 'victory');
    const tap = this.touchMode ? 'Коснитесь' : 'Кликните';
    let stats = '';
    const record = (d: ShiftSummary) => d.best === undefined ? ''
      : d.record ? '<br><span class="rec">НОВЫЙ РЕКОРД</span>' : `<br>рекорд ${fmt(d.best)}`;
    if (mode === 'start') {
      this.el.overlayTitle.innerHTML = 'НОЧНАЯ<br><em>СМЕНА</em>';
      this.el.overlaySub.textContent = 'БАДЕН-БАДЕН   /   УКТУС';
      stats = data?.best ? 'Лучший счёт   ·   ' + fmt(data.best) : '';
      this.el.overlayHint.textContent = `${tap}, чтобы начать`;
    } else if (mode === 'pause') {
      this.el.overlayTitle.textContent = document.body.classList.contains('online') ? 'МЕНЮ МАТЧА' : 'ПАУЗА';
      this.el.overlaySub.textContent = data
        ? `${data.time ? `${data.time} · ` : ''}волна ${data.wave} · счёт ${fmt(data.score)} · зомби убито ${data.kills ?? 0}`
        : 'Мышь освобождена';
      this.el.overlayHint.textContent = `${tap}, чтобы продолжить`;
    } else if (mode === 'victory') {
      this.el.overlayTitle.textContent = 'СМЕНА ОКОНЧЕНА';
      this.el.overlaySub.textContent = '06:00 · рассвет — вы продержались до утра';
      if (data) {
        stats = `волн: <b>${data.wave}</b> · зомби: <b>${data.kills ?? 0}</b> · счёт: <b>${fmt(data.score)}</b>`
          + (data.bonus ? ` (+${fmt(data.bonus)} за смену)` : '') + record(data);
      }
      this.el.overlayHint.textContent = `${tap}, чтобы начать новую смену`;
    } else {
      this.el.overlayTitle.textContent = 'ВЫ ПОГИБЛИ';
      this.el.overlaySub.textContent = data
        ? `${data.time ? `в ${data.time} · ` : ''}волна ${data.wave}${data.left ? ` · до рассвета оставалось ${data.left}` : ''}`
        : '';
      if (data) stats = `зомби: <b>${data.kills ?? 0}</b> · счёт: <b>${fmt(data.score)}</b>` + record(data);
      this.el.overlayHint.textContent = `${tap}, чтобы начать заново`;
    }
    this.el.overlayStats.innerHTML = stats;
    this.el.overlayStats.classList.toggle('hidden', stats === '');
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
