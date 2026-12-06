import { Game } from './core/Game';
import { prefetch } from './core/Prefetch';
import { filesOf, selectedCharacter, ZOMBIE } from './core/characters';

// Доступ из консоли для отладки и автопроверок (?debug=1)
declare global {
  interface Window { __game: Game; }
}

// Модели качает фоновый поток — с самого старта, до сборки уровня (на телефоне она держит
// главный поток ~3–4 с, и сеть раньше простаивала). Сначала герой, следом зомби.
// Ждём только запуска потока (доли секунды), игру не держим.
void prefetch([filesOf(selectedCharacter()), filesOf(ZOMBIE)]).then(() => {
  window.__game = new Game(document.getElementById('app')!);
});
