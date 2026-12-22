import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getSoftGlowTexture } from '../proceduralTextures'

interface BrassLampProps {
  position: [number, number, number]
  scale?: number
  castLight?: boolean
  lightIntensity?: number
  phase?: number
}

/**
 * Authentic South Indian turned-brass Kuthu Vilakku (standing oil lamp)
 * with 5 flickering wicks, decorative top finial (annapakshi silhouette),
 * and soft warm point light pool.
 */
export function BrassLamp({
  position,
  scale = 1,
  castLight = false,
  lightIntensity = 2.8,
  phase = 0,
}: BrassLampProps) {
  const flamesRef = useRef<THREE.Group>(null)
  const lightRef = useRef<THREE.PointLight>(null)

  const latheGeometry = useMemo(() => {
    // Classic stepped Tamil Kuthu Vilakku profile
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.32, 0.0),
      new THREE.Vector2(0.31, 0.045),
      new THREE.Vector2(0.24, 0.08),
      new THREE.Vector2(0.18, 0.14),
      new THREE.Vector2(0.09, 0.2),
      new THREE.Vector2(0.065, 0.45),
      new THREE.Vector2(0.095, 0.56), // decorative collar
      new THREE.Vector2(0.06, 0.65),
      new THREE.Vector2(0.052, 1.05),
      new THREE.Vector2(0.09, 1.15), // upper collar
      new THREE.Vector2(0.05, 1.24),
      new THREE.Vector2(0.045, 1.48),
      new THREE.Vector2(0.18, 1.54), // oil saucer bottom
      new THREE.Vector2(0.26, 1.62), // oil saucer lip
      new THREE.Vector2(0.23, 1.64),
      new THREE.Vector2(0.11, 1.59),
      new THREE.Vector2(0.05, 1.66),
      new THREE.Vector2(0.032, 1.84), // finial stem
      new THREE.Vector2(0.062, 1.9), // peacock/kalasam finial
      new THREE.Vector2(0.026, 2.0),
      new THREE.Vector2(0.0, 2.05),
    ]
    return new THREE.LatheGeometry(pts, 28)
  }, [])

  const glowTexture = useMemo(() => getSoftGlowTexture(), [])

  const wickPositions = useMemo(() => {
    const arr: [number, number, number][] = []
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2
      arr.push([Math.cos(a) * 0.215, 1.68, Math.sin(a) * 0.215])
    }
    return arr
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase
    if (flamesRef.current) {
      flamesRef.current.children.forEach((child, idx) => {
        const flicker =
          1 +
          Math.sin(t * 7.5 + idx * 1.9) * 0.14 +
          Math.cos(t * 13.1 + idx * 3.1) * 0.08
        child.scale.set(0.88 + flicker * 0.12, flicker, 0.88 + flicker * 0.12)
        child.rotation.z = Math.sin(t * 4.2 + idx * 1.3) * 0.08
      })
    }
    if (lightRef.current) {
      lightRef.current.intensity =
        lightIntensity * (0.92 + Math.sin(t * 6.2) * 0.08 + Math.cos(t * 11.4) * 0.04)
    }
  })

  return (
    <group position={position} scale={scale}>
      <mesh geometry={latheGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#d8a94a"
          metalness={0.86}
          roughness={0.24}
          emissive="#4a2804"
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Subtle oil base garland ring */}
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.25, 0.025, 8, 20]} />
        <meshStandardMaterial color="#e8891e" roughness={0.7} />
      </mesh>

      {/* Five glowing cotton-wick flames */}
      <group ref={flamesRef}>
        {wickPositions.map((wp, idx) => (
          <group key={idx} position={wp}>
            <mesh position={[0, 0.035, 0]}>
              <coneGeometry args={[0.024, 0.095, 8]} />
              <meshBasicMaterial color="#ffe49e" />
            </mesh>
            <mesh position={[0, 0.022, 0]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshBasicMaterial color="#ff9d2b" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Soft additive golden halo sprite */}
      <sprite position={[0, 1.72, 0]} scale={[1.15, 0.95, 1]}>
        <spriteMaterial
          map={glowTexture}
          transparent
          opacity={0.72}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>

      {castLight && (
        <pointLight
          ref={lightRef}
          position={[0, 1.82, 0]}
          color="#ffbe63"
          intensity={lightIntensity}
          distance={9}
          decay={1.8}
        />
      )}
    </group>
  )
}
