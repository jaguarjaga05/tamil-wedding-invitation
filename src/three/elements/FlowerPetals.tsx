import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface FlowerPetalsProps {
  scrollProgress: React.MutableRefObject<number>
  count?: number
}

interface PetalData {
  baseX: number
  y: number
  baseZ: number
  speed: number
  rotSpeedX: number
  rotSpeedY: number
  rotSpeedZ: number
  swayFreq: number
  swayAmp: number
  phase: number
  scale: number
  zone: 'all' | 'muhurtham'
}

/**
 * High-performance InstancedMesh of curved 3D crimson rose, ivory jasmine,
 * and saffron marigold petals drifting throughout the journey and bursting
 * into a slow-motion celebratory shower during Scene 05 (Muhurtham).
 */
export function FlowerPetals({ scrollProgress, count = 340 }: FlowerPetalsProps) {
  const instRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const petalGeom = useMemo(() => {
    const geom = new THREE.PlaneGeometry(0.11, 0.145, 2, 2)
    const pos = geom.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      // Gentle cup curve so petals look natural in 3D tumbling light
      const z = (x * x * 1.4 + y * y * 0.9) * 1.8
      pos.setZ(i, z)
    }
    geom.computeVertexNormals()
    return geom
  }, [])

  const petals = useMemo<PetalData[]>(() => {
    const list: PetalData[] = []
    for (let i = 0; i < count; i++) {
      const isMuhurthamBurst = i >= Math.floor(count * 0.38)
      list.push({
        baseX: isMuhurthamBurst
          ? (Math.random() - 0.5) * 9.5
          : (Math.random() - 0.5) * 18,
        y: Math.random() * 10 - 1,
        baseZ: isMuhurthamBurst
          ? -38 - Math.random() * 15 // Concentrated over Muhurtham mandapam
          : 18 - Math.random() * 76,
        speed: isMuhurthamBurst ? 0.38 + Math.random() * 0.48 : 0.25 + Math.random() * 0.35,
        rotSpeedX: (Math.random() - 0.5) * 2.1,
        rotSpeedY: (Math.random() - 0.5) * 2.3,
        rotSpeedZ: (Math.random() - 0.5) * 1.9,
        swayFreq: 0.7 + Math.random() * 1.2,
        swayAmp: 0.28 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        scale: isMuhurthamBurst ? 0.85 + Math.random() * 0.95 : 0.7 + Math.random() * 0.65,
        zone: isMuhurthamBurst ? 'muhurtham' : 'all',
      })
    }
    return list
  }, [count])

  useEffect(() => {
    if (!instRef.current) return
    const palette = [
      '#c41e32', // deep crimson rose
      '#e23a4c', // bright rose petal
      '#f2921d', // saffron marigold
      '#f8b62e', // turmeric gold marigold
      '#faf6ea', // white jasmine (malli)
      '#faf6ea', // jasmine
    ]
    const c = new THREE.Color()
    for (let i = 0; i < count; i++) {
      c.set(palette[i % palette.length])
      instRef.current.setColorAt(i, c)
    }
    if (instRef.current.instanceColor) instRef.current.instanceColor.needsUpdate = true
  }, [count])

  useFrame(({ clock }, delta) => {
    if (!instRef.current) return
    const t = clock.elapsedTime
    const p = scrollProgress.current
    const dt = Math.min(delta, 0.05)

    // Slow-motion celebratory feel during Muhurtham (p between 0.68 and 1.0)
    const showerActive = Math.max(0, Math.min(1, (p - 0.64) / 0.14))
    const speedFactor = showerActive > 0.2 ? 0.72 : 1.0

    for (let i = 0; i < count; i++) {
      const petal = petals[i]
      petal.y -= petal.speed * dt * speedFactor
      if (petal.y < -0.4) {
        petal.y = petal.zone === 'muhurtham' ? 6.8 + Math.random() * 2.5 : 8.5 + Math.random() * 2.0
      }

      const x = petal.baseX + Math.sin(t * petal.swayFreq + petal.phase) * petal.swayAmp
      const z = petal.baseZ + Math.cos(t * petal.swayFreq * 0.8 + petal.phase) * petal.swayAmp * 0.6
      const visScale = petal.zone === 'muhurtham' ? petal.scale * (0.2 + showerActive * 0.95) : petal.scale

      dummy.position.set(x, petal.y, z)
      dummy.rotation.set(
        t * petal.rotSpeedX + petal.phase,
        t * petal.rotSpeedY,
        t * petal.rotSpeedZ
      )
      dummy.scale.setScalar(visScale)
      dummy.updateMatrix()
      instRef.current.setMatrixAt(i, dummy.matrix)
    }
    instRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={instRef} args={[petalGeom, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial
        side={THREE.DoubleSide}
        roughness={0.58}
        metalness={0.04}
      />
    </instancedMesh>
  )
}
