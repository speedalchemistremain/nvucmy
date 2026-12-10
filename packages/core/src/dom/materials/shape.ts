// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Bounds } from '../../path.ts';
import type { Volume } from '../../volume.ts';

/** A state mark: a vertical capsule centered at the origin. */
export interface Capsule {
  bounds: Bounds;
  radius: number;
}

export type MaterialShape = Volume | Capsule;

/** Front-to-back half extent of a body or state mark. */
export function halfDepth(shape: MaterialShape): number {
  return 'radius' in shape ? shape.radius : Math.max(0.5, ...shape.parts.map((part) => part.depth / 2));
}
