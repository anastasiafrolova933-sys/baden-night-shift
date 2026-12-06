import * as THREE from 'three';
import type { HitKind } from '../core/Effects';

// Вид поверхности по материалу — общий для попаданий пуль (Weapon), гильз и шагов
// (SurfaceMap). Вынесено из Weapon.ts 05.12.2026 без изменений логики.

export interface SurfaceInfo { kind: HitKind; color: number; }

/**
 * Вид поверхности по материалу (кэш в userData материала): метка из Surfaces (снег, дерево,
 * металл, стекло, камень) или по свойствам — прозрачное = стекло, metalness ≥ 0,5 = металл,
 * коричневое = дерево, остальное — камень/штукатурка (пыль цвета поверхности).
 */
export function surfaceOf(obj: THREE.Object3D): SurfaceInfo {
  const raw = (obj as THREE.Mesh).material;
  const mat = (Array.isArray(raw) ? raw[0] : raw) as THREE.MeshStandardMaterial | undefined;
  if (!mat) return { kind: 'stone', color: 0xbdbab4 };
  const cached = mat.userData.surfaceInfo as SurfaceInfo | undefined;
  if (cached) return cached;
  const tag = mat.userData.hit as HitKind | undefined;
  let info: SurfaceInfo;
  if (tag) {
    info = { kind: tag, color: (mat.userData.dust as number | undefined) ?? 0xbdbab4 };
  } else if (mat.transparent && mat.opacity < 0.9) {
    info = { kind: 'glass', color: 0xe6f4ff };
  } else if ((mat.metalness ?? 0) >= 0.5) {
    info = { kind: 'metal', color: 0xffc46a };
  } else {
    const c = averageColor(mat);
    const hsl = c.getHSL({ h: 0, s: 0, l: 0 });
    const woody = hsl.h > 0.03 && hsl.h < 0.14 && hsl.s > 0.22 && hsl.l > 0.1 && hsl.l < 0.7;
    info = woody
      ? { kind: 'wood', color: c.getHex() }
      : { kind: 'stone', color: c.clone().lerp(new THREE.Color(0xd9d6d0), 0.45).getHex() };
  }
  mat.userData.surfaceInfo = info;
  return info;
}

/** Средний цвет материала: цвет × средний цвет текстуры (canvas или картинка, 8 × 8). */
function averageColor(mat: THREE.MeshStandardMaterial): THREE.Color {
  const c = mat.color ? mat.color.clone() : new THREE.Color(0xbbbbbb);
  const img = mat.map?.image as (CanvasImageSource & { width?: number }) | undefined;
  if (!img || !img.width) return c;
  try {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 8;
    const x = cv.getContext('2d', { willReadFrequently: true })!;
    x.drawImage(img, 0, 0, 8, 8);
    const d = x.getImageData(0, 0, 8, 8).data;
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    const n = d.length / 4;
    return c.multiply(new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace));
  } catch {
    return c;
  }
}
