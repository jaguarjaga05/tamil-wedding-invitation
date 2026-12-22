import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getSoftGlowTexture } from '../proceduralTextures'

interface SacredFireProps {
  position: [number, number, number]
  intensity?: number
}

/**
 * Stepped traditional brass & brick Homa Kundam with animated sacred Agni flames
 * and rising glowing embers.
 */
export function SacredFire({ position, intensity = 1 }: SacredFireProps) {
  const flamesRef = useRef<THREE.Group>(null)
  const embersRef = useRef<THREE.Points>(null)
  const lightRef = useRef<THREE.PointLight>(null)

  const glowTexture = useMemo(() => getSoftGlowTexture(), [])

  const { emberGeo, emberSpeeds } = useMemo(() => {
    const count = 28
    const pos = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.42
      pos[i * 3 + 1] = Math.random() * 1.4
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.42
      speeds[i] = 0.4 + Math.random() * 0.55
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return { emberGeo: geo, emberSpeeds: speeds }
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (flamesRef.current) {
      flamesRef.current.children.forEach((child, i) => {
        const s =
          (0.86 + Math.sin(t * (7 + i * 1.7) + i) * 0.18 + Math.cos(t * 13 + i * 2) * 0.1) *
          intensity
        child.scale.set(0.9 + s * 0.12, Math.max(0.4, s), 0.9 + s * 0.12)
        child.rotation.z = Math.sin(t * 4.5 + i * 1.3) * 0.12
      })
    }

    if (lightRef.current) {
      lightRef.current.intensity =
        (3.8 + Math.sin(t * 9.5) * 0.65 + Math.cos(t * 15.2) * 0.35) * intensity
    }

    if (embersRef.current) {
      const attr = embersRef.current.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) + emberSpeeds[i] * 0.014
        let x = attr.getX(i) + Math.sin(t * 2.2 + i) * 0.0025
        let z = attr.getZ(i) + Math.cos(t * 1.9 + i * 1.4) * 0.0025
        if (y > 1.75) {
          y = 0.15
          x = (Math.random() - 0.5) * 0.36
          z = (Math.random() - 0.5) * 0.36
        }
        attr.setXYZ(i, x, y, z)
      }
      attr.needsUpdate = true
    }
  })

  return (
    <group position={position}>
      {/* Stepped brass & terracotta Homa Kundam */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.16, 1.18]} />
        <meshStandardMaterial color="#8f4a24" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.12, 0.92]} />
        <meshStandardMaterial color="#c9953c" metalness={0.78} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.1, 0.74]} />
        <meshStandardMaterial color="#6e2c14" roughness={0.75} />
      </mesh>

      {/* Samidha wooden sticks */}
      {[-0.3, 0.2, 0.8, -0.9].map((rot, idx) => (
        <mesh key={idx} position={[0, 0.39, 0]} rotation={[0.14, rot, 0.12]}>
          <cylinderGeometry args={[0.025, 0.028, 0.52, 6]} />
          <meshStandardMaterial color="#2a160c" roughness={0.92} />
        </mesh>
      ))}

      {/* Corner mango leaf & marigold accents */}
      {[
        [-0.44, 0.29, -0.44],
        [0.44, 0.29, -0.44],
        [-0.44, 0.29, 0.44],
        [0.44, 0.29, 0.44],
      ].map((pt, i) => (
        <mesh key={i} position={pt as [number, number, number]}>
          <dodecahedronGeometry args={[0.06, 0]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#eb881c' : '#a91c28'} roughness={0.7} />
        </mesh>
      ))}

      {/* Layered sacred Agni flame cones */}
      <group ref={flamesRef} position={[0, 0.38, 0]}>
        <mesh position={[0, 0.28, 0]}>
          <coneGeometry args={[0.19, 0.58, 12]} />
          <meshBasicMaterial color="#ff7a14" transparent opacity={0.86} />
        </mesh>
        <mesh position={[0.05, 0.21, 0.04]} rotation={[0.1, 0.3, -0.1]}>
          <coneGeometry args={[0.13, 0.42, 10]} />
          <meshBasicMaterial color="#ffb02e" transparent opacity={0.92} />
        </mesh>
        <mesh position={[-0.06, 0.18, -0.04]} rotation={[-0.1, 0.2, 0.12]}>
          <coneGeometry args={[0.12, 0.38, 10]} />
          <meshBasicMaterial color="#ffbe47" transparent opacity={0.9} />
        </mesh>
        <mesh position={[0, 0.14, 0]}>
          <coneGeometry args={[0.09, 0.28, 10]} />
          <meshBasicMaterial color="#fff3b8" />
        </mesh>
      </group>

      {/* Additive glow halo */}
      <sprite position={[0, 0.72, 0]} scale={[2.2, 1.9, 1]}>
        <spriteMaterial
          map={glowTexture}
          transparent
          opacity={0.55 * intensity}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>

      {/* Rising golden embers */}
      <points ref={embersRef} geometry={emberGeo} position={[0, 0.35, 0]}>
        <pointsMaterial
          color="#ffd27d"
          size={0.075}
          transparent
          opacity={0.88}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <pointLight
        ref={lightRef}
        position={[0, 0.95, 0]}
        color="#ff9933"
        intensity={4.2}
        distance={11}
        decay={1.6}
      />
    </group>
  )
}
