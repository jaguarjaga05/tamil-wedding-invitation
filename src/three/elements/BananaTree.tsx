import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getBananaLeafTexture } from '../proceduralTextures'

interface BananaTreeProps {
  position: [number, number, number]
  scale?: number
  rotationY?: number
  phase?: number
}

/**
 * Traditional Tamil wedding banana tree (Vazha Maram) with arching veined
 * leaves swaying gently, hanging green banana cluster, and maroon flower bud.
 */
export function BananaTree({ position, scale = 1, rotationY = 0, phase = 0 }: BananaTreeProps) {
  const crownRef = useRef<THREE.Group>(null)
  const leafTexture = useMemo(() => getBananaLeafTexture(), [])

  const leafGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(0.66, 2.35, 6, 16)
    const pos = geom.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i) + 1.175 // shift origin to stem base (0..2.35)
      const t = y / 2.35
      // Natural tapered leaf silhouette
      const widthScale = Math.sin(Math.pow(t, 0.65) * Math.PI) * 1.15
      const archedZ = Math.pow(t, 1.85) * 0.92
      const droopY = y - Math.pow(t, 2.35) * 0.85
      // V-crease down center rib
      const vCup = Math.abs(x) * 0.16 * (1 - t * 0.5)
      pos.setXYZ(i, x * widthScale, droopY, archedZ + vCup)
    }
    geom.computeVertexNormals()
    return geom
  }, [])

  const leafSpecs = useMemo(() => {
    return [
      { angle: 0.0, tilt: 0.58, scale: 1.05 },
      { angle: 0.85, tilt: 0.42, scale: 0.98 },
      { angle: 1.65, tilt: 0.65, scale: 1.08 },
      { angle: 2.55, tilt: 0.5, scale: 0.96 },
      { angle: 3.35, tilt: 0.62, scale: 1.06 },
      { angle: 4.18, tilt: 0.45, scale: 0.94 },
      { angle: 5.02, tilt: 0.68, scale: 1.02 },
      { angle: 5.75, tilt: 0.34, scale: 0.84 },
    ]
  }, [])

  useFrame(({ clock }) => {
    if (!crownRef.current) return
    const t = clock.elapsedTime + phase
    crownRef.current.rotation.z = Math.sin(t * 0.9) * 0.025
    crownRef.current.rotation.x = Math.cos(t * 0.72) * 0.018
  })

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Pseudostem trunk */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.105, 0.155, 2.7, 14]} />
        <meshStandardMaterial color="#588034" roughness={0.78} />
      </mesh>

      {/* Tied traditional mango/turmeric rope band */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.142, 0.145, 0.12, 14]} />
        <meshStandardMaterial color="#d4a038" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.75, 0]}>
        <cylinderGeometry args={[0.125, 0.128, 0.1, 14]} />
        <meshStandardMaterial color="#d4a038" roughness={0.85} />
      </mesh>

      {/* Crown of gently swaying arched leaves */}
      <group ref={crownRef} position={[0, 2.58, 0]}>
        {leafSpecs.map((spec, idx) => (
          <group key={idx} rotation={[0, spec.angle, 0]} scale={spec.scale}>
            <mesh
              geometry={leafGeometry}
              rotation={[spec.tilt, 0, 0]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                map={leafTexture}
                side={THREE.DoubleSide}
                roughness={0.55}
                metalness={0.04}
              />
            </mesh>
          </group>
        ))}

        {/* Hanging auspicious banana stalk & maroon vazhaipoo bud */}
        <group position={[0.24, -0.35, 0.12]} rotation={[0.2, 0.1, -0.25]}>
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.025, 0.022, 0.45, 8]} />
            <meshStandardMaterial color="#4e732c" roughness={0.8} />
          </mesh>
          {/* Green banana clusters */}
          {[-0.14, -0.26].map((yy, row) => (
            <group key={row} position={[0, yy, 0]}>
              {[0, 0.7, 1.4, 2.1, 2.8, 3.5, 4.2, 4.9].map((ang, k) => (
                <mesh
                  key={k}
                  position={[Math.cos(ang) * 0.08, 0, Math.sin(ang) * 0.08]}
                  rotation={[Math.sin(ang) * 0.4, 0, -Math.cos(ang) * 0.4]}
                >
                  <capsuleGeometry args={[0.022, 0.1, 4, 8]} />
                  <meshStandardMaterial color="#7da834" roughness={0.58} />
                </mesh>
              ))}
            </group>
          ))}
          {/* Maroon lotus-shaped vazhaipoo bud */}
          <mesh position={[0, -0.49, 0]}>
            <coneGeometry args={[0.068, 0.22, 10]} />
            <meshStandardMaterial color="#6e1a28" roughness={0.62} />
          </mesh>
        </group>
      </group>
    </group>
  )
}
