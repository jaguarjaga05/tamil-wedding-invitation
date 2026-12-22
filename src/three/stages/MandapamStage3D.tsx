import { useMemo } from 'react'
import { getGraniteTexture, getTeakWoodTexture } from '../proceduralTextures'
import { BananaTree } from '../elements/BananaTree'
import { BrassLamp } from '../elements/BrassLamp'
import { GarlandStrand, VerticalJasmineCurtain } from '../elements/GarlandStrand'
import { SacredFire } from '../elements/SacredFire'
import { TamilFigure } from '../elements/TamilFigure'
import { TemplePillar } from '../elements/TemplePillar'
import { VolumetricRays } from '../elements/VolumetricRays'

/**
 * Scene 05 — Grand traditional Tamil Hindu wedding mandapam / Muhurtham (z = -48).
 * Features 4 flower-wrapped carved teak pillars, dense hanging jasmine curtains,
 * banana trees, glowing sacred Agni (Homa Kundam), seated bride in crimson-gold
 * Kanchipuram saree, groom tying the sacred yellow thaali cord, priest beside
 * the fire, and parents/relatives joyfully showering petals in golden light.
 */
export function MandapamStage3D() {
  const graniteTex = useMemo(() => getGraniteTexture(6, 6), [])
  const teakTex = useMemo(() => getTeakWoodTexture(2, 2), [])

  return (
    <group position={[0, 0, -48]}>
      {/* Grand wedding hall floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 22]} />
        <meshStandardMaterial map={graniteTex} color="#9e7f63" roughness={0.55} metalness={0.08} />
      </mesh>

      {/* Warm celebratory backdrop colonnade wall */}
      <mesh position={[0, 3.6, -7.8]} receiveShadow>
        <planeGeometry args={[26, 7.6]} />
        <meshStandardMaterial color="#581a1b" roughness={0.88} />
      </mesh>

      {/* Celebratory Golden Sunbeams across the Mandapam */}
      <VolumetricRays position={[-2.6, 4.6, -2.5]} color="#ffdfa0" opacity={0.1} rotationZ={-0.38} count={4} spread={2.8} />
      <VolumetricRays position={[2.6, 4.6, -2.5]} color="#ffe6b2" opacity={0.09} rotationZ={0.38} count={3} spread={2.4} />

      {/* Raised Traditional Carved Wooden Mandapam Platform */}
      <mesh position={[0, 0.24, 0]} receiveShadow castShadow>
        <boxGeometry args={[6.8, 0.48, 5.8]} />
        <meshStandardMaterial map={teakTex} color="#582816" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.49, 0]} receiveShadow>
        <boxGeometry args={[6.6, 0.04, 5.6]} />
        <meshStandardMaterial color="#7d1624" roughness={0.82} />
      </mesh>

      {/* Four Grand Flower-Wrapped Mandapam Corner Pillars */}
      <TemplePillar position={[-2.9, 0.48, 2.3]} height={4.9} style="teak" withFlowerWrap />
      <TemplePillar position={[2.9, 0.48, 2.3]} height={4.9} style="teak" withFlowerWrap />
      <TemplePillar position={[-2.9, 0.48, -2.3]} height={4.9} style="teak" withFlowerWrap />
      <TemplePillar position={[2.9, 0.48, -2.3]} height={4.9} style="teak" withFlowerWrap />

      {/* Ornate Carved Mandapam Canopy Beams & Roof */}
      <mesh position={[0, 5.45, 0]} castShadow>
        <boxGeometry args={[7.1, 0.36, 6.1]} />
        <meshStandardMaterial map={teakTex} color="#451f10" roughness={0.66} />
      </mesh>
      <mesh position={[0, 5.26, 2.45]}>
        <boxGeometry args={[6.8, 0.22, 0.28]} />
        <meshStandardMaterial color="#dfb04e" metalness={0.78} roughness={0.28} />
      </mesh>
      {/* Top golden temple kalasam spire */}
      <mesh position={[0, 6.08, 0]}>
        <coneGeometry args={[0.38, 0.92, 14]} />
        <meshStandardMaterial color="#e5b953" metalness={0.88} roughness={0.2} />
      </mesh>

      {/* Dense Hanging Jasmine Curtains & Marigold Swags on all sides */}
      <VerticalJasmineCurtain center={[0, 5.2, 2.3]} width={5.2} height={1.45} strands={19} accentColor="#b91c2b" phase={0.2} />
      <VerticalJasmineCurtain center={[0, 5.2, -2.2]} width={5.4} height={2.45} strands={21} accentColor="#eb881c" phase={1.1} />
      <GarlandStrand start={[-2.9, 4.95, 2.4]} end={[2.9, 4.95, 2.4]} sag={0.88} beads={30} pattern="jasmine-marigold" radius={0.095} phase={0.5} />
      <GarlandStrand start={[-2.9, 4.95, -2.3]} end={[-2.9, 4.95, 2.3]} sag={0.78} beads={24} pattern="jasmine-rose" radius={0.088} phase={1.6} />
      <GarlandStrand start={[2.9, 4.95, -2.3]} end={[2.9, 4.95, 2.3]} sag={0.78} beads={24} pattern="jasmine-rose" radius={0.088} phase={2.1} />

      {/* Traditional Banana Trees flanking the Mandapam */}
      <BananaTree position={[-4.05, 0, 2.45]} scale={1.16} rotationY={0.35} phase={0.4} />
      <BananaTree position={[4.05, 0, 2.45]} scale={1.16} rotationY={-0.35} phase={1.8} />

      {/* Gleaming Brass Kuthu Vilakku Lamps surrounding the Mandapam */}
      <BrassLamp position={[-2.25, 0.48, 1.85]} scale={1.08} castLight lightIntensity={3.6} phase={0.2} />
      <BrassLamp position={[2.25, 0.48, 1.85]} scale={1.08} castLight lightIntensity={3.6} phase={1.4} />
      <BrassLamp position={[-2.25, 0.48, -1.65]} scale={0.95} phase={2.6} />
      <BrassLamp position={[2.25, 0.48, -1.65]} scale={0.95} phase={0.9} />

      {/* Sacred Wedding Fire (Homa Kundam / Agni) */}
      <SacredFire position={[0.45, 0.48, 1.15]} intensity={1.15} />

      {/* Sacred Traditional Muhurtham Moment */}
      {/* Bride seated gracefully in crimson-and-gold Kanchipuram silk saree */}
      <TamilFigure
        position={[-0.55, 0.48, 0.15]}
        rotationY={0.25}
        role="bride"
        pose="brideSeated"
        sareeColor="#8a1020"
        zariColor="#f0c45c"
        withGarland
        scale={1.04}
        phase={0.1}
      />

      {/* Groom standing tenderly behind bride tying the sacred yellow thaali cord */}
      <TamilFigure
        position={[-0.5, 0.48, -0.45]}
        rotationY={0.18}
        role="groom"
        pose="thaali"
        withGarland
        scale={1.08}
        phase={0.5}
      />

      {/* Traditional Tamil Priest seated beside the sacred Agni fire */}
      <TamilFigure
        position={[1.45, 0.48, 0.55]}
        rotationY={-1.1}
        role="priest"
        pose="priest"
        scale={1.0}
        phase={1.1}
      />

      {/* Joyous Parents & Relatives showering flower petals around the mandapam */}
      <TamilFigure position={[-3.55, 0, 0.4]} rotationY={1.25} role="mother" pose="shower" sareeColor="#9c1a3c" phase={0.2} />
      <TamilFigure position={[-3.95, 0, -1.0]} rotationY={1.05} role="father" pose="shower" phase={0.8} />
      <TamilFigure position={[-2.9, 0, -3.1]} rotationY={0.55} role="mother" pose="shower" sareeColor="#c47e18" phase={1.5} />

      <TamilFigure position={[3.55, 0, 0.4]} rotationY={-1.25} role="mother" pose="shower" sareeColor="#115c54" phase={0.6} />
      <TamilFigure position={[3.95, 0, -1.0]} rotationY={-1.05} role="father" pose="shower" phase={1.2} />
      <TamilFigure position={[2.9, 0, -3.1]} rotationY={-0.55} role="mother" pose="shower" sareeColor="#6e1940" phase={1.9} />
    </group>
  )
}
