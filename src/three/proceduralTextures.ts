import * as THREE from 'three'

const textureCache = new Map<string, THREE.CanvasTexture>()

function makeCanvas(width = 512, height = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  return [canvas, ctx]
}

function finalizeTexture(
  key: string,
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.anisotropy = 4
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace
  }
  tex.needsUpdate = true
  textureCache.set(key, tex)
  return tex
}

/**
 * Rich dark South Indian granite tile texture for mandapam floors
 */
export function getGraniteTexture(repeatX = 6, repeatY = 10): THREE.CanvasTexture {
  const key = `granite-${repeatX}-${repeatY}`
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = '#2d201c'
  ctx.fillRect(0, 0, 512, 512)

  // Subtle mineral speckles
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    const r = Math.random() * 2.1 + 0.4
    const shade = Math.random()
    ctx.fillStyle =
      shade > 0.65
        ? 'rgba(138, 108, 86, 0.22)'
        : shade > 0.3
          ? 'rgba(72, 50, 42, 0.35)'
          : 'rgba(18, 10, 9, 0.32)'
    ctx.fillRect(x, y, r, r)
  }

  // Subtle slab grout lines
  ctx.strokeStyle = 'rgba(12, 6, 6, 0.55)'
  ctx.lineWidth = 3
  ctx.strokeRect(1.5, 1.5, 253, 253)
  ctx.strokeRect(256.5, 1.5, 254, 253)
  ctx.strokeRect(1.5, 256.5, 253, 254)
  ctx.strokeRect(256.5, 256.5, 254, 254)

  // Warm sheen highlights along edges
  ctx.strokeStyle = 'rgba(202, 160, 102, 0.09)'
  ctx.lineWidth = 1
  ctx.strokeRect(4, 4, 248, 248)
  ctx.strokeRect(259, 259, 249, 249)

  return finalizeTexture(key, canvas, repeatX, repeatY, true)
}

/**
 * Carved warm teak wood texture for mandapam doors, beams, and pedestals
 */
export function getTeakWoodTexture(repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  const key = `teak-${repeatX}-${repeatY}`
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  const grad = ctx.createLinearGradient(0, 0, 512, 0)
  grad.addColorStop(0, '#3a1d11')
  grad.addColorStop(0.5, '#4b2516')
  grad.addColorStop(1, '#31170d')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 512)

  // Wood grain lines
  for (let i = 0; i < 160; i++) {
    const x = (i / 160) * 512
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(22, 9, 4, 0.42)' : 'rgba(122, 72, 42, 0.22)'
    ctx.lineWidth = Math.random() * 2.4 + 0.6
    ctx.beginPath()
    ctx.moveTo(x, 0)
    for (let y = 0; y <= 512; y += 32) {
      ctx.lineTo(x + Math.sin(y * 0.02 + i) * 5, y)
    }
    ctx.stroke()
  }

  return finalizeTexture(key, canvas, repeatX, repeatY, true)
}

/**
 * Dravidian carved sandstone texture for temple-style pillars & walls
 */
export function getSandstoneTexture(repeatX = 1, repeatY = 2): THREE.CanvasTexture {
  const key = `sandstone-${repeatX}-${repeatY}`
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = '#8b684a'
  ctx.fillRect(0, 0, 512, 512)

  // Warm stone variation bands
  for (let y = 0; y < 512; y += 4) {
    const alpha = Math.sin(y * 0.06) * 0.05 + 0.05
    ctx.fillStyle = `rgba(60, 38, 22, ${alpha})`
    ctx.fillRect(0, y, 512, 4)
  }

  // Carved temple lotus motif band
  ctx.strokeStyle = 'rgba(232, 198, 134, 0.25)'
  ctx.lineWidth = 2
  for (let y = 96; y < 512; y += 160) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(512, y)
    ctx.moveTo(0, y + 40)
    ctx.lineTo(512, y + 40)
    ctx.stroke()

    for (let x = 16; x < 512; x += 32) {
      ctx.beginPath()
      ctx.arc(x, y + 20, 10, 0, Math.PI * 2)
      ctx.stroke()
    }
  }

  // Fine stone grain
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(245, 224, 186, 0.09)' : 'rgba(38, 22, 12, 0.14)'
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2)
  }

  return finalizeTexture(key, canvas, repeatX, repeatY, true)
}

/**
 * Rich Kanchipuram silk saree weave texture with woven gold zari border & temple checks
 */
export function getKanchipuramSilkTexture(baseColor: string, zariColor = '#e3b857'): THREE.CanvasTexture {
  const key = `silk-${baseColor}-${zariColor}`
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = baseColor
  ctx.fillRect(0, 0, 512, 512)

  // Subtle diagonal silk sheen threads
  ctx.strokeStyle = 'rgba(255, 232, 180, 0.09)'
  ctx.lineWidth = 1
  for (let i = -512; i < 1024; i += 8) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + 512, 512)
    ctx.stroke()
  }

  // Gold zari woven diamond buttis across body
  ctx.fillStyle = zariColor
  ctx.globalAlpha = 0.52
  for (let y = 44; y < 380; y += 64) {
    for (let x = (y / 64) % 2 === 0 ? 32 : 64; x < 512; x += 64) {
      ctx.beginPath()
      ctx.moveTo(x, y - 9)
      ctx.lineTo(x + 7, y)
      ctx.lineTo(x, y + 9)
      ctx.lineTo(x - 7, y)
      ctx.closePath()
      ctx.fill()
    }
  }
  ctx.globalAlpha = 1

  // Iconic wide Kanchipuram gold zari bottom border
  const borderGrad = ctx.createLinearGradient(0, 396, 0, 512)
  borderGrad.addColorStop(0, zariColor)
  borderGrad.addColorStop(0.5, '#c7922e')
  borderGrad.addColorStop(1, zariColor)
  ctx.fillStyle = borderGrad
  ctx.fillRect(0, 412, 512, 100)

  // Temple triangle (rekku) border edge
  ctx.fillStyle = zariColor
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath()
    ctx.moveTo(x, 412)
    ctx.lineTo(x + 16, 384)
    ctx.lineTo(x + 32, 412)
    ctx.closePath()
    ctx.fill()
  }

  // Inner maroon/dark accent stripes inside zari border
  ctx.fillStyle = baseColor
  ctx.fillRect(0, 434, 512, 8)
  ctx.fillRect(0, 480, 512, 8)

  return finalizeTexture(key, canvas, 1, 1, true)
}

/**
 * Crisp ivory Tamil silk veshti texture with traditional golden zari border (karai)
 */
export function getVeshtiTexture(): THREE.CanvasTexture {
  const key = 'veshti-ivory-gold'
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = '#f8f2e3'
  ctx.fillRect(0, 0, 512, 512)

  // Subtle vertical linen/silk weave
  ctx.strokeStyle = 'rgba(180, 158, 122, 0.14)'
  ctx.lineWidth = 1
  for (let x = 0; x < 512; x += 6) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, 512)
    ctx.stroke()
  }

  // Rich gold zari bottom border
  ctx.fillStyle = '#dfb152'
  ctx.fillRect(0, 430, 512, 48)
  ctx.fillStyle = '#b48021'
  ctx.fillRect(0, 430, 512, 5)
  ctx.fillRect(0, 473, 512, 5)
  ctx.fillStyle = '#8b1c24'
  ctx.fillRect(0, 452, 512, 4)

  // Thin vertical side border accent
  ctx.fillStyle = '#dfb152'
  ctx.fillRect(0, 0, 18, 512)

  return finalizeTexture(key, canvas, 1, 1, true)
}

/**
 * Ceremonial deep crimson reception runner carpet with gold zari woven trim
 */
export function getCrimsonCarpetTexture(repeatY = 4): THREE.CanvasTexture {
  const key = `carpet-${repeatY}`
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = '#6c101b'
  ctx.fillRect(0, 0, 512, 512)

  // Woven velvety noise
  for (let i = 0; i < 4500; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(130, 26, 38, 0.28)' : 'rgba(54, 6, 12, 0.35)'
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 3, 2)
  }

  // Gold zari side borders
  ctx.fillStyle = '#deb154'
  ctx.fillRect(18, 0, 16, 512)
  ctx.fillRect(478, 0, 16, 512)
  ctx.fillStyle = '#9f7024'
  ctx.fillRect(42, 0, 5, 512)
  ctx.fillRect(465, 0, 5, 512)

  // Center auspicious lotus diamond repeat
  ctx.strokeStyle = 'rgba(222, 177, 84, 0.4)'
  ctx.lineWidth = 3
  for (let y = 128; y < 512; y += 256) {
    ctx.beginPath()
    ctx.moveTo(256, y - 48)
    ctx.lineTo(304, y)
    ctx.lineTo(256, y + 48)
    ctx.lineTo(208, y)
    ctx.closePath()
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(256, y, 16, 0, Math.PI * 2)
    ctx.stroke()
  }

  return finalizeTexture(key, canvas, 1, repeatY, true)
}

/**
 * Veined fresh green banana leaf texture
 */
export function getBananaLeafTexture(): THREE.CanvasTexture {
  const key = 'banana-leaf'
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(256, 512)
  const grad = ctx.createLinearGradient(0, 0, 256, 0)
  grad.addColorStop(0, '#2a5f24')
  grad.addColorStop(0.46, '#3e8431')
  grad.addColorStop(0.5, '#6fa549')
  grad.addColorStop(0.54, '#3e8431')
  grad.addColorStop(1, '#265720')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 512)

  // Lateral veins
  ctx.strokeStyle = 'rgba(130, 186, 86, 0.45)'
  ctx.lineWidth = 1.6
  for (let y = 0; y < 512; y += 10) {
    ctx.beginPath()
    ctx.moveTo(128, y)
    ctx.quadraticCurveTo(64, y - 4, 0, y - 16)
    ctx.moveTo(128, y)
    ctx.quadraticCurveTo(192, y - 4, 256, y - 16)
    ctx.stroke()
  }

  return finalizeTexture(key, canvas, 1, 1, true)
}

/**
 * Soft radial glow sprite texture for incense wisps, bokeh dust, and candle halos
 */
export function getSoftGlowTexture(): THREE.CanvasTexture {
  const key = 'soft-glow'
  if (textureCache.has(key)) return textureCache.get(key)!

  const [canvas, ctx] = makeCanvas(128, 128)
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64)
  grad.addColorStop(0, 'rgba(255, 240, 192, 1)')
  grad.addColorStop(0.35, 'rgba(255, 198, 92, 0.55)')
  grad.addColorStop(0.7, 'rgba(230, 130, 32, 0.14)')
  grad.addColorStop(1, 'rgba(230, 130, 32, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)

  return finalizeTexture(key, canvas, 1, 1, true)
}
