import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface GarlandStrandProps {
  start: [number, number, number]
  end: [number, number, number]
  sag?: number
  beads?: number
  pattern?: 'jasmine-marigold' | 'jasmine-rose' | 'mango-jasmine'
  radius?: number
  phase?: number
}

const PALETTES = {
  'jasmine-marigold': ['#faf6ea', '#faf6ea', '#eb881c', '#f5b027', '#faf6ea'],
  'jasmine-rose': ['#faf6ea', '#faf6ea', '#a81829', '#c92a39', '#faf6ea'],
  'mango-jasmine': ['#faf6ea', '#3f7d2e', '#f4be36', '#faf6ea', '#eb881c'],
}

/**
 * Instanced 3D floral garland swag (Thoranam) with subtle breeze sway.
 */
export function GarlandStrand({
  start,
  end,
  sag = 0.72,
  beads = 28,
  pattern = 'jasmine-marigold',
  radius = 0.088,
  phase = 0,
}: GarlandStrandProps) {
  const groupRef = useRef<THREE.Group>(null)
  const instRef = useRef<THREE.InstancedMesh>(null)

  const curve = useMemo(() => {
    const p0 = new THREE.Vector3(...start)
    const p2 = new THREE.Vector3(...end)
    const mid = new THREE.Vector3().addVectors(p0, p2).multiplyScalar(0.5)
    mid.y -= sag
    return new THREE.QuadraticBezierCurve3(p0, mid, p2)
  }, [start, end, sag])

  const geom = useMemo(() => new THREE.DodecahedronGeometry(radius, 1), [radius])
  const palette = PALETTES[pattern]

  useEffect(() => {
    if (!instRef.current) return
    const dummy = new THREE.Object3D()
    const color = new THREE.Color()
    for (let i = 0; i < beads; i++) {
      const t = i / (beads - 1)
      const pt = curve.getPoint(t)
      dummy.position.copy(pt)
      const s = 0.85 + Math.sin(t * Math.PI) * 0.3
      dummy.scale.setScalar(s)
      dummy.rotation.set(i * 0.7, i * 1.1, 0)
      dummy.updateMatrix()
      instRef.current.setMatrixAt(i, dummy.matrix)
      color.set(palette[i % palette.length])
      instRef.current.setColorAt(i, color)
    }
    instRef.current.instanceMatrix.needsUpdate = true
    if (instRef.current.instanceColor) instRef.current.instanceColor.needsUpdate = true
  }, [beads, curve, palette])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.elapsedTime + phase
    groupRef.current.rotation.z = Math.sin(t * 0.95) * 0.008
    groupRef.current.position.x = Math.sin(t * 0.8) * 0.015
  })

  return (
    <group ref={groupRef}>
      <instancedMesh ref={instRef} args={[geom, undefined, beads]}>
        <meshStandardMaterial roughness={0.72} metalness={0.02} />
      </instancedMesh>
    </group>
  )
}

interface VerticalJasmineCurtainProps {
  center: [number, number, number]
  width: number
  height: number
  strands?: number
  accentColor?: string
  phase?: number
}

/**
 * Hanging curtain of fresh white jasmine (malli) flower strings with crimson rose tips.
 */
export function VerticalJasmineCurtain({
  center,
  width,
  height,
  strands = 11,
  accentColor = '#b01e2b',
  phase = 0,
}: VerticalJasmineCurtainProps) {
  const groupRef = useRef<THREE.Group>(null)
  const instRef = useRef<THREE.InstancedMesh>(null)
  const beadsPerStrand = 10
  const total = strands * beadsPerStrand

  const geom = useMemo(() => new THREE.SphereGeometry(0.055, 7, 7), [])

  useEffect(() => {
    if (!instRef.current) return
    const dummy = new THREE.Object3D()
    const color = new THREE.Color()
    let idx = 0
    for (let s = 0; s < strands; s++) {
      const u = strands === 1 ? 0.5 : s / (strands - 1)
      const x = (u - 0.5) * width
      const lenScale = 0.78 + Math.cos((u - 0.5) * Math.PI * 1.4) * 0.22
      const strandH = height * lenScale
      for (let b = 0; b < beadsPerStrand; b++) {
        const v = b / (beadsPerStrand - 1)
        dummy.position.set(x, -v * strandH, 0)
        const isTip = b === beadsPerStrand - 1
        dummy.scale.set(isTip ? 1.45 : 0.95, isTip ? 1.6 : 1.1, isTip ? 1.45 : 0.95)
        dummy.updateMatrix()
        instRef.current.setMatrixAt(idx, dummy.matrix)
        color.set(isTip ? accentColor : b % 3 === 1 ? '#f5eedc' : '#faf8f2')
        instRef.current.setColorAt(idx, color)
        idx++
      }
    }
    instRef.current.instanceMatrix.needsUpdate = true
    if (instRef.current.instanceColor) instRef.current.instanceColor.needsUpdate = true
  }, [strands, width, height, accentColor])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    groupRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.8 + phase) * 0.028
  })

  return (
    <group ref={groupRef} position={center}>
      <instancedMesh ref={instRef} args={[geom, undefined, total]}>
        <meshStandardMaterial roughness={0.68} />
      </instancedMesh>
    </group>
  )
}
