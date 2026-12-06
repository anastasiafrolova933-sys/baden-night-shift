// Реестр играбельных персонажей. Новый герой = новая запись + файлы в public/models.
export interface CharacterDef {
  id: string;
  name: string;
  desc: string;
  portrait: string; // картинка для экрана выбора
  model: string;    // FBX с мешем
  anims: Record<string, string>;
  /**
   * Дорисовать образ Артёма поверх базовой модели Mixamo (перекраска, джинсы,
   * тату-рукава, борода). Для портретной модели — false: всё уже в её текстурах.
   */
  stylize?: boolean;
}

export const CHARACTERS: CharacterDef[] = [
  {
    id: 'artem',
    name: 'АРТЁМ',
    desc: 'Ночной смотритель терм',
    portrait: 'ui/artem_face.jpg',
    // портретная модель: Meshy (фото → 3D, ремеш 53k) + скелет Mixamo (41 кость).
    // Прежняя база — Remy с дорисовкой образа (models/artem.fbx, stylize: true).
    model: 'models/artem_real.fbx',
    stylize: false,
    anims: {
      rifle_idle: 'models/rifle_idle.json',
      rifle_walk: 'models/rifle_walk.json',
      rifle_run: 'models/rifle_run.json',
      rifle_fire: 'models/rifle_fire.json',
      rifle_reload: 'models/rifle_reload.json',
      jump: 'models/jump.json',
      death: 'models/death.json',
    },
  },
];

const STORAGE_KEY = 'ns_character';

export function selectedCharacter(): CharacterDef {
  try {
    const id = localStorage.getItem(STORAGE_KEY);
    const found = CHARACTERS.find((c) => c.id === id);
    if (found) return found;
  } catch { /* приватный режим и т.п. */ }
  return CHARACTERS[0];
}

export function setSelectedCharacter(id: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch { /* некритично */ }
}
