import { cabins, COURT_Y } from './ResidenceLayout';

// Порядок задаёт стабильные номера объектов в сетевой комнате.
// Радиус охватывает корпус целиком, точное попадание проверяется в игре.
export const reach = 32;
export const recharge = 1.15;
// Длительность игровой анимации на клиенте и в комнате, в секундах.
export const flightTime = .46;
function building(name: string, x: number, z: number, radius: number, hp: number, base = 0) {
  return { name, x, z, radius, hp, base };
}
export const buildings = [
  building('АБК', -9, -32, 18, 4),
  building('Крыло АБК', 21, -28, 29, 4),
  building('Банный комплекс', 24, 0, 48, 4),
  building('Купол', -23, -14, 4, 1),
  building('Шатёр', 40, 24, 3, 1),
  building('Сауна', -12.5, 23.2, 5, 2),
  building('Бар-киоск', 10, -18, 3, 2),
  ...Array.from({ length: 12 }, (_, i) =>
    building('Барнхаус № ' + (i + 1), 58 - 14 * (i % 6), i < 6 ? -63.9 : -81.9, 7, 4, i < 6 ? 3 : 5.3)),
  building('Сруб', 85.15, -29.78, 7, 4, COURT_Y),
  ...cabins.map(c => building('ДК № ' + c.id, c.x, c.z, 7, 4, COURT_Y)),
];
export const firstBarn = 7;
export const lodge = firstBarn + 12;
export const firstContainer = lodge + 1;
