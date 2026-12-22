import { Component, type ReactNode, Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { EntranceStage3D } from './stages/EntranceStage3D'
import { HallStage3D } from './stages/HallStage3D'
import { VinayagarStage3D } from './stages/VinayagarStage3D'
import { MandapamStage3D } from './stages/MandapamStage3D'
import { FlowerPetals } from './elements/FlowerPetals'
import { smoothstep } from '../utils/deviceSupport'

interface WeddingCanvasProps {
  scrollProgress: React.MutableRefObject<number>
  dpr: [number, number]
  isLowEndMobile: boolean
  onContextLost?: () => void
}

interface Keyframe {
  p: number
  pos: [number, number, number]
  look: [number, number, number]
}

const CAMERA_KEYFRAMES: Keyframe[] = [
  // Scene 01: Wide welcoming reception entrance
  { p: 0.0, pos: [0, 3.05, 19.2], look: [0, 1.95, 8.2] },
  { p: 0.12, pos: [0, 2.35, 13.6], look: [0, 1.85, 7.6] },
  // Scene 02: Gliding through carved teak entrance into hall
  { p: 0.22, pos: [0, 2.3, 6.2], look: [0, 2.05, -9.5] },
  { p: 0.31, pos: [0.35, 2.35, -1.8], look: [0, 2.2, -12.4] },
  // Scene 03: Reception details gentle hold near stage
  { p: 0.43, pos: [-1.45, 2.38, -7.2], look: [0.1, 2.15, -12.5] },
  // Transition into Scene 04: Morning Vinayagar prayer
  { p: 0.52, pos: [0.2, 2.55, -20.8], look: [0, 1.65, -30.2] },
  { p: 0.62, pos: [1.65, 2.15, -24.5], look: [-0.1, 1.5, -30.2] },
  // Scene 05: Muhurtham mandapam approach & graceful orbit around thaali moment
  { p: 0.72, pos: [0.0, 2.6, -39.5], look: [0, 1.85, -48.0] },
  { p: 0.81, pos: [2.85, 2.18, -43.5], look: [-0.35, 1.58, -48.0] },
  { p: 0.89, pos: [-2.15, 2.08, -43.9], look: [-0.25, 1.62, -48.0] },
  // Scene 05 Finale: Sweeping celebratory wide shot
  { p: 1.0, pos: [0, 3.45, -38.4], look: [0, 2.05, -48.0] },
]

function interpolateCamera(p: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
  const clamped = Math.max(0, Math.min(1, p))
  let idx = 0
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (clamped >= CAMERA_KEYFRAMES[i].p) idx = i
  }
  const a = CAMERA_KEYFRAMES[idx]
  const b = CAMERA_KEYFRAMES[Math.min(idx + 1, CAMERA_KEYFRAMES.length - 1)]
  const span = Math.max(0.0001, b.p - a.p)
  const localT = smoothstep(0, 1, (clamped - a.p) / span)

  outPos.set(
    THREE.MathUtils.lerp(a.pos[0], b.pos[0], localT),
    THREE.MathUtils.lerp(a.pos[1], b.pos[1], localT),
    THREE.MathUtils.lerp(a.pos[2], b.pos[2], localT)
  )
  outLook.set(
    THREE.MathUtils.lerp(a.look[0], b.look[0], localT),
    THREE.MathUtils.lerp(a.look[1], b.look[1], localT),
    THREE.MathUtils.lerp(a.look[2], b.look[2], localT)
  )
}

function ScrollCameraRig({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { camera, pointer, scene } = useThree()
  const smoothedProgress = useRef(0)
  const targetPos = useMemo(() => new THREE.Vector3(), [])
  const targetLook = useMemo(() => new THREE.Vector3(), [])
  const currentLook = useMemo(() => new THREE.Vector3(0, 1.95, 8.2), [])
  const ambientRef = useRef<THREE.AmbientLight>(null)
  const dirRef = useRef<THREE.DirectionalLight>(null)

  const eveningBg = useMemo(() => new THREE.Color('#230c0f'), [])
  const morningBg = useMemo(() => new THREE.Color('#47301c'), [])
  const muhurthamBg = useMemo(() => new THREE.Color('#3b1812'), [])
  const mixedBg = useMemo(() => new THREE.Color(), [])

  const eveningLight = useMemo(() => new THREE.Color('#ffcf86'), [])
  const morningLight = useMemo(() => new THREE.Color('#fff0ca'), [])
  const muhurthamLight = useMemo(() => new THREE.Color('#ffd480'), [])
  const mixedLight = useMemo(() => new THREE.Color(), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      scrollProgress.current,
      1 - Math.exp(-dt * 5.2)
    )
    const p = smoothedProgress.current

    interpolateCamera(p, targetPos, targetLook)

    // Subtle tactile parallax from mouse / touch pointer
    const px = pointer.x * 0.42
    const py = pointer.y * 0.22
    targetPos.x += px
    targetPos.y += py

    camera.position.lerp(targetPos, 1 - Math.exp(-dt * 6.5))
    currentLook.lerp(targetLook, 1 - Math.exp(-dt * 6.5))
    camera.lookAt(currentLook)

    // Atmospheric mood transition: Dusk Reception -> Morning Vinayagar -> Sunlit Muhurtham
    const toMorning = smoothstep(0.42, 0.56, p)
    const toMuhurtham = smoothstep(0.65, 0.78, p)
    mixedBg.copy(eveningBg).lerp(morningBg, toMorning).lerp(muhurthamBg, toMuhurtham)
    mixedLight.copy(eveningLight).lerp(morningLight, toMorning).lerp(muhurthamLight, toMuhurtham)

    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(mixedBg)
      scene.fog.near = THREE.MathUtils.lerp(13, 18, toMuhurtham)
      scene.fog.far = THREE.MathUtils.lerp(36, 44, toMuhurtham)
    }
    scene.background = mixedBg

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(0.62, 0.92, toMorning)
      ambientRef.current.color.copy(mixedLight)
    }
    if (dirRef.current) {
      dirRef.current.intensity = THREE.MathUtils.lerp(1.65, 2.35, toMorning)
      dirRef.current.color.copy(mixedLight)
      dirRef.current.position.set(
        THREE.MathUtils.lerp(6, 12, toMorning),
        THREE.MathUtils.lerp(11, 14, toMorning),
        camera.position.z + 8
      )
    }
  })

  return (
    <>
      <fog attach="fog" args={['#230c0f', 13, 36]} />
      <ambientLight ref={ambientRef} intensity={0.68} color="#ffcf86" />
      <hemisphereLight args={['#ffdfa4', '#381515', 0.65]} />
      <directionalLight
        ref={dirRef}
        position={[6, 11, 20]}
        intensity={1.75}
        color="#ffcf86"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
    </>
  )
}

function WeddingWorld({
  scrollProgress,
  isLowEndMobile,
}: {
  scrollProgress: React.MutableRefObject<number>
  isLowEndMobile: boolean
}) {
  return (
    <>
      <ScrollCameraRig scrollProgress={scrollProgress} />
      <Suspense fallback={null}>
        <Environment resolution={256} frames={1} environmentIntensity={0.52}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#ffe0a0"
            position={[0, 8, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[18, 12, 1]}
          />
          <Lightformer
            form="circle"
            intensity={1.9}
            color="#ffb85c"
            position={[10, 4, 6]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={8}
          />
          <Lightformer
            form="circle"
            intensity={1.4}
            color="#f5c678"
            position={[-10, 4, -4]}
            rotation={[0, Math.PI / 2, 0]}
            scale={8}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#7a242c"
            position={[0, -4, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[20, 20, 1]}
          />
        </Environment>
        <EntranceStage3D />
        <HallStage3D />
        <VinayagarStage3D />
        <MandapamStage3D />
      </Suspense>
      <FlowerPetals scrollProgress={scrollProgress} count={isLowEndMobile ? 160 : 340} />
    </>
  )
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    // Graceful fallback handles UI
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

export function WeddingCanvas({
  scrollProgress,
  dpr,
  isLowEndMobile,
  onContextLost,
}: WeddingCanvasProps) {
  return (
    <CanvasErrorBoundary fallback={<div className="h-full w-full bg-[#1b080b]" />}>
      <Canvas
        shadows={!isLowEndMobile}
        dpr={dpr}
        camera={{ fov: 44, near: 0.2, far: 95, position: [0, 3.05, 19.2] }}
        gl={{
          antialias: !isLowEndMobile,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault()
            onContextLost?.()
          })
        }}
        className="h-full w-full"
      >
        <WeddingWorld scrollProgress={scrollProgress} isLowEndMobile={isLowEndMobile} />
      </Canvas>
    </CanvasErrorBoundary>
  )
}
