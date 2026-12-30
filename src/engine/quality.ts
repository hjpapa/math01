export type Tier = 'ultra' | 'high' | 'medium' | 'low';

export interface Quality {
  tier: Tier;
  /** Upper bound on rendered pixels, in millions. */
  megapixels: number;
  samples: number;
  cascades: number;
  shadowMap: number;
  occlusion: boolean;
  bloom: boolean;
  motion: boolean;
  /** Mirror image of the shore on the water. */
  mirror: number;
  /** Metres within which trees are full meshes. */
  treeMesh: number;
  /** Metres to the last single trees and buildings. */
  trees: number;
  forest: number;
  buildings: number;
  /** Radius and density of roadside grass. */
  grass: number;
  grassDensity: number;
  /** Metres to the finest terrain and painted ground. */
  terrain: number;
  paint: number;
  anisotropy: number;
}

export const QUALITY: Record<Tier, Quality> = {
  ultra: {
    tier: 'ultra', megapixels: 5.2, samples: 4, cascades: 3, shadowMap: 2048, occlusion: true, bloom: true, motion: true, mirror: 0.6,
    treeMesh: 85, trees: 2600, forest: 1, buildings: 3000, grass: 62, grassDensity: 1, terrain: 1, paint: 1024, anisotropy: 16,
  },
  high: {
    tier: 'high', megapixels: 2.9, samples: 4, cascades: 3, shadowMap: 2048, occlusion: true, bloom: true, motion: true, mirror: 0.45,
    treeMesh: 62, trees: 2000, forest: 0.8, buildings: 2400, grass: 46, grassDensity: 0.7, terrain: 1, paint: 512, anisotropy: 8,
  },
  medium: {
    tier: 'medium', megapixels: 1.7, samples: 0, cascades: 2, shadowMap: 2048, occlusion: true, bloom: true, motion: true, mirror: 0,
    treeMesh: 42, trees: 1400, forest: 0.55, buildings: 1700, grass: 32, grassDensity: 0.45, terrain: 1, paint: 512, anisotropy: 4,
  },
  low: {
    tier: 'low', megapixels: 0.9, samples: 0, cascades: 1, shadowMap: 1024, occlusion: false, bloom: true, motion: false, mirror: 0,
    treeMesh: 24, trees: 850, forest: 0.32, buildings: 1100, grass: 16, grassDensity: 0.25, terrain: 2, paint: 256, anisotropy: 2,
  },
};
