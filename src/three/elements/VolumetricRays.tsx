import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface VolumetricRaysProps {
  position: [number, number, number]
  color?: string
  opacity?: number
  rotationZ?: number
  count?: number
  spread?: number
}

/**
 * Soft additive golden sunbeam shafts representing morning sunlight streaming
 * through carved stone mandapam colonnades.
 */
export function VolumetricRays({
  position,
  color = '#ffe09c',
  opacity = 0.085,
  rotationZ = -0.42,
  count = 4,
  spread = 2.6,
}: VolumetricRaysProps) {
  const groupRef = useRef<THREE.Group>(null)

  const mat = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: opacity },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float edge = sin(vUv.x * 3.14159265);
          float vert = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
          float alpha = pow(edge, 1.8) * vert * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    })
  }, [color, opacity])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const pulse = 0.88 + Math.sin(clock.elapsedTime * 0.55) * 0.12
    mat.uniforms.uOpacity.value = opacity * pulse
  })

  return (
    <group ref={groupRef} position={position} rotation={[0, 0, rotationZ]}>
      {Array.from({ length: count }).map((_, i) => {
        const offset = (i - (count - 1) / 2) * spread
        return (
          <mesh key={i} position={[offset, 0, -i * 0.45]} material={mat}>
            <planeGeometry args={[2.1 + (i % 2) * 0.5, 11]} />
          </mesh>
        )
      })}
    </group>
  )
}
