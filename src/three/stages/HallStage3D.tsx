import { useMemo } from 'react'
import {
  getCrimsonCarpetTexture,
  getGraniteTexture,
  getSandstoneTexture,
  getTeakWoodTexture,
} from '../proceduralTextures'
import { BrassLamp } from '../elements/BrassLamp'
import { GarlandStrand, VerticalJasmineCurtain } from '../elements/GarlandStrand'
import { TemplePillar } from '../elements/TemplePillar'
import { TamilFigure } from '../elements/TamilFigure'

/**
 * Scene 02 & 03 — Grand Tamil Nadu wedding reception hall interior (z = -15 .. 5).
 * Features carved Dravidian colonnade, ceremonial crimson-gold carpet aisle,
 * hanging brass chandeliers, seated guests in traditional silks, raised central
 * reception stage (medai), and the groom warmly welcomed on stage.
 */
export function HallStage3D() {
  const graniteTex = useMemo(() => getGraniteTexture(7, 9), [])
  const carpetTex = useMemo(() => getCrimsonCarpetTexture(5), [])
  const teakTex = useMemo(() => getTeakWoodTexture(3, 2), [])
  const stoneTex = useMemo(() => getSandstoneTexture(2, 2), [])

  const pillarZ = [1.8, -2.8, -7.4, -11.6]
  const guestRows = [
    { z: 0.4, x: 4.5, color: '#8a1c2d' },
    { z: 0.4, x: -4.5, color: '#1b5e55' },
    { z: -2.2, x: 4.8, color: '#b56e18' },
    { z: -2.2, x: -4.8, color: '#6b1d45' },
    { z: -4.8, x: 4.6, color: '#1e4268' },
    { z: -4.8, x: -4.6, color: '#8a1c2d' },
    { z: -7.4, x: 4.7, color: '#9c4e14' },
    { z: -7.4, x: -4.7, color: '#1c5a46' },
  ]

  return (
    <group position={[0, 0, 0]}>
      {/* Main Reception Hall Granite Floor */}
      <mesh position={[0, 0, -5.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[26, 22]} />
        <meshStandardMaterial map={graniteTex} color="#8c715e" roughness={0.56} metalness={0.08} />
      </mesh>

      {/* Ceremonial Crimson & Gold Zari Runner Carpet down the center aisle */}
      <mesh position={[0, 0.015, -2.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[3.4, 17.5]} />
        <meshStandardMaterial map={carpetTex} roughness={0.82} />
      </mesh>

      {/* Soaring dark teak ceiling & decorative side walls */}
      <mesh position={[0, 6.7, -5.5]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[24, 22]} />
        <meshStandardMaterial map={teakTex} color="#33170d" roughness={0.78} />
      </mesh>
      <mesh position={[-9.5, 3.35, -5.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[22, 6.8]} />
        <meshStandardMaterial map={stoneTex} color="#6b4d37" roughness={0.84} />
      </mesh>
      <mesh position={[9.5, 3.35, -5.5]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[22, 6.8]} />
        <meshStandardMaterial map={stoneTex} color="#6b4d37" roughness={0.84} />
      </mesh>

      {/* Colonnade of Carved Dravidian Pillars with overhead jasmine swags */}
      {pillarZ.map((z, idx) => (
        <group key={z}>
          <TemplePillar position={[-5.4, 0, z]} height={6.6} style="teak" />
          <TemplePillar position={[5.4, 0, z]} height={6.6} style="teak" />
          <GarlandStrand
            start={[-5.4, 5.6, z]}
            end={[5.4, 5.6, z]}
            sag={0.95}
            beads={34}
            pattern={idx % 2 === 0 ? 'jasmine-rose' : 'jasmine-marigold'}
            radius={0.088}
            phase={idx * 0.9}
          />
          {/* Overhead teak beam */}
          <mesh position={[0, 6.45, z]}>
            <boxGeometry args={[12.4, 0.34, 0.42]} />
            <meshStandardMaterial map={teakTex} color="#3f1e10" roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Glowing Tiered Traditional Brass Chandeliers */}
      {[0.2, -5.2, -10.2].map((z, i) => (
        <group key={i} position={[0, 5.2, z]}>
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.5, 6]} />
            <meshStandardMaterial color="#c9953c" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.75, 0.06, 10, 24]} />
            <meshStandardMaterial color="#d8a848" metalness={0.86} roughness={0.24} />
          </mesh>
          {[0, 1.05, 2.1, 3.14, 4.19, 5.24].map((a, k) => (
            <mesh key={k} position={[Math.cos(a) * 0.75, 0.14, Math.sin(a) * 0.75]}>
              <sphereGeometry args={[0.075, 8, 8]} />
              <meshBasicMaterial color="#ffe4a0" />
            </mesh>
          ))}
          <pointLight color="#ffca74" intensity={2.6} distance={13} decay={1.6} />
        </group>
      ))}

      {/* Aisle brass floor lamps */}
      <BrassLamp position={[-2.15, 0, 1.2]} scale={0.78} phase={0.5} />
      <BrassLamp position={[2.15, 0, 1.2]} scale={0.78} phase={1.5} />
      <BrassLamp position={[-2.15, 0, -4.6]} scale={0.78} phase={2.5} />
      <BrassLamp position={[2.15, 0, -4.6]} scale={0.78} phase={3.2} />

      {/* Traditional Guests in Rich Silks seated along both sides */}
      {guestRows.map((g, idx) => (
        <TamilFigure
          key={idx}
          position={[g.x, 0, g.z]}
          rotationY={g.x > 0 ? -1.35 : 1.35}
          role={idx % 2 === 0 ? 'mother' : 'father'}
          pose="seatedGuest"
          sareeColor={g.color}
          scale={0.94}
          phase={idx * 0.7}
        />
      ))}

      {/* Grand Raised Reception Stage (Medai) at center back */}
      <group position={[0, 0, -12.4]}>
        {/* Stage platform & steps */}
        <mesh position={[0, 0.42, 0]} receiveShadow castShadow>
          <boxGeometry args={[9.2, 0.84, 4.6]} />
          <meshStandardMaterial map={teakTex} color="#4e2314" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.85, 0]} receiveShadow>
          <boxGeometry args={[9.2, 0.05, 4.6]} />
          <meshStandardMaterial color="#6e101c" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.22, 2.55]} receiveShadow>
          <boxGeometry args={[3.4, 0.44, 0.65]} />
          <meshStandardMaterial map={teakTex} color="#582917" roughness={0.66} />
        </mesh>

        {/* Maroon Silk Stage Backdrop Curtain */}
        <mesh position={[0, 3.3, -1.95]} receiveShadow>
          <planeGeometry args={[8.8, 5.1]} />
          <meshStandardMaterial color="#580e19" roughness={0.88} />
        </mesh>

        {/* Carved Temple Stage Arch Frame */}
        <TemplePillar position={[-3.9, 0.84, -1.35]} height={5.0} style="teak" withFlowerWrap />
        <TemplePillar position={[3.9, 0.84, -1.35]} height={5.0} style="teak" withFlowerWrap />
        <mesh position={[0, 5.7, -1.35]}>
          <boxGeometry args={[8.9, 0.52, 0.55]} />
          <meshStandardMaterial color="#c9953c" metalness={0.7} roughness={0.32} />
        </mesh>

        {/* Cascading Jasmine & Rose Floral Backdrop Curtain */}
        <VerticalJasmineCurtain
          center={[0, 5.45, -1.25]}
          width={6.8}
          height={2.35}
          strands={21}
          accentColor="#c92434"
          phase={0.8}
        />
        <GarlandStrand
          start={[-3.9, 5.35, -1.05]}
          end={[3.9, 5.35, -1.05]}
          sag={0.95}
          beads={34}
          pattern="jasmine-marigold"
          phase={1.1}
        />

        {/* Classic Carved Gold & Ivory Reception Settee behind Groom */}
        <group position={[0, 0.88, -0.55]}>
          <mesh position={[0, 0.34, 0]} castShadow>
            <boxGeometry args={[2.1, 0.24, 0.78]} />
            <meshStandardMaterial color="#e8dbc0" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0.8, -0.32]} castShadow>
            <boxGeometry args={[2.1, 0.78, 0.14]} />
            <meshStandardMaterial color="#d8aa4a" metalness={0.68} roughness={0.32} />
          </mesh>
        </group>

        {/* Flanking Tall Stage Brass Lamps */}
        <BrassLamp position={[-2.95, 0.86, 1.35]} scale={1.1} castLight lightIntensity={3.8} phase={0.4} />
        <BrassLamp position={[2.95, 0.86, 1.35]} scale={1.1} castLight lightIntensity={3.8} phase={1.9} />

        {/* The Groom warmly welcomed on the central stage */}
        <TamilFigure
          position={[0, 0.86, 0.6]}
          rotationY={0}
          role="groom"
          pose="welcome"
          withGarland
          scale={1.08}
          phase={0.2}
        />
      </group>
    </group>
  )
}
