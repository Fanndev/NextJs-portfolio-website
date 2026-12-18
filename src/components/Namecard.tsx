import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profile } from '../data'

export default function Namecard({
  motionEnabled,
}: {
  motionEnabled: boolean
}) {
  const host = useRef<HTMLDivElement>(null)
  const dragHandle = useRef<HTMLDivElement>(null)
  const nudge = useRef<() => void>(() => {})
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const container = host.current!
    const handle = dragHandle.current!
    let disposed = false
    let cleanup = () => {}
    setReady(false)

    void import('three')
      .then(async (T) => {
        const { createRibbonNodes, stepRibbon } =
          await import('../lib/lanyardPhysics')
        if (disposed) return
        let renderer: InstanceType<typeof T.WebGLRenderer>
        try {
          renderer = new T.WebGLRenderer({ alpha: true, antialias: true })
        } catch {
          return // The HTML badge remains available without WebGL.
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
        renderer.setClearColor(0x000000, 0)
        container.prepend(renderer.domElement)
        const canvas = renderer.domElement
        canvas.setAttribute('aria-hidden', 'true')
        const scene = new T.Scene()
        const camera = new T.OrthographicCamera(-2, 2, 6, -6, 0.1, 30)
        camera.position.z = 8
        scene.add(new T.AmbientLight(0xffffff, 2.2))
        const light = new T.DirectionalLight(0xc5ffa5, 3)
        light.position.set(-3, 4, 6)
        scene.add(light)

        // Original badge artwork drawn locally; no external textures or models.
        const artwork = document.createElement('canvas')
        artwork.width = 512
        artwork.height = 704
        const ctx = artwork.getContext('2d')!
        ctx.fillStyle = '#17231b'
        ctx.fillRect(0, 0, 512, 704)
        ctx.fillStyle = '#a3ff62'
        ctx.fillRect(0, 0, 512, 110)
        ctx.fillStyle = '#10180e'
        ctx.font = 'bold 42px sans-serif'
        ctx.fillText('fanndev.', 35, 73)
        ctx.fillStyle = '#b3c4b5'
        ctx.font = '18px monospace'
        ctx.fillText('CREATIVE DEVELOPER', 35, 155)
        ctx.strokeStyle = '#a3ff6230'
        ctx.lineWidth = 2
        for (let x = 35; x < 480; x += 34) {
          ctx.beginPath()
          ctx.moveTo(x, 198)
          ctx.lineTo(x, 410)
          ctx.stroke()
        }
        ctx.fillStyle = '#eff3e9'
        ctx.font = 'bold 46px sans-serif'
        ctx.fillText('MOHAMAD IRFAN', 35, 477)
        ctx.font = '21px sans-serif'
        ctx.fillStyle = '#b3c4b5'
        ctx.fillText('WEB DEVELOPER', 35, 520)
        ctx.fillStyle = '#a3ff62'
        for (let x = 35; x < 330; x += 9) ctx.fillRect(x, 574, (x % 3) + 2, 55)
        ctx.font = '16px monospace'
        ctx.fillText('ID / FANN-001', 35, 669)
        ctx.fillText('NTB, ID', 365, 669)
        const texture = new T.CanvasTexture(artwork)
        const portrait = new Image()
        portrait.onload = () => {
          if (disposed) return
          ctx.save()
          ctx.beginPath()
          ctx.roundRect(145, 181, 222, 249, 12)
          ctx.clip()
          ctx.fillStyle = '#304734'
          ctx.fillRect(145, 181, 222, 249)
          ctx.drawImage(portrait, 120, 170, 272, 272)
          ctx.restore()
          ctx.strokeStyle = '#a3ff6266'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.roundRect(145, 181, 222, 249, 12)
          ctx.stroke()
          texture.needsUpdate = true
        }
        portrait.src = profile.photo
        texture.colorSpace = T.SRGBColorSpace
        texture.anisotropy = Math.min(
          4,
          renderer.capabilities.getMaxAnisotropy(),
        )

        const card = new T.Group()
        card.scale.setScalar(1.4)
        const bodyGeometry = new T.BoxGeometry(1.5, 2.06, 0.065)
        const side = new T.MeshStandardMaterial({
          color: 0x203a26,
          roughness: 0.48,
          metalness: 0.35,
        })
        const front = new T.MeshStandardMaterial({
          map: texture,
          roughness: 0.6,
          metalness: 0.08,
        })
        const body = new T.Mesh(bodyGeometry, [
          side,
          side,
          side,
          side,
          front,
          front,
        ])
        card.add(body)
        const clipGeometry = new T.TorusGeometry(0.1, 0.027, 8, 20)
        const clipMaterial = new T.MeshStandardMaterial({
          color: 0xc2c9bb,
          metalness: 0.8,
          roughness: 0.25,
        })
        const clip = new T.Mesh(clipGeometry, clipMaterial)
        clip.position.y = 1.11
        card.add(clip)
        scene.add(card)

        // Two flexible fabric ribbons form a lanyard loop, with a woven texture.
        const fabric = document.createElement('canvas')
        fabric.width = 128
        fabric.height = 512
        const fabricCtx = fabric.getContext('2d')!
        fabricCtx.fillStyle = '#9de36a'
        fabricCtx.fillRect(0, 0, 128, 512)
        fabricCtx.fillStyle = '#d4ffab'
        fabricCtx.fillRect(7, 0, 3, 512)
        fabricCtx.fillRect(118, 0, 3, 512)
        fabricCtx.fillStyle = '#203e2433'
        for (let y = 0; y < 512; y += 4) fabricCtx.fillRect(12, y, 104, 1)
        for (let y = 0; y < 512; y += 16) {
          fabricCtx.fillRect(3, y, 2, 8)
          fabricCtx.fillRect(123, y, 2, 8)
        }
        fabricCtx.font = '900 78px Arial, sans-serif'
        fabricCtx.textAlign = 'center'
        fabricCtx.textBaseline = 'middle'
        fabricCtx.save()
        fabricCtx.translate(64, 256)
        fabricCtx.rotate(-Math.PI / 2)
        fabricCtx.fillStyle = '#07130a'
        fabricCtx.fillText('FULLSTACK', 0, 0, 470)
        fabricCtx.restore()
        const fabricTexture = new T.CanvasTexture(fabric)
        fabricTexture.colorSpace = T.SRGBColorSpace
        fabricTexture.wrapT = T.RepeatWrapping
        fabricTexture.repeat.y = 2
        fabricTexture.anisotropy = Math.min(
          8,
          renderer.capabilities.getMaxAnisotropy(),
        )
        const ropeMaterial = new T.MeshStandardMaterial({
          map: fabricTexture,
          roughness: 0.72,
          metalness: 0.05,
          side: T.DoubleSide,
        })
        const ribbons = [-1, 1].map((side) => {
          const geometry = new T.BufferGeometry()
          const positions = new Float32Array(33 * 12)
          const uv = new Float32Array(33 * 8)
          const indices: number[] = []
          for (let i = 0; i <= 32; i++) {
            uv.set([0, i / 32, 1, i / 32, 1, i / 32, 0, i / 32], i * 8)
            if (i < 32) {
              const k = i * 4
              indices.push(
                k,
                k + 1,
                k + 4,
                k + 1,
                k + 5,
                k + 4,
                k + 2,
                k + 6,
                k + 3,
                k + 3,
                k + 6,
                k + 7,
                k,
                k + 4,
                k + 2,
                k + 2,
                k + 4,
                k + 6,
                k + 1,
                k + 3,
                k + 5,
                k + 3,
                k + 7,
                k + 5,
              )
            }
          }
          geometry.setAttribute('position', new T.BufferAttribute(positions, 3))
          geometry.setAttribute('uv', new T.BufferAttribute(uv, 2))
          geometry.setIndex(indices)
          const mesh = new T.Mesh(geometry, ropeMaterial)
          mesh.frustumCulled = false
          scene.add(mesh)
          const anchor = new T.Vector3(side * 0.3, 6.1, -0.12)
          const end = new T.Vector3(0, -2, 0)
          const nodes = createRibbonNodes(anchor, end)
          return {
            geometry,
            positions,
            side,
            anchor,
            end,
            nodes,
            initialized: false,
            curve: new T.CatmullRomCurve3(nodes.map((node) => node.position)),
          }
        })
        const tangent = new T.Vector3()
        const ribbonSide = new T.Vector3()
        const normal = new T.Vector3(0, 0, 1)
        const surfaceNormal = new T.Vector3()
        const twistAxis = new T.Vector3()
        let restY = container.clientWidth < 220 ? -4.55 : -3.6
        const state = { x: 0.22, y: motionEnabled ? 8 : restY, angle: -0.07 }
        const target = { x: 0, y: restY }
        let vx = 0,
          vy = 0,
          angularVelocity = 0,
          torsionVelocity = 0,
          dragging = false,
          visible = true,
          introDone = !motionEnabled
        let lastTime = 0
        const intro = motionEnabled
          ? gsap
              .timeline({
                delay: 0.5,
                onComplete: () => {
                  introDone = true
                  vx = 0.65
                  vy = 0.18
                },
              })
              .to(state, { y: restY - 0.28, duration: 1.05, ease: 'power2.in' })
              .to(state, {
                y: restY + 0.12,
                x: -0.12,
                duration: 0.32,
                ease: 'power2.out',
              })
              .to(state, { y: restY, duration: 0.3, ease: 'sine.inOut' })
          : null
        const raycaster = new T.Raycaster()
        const pointer = new T.Vector2()
        const world = new T.Vector3()
        const plane = new T.Plane(new T.Vector3(0, 0, 1), 0)
        const offset = new T.Vector3()
        const readPointer = (event: PointerEvent) => {
          const bounds = canvas.getBoundingClientRect()
          pointer.set(
            ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
            (-(event.clientY - bounds.top) / bounds.height) * 2 + 1,
          )
          raycaster.setFromCamera(pointer, camera)
          raycaster.ray.intersectPlane(plane, world)
        }
        const down = (event: PointerEvent) => {
          readPointer(event)
          if (!raycaster.intersectObjects(card.children).length) return
          event.preventDefault()
          intro?.kill()
          introDone = true
          dragging = true
          offset.copy(world).sub(card.position)
          target.x = state.x
          target.y = state.y
          handle.setPointerCapture(event.pointerId)
          handle.style.cursor = 'grabbing'
        }
        const move = (event: PointerEvent) => {
          readPointer(event)
          if (!dragging) {
            handle.style.cursor = raycaster.intersectObjects(card.children)
              .length
              ? 'grab'
              : 'auto'
            return
          }
          const limit = Math.max(
            0.35,
            camera.right - 0.75 * card.scale.x - 0.15,
          )
          target.x = T.MathUtils.clamp(world.x - offset.x, -limit, limit)
          target.y = T.MathUtils.clamp(
            world.y - offset.y,
            restY - 0.6,
            restY + 2,
          )
        }
        const release = () => {
          if (!dragging) return
          dragging = false
          vx = T.MathUtils.clamp(vx, -3.2, 3.2)
          vy = T.MathUtils.clamp(vy, -1.8, 1.8)
          target.x = 0
          target.y = restY
          handle.style.cursor = 'grab'
          ribbons.forEach(({ nodes, side }) =>
            nodes.forEach((node, i) => {
              if (i === 0 || i === nodes.length - 1) return
              const envelope = Math.sin((i / (nodes.length - 1)) * Math.PI)
              node.previous.x -= vx * 0.012 * envelope
              node.previous.z -= side * (Math.abs(vx) + 0.2) * 0.008 * envelope
            }),
          )
        }
        nudge.current = () => {
          intro?.kill()
          introDone = true
          vx = Math.min(2.7, camera.right * 1.3)
          vy = 0.55
        }
        handle.addEventListener('pointerdown', down)
        handle.addEventListener('pointermove', move)
        handle.addEventListener('pointerup', release)
        handle.addEventListener('pointercancel', release)
        handle.addEventListener('lostpointercapture', release)
        const hitCorners = Array.from({ length: 4 }, () => new T.Vector3())
        let viewportWidth = container.clientWidth
        let viewportHeight = container.clientHeight

        const tick = (time: number) => {
          const dt = Math.min(time - lastTime || 1 / 60, 1 / 30)
          lastTime = time
          if (!visible) return
          if (introDone && (motionEnabled || dragging)) {
            // Small integration steps keep the spring smooth at low frame rates.
            const steps = Math.ceil(dt / (1 / 120))
            const step = dt / steps
            for (let i = 0; i < steps; i++) {
              const stiffness = dragging ? 65 : 3.8
              const damping = dragging ? 16 : 1.1
              const restY = dragging ? target.y : target.y + state.x ** 2 * 0.07
              vx += ((target.x - state.x) * stiffness - vx * damping) * step
              vy +=
                ((restY - state.y) * (dragging ? 65 : 18) -
                  vy * (dragging ? 16 : 5)) *
                step
              state.x += vx * step
              state.y += vy * step
            }
          }
          card.position.set(state.x, state.y, 0)
          const angle =
            motionEnabled || dragging ? -state.x * 0.14 - vx * 0.018 : -0.08
          angularVelocity +=
            ((angle - state.angle) * 24 - angularVelocity * 6) * dt
          state.angle += angularVelocity * dt
          const yaw = motionEnabled ? state.x * 0.15 + vx * 0.07 : 0
          torsionVelocity +=
            ((yaw - card.rotation.y) * 16 - torsionVelocity * 4.8) * dt
          card.rotation.set(
            0,
            card.rotation.y + torsionVelocity * dt,
            state.angle,
          )
          card.updateMatrixWorld()
          // Only the badge captures touch; the transparent ribbon area stays scrollable.
          let minX = Infinity,
            minY = Infinity,
            maxX = -Infinity,
            maxY = -Infinity
          hitCorners.forEach((corner, i) => {
            corner
              .set(i % 2 ? 0.75 : -0.75, i < 2 ? 1.03 : -1.03, 0.033)
              .applyMatrix4(card.matrixWorld)
              .project(camera)
            const x = ((corner.x + 1) * viewportWidth) / 2
            const y = ((1 - corner.y) * viewportHeight) / 2
            minX = Math.min(minX, x)
            maxX = Math.max(maxX, x)
            minY = Math.min(minY, y)
            maxY = Math.max(maxY, y)
          })
          handle.style.transform = `translate(${minX}px, ${minY}px)`
          handle.style.width = `${maxX - minX}px`
          handle.style.height = `${maxY - minY}px`
          handle.style.visibility = 'visible'
          ribbons.forEach((ribbon) => {
            ribbon.end
              .set(ribbon.side * 0.025, 1.2, -0.015)
              .applyMatrix4(card.matrixWorld)
            const length = 6.1 - (restY + 1.2 * card.scale.y) + 0.22
            if (
              !ribbon.initialized ||
              !introDone ||
              (!motionEnabled && !dragging)
            ) {
              ribbon.nodes.forEach((node, i) => {
                const t = i / (ribbon.nodes.length - 1)
                node.position.copy(ribbon.anchor).lerp(ribbon.end, t)
                node.position.x += ribbon.side * Math.sin(t * Math.PI) * 0.2
                node.position.z -= Math.sin(t * Math.PI) * 0.12
                node.previous.copy(node.position)
              })
              ribbon.initialized = true
            } else {
              stepRibbon(ribbon.nodes, ribbon.anchor, ribbon.end, length, dt)
            }
            const points = ribbon.curve.getPoints(32)
            for (let i = 0; i <= 32; i++) {
              ribbon.curve.getTangent(i / 32, tangent)
              ribbonSide.crossVectors(tangent, normal).normalize()
              twistAxis.copy(tangent).normalize()
              const t = i / 32
              const twist =
                Math.sin(t * Math.PI) *
                (ribbon.side * 0.22 + card.rotation.y * 0.8 - vx * 0.075)
              ribbonSide.applyAxisAngle(twistAxis, twist).multiplyScalar(0.125)
              surfaceNormal
                .crossVectors(tangent, ribbonSide)
                .normalize()
                .multiplyScalar(0.009)
              const p = points[i]
              ribbon.positions.set(
                [
                  p.x - ribbonSide.x + surfaceNormal.x,
                  p.y - ribbonSide.y + surfaceNormal.y,
                  p.z - ribbonSide.z + surfaceNormal.z,
                  p.x + ribbonSide.x + surfaceNormal.x,
                  p.y + ribbonSide.y + surfaceNormal.y,
                  p.z + ribbonSide.z + surfaceNormal.z,
                  p.x - ribbonSide.x - surfaceNormal.x,
                  p.y - ribbonSide.y - surfaceNormal.y,
                  p.z - ribbonSide.z - surfaceNormal.z,
                  p.x + ribbonSide.x - surfaceNormal.x,
                  p.y + ribbonSide.y - surfaceNormal.y,
                  p.z + ribbonSide.z - surfaceNormal.z,
                ],
                i * 12,
              )
            }
            ribbon.geometry.attributes.position.needsUpdate = true
            ribbon.geometry.computeVertexNormals()
          })
          renderer.render(scene, camera)
        }
        const resize = new ResizeObserver(() => {
          const { width, height } = container.getBoundingClientRect()
          viewportWidth = width
          viewportHeight = height
          renderer.setSize(width, height)
          const halfWidth = (6 * width) / height
          restY = width < 220 ? -4.55 : -3.6
          if (!dragging) target.y = restY
          if (!motionEnabled) state.y = restY
          card.scale.setScalar(width < 220 ? 1.05 : 1.4)
          camera.left = -halfWidth
          camera.right = halfWidth
          camera.updateProjectionMatrix()
        })
        resize.observe(container)
        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
        })
        observer.observe(container)
        gsap.ticker.add(tick)
        setReady(true)
        cleanup = () => {
          nudge.current = () => {}
          intro?.kill()
          gsap.ticker.remove(tick)
          resize.disconnect()
          observer.disconnect()
          handle.style.visibility = 'hidden'
          handle.removeEventListener('pointerdown', down)
          handle.removeEventListener('pointermove', move)
          handle.removeEventListener('pointerup', release)
          handle.removeEventListener('pointercancel', release)
          handle.removeEventListener('lostpointercapture', release)
          bodyGeometry.dispose()
          clipGeometry.dispose()
          ribbons.forEach(({ geometry }) => geometry.dispose())
          fabricTexture.dispose()
          portrait.onload = null
          side.dispose()
          front.dispose()
          clipMaterial.dispose()
          ropeMaterial.dispose()
          texture.dispose()
          renderer.dispose()
          canvas.remove()
        }
      })
      .catch(() => {
        /* Keep the readable HTML fallback. */
      })
    return () => {
      disposed = true
      cleanup()
    }
  }, [motionEnabled])

  return (
    <div
      className={`hero-namecard ${ready ? 'is-ready' : ''}`}
      role="group"
      aria-label="Namecard 3D Mohamad Irfan, Web Developer"
    >
      <div className="namecard-stage" ref={host}>
        <div
          className="namecard-drag-handle"
          ref={dragHandle}
          aria-hidden="true"
        />
        {!ready && (
          <div className="namecard-fallback">
            <span>fanndev.</span>
            <img src={profile.photo} alt="" />
            <strong>
              MOHAMAD
              <br />
              IRFAN
            </strong>
            <small>WEB DEVELOPER</small>
          </div>
        )}
      </div>
      <button
        className="namecard-hint mono"
        onClick={() => nudge.current()}
        aria-label="Ayunkan namecard"
        disabled={!ready || !motionEnabled}
      >
        ↔ TARIK & AYUNKAN
      </button>
    </div>
  )
}
