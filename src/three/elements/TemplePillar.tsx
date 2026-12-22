import { useMemo } from 'react'
import { getSandstoneTexture, getTeakWoodTexture } from '../proceduralTextures'

interface TemplePillarProps {
  position: [number, number, number]
  height?: number
  style?: 'sandstone' | 'teak'
  withFlowerWrap?: boolean
}

/**
 * Carved Dravidian architectural pillar with stepped base (adhishthana),
 * octagonal shaft, ornamental carved bands, and flared pothigai bracket capital.
 */
export function TemplePillar({
  position,
  height = 6.2,
  style = 'sandstone',
  withFlowerWrap = false,
}: TemplePillarProps) {
  const stoneTex = useMemo(() => getSandstoneTexture(1, 2), [])
  const teakTex = useMemo(() => getTeakWoodTexture(1, 2), [])
  const tex = style === 'teak' ? teakTex : stoneTex
  const baseColor = style === 'teak' ? '#58301e' : '#b28f6e'

  const shaftH = height - 1.5

  return (
    <group position={position}>
      {/* Stepped lotus base plinth */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.32, 0.92]} />
        <meshStandardMaterial map={tex} color={baseColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.22, 0.74]} />
        <meshStandardMaterial map={tex} color={baseColor} roughness={0.76} />
      </mesh>

      {/* Main carved pillar shaft */}
      <mesh position={[0, 0.52 + shaftH / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.3, shaftH, 8]} />
        <meshStandardMaterial map={tex} color={baseColor} roughness={0.72} />
      </mesh>

      {/* Mid decorative gold-trimmed bands */}
      {[0.28, 0.58, 0.82].map((f, i) => (
        <mesh key={i} position={[0, 0.52 + shaftH * f, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.14, 8]} />
          <meshStandardMaterial
            color="#c79540"
            metalness={0.55}
            roughness={0.38}
          />
        </mesh>
      ))}

      {/* Optional spiral floral wrapping for the main wedding mandapam */}
      {withFlowerWrap &&
        Array.from({ length: 18 }).map((_, i) => {
          const t = i / 17
          const angle = t * Math.PI * 6
          const y = 0.75 + t * (shaftH - 0.3)
          const isJasmine = i % 3 !== 0
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.31, y, Math.sin(angle) * 0.31]}
            >
              <dodecahedronGeometry args={[0.082, 0]} />
              <meshStandardMaterial
                color={isJasmine ? '#faf6ea' : i % 2 === 0 ? '#eb881c' : '#a81c2c'}
                roughness={0.7}
              />
            </mesh>
          )
        })}

      {/* Upper lotus cushion (kalasa / kumbha) */}
      <mesh position={[0, height - 0.85, 0]}>
        <cylinderGeometry args={[0.42, 0.25, 0.3, 12]} />
        <meshStandardMaterial map={tex} color={baseColor} roughness={0.7} />
      </mesh>

      {/* Flared Dravidian bracket capital (pothigai) */}
      <mesh position={[0, height - 0.45, 0]} castShadow>
        <boxGeometry args={[1.05, 0.28, 0.62]} />
        <meshStandardMaterial map={tex} color={baseColor} roughness={0.75} />
      </mesh>
      <mesh position={[0, height - 0.18, 0]}>
        <boxGeometry args={[0.88, 0.24, 0.88]} />
        <meshStandardMaterial color="#8c6239" roughness={0.78} />
      </mesh>
    </group>
  )
}
