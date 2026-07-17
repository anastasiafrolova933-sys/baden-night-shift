# Модели и анимации из Mixamo — что скачать (этап 5–6)

Mixamo (https://www.mixamo.com) — бесплатный сервис Adobe с риггованными персонажами
и анимациями. Нужен вход через Adobe-аккаунт и ручное скачивание (~15 минут).

## Настройки скачивания

- **Персонажи** (с мешем): Format **FBX Binary**, Pose **T-pose**
- **Анимации** (только движение): Format **FBX Binary**, Skin **Without Skin**, 30 fps, Keyframe Reduction: none

## Список файлов

Все файлы класть в `Игра/public/models/` с ЭТИМИ именами:

### Герой
| Что искать в Mixamo | Сохранить как |
|---|---|
| Вкладка Characters → любой мужской персонаж по вкусу (например «Brian») | `artem.fbx` |
| Rifle Aiming Idle | `rifle_idle.fbx` |
| Walking (с поиском «rifle walk») | `rifle_walk.fbx` |
| Rifle Run | `rifle_run.fbx` |
| Firing Rifle (короткая, без движения) | `rifle_fire.fbx` |
| Reloading | `rifle_reload.fbx` |
| Jump | `jump.fbx` |
| Dying (падение вперёд) | `death.fbx` |

### Зомби
| Что искать | Сохранить как |
|---|---|
| Characters → поиск «zombie» → любой понравившийся | `zombie.fbx` |
| Zombie Idle | `z_idle.fbx` |
| Zombie Walk | `z_walk.fbx` |
| Zombie Running | `z_run.fbx` |
| Zombie Attack | `z_attack.fbx` |
| Zombie Dying | `z_death.fbx` |

## Дальше

Когда файлы лежат в `public/models/` — просто скажи Claude «модели на месте».
Подключение (FBXLoader, масштаб, ретаргет анимаций на скелет, state-machine,
фолбэк на текущих low-poly персонажей если файла нет) — делается кодом, участие не нужно.

Про «максимально похожего» Артёма: базовый персонаж Mixamo даст правильную анимацию
и телосложение; узнаваемое лицо — отдельный шаг (генерация 3D-головы по фото сторонним
сервисом или заказ у художника). Обсудим, когда дойдём.
