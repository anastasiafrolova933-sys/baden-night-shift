import { WEAPONS, MODEL_NAMES } from '../core/config';
import { renderWeaponIcons } from '../player/Arsenal';

export interface WeaponMenuHooks {
  /** Можно ли открыть сейчас (идёт игра, не пауза, герой жив). */
  canOpen: () => boolean;
  /** Какое оружие в руках (или к какому идёт смена). */
  current: () => number;
  /** Патроны в магазинах. */
  mags: () => readonly number[];
  onOpen: () => void;
  onPick: (i: number) => void;
  /** relock — закрыли кликом/клавишей (жест пользователя): можно снова захватить мышь. */
  onClose: (relock: boolean) => void;
}

const STAT_NAMES = ['Урон', 'Темп', 'Точность', 'Дальность', 'Подвижность'];

// Меню оружия (с 05.12.2026): B (в русской раскладке — И) открывает и закрывает,
// 1–5 — взять сразу, стрелки/A-D + Enter, клик по карточке, Esc — закрыть.
// Пока меню открыто, игра стоит. Значки — рендер настоящих моделей из Arsenal.
export class WeaponMenu {
  private panel = document.getElementById('wmenu')!;
  private grid = document.getElementById('wm-grid')!;
  private cards: HTMLElement[] = [];
  private icons = false;
  private hover = 0;
  isOpen = false;

  constructor(private hooks: WeaponMenuHooks) {
    this.build();
    window.addEventListener('keydown', (e) => this.onKey(e));
    // клик мимо карточек — закрыть; клики внутри не доходят до оверлея паузы
    this.panel.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target === this.panel) this.close(true);
    });
    this.panel.addEventListener('mousedown', (e) => e.stopPropagation());
  }

  private build(): void {
    WEAPONS.forEach((w, i) => {
      const card = document.createElement('div');
      card.className = 'wm-card';
      const stats = w.card
        .map((v, k) => `<span>${STAT_NAMES[k]}</span><div class="wm-bar"><i style="--v:${v}"></i></div>`)
        .join('');
      const reload = w.perShell
        ? `по патрону ${w.reloadTime.toFixed(2).replace('.', ',')} с`
        : `перезарядка ${w.reloadTime.toFixed(1).replace('.', ',')} с`;
      card.innerHTML = `
        <div class="wm-key">${i + 1}</div>
        <div class="wm-badge">В РУКАХ</div>
        <div class="wm-img"></div>
        <div class="wm-name">${MODEL_NAMES[w.id]}</div>
        <div class="wm-type">${w.name}</div>
        <div class="wm-desc">${w.desc}</div>
        <div class="wm-stats">${stats}</div>
        <div class="wm-foot"><span class="wm-ammo"></span><span>${reload}</span></div>`;
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pick(i);
      });
      card.addEventListener('mouseenter', () => this.setHover(i));
      this.grid.appendChild(card);
      this.cards.push(card);
    });
    const extra = document.createElement('div');
    extra.className='wm-card';
    extra.innerHTML='<div class="wm-key">6</div><div class="wm-badge">В РУКАХ</div>'+
      '<div class="wm-img wm-pod"></div><div class="wm-name">'+MODEL_NAMES.rpg+'</div><div class="wm-type">РПГ</div>'+
      '<div class="wm-desc">Разрушает здания и транспорт</div><div class="wm-foot">Быстрый доступ · F</div>';
    extra.querySelector('.wm-pod')!.append(document.querySelector('#rpg svg')!.cloneNode(true));
    extra.onclick=()=>this.pick(WEAPONS.length);
    extra.onmouseenter=()=>this.setHover(WEAPONS.length);
    this.grid.append(extra);
    this.cards.push(extra);
  }

  private onKey(e: KeyboardEvent): void {
    if (!this.isOpen) {
      if (e.code === 'KeyB' && !e.repeat && this.hooks.canOpen()) this.open();
      return;
    }
    const digit = /^(?:Digit|Numpad)([1-9])$/.exec(e.code);
    if (digit) {
      const i = Number(digit[1]) - 1;
      if (i < this.cards.length) this.pick(i);
    } else if (e.code === 'KeyB' && !e.repeat) {
      this.close(true);
    } else if (e.code === 'Escape') {
      this.close(false);
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      this.setHover((this.hover + this.cards.length - 1) % this.cards.length);
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      this.setHover((this.hover + 1) % this.cards.length);
    } else if (e.code === 'Enter' || e.code === 'Space') {
      this.pick(this.hover);
    } else {
      return;
    }
    e.preventDefault();
  }

  private setHover(i: number): void {
    this.hover = i;
    this.cards.forEach((c, k) => c.classList.toggle('hover', k === i));
  }

  /** Открыть / закрыть (кнопка ОРУЖИЕ на телефоне). */
  toggle(): void {
    if (this.isOpen) this.close(true);
    else if (this.hooks.canOpen()) this.open();
  }

  open(): void {
    if (this.isOpen) return;
    if (!this.icons) {
      // значки — один раз, при первом открытии (маленький отдельный рендерер)
      this.icons = true;
      const urls = renderWeaponIcons();
      const last = this.grid.querySelector<HTMLElement>('.wm-pod');
      const pod = urls.get('rpg');
      if(last && pod) { last.replaceChildren(); last.style.backgroundImage='url('+pod+')'; }
      WEAPONS.forEach((w, i) => {
        const url = urls.get(w.id);
        const img = this.cards[i].querySelector<HTMLElement>('.wm-img');
        if (url && img) img.style.backgroundImage = `url(${url})`;
      });
    }
    const cur = this.hooks.current();
    const mags = this.hooks.mags();
    this.cards.forEach((c, i) => {
      c.classList.toggle('current', i === cur);
      const ammo = c.querySelector('.wm-ammo');
      if (ammo) ammo.textContent = `${mags[i]} / ${WEAPONS[i].magSize}`;
    });
    this.setHover(cur);
    this.isOpen = true;
    this.panel.classList.remove('hidden');
    this.hooks.onOpen();
  }

  close(relock: boolean): void {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.panel.classList.add('hidden');
    this.hooks.onClose(relock);
  }

  private pick(i: number): void {
    this.hooks.onPick(i);
    this.close(true);
  }
}
