import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getTeakWoodTexture } from '../proceduralTextures'

interface VinayagarIdolProps {
  position: [number, number, number]
}

/**
 * Reverent, artistically sculpted antique temple-brass Lord Vinayagar (Ganesha)
 * seated on a carved teakwood peedam inside an ornate arched prabhavali halo,
 * adorned with fresh garlands and authentic Tamil morning pooja offerings.
 */
export function VinayagarIdol({ position }: VinayagarIdolProps) {
  const incenseRef = useRef<THREE.Points>(null)
  const teakTex = useMemo(() => getTeakWoodTexture(1, 1), [])

  const { smokeGeo, smokeSpeeds } = useMemo(() => {
    const count = 34
    const pos = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.25
      pos[i * 3 + 1] = Math.random() * 2.2
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.25
      speeds[i] = 0.2 + Math.random() * 0.22
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return { smokeGeo: g, smokeSpeeds: speeds }
  }, [])

  // Graceful curved trunk tube
  const trunkGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.56, 0.26),
      new THREE.Vector3(0, 1.38, 0.44),
      new THREE.Vector3(0.05, 1.18, 0.42),
      new THREE.Vector3(0.16, 1.12, 0.34),
      new THREE.Vector3(0.2, 1.2, 0.38),
    ])
    return new THREE.TubeGeometry(curve, 16, 0.068, 10, false)
  }, [])

  // Sacred garland curve draped over Vinayagar
  const garlandGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.26, 1.48, 0.12),
      new THREE.Vector3(-0.34, 1.16, 0.32),
      new THREE.Vector3(0, 0.96, 0.46),
      new THREE.Vector3(0.34, 1.16, 0.32),
      new THREE.Vector3(0.26, 1.48, 0.12),
    ])
    return new THREE.TubeGeometry(curve, 24, 0.058, 8, false)
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (incenseRef.current) {
      const attr = incenseRef.current.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) + smokeSpeeds[i] * 0.012
        const x = Math.sin(t * 0.9 + y * 1.8 + i) * (0.08 + y * 0.12)
        const z = Math.cos(t * 0.7 + y * 1.4 + i) * (0.06 + y * 0.08)
        if (y > 2.4) y = 0.05
        attr.setXYZ(i, x, y, z)
      }
      attr.needsUpdate = true
    }
  })

  const brassMat = (
    <meshStandardMaterial
      color="#cf9b3c"
      metalness={0.86}
      roughness={0.26}
      emissive="#3b1f04"
      emissiveIntensity={0.2}
    />
  )

  return (
    <group position={position}>
      {/* Carved Teakwood Peedam Altar */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.48, 1.45]} />
        <meshStandardMaterial map={teakTex} color="#4e2615" roughness={0.68} />
      </mesh>
      <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.09, 1.62]} />
        <meshStandardMaterial color="#c9953c" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Ornate Arched Prabhavali Halo behind Vinayagar */}
      <group position={[0, 0.55, -0.34]}>
        <mesh position={[0, 1.28, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[1.18, 0.09, 14, 48, Math.PI]} />
          {brassMat}
        </mesh>
        {/* Left & Right arch pillars */}
        <mesh position={[-1.18, 0.64, 0]}>
          <cylinderGeometry args={[0.075, 0.095, 1.28, 12]} />
          {brassMat}
        </mesh>
        <mesh position={[1.18, 0.64, 0]}>
          <cylinderGeometry args={[0.075, 0.095, 1.28, 12]} />
          {brassMat}
        </mesh>
        {/* Top Kirtimukha / Kalasam crown on arch */}
        <mesh position={[0, 2.52, 0]}>
          <coneGeometry args={[0.14, 0.34, 10]} />
          {brassMat}
        </mesh>
        {/* Radiant brass halo discs */}
        <mesh position={[0, 1.28, -0.05]}>
          <circleGeometry args={[1.06, 36]} />
          <meshStandardMaterial
            color="#5c151c"
            roughness={0.55}
            metalness={0.35}
            emissive="#2d090d"
            emissiveIntensity={0.35}
          />
        </mesh>
        {/* Outer marigold arch beads */}
        {Array.from({ length: 19 }).map((_, i) => {
          const a = (i / 18) * Math.PI
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.18, 1.28 + Math.sin(a) * 1.18, 0.1]}
            >
              <dodecahedronGeometry args={[0.085, 0]} />
              <meshStandardMaterial
                color={i % 3 === 0 ? '#faf6ea' : i % 3 === 1 ? '#eb881c' : '#a81c2c'}
                roughness={0.72}
              />
            </mesh>
          )
        })}
      </group>

      {/* Sculpted Antique Brass Lord Vinayagar (Ganesha) */}
      <group position={[0, 0.56, 0.02]} scale={1.08}>
        {/* Stepped lotus pedestal (padmasana) */}
        <mesh position={[0, 0.11, 0]}>
          <cylinderGeometry args={[0.56, 0.64, 0.22, 18]} />
          {brassMat}
        </mesh>
        {/* Seated legs crossed gracefully */}
        <mesh position={[0, 0.34, 0.08]} scale={[1.15, 0.52, 0.85]}>
          <sphereGeometry args={[0.45, 20, 16]} />
          {brassMat}
        </mesh>
        {/* Torso / abdomen */}
        <mesh position={[0, 0.82, 0.04]} scale={[1.05, 1.02, 0.9]}>
          <sphereGeometry args={[0.46, 22, 18]} />
          {brassMat}
        </mesh>
        {/* Shoulders & upper arms */}
        <mesh position={[-0.44, 1.14, 0]} rotation={[0, 0, 0.45]}>
          <capsuleGeometry args={[0.11, 0.34, 6, 10]} />
          {brassMat}
        </mesh>
        <mesh position={[0.44, 1.14, 0]} rotation={[0, 0, -0.45]}>
          <capsuleGeometry args={[0.11, 0.34, 6, 10]} />
          {brassMat}
        </mesh>
        {/* Rear blessing arms */}
        <mesh position={[-0.58, 1.42, -0.06]} rotation={[0.1, 0, 0.85]}>
          <capsuleGeometry args={[0.08, 0.32, 6, 10]} />
          {brassMat}
        </mesh>
        <mesh position={[0.58, 1.42, -0.06]} rotation={[0.1, 0, -0.85]}>
          <capsuleGeometry args={[0.08, 0.32, 6, 10]} />
          {brassMat}
        </mesh>
        {/* Sacred head */}
        <mesh position={[0, 1.62, 0.04]}>
          <sphereGeometry args={[0.28, 20, 18]} />
          {brassMat}
        </mesh>
        {/* Iconic sculpted ears */}
        <mesh position={[-0.36, 1.64, -0.04]} rotation={[0, 0.32, 0.15]} scale={[0.92, 1.12, 0.25]}>
          <sphereGeometry args={[0.22, 16, 14]} />
          {brassMat}
        </mesh>
        <mesh position={[0.36, 1.64, -0.04]} rotation={[0, -0.32, -0.15]} scale={[0.92, 1.12, 0.25]}>
          <sphereGeometry args={[0.22, 16, 14]} />
          {brassMat}
        </mesh>
        {/* Graceful curved trunk */}
        <mesh geometry={trunkGeo}>{brassMat}</mesh>
        {/* Stepped golden temple crown (kireetam) */}
        <mesh position={[0, 1.98, 0.03]}>
          <coneGeometry args={[0.18, 0.42, 14]} />
          <meshStandardMaterial color="#e5b953" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.84, 0.03]}>
          <cylinderGeometry args={[0.21, 0.22, 0.1, 16]} />
          <meshStandardMaterial color="#e5b953" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Sacred jasmine & rose garland over chest */}
        <mesh geometry={garlandGeo}>
          <meshStandardMaterial color="#f5ebd2" roughness={0.72} />
        </mesh>
        {/* Marigold & crimson accents along garland */}
        <mesh position={[0, 0.94, 0.48]}>
          <sphereGeometry args={[0.075, 10, 10]} />
          <meshStandardMaterial color="#c41e32" roughness={0.68} />
        </mesh>
        <mesh position={[-0.22, 1.07, 0.4]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color="#eb881c" roughness={0.68} />
        </mesh>
        <mesh position={[0.22, 1.07, 0.4]}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial color="#eb881c" roughness={0.68} />
        </mesh>
        {/* Vibhuti sacred horizontal mark */}
        <mesh position={[0, 1.72, 0.305]}>
          <boxGeometry args={[0.14, 0.03, 0.02]} />
          <meshBasicMaterial color="#fbf4e4" />
        </mesh>
        <mesh position={[0, 1.72, 0.318]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#b91c1c" />
        </mesh>
      </group>

      {/* Traditional Banana Leaf Offerings on Floor in Front of Altar */}
      <group position={[0, 0.02, 1.38]}>
        {/* Fresh green banana leaf mat */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[2.1, 1.05]} />
          <meshStandardMaterial color="#3c7c2c" roughness={0.55} />
        </mesh>
        {/* Brass Kalasam pot with coconut & mango leaves */}
        <group position={[-0.65, 0.14, 0.02]}>
          <mesh>
            <sphereGeometry args={[0.15, 14, 12]} />
            {brassMat}
          </mesh>
          <mesh position={[0, 0.21, 0]}>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshStandardMaterial color="#6e4422" roughness={0.85} />
          </mesh>
        </group>
        {/* Whole coconut with turmeric & kumkum */}
        <mesh position={[-0.18, 0.1, 0.08]} rotation={[0.2, 0.4, 1.2]}>
          <capsuleGeometry args={[0.08, 0.09, 6, 10]} />
          <meshStandardMaterial color="#754925" roughness={0.86} />
        </mesh>
        {/* Yellow banana bunch */}
        {[-0.08, 0, 0.08, 0.16].map((dx, i) => (
          <mesh
            key={i}
            position={[0.45 + dx, 0.07, 0.04 + (i % 2) * 0.04]}
            rotation={[0.2, 0.2, 1.15]}
          >
            <capsuleGeometry args={[0.032, 0.16, 4, 8]} />
            <meshStandardMaterial color="#e8b824" roughness={0.58} />
          </mesh>
        ))}
        {/* Brass Uruli bowl with floating flowers */}
        <group position={[0.05, 0.07, -0.25]}>
          <mesh>
            <cylinderGeometry args={[0.3, 0.21, 0.14, 18]} />
            {brassMat}
          </mesh>
          {[0, 1.2, 2.5, 3.8, 5.1].map((a, i) => (
            <mesh key={i} position={[Math.cos(a) * 0.14, 0.08, Math.sin(a) * 0.14]}>
              <dodecahedronGeometry args={[0.048, 0]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#f0921f' : '#faf6ea'} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Soft rising incense smoke wisps */}
      <points ref={incenseRef} geometry={smokeGeo} position={[-0.65, 0.55, 0.85]}>
        <pointsMaterial
          color="#efe6d2"
          size={0.22}
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </points>
    </group>
  )
}
