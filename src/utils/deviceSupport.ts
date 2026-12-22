export interface DeviceCapabilities {
  supportsWebGL: boolean
  prefersReducedMotion: boolean
  isLowEndMobile: boolean
  dpr: [number, number]
}

export function detectDeviceCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined') {
    return {
      supportsWebGL: true,
      prefersReducedMotion: false,
      isLowEndMobile: false,
      dpr: [1, 1.5],
    }
  }

  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

  let supportsWebGL = false
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { antialias: true, powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    supportsWebGL = Boolean(gl)
  } catch {
    supportsWebGL = false
  }

  const nav = navigator as Navigator & { deviceMemory?: number }
  const cores = nav.hardwareConcurrency ?? 4
  const memory = nav.deviceMemory ?? 4
  const isSmallScreen = window.innerWidth < 768
  const isLowEndMobile = isSmallScreen && (cores <= 4 || memory <= 3)

  return {
    supportsWebGL,
    prefersReducedMotion,
    isLowEndMobile,
    dpr: isLowEndMobile ? [1, 1.25] : [1, 1.75],
  }
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value))
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

export function rangeFade(p: number, start: number, fadeIn: number, fadeOut: number, end: number): number {
  if (p < start || p > end) return 0
  if (p < fadeIn) return smoothstep(start, fadeIn, p)
  if (p > fadeOut) return 1 - smoothstep(fadeOut, end, p)
  return 1
}
