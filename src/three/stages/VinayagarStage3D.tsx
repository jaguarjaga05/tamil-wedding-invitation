import { useMemo } from 'react'
import { getGraniteTexture, getSandstoneTexture, getTeakWoodTexture } from '../proceduralTextures'
import { BrassLamp } from '../elements/BrassLamp'
import { GarlandStrand, VerticalJasmineCurtain } from '../elements/GarlandStrand'
import { TemplePillar } from '../elements/TemplePillar'
import { VinayagarIdol } from '../elements/VinayagarIdol'
import { TamilFigure } from '../elements/TamilFigure'
import { VolumetricRays } from '../elements/VolumetricRays'

/**
 * Scene 04 — Serene morning Vinayagar prayer (Pillaiyar Pooja) environment (z = -20 .. -34).
 * Bathed in soft golden sunrise volumetric beams with sculpted brass Vinayagar idol,
 * banana leaf pooja offerings, glowing lamps, incense smoke, and respectful family prayer.
 */
export function VinayagarStage3D() {
  const graniteTex = useMemo(() => getGraniteTexture(5, 5), [])
  const stoneTex = useMemo(() => getSandstoneTexture(2, 2), [])
  const teakTex = useMemo(() => getTeakWoodTexture(2, 2), [])

  return (
    <group position={[0, 0, -28]}>
      {/* Warm sunlit sandstone sanctum floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 18]} />
        <meshStandardMaterial map={graniteTex} color="#b59777" roughness={0.6} metalness={0.06} />
      </mesh>

      {/* Sanctum warm ivory-sandstone back wall */}
      <mesh position={[0, 3.5, -4.6]} receiveShadow>
        <planeGeometry args={[20, 7.2]} />
        <meshStandardMaterial map={stoneTex} color="#b08e68" roughness={0.82} />
      </mesh>

      {/* Soft morning carved roof beams */}
      <mesh position={[0, 6.45, -1.2]}>
        <boxGeometry args={[18, 0.34, 0.5]} />
        <meshStandardMaterial map={teakTex} color="#4d2c1b" roughness={0.75} />
      </mesh>

      {/* Four framing carved sandstone pillars */}
      <TemplePillar position={[-4.8, 0, -2.8]} height={6.5} style="sandstone" />
      <TemplePillar position={[4.8, 0, -2.8]} height={6.5} style="sandstone" />
      <TemplePillar position={[-5.4, 0, 2.2]} height={6.5} style="sandstone" />
      <TemplePillar position={[5.4, 0, 2.2]} height={6.5} style="sandstone" />

      {/* Traditional morning flower torans & jasmine curtain */}
      <GarlandStrand start={[-4.8, 5.2, -2.6]} end={[4.8, 5.2, -2.6]} sag={0.9} beads={34} pattern="mango-jasmine" phase={0.3} />
      <VerticalJasmineCurtain center={[0, 5.2, -2.9]} width={5.2} height={1.3} strands={15} accentColor="#eb881c" phase={1.4} />

      {/* Diagonal soft golden morning sunlight rays */}
      <VolumetricRays position={[2.2, 4.1, -1.8]} color="#ffe6a8" opacity={0.11} rotationZ={0.48} count={4} spread={2.4} />

      {/* Sculpted antique brass Lord Vinayagar altar & offerings */}
      <VinayagarIdol position={[0, 0, -2.2]} />

      {/* Flanking gleaming Brass Kuthu Vilakku oil lamps */}
      <BrassLamp position={[-2.15, 0, -1.3]} scale={1.06} castLight lightIntensity={3.2} phase={0.6} />
      <BrassLamp position={[2.15, 0, -1.3]} scale={1.06} castLight lightIntensity={3.2} phase={2.2} />

      {/* Bride, Groom & Elders participating respectfully in the morning prayer */}
      {/* Bride (ivory & gold morning Kanchipuram saree) */}
      <TamilFigure
        position={[-1.45, 0, 0.85]}
        rotationY={-2.55}
        role="bride"
        pose="pray"
        sareeColor="#f3e6c8"
        zariColor="#d8a238"
        phase={0.1}
      />
      {/* Groom (white silk veshti & angavastram) */}
      <TamilFigure
        position={[-0.65, 0, 1.35]}
        rotationY={-2.85}
        role="groom"
        pose="pray"
        phase={0.9}
      />
      {/* Elders on left & right */}
      <TamilFigure
        position={[-2.55, 0, 0.45]}
        rotationY={-2.25}
        role="mother"
        pose="pray"
        sareeColor="#7e1a28"
        phase={1.4}
      />
      <TamilFigure
        position={[1.35, 0, 0.95]}
        rotationY={2.58}
        role="father"
        pose="pray"
        phase={1.9}
      />
      <TamilFigure
        position={[2.25, 0, 0.42]}
        rotationY={2.28}
        role="mother"
        pose="pray"
        sareeColor="#a85e16"
        phase={2.5}
      />
    </group>
  )
}
