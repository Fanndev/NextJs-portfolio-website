import { Vector3 } from 'three'

export type RibbonNode = { position: Vector3; previous: Vector3 }

export function createRibbonNodes(start: Vector3, end: Vector3): RibbonNode[] {
  return Array.from({ length: 18 }, (_, i) => {
    const position = start.clone().lerp(end, i / 17)
    return { position, previous: position.clone() }
  })
}

/** Pinned-end Verlet cloth strand. Length constraints preserve fabric slack. */
export function stepRibbon(
  nodes: RibbonNode[],
  start: Vector3,
  end: Vector3,
  length: number,
  dt: number,
) {
  const steps = Math.max(1, Math.ceil(dt * 120))
  const step = dt / steps
  const distance =
    Math.max(length, start.distanceTo(end) * 1.002) / (nodes.length - 1)
  for (let s = 0; s < steps; s++) {
    for (let i = 1; i < nodes.length - 1; i++) {
      const { position: p, previous } = nodes[i]
      const damping = Math.exp(-1.5 * step)
      const vx = (p.x - previous.x) * damping
      const vy = (p.y - previous.y) * damping
      const vz = (p.z - previous.z) * damping
      previous.copy(p)
      p.x += vx
      p.y += vy - 9.8 * step * step
      p.z += vz
    }
    for (let pass = 0; pass < 12; pass++) {
      nodes[0].position.copy(start)
      nodes[nodes.length - 1].position.copy(end)
      for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i].position,
          b = nodes[i + 1].position
        const dx = b.x - a.x,
          dy = b.y - a.y,
          dz = b.z - a.z
        const current = Math.hypot(dx, dy, dz) || 1e-6
        const error = (current - distance) / current
        const weightA = i === 0 ? 0 : i === nodes.length - 2 ? 1 : 0.5
        const weightB = i === nodes.length - 2 ? 0 : i === 0 ? 1 : 0.5
        a.x += dx * error * weightA
        a.y += dy * error * weightA
        a.z += dz * error * weightA
        b.x -= dx * error * weightB
        b.y -= dy * error * weightB
        b.z -= dz * error * weightB
      }
    }
    nodes[0].position.copy(start)
    nodes[nodes.length - 1].position.copy(end)
    nodes[0].previous.copy(start)
    nodes[nodes.length - 1].previous.copy(end)
  }
}
