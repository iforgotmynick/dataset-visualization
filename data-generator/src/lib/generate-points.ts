import { Point2D } from '@dataset-visualization/types'

export function generatePoints(count = 30000, seed = 42): Point2D[] {
  return Array.from({ length: count }, (_, i) => ({
    x: Math.sin(seed + i) * 100 + Math.random(),
    y: Math.cos(seed + i) * 100 + Math.random(),
  }))
}
