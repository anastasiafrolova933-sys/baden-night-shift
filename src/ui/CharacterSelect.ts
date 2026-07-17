import { CHARACTERS, selectedCharacter, setSelectedCharacter } from '../core/characters';

// Экран выбора персонажа. Пока в ростере один Артём + слоты «скоро»,
// но выбор сохраняется и применяется при загрузке моделей.
export class CharacterSelect {
  private panel = document.getElementById('charselect')!;
  private btn = document.getElementById('btn-char')!;

  constructor() {
    this.btn.addEventListener('click', (e) => {
      e.stopPropagation(); // не запускать игру кликом по кнопке
      this.open();
    });
    this.panel.addEventListener('click', (e) => e.stopPropagation());
    document.getElementById('char-back')!.addEventListener('click', () => this.close());
    this.panel.querySelectorAll<HTMLElement>('.char-card:not(.locked)').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.char;
        if (id && CHARACTERS.some((c) => c.id === id)) {
          setSelectedCharacter(id);
          this.refresh();
          this.close();
        }
      });
    });
    this.refresh();
  }

  private refresh(): void {
    const sel = selectedCharacter();
    this.btn.textContent = `ПЕРСОНАЖ: ${sel.name} ▸`;
    this.panel.querySelectorAll<HTMLElement>('.char-card').forEach((card) => {
      card.classList.toggle('selected', card.dataset.char === sel.id);
    });
    const nameEl = document.getElementById('player-name');
    if (nameEl) nameEl.textContent = sel.name;
  }

  private open(): void { this.panel.classList.remove('hidden'); }
  private close(): void { this.panel.classList.add('hidden'); }
}
