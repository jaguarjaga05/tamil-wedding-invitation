import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getKanchipuramSilkTexture, getVeshtiTexture } from '../proceduralTextures'

export type FigureRole = 'father' | 'mother' | 'groom' | 'bride' | 'priest' | 'guest'
export type FigurePose =
  | 'welcome'
  | 'pray'
  | 'thaali'
  | 'brideSeated'
  | 'priest'
  | 'shower'
  | 'seatedGuest'

interface TamilFigureProps {
  position: [number, number, number]
  rotationY?: number
  role: FigureRole
  pose: FigurePose
  sareeColor?: string
  zariColor?: string
  scale?: number
  withGarland?: boolean
  phase?: number
  scrollProgress?: React.MutableRefObject<number>
}

/**
 * Dignified, sculpted pure-3D Tamil Nadu traditional figurine rendered in warm
 * sandalwood/temple-bronze aesthetic (avoiding uncanny or cartoonish faces),
 * clothed in authentic textured Kanchipuram silk sarees, ivory gold-zari veshtis,
 * angavastram drapes, jasmine veni, temple jewellery, and wedding garlands.
 */
export function TamilFigure({
  position,
  rotationY = 0,
  role,
  pose,
  sareeColor = '#7d1424',
  zariColor = '#e2b34c',
  scale = 1,
  withGarland = false,
  phase = 0,
}: TamilFigureProps) {
  const rootRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)

  const isFemale = role === 'mother' || role === 'bride'
  const isSeated = pose === 'brideSeated' || pose === 'priest' || pose === 'seatedGuest'

  const lowerGarmentTex = useMemo(() => {
    if (isFemale) return getKanchipuramSilkTexture(sareeColor, zariColor)
    return getVeshtiTexture()
  }, [isFemale, sareeColor, zariColor])

  // Graceful warm carved sandalwood-bronze skin tone (respectful heirloom sculpture aesthetic)
  const skinColor = role === 'priest' ? '#9e7250' : '#a97a54'

  const garlandGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.15, 1.38, 0.04),
      new THREE.Vector3(-0.2, 1.06, 0.2),
      new THREE.Vector3(0, 0.78, 0.25),
      new THREE.Vector3(0.2, 1.06, 0.2),
      new THREE.Vector3(0.15, 1.38, 0.04),
    ])
    return new THREE.TubeGeometry(curve, 18, 0.044, 8, false)
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase

    // Subtle living breathing
    if (rootRef.current) {
      rootRef.current.position.y = position[1] + Math.sin(t * 1.45) * 0.008
    }

    if (headRef.current) {
      if (pose === 'welcome') {
        headRef.current.rotation.x = 0.08 + Math.sin(t * 0.9) * 0.045
        headRef.current.rotation.y = Math.sin(t * 0.55) * 0.05
      } else if (pose === 'pray') {
        headRef.current.rotation.x = 0.16 + Math.sin(t * 0.7) * 0.02
      } else if (pose === 'brideSeated') {
        headRef.current.rotation.x = 0.18 + Math.sin(t * 0.8) * 0.025
      } else if (pose === 'thaali') {
        headRef.current.rotation.x = 0.24 + Math.sin(t * 0.9) * 0.03
      }
    }

    if (leftArmRef.current && rightArmRef.current) {
      if (pose === 'welcome') {
        const gesture = Math.sin(t * 1.15) * 0.08
        leftArmRef.current.rotation.set(-0.92 + gesture, 0.35, -0.34)
        rightArmRef.current.rotation.set(-0.92 + gesture, -0.35, 0.34)
      } else if (pose === 'pray') {
        leftArmRef.current.rotation.set(-1.12, 0.42, -0.38)
        rightArmRef.current.rotation.set(-1.12, -0.42, 0.38)
      } else if (pose === 'thaali') {
        const tie = Math.sin(t * 1.8) * 0.07
        leftArmRef.current.rotation.set(-1.35 + tie, 0.26, -0.18)
        rightArmRef.current.rotation.set(-1.35 - tie, -0.26, 0.18)
      } else if (pose === 'shower') {
        const toss = Math.sin(t * 2.2) * 0.18
        leftArmRef.current.rotation.set(-1.95 + toss, 0.15, -0.28)
        rightArmRef.current.rotation.set(-1.95 - toss, -0.15, 0.28)
      } else if (pose === 'priest') {
        const offer = Math.sin(t * 1.6) * 0.12
        leftArmRef.current.rotation.set(-0.85, 0.25, -0.2)
        rightArmRef.current.rotation.set(-1.05 + offer, -0.18, 0.12)
      } else {
        leftArmRef.current.rotation.set(-0.35, 0.15, -0.15)
        rightArmRef.current.rotation.set(-0.35, -0.15, 0.15)
      }
    }
  })

  const seatedOffset = isSeated ? -0.34 : 0
  const torsoBaseColor = isFemale ? sareeColor : role === 'priest' ? '#9e7250' : '#f7f0e2'

  return (
    <group
      ref={rootRef}
      position={[position[0], position[1], position[2]]}
      rotation={[0, rotationY, 0]}
      scale={scale}
    >
      {/* Optional wooden manai stool for seated bride */}
      {pose === 'brideSeated' && (
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.34, 0.56]} />
          <meshStandardMaterial color="#592c18" roughness={0.62} />
        </mesh>
      )}

      {/* Lower Garment: Kanchipuram Silk Saree or Ivory Gold-Zari Veshti */}
      {isSeated ? (
        <mesh position={[0, 0.42, 0.08]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.39, 0.56, 20]} />
          <meshStandardMaterial map={lowerGarmentTex} roughness={0.56} metalness={isFemale ? 0.16 : 0.05} />
        </mesh>
      ) : (
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.21, 0.32, 0.96, 20]} />
          <meshStandardMaterial map={lowerGarmentTex} roughness={0.54} metalness={isFemale ? 0.16 : 0.05} />
        </mesh>
      )}

      {/* Upper body group */}
      <group position={[0, seatedOffset, 0]}>
        {/* Sculpted torso / silk blouse / crisp shirt */}
        <mesh position={[0, 1.15, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.18, 0.48, 16]} />
          <meshStandardMaterial color={torsoBaseColor} roughness={0.55} metalness={isFemale ? 0.18 : 0.05} />
        </mesh>

        {/* Draped Kanchipuram saree pallu (diagonal shoulder drape) */}
        {isFemale && (
          <mesh position={[-0.04, 1.17, 0.08]} rotation={[0.14, 0.25, -0.52]} castShadow>
            <boxGeometry args={[0.24, 0.58, 0.06]} />
            <meshStandardMaterial color={zariColor} metalness={0.58} roughness={0.38} />
          </mesh>
        )}

        {/* Traditional silk gold-bordered Angavastram shoulder drape for men */}
        {!isFemale && (
          <group>
            <mesh position={[-0.17, 1.14, 0.04]} rotation={[0.06, 0, 0.08]} castShadow>
              <boxGeometry args={[0.11, 0.62, 0.24]} />
              <meshStandardMaterial color="#f6efe0" roughness={0.58} />
            </mesh>
            <mesh position={[-0.17, 0.85, 0.04]} rotation={[0.06, 0, 0.08]}>
              <boxGeometry args={[0.115, 0.06, 0.245]} />
              <meshStandardMaterial color="#d8a743" metalness={0.65} roughness={0.32} />
            </mesh>
          </group>
        )}

        {/* Bride / Mother traditional gold oddiyanam (waist belt) & kasumala necklace */}
        {isFemale && (
          <>
            <mesh position={[0, 0.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.195, 0.02, 8, 22]} />
              <meshStandardMaterial color="#e5b850" metalness={0.86} roughness={0.22} />
            </mesh>
            <mesh position={[0, 1.33, 0.06]} rotation={[1.38, 0, 0]}>
              <torusGeometry args={[0.13, 0.02, 8, 18, Math.PI]} />
              <meshStandardMaterial color="#e5b850" metalness={0.88} roughness={0.2} />
            </mesh>
          </>
        )}

        {/* Sacred neck garland (maalai) for bride & groom */}
        {withGarland && (
          <group>
            <mesh geometry={garlandGeo}>
              <meshStandardMaterial color="#faf6ea" roughness={0.72} />
            </mesh>
            <mesh position={[0, 0.78, 0.27]}>
              <sphereGeometry args={[0.065, 10, 10]} />
              <meshStandardMaterial color="#b91c2b" roughness={0.66} />
            </mesh>
            <mesh position={[-0.14, 0.96, 0.23]}>
              <sphereGeometry args={[0.052, 8, 8]} />
              <meshStandardMaterial color="#b91c2b" roughness={0.66} />
            </mesh>
            <mesh position={[0.14, 0.96, 0.23]}>
              <sphereGeometry args={[0.052, 8, 8]} />
              <meshStandardMaterial color="#b91c2b" roughness={0.66} />
            </mesh>
          </group>
        )}

        {/* Sacred turmeric-dyed yellow thaali cord during Muhurtham */}
        {pose === 'thaali' && (
          <mesh position={[0, 1.24, 0.42]} rotation={[Math.PI / 2.2, 0, 0]}>
            <torusGeometry args={[0.16, 0.012, 6, 18]} />
            <meshStandardMaterial color="#f5b81d" emissive="#c28308" emissiveIntensity={0.4} roughness={0.45} />
          </mesh>
        )}

        {/* Animated Left Arm */}
        <group ref={leftArmRef} position={[-0.24, 1.33, 0]}>
          <mesh position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.055, 0.34, 6, 10]} />
            <meshStandardMaterial color={skinColor} roughness={0.58} metalness={0.12} />
          </mesh>
          {isFemale && (
            <mesh position={[0, -0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.058, 0.012, 6, 12]} />
              <meshStandardMaterial color="#e5b850" metalness={0.85} roughness={0.22} />
            </mesh>
          )}
        </group>

        {/* Animated Right Arm */}
        <group ref={rightArmRef} position={[0.24, 1.33, 0]}>
          <mesh position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.055, 0.34, 6, 10]} />
            <meshStandardMaterial color={skinColor} roughness={0.58} metalness={0.12} />
          </mesh>
          {isFemale && (
            <mesh position={[0, -0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.058, 0.012, 6, 12]} />
              <meshStandardMaterial color="#e5b850" metalness={0.85} roughness={0.22} />
            </mesh>
          )}
        </group>

        {/* Neck & Sculpted Heirloom Head */}
        <group ref={headRef} position={[0, 1.44, 0]}>
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.068, 0.082, 0.12, 12]} />
            <meshStandardMaterial color={skinColor} roughness={0.56} metalness={0.12} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <sphereGeometry args={[0.145, 20, 18]} />
            <meshStandardMaterial color={skinColor} roughness={0.54} metalness={0.14} />
          </mesh>
          {/* Classic sculpted hair silhouette */}
          <mesh position={[0, 0.25, -0.025]} scale={[1.04, 0.96, 1.05]}>
            <sphereGeometry args={[0.14, 16, 14]} />
            <meshStandardMaterial color="#1f1512" roughness={0.8} />
          </mesh>

          {/* Female braided bun & fresh white jasmine veni crescent */}
          {isFemale && (
            <group>
              <mesh position={[0, 0.16, -0.15]}>
                <sphereGeometry args={[0.09, 12, 12]} />
                <meshStandardMaterial color="#1f1512" roughness={0.82} />
              </mesh>
              <mesh position={[0, 0.17, -0.13]} rotation={[0.45, 0, 0]}>
                <torusGeometry args={[0.105, 0.032, 8, 18, Math.PI]} />
                <meshStandardMaterial color="#faf8f2" roughness={0.72} />
              </mesh>
              {/* Small auspicious kumkum pottu / bindi */}
              <mesh position={[0, 0.215, 0.138]}>
                <sphereGeometry args={[0.015, 8, 8]} />
                <meshBasicMaterial color="#b3151e" />
              </mesh>
              {/* Gold nethichutti hairline jewel for bride */}
              {role === 'bride' && (
                <mesh position={[0, 0.305, 0.12]}>
                  <sphereGeometry args={[0.02, 8, 8]} />
                  <meshStandardMaterial color="#f0c85c" metalness={0.9} roughness={0.2} />
                </mesh>
              )}
            </group>
          )}

          {/* Priest sacred vibhuti triple horizontal mark */}
          {role === 'priest' && (
            <mesh position={[0, 0.23, 0.136]}>
              <boxGeometry args={[0.1, 0.024, 0.01]} />
              <meshBasicMaterial color="#fbf4e4" />
            </mesh>
          )}
        </group>
      </group>
    </group>
  )
}
