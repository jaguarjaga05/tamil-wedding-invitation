import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { getGraniteTexture, getSandstoneTexture, getTeakWoodTexture } from '../proceduralTextures'
import { BananaTree } from '../elements/BananaTree'
import { BrassLamp } from '../elements/BrassLamp'
import { GarlandStrand, VerticalJasmineCurtain } from '../elements/GarlandStrand'
import { TemplePillar } from '../elements/TemplePillar'
import { TamilFigure } from '../elements/TamilFigure'

/**
 * Scene 01 — Traditional Tamil Nadu wedding reception entrance (z = 6 .. 16).
 * Features authentic geometric Kolam floor decal, carved teak doorway arch,
 * banana trees, glowing brass kuthu vilakku lamps, swaying jasmine/marigold
 * torans, and both sets of parents warmly welcoming arriving guests.
 */
export function EntranceStage3D() {
  const graniteTex = useMemo(() => getGraniteTexture(5, 4), [])
  const sandstoneTex = useMemo(() => getSandstoneTexture(2, 2), [])
  const teakTex = useMemo(() => getTeakWoodTexture(2, 2), [])
  const kolamTex = useTexture('/assets/kolam-floor.jpg')

  useMemo(() => {
    kolamTex.colorSpace = THREE.SRGBColorSpace
    kolamTex.anisotropy = 4
  }, [kolamTex])

  return (
    <group position={[0, 0, 0]}>
      {/* Courtyard polished warm granite floor */}
      <mesh position={[0, 0, 12]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 14]} />
        <meshStandardMaterial map={graniteTex} color="#a08876" roughness={0.58} metalness={0.08} />
      </mesh>

      {/* Authentic geometric Pulli/Sikku Kolam at entrance threshold */}
      <mesh position={[0, 0.014, 11.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.4, 5.4]} />
        <meshStandardMaterial
          map={kolamTex}
          transparent
          opacity={0.94}
          roughness={0.72}
        />
      </mesh>

      {/* Two broad granite entrance steps */}
      <mesh position={[0, 0.14, 7.6]} receiveShadow castShadow>
        <boxGeometry args={[10.5, 0.28, 1.8]} />
        <meshStandardMaterial map={sandstoneTex} color="#8c6d56" roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.34, 6.7]} receiveShadow castShadow>
        <boxGeometry args={[9.4, 0.14, 1.1]} />
        <meshStandardMaterial map={sandstoneTex} color="#9c7a60" roughness={0.66} />
      </mesh>

      {/* Left & Right sandstone entrance facade walls (open doorway in center) */}
      <mesh position={[-7.2, 3.2, 6.0]} receiveShadow castShadow>
        <boxGeometry args={[8.4, 6.4, 0.9]} />
        <meshStandardMaterial map={sandstoneTex} color="#a07b5c" roughness={0.78} />
      </mesh>
      <mesh position={[7.2, 3.2, 6.0]} receiveShadow castShadow>
        <boxGeometry args={[8.4, 6.4, 0.9]} />
        <meshStandardMaterial map={sandstoneTex} color="#a07b5c" roughness={0.78} />
      </mesh>

      {/* Ornate Carved Teak Doorway Lintel & Flanking Open Doors */}
      <mesh position={[0, 5.65, 6.0]} castShadow>
        <boxGeometry args={[16.2, 1.35, 1.25]} />
        <meshStandardMaterial map={teakTex} color="#4d2616" roughness={0.62} />
      </mesh>
      <mesh position={[0, 4.92, 6.28]}>
        <boxGeometry args={[7.2, 0.28, 0.65]} />
        <meshStandardMaterial color="#c9963c" metalness={0.65} roughness={0.34} />
      </mesh>
      {/* Left open carved teak double-door panel */}
      <mesh position={[-2.95, 2.55, 5.65]} rotation={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[1.35, 4.45, 0.14]} />
        <meshStandardMaterial map={teakTex} color="#472011" roughness={0.58} />
      </mesh>
      {/* Right open carved teak double-door panel */}
      <mesh position={[2.95, 2.55, 5.65]} rotation={[0, -0.45, 0]} castShadow>
        <boxGeometry args={[1.35, 4.45, 0.14]} />
        <meshStandardMaterial map={teakTex} color="#472011" roughness={0.58} />
      </mesh>

      {/* Four Grand Entrance Pillars */}
      <TemplePillar position={[-4.35, 0, 7.1]} height={6.1} style="sandstone" />
      <TemplePillar position={[4.35, 0, 7.1]} height={6.1} style="sandstone" />
      <TemplePillar position={[-7.6, 0, 7.1]} height={6.1} style="sandstone" />
      <TemplePillar position={[7.6, 0, 7.1]} height={6.1} style="sandstone" />

      {/* Traditional Entrance Roof Overhang (Eave) */}
      <mesh position={[0, 6.25, 7.35]} rotation={[0.14, 0, 0]} castShadow>
        <boxGeometry args={[20.5, 0.26, 3.2]} />
        <meshStandardMaterial map={teakTex} color="#3d1c10" roughness={0.68} />
      </mesh>
      {/* Roof crest gold kalasams */}
      {[-3.4, 0, 3.4].map((x, i) => (
        <mesh key={i} position={[x, 6.72, 6.1]}>
          <coneGeometry args={[0.18, 0.58, 12]} />
          <meshStandardMaterial color="#dfb152" metalness={0.86} roughness={0.22} />
        </mesh>
      ))}

      {/* Lush Traditional Banana Trees flanking the doorway */}
      <BananaTree position={[-3.55, 0.14, 7.75]} scale={1.18} rotationY={0.45} phase={0.2} />
      <BananaTree position={[3.55, 0.14, 7.75]} scale={1.18} rotationY={-0.45} phase={1.7} />

      {/* Gleaming Brass Kuthu Vilakku Oil Lamps */}
      <BrassLamp position={[-2.95, 0.0, 9.55]} scale={1.12} castLight lightIntensity={3.6} phase={0.1} />
      <BrassLamp position={[2.95, 0.0, 9.55]} scale={1.12} castLight lightIntensity={3.6} phase={2.1} />
      <BrassLamp position={[-5.1, 0.0, 8.2]} scale={0.95} phase={1.2} />
      <BrassLamp position={[5.1, 0.0, 8.2]} scale={0.95} phase={3.1} />

      {/* Lush Overhead Jasmine, Marigold & Rose Garland Torans */}
      <GarlandStrand start={[-4.35, 5.2, 7.42]} end={[0, 5.2, 7.42]} sag={0.92} beads={28} pattern="jasmine-marigold" phase={0.1} />
      <GarlandStrand start={[0, 5.2, 7.42]} end={[4.35, 5.2, 7.42]} sag={0.92} beads={28} pattern="jasmine-marigold" phase={1.3} />
      <GarlandStrand start={[-4.35, 4.95, 7.45]} end={[4.35, 4.95, 7.45]} sag={1.25} beads={40} pattern="jasmine-rose" radius={0.095} phase={0.7} />
      <GarlandStrand start={[-7.6, 5.1, 7.4]} end={[-4.35, 5.1, 7.4]} sag={0.75} beads={22} pattern="mango-jasmine" phase={2.2} />
      <GarlandStrand start={[4.35, 5.1, 7.4]} end={[7.6, 5.1, 7.4]} sag={0.75} beads={22} pattern="mango-jasmine" phase={2.8} />

      {/* Hanging Jasmine Curtain inside entrance lintel */}
      <VerticalJasmineCurtain center={[0, 4.85, 6.2]} width={4.8} height={1.05} strands={15} phase={0.4} />

      {/* Both Parents warmly welcoming guests outside the entrance */}
      {/* Bride's Parents (Left) */}
      <TamilFigure
        position={[-2.15, 0.0, 9.25]}
        rotationY={0.16}
        role="father"
        pose="welcome"
        phase={0.0}
      />
      <TamilFigure
        position={[-1.32, 0.0, 9.15]}
        rotationY={0.12}
        role="mother"
        pose="welcome"
        sareeColor="#7e1222"
        zariColor="#e5ba56"
        phase={0.6}
      />

      {/* Groom's Parents (Right) */}
      <TamilFigure
        position={[1.32, 0.0, 9.15]}
        rotationY={-0.12}
        role="father"
        pose="welcome"
        phase={1.1}
      />
      <TamilFigure
        position={[2.15, 0.0, 9.25]}
        rotationY={-0.16}
        role="mother"
        pose="welcome"
        sareeColor="#115c54"
        zariColor="#e3b652"
        phase={1.8}
      />
    </group>
  )
}
