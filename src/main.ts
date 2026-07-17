import { Game } from './core/Game';

const game = new Game(document.getElementById('app')!);

// Доступ из консоли для отладки и автопроверок (?debug=1)
declare global {
  interface Window { __game: Game; }
}
window.__game = game;
