import { globeRows } from '../data/globeRows'

const rad = Math.PI / 180
const radius = 174
const pitch = 21 * rad
const sinPitch = Math.sin(pitch)
const cosPitch = Math.cos(pitch)
const fullTurn = Math.PI * 2

function point(latitude: number, longitude: number) {
  const parallel = Math.cos(latitude * rad)
  return {
    x: parallel * Math.sin(longitude * rad),
    y: Math.sin(latitude * rad),
    z: parallel * Math.cos(longitude * rad),
  }
}

// Prepare one sphere. The grid and land use exactly the same projection.
const land = globeRows.flatMap(([latitude, count, ...runs]) => {
  const samples = []
  for (let i = 0; i < runs.length; i += 2) {
    for (let j = runs[i]; j < runs[i + 1]; j++) {
      samples.push(point(latitude, (j + 0.5) * 360 / count - 180))
    }
  }
  return samples
})
const grid = [
  ...Array.from({ length: 12 }, (_, i) =>
    Array.from({ length: 91 }, (_, j) => point(j * 2 - 90, i * 30))),
  ...Array.from({ length: 7 }, (_, i) =>
    Array.from({ length: 181 }, (_, j) => point(i * 22.5 - 67.5, j * 2))),
]

function star(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.beginPath()
  ctx.moveTo(size, 0)
  for (let i = 0; i < 4; i++) {
    ctx.quadraticCurveTo(0, 0, 0, size)
    ctx.rotate(Math.PI / 2)
  }
  ctx.fill()
  ctx.restore()
}

export function paintGlobe(ctx: CanvasRenderingContext2D, longitude: number, dark: boolean) {
  const { width, height } = ctx.canvas
  ctx.setTransform(width / 640, 0, 0, height / 440, 0, 0)
  ctx.clearRect(0, 0, 640, 440)
  ctx.translate(320, 207)
  const accent = dark ? '#91bcff' : '#104de5'
  const cos = Math.cos(longitude)
  const sin = Math.sin(longitude)

  function project(p: ReturnType<typeof point>) {
    const z = p.z * cos + p.x * sin
    return {
      x: (p.x * cos - p.z * sin) * radius,
      y: (z * sinPitch - p.y * cosPitch) * radius,
      depth: z * cosPitch + p.y * sinPitch,
    }
  }

  ctx.save()
  ctx.translate(0, 199)
  ctx.scale(1, 0.085)
  const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 155)
  shadow.addColorStop(0, dark ? '#4581ff77' : '#0c34894d')
  shadow.addColorStop(1, '#1445aa00')
  ctx.fillStyle = shadow
  ctx.fillRect(-155, -155, 310, 310)
  ctx.restore()

  ctx.fillStyle = accent
  star(ctx, -218, -96, 15)
  star(ctx, -196, -116, 5)
  star(ctx, 188, -152, 10)
  star(ctx, 224, 78, 17)

  // A single inclined orbit passes behind the horizon and then across the face.
  const ring = new Path2D()
  ring.ellipse(0, 0, 292, 68, -0.36, 0, fullTurn)
  ctx.strokeStyle = accent
  ctx.lineWidth = 1.55
  ctx.stroke(ring)

  ctx.save()
  ctx.beginPath()
  ctx.arc(0, 0, radius, 0, fullTurn)
  const ocean = ctx.createRadialGradient(-84, -112, 2, -49, -65, 251)
  ocean.addColorStop(0, '#488bff')
  ocean.addColorStop(0.44, '#1259ef')
  ocean.addColorStop(0.75, '#0736b3')
  ocean.addColorStop(1, '#031545')
  ctx.fillStyle = ocean
  ctx.fill()
  ctx.clip()

  ctx.save()
  ctx.rotate(0.19)
  ctx.strokeStyle = '#d6f0ff45'
  ctx.lineWidth = 0.8
  ctx.beginPath()
  for (const line of grid) {
    let visible = false
    for (const sample of line) {
      const p = project(sample)
      if (p.depth > 0) {
        if (visible) ctx.lineTo(p.x, p.y)
        else ctx.moveTo(p.x, p.y)
      }
      visible = p.depth > 0
    }
  }
  ctx.stroke()

  ctx.fillStyle = '#f6fbff'
  ctx.beginPath()
  for (const sample of land) {
    const p = project(sample)
    if (p.depth <= 0) continue
    const size = 2.24 * Math.sqrt(p.depth)
    ctx.moveTo(p.x + size, p.y)
    ctx.arc(p.x, p.y, size, 0, fullTurn)
  }
  ctx.fill()
  ctx.restore()

  const edge = ctx.createRadialGradient(0, 0, radius * 0.83, 0, 0, radius)
  edge.addColorStop(0, '#82caff00')
  edge.addColorStop(0.93, '#82caff33')
  edge.addColorStop(1, '#b9e6ffbb')
  ctx.fillStyle = edge
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2)

  ctx.beginPath()
  ctx.ellipse(0, 0, 292, 68, -0.36, 0, Math.PI)
  ctx.strokeStyle = '#0832aa77'
  ctx.lineWidth = 5
  ctx.stroke()
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 2
  ctx.stroke()
  ctx.restore()

  ctx.rotate(-0.36)
  ctx.beginPath()
  ctx.arc(292 * Math.cos(0.68), 68 * Math.sin(0.68), 6, 0, fullTurn)
  ctx.fillStyle = accent
  ctx.fill()
  ctx.lineWidth = 2
  ctx.strokeStyle = dark ? '#10131b' : '#fffaf2'
  ctx.stroke()
}
