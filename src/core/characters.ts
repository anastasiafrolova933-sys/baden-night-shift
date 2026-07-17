// Реестр играбельных персонажей. Новый герой = новая запись + файлы в public/models.
export interface CharacterDef {
  id: string;
  name: string;
  desc: string;
  portrait: string; // картинка для экрана выбора
  model: string;    // FBX с мешем
  anims: Record<string, string>;
}

export const CHARACTERS: CharacterDef[] = [
  {
    id: 'artem',
    name: 'АРТЁМ',
    desc: 'Ночной смотритель терм',
    portrait: 'ui/artem_face.jpg',
    model: 'models/artem.fbx',
    anims: {
      rifle_idle: 'models/rifle_idle.fbx',
      rifle_walk: 'models/rifle_walk.fbx',
      rifle_run: 'models/rifle_run.fbx',
      rifle_fire: 'models/rifle_fire.fbx',
      rifle_reload: 'models/rifle_reload.fbx',
      jump: 'models/jump.fbx',
      death: 'models/death.fbx',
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
