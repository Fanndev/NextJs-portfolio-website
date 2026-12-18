const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const ts = require('typescript')
const { Vector3 } = require('three')
const filename = path.resolve(__dirname, '../src/lib/lanyardPhysics.ts')
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText
const mod = new Module(filename, module)
mod.paths = Module._nodeModulePaths(path.dirname(filename))
mod._compile(compiled, filename)
const { createRibbonNodes, stepRibbon } = mod.exports

for (const fps of [30, 60, 120]) {
  const start = new Vector3(-0.3, 6.1, -0.12)
  const end = new Vector3(0, -1.92, 0)
  const nodes = createRibbonNodes(start, end)
  const length = 8.44
  for (let frame = 0; frame < fps * 30; frame++) {
    const time = frame / fps
    // Pull sideways and upwards, then release and let the fabric settle.
    end.set(time < 4 ? Math.sin(time * 2) : 0, time < 4 ? -1.92 + Math.sin(time) ** 2 * 2 : -1.92, 0)
    stepRibbon(nodes, start, end, length, 1 / fps)
    for (const node of nodes) {
      assert([node.position.x, node.position.y, node.position.z].every(Number.isFinite), 'non-finite cloth position')
      assert(node.position.length() < 20, 'cloth simulation escaped its bounds')
    }
    assert(nodes[0].position.distanceTo(start) < 1e-9, 'top anchor moved')
    assert(nodes.at(-1).position.distanceTo(end) < 1e-9, 'clip detached')
  }
  const actual = nodes.slice(1).reduce((sum, node, i) => sum + node.position.distanceTo(nodes[i].position), 0)
  assert(actual < length * 1.1, 'fabric stretched excessively after settling')
  const residual = Math.max(...nodes.map(node => node.position.distanceTo(node.previous)))
  assert(residual < 0.01, 'release failed to settle')
  console.log(`PASS ${fps} fps: pinned ends, finite motion, fabric length, release settling`)
}
