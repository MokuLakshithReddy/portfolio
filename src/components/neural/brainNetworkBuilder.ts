import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { BRAIN_REGIONS, type BrainRegionId } from '../../data/brainRegions'
import { REGION_INDEX } from './brainShaders'

export interface BrainNodePoint {
  x: number
  y: number
  z: number
  regionId: BrainRegionId
  regionIdx: number
  warmth: number
  isSynapse: boolean
}

export interface SignalPathTracker {
  waypoints: number[]
  hopIndex: number
  t: number
  speed: number
  delay: number
  regionIdx: number
  warmth: number
}

export interface ProjectedBrainBlueprint {
  nodes: BrainNodePoint[]
  edges: [number, number][]
  outlineSample: { x: number; y: number; z: number; curvature: number; warmth: number }[]
}

export interface BuiltNeuralBrain {
  rootGroup: THREE.Group
  shellGroup: THREE.Group
  pathwayLines: THREE.LineSegments
  neuronPoints: THREE.Points
  synapsePoints: THREE.Points
  signalPoints: THREE.Points
  orbitalGroup: THREE.Group
  ambientGroup: THREE.Group
  regionProxies: THREE.Mesh[]
  synapseNodes: BrainNodePoint[]
  synapseFlashArray: Float32Array
  synapseFlashAttr: THREE.BufferAttribute
  signalTrackers: SignalPathTracker[]
  signalPositions: Float32Array
  signalPosAttr: THREE.BufferAttribute
  adjacency: number[][]
  nodes: BrainNodePoint[]
  blueprint: ProjectedBrainBlueprint
}

function createMulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Classifies an anatomical local-space coordinate (normalized brain coordinates)
 * into one of the 5 interactive portfolio brain regions + warmth weight
 * for controlled violet / warm-amber accents matching the reference layout.
 */
export function classifyAnatomicalPoint(
  x: number,
  y: number,
  z: number,
  partName: string,
): { regionId: BrainRegionId; regionIdx: number; warmth: number } {
  const lowerPart = partName.toLowerCase()

  let regionId: BrainRegionId = 'build'
  if (lowerPart.includes('cerebellum') || lowerPart.includes('brainstem') || y < -0.34) {
    regionId = 'experiment'
  } else if (z < -0.22) {
    // Anterior / frontal lobe
    regionId = 'think'
  } else if (z > 0.36) {
    // Posterior parietal / occipital memory region
    regionId = 'learn'
  } else if (x > 0.04 || lowerPart.includes('right')) {
    regionId = 'create'
  } else {
    regionId = 'build'
  }

  // Regional warmth accents calibrated to our lateral-3/4 view:
  // - Superior parietal-posterior lobe -> restrained violet (~0.56)
  // - Temporal-occipital-cerebellar convergence junction -> warm amber (~0.92)
  const dViolet = Math.hypot(x + 0.34, y - 0.36, z - 0.24)
  const dVioletRight = Math.hypot(x - 0.36, y - 0.34, z - 0.18)
  const dAmber = Math.hypot(x + 0.24, y + 0.12, z - 0.44)
  const dAmberRight = Math.hypot(x - 0.24, y + 0.10, z - 0.46)

  let warmth = 0.08
  const vDist = Math.min(dViolet, dVioletRight)
  if (vDist < 0.76) {
    warmth = Math.max(warmth, 0.40 + (1 - vDist / 0.76) * 0.26)
  }
  const amberDist = Math.min(dAmber, dAmberRight)
  if (amberDist < 0.56) {
    warmth = Math.max(warmth, 0.74 + (1 - amberDist / 0.56) * 0.26)
  }

  return {
    regionId,
    regionIdx: REGION_INDEX[regionId] ?? 1,
    warmth: Math.min(1, warmth),
  }
}

let cachedGlbPromise: Promise<{
  parts: {
    name: string
    geometry: THREE.BufferGeometry
  }[]
}> | null = null

export function loadAnatomicalBrainAsset(url = '/models/human-brain.glb') {
  if (!cachedGlbPromise) {
    const loader = new GLTFLoader()
    cachedGlbPromise = loader.loadAsync(url).then((gltf) => {
      const parts: { name: string; geometry: THREE.BufferGeometry }[] = []
      gltf.scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh
          const cloneGeo = mesh.geometry.clone()
          cloneGeo.applyMatrix4(mesh.matrixWorld)
          cloneGeo.computeVertexNormals()
          parts.push({ name: mesh.name, geometry: cloneGeo })
        }
      })
      if (parts.length === 0) {
        throw new Error('Loaded human-brain.glb contains zero mesh geometries')
      }
      return { parts }
    })
  }
  return cachedGlbPromise
}

/**
 * Generates the complete 6-layer interactive neural brain geometry from the loaded anatomical GLB:
 * Layer 1: Cortical anatomical surface shell
 * Layer 2: Surface-following interconnected axon pathways
 * Layer 3: Distributed soma neurons
 * Layer 4: High-intensity synaptic nodes
 * Layer 5: Multi-hop traveling electrical action potentials
 * Layer 6: Orbital rings & subtle ambient dendrite filaments
 */
export function buildNeuralBrainFromParts(
  parts: { name: string; geometry: THREE.BufferGeometry }[],
  options: { isMobile?: boolean } = {},
): BuiltNeuralBrain {
  const isMobile = Boolean(options.isMobile)
  const rng = createMulberry32(20290418)

  const rootGroup = new THREE.Group()
  rootGroup.name = 'NeuralBrainRoot'

  const shellGroup = new THREE.Group()
  shellGroup.name = 'Layer1_CorticalStructure'

  // Sample grid voxel cell size carefully tuned for cortical node density
  const voxelSize = isMobile ? 0.145 : 0.108
  const occupied = new Map<string, BrainNodePoint>()
  const outlineSample: ProjectedBrainBlueprint['outlineSample'] = []

  for (const part of parts) {
    const geo = part.geometry.clone()
    const pos = geo.getAttribute('position')
    const col = geo.getAttribute('color')
    const vCount = pos.count
    const regionAttr = new Float32Array(vCount)

    for (let i = 0; i < vCount; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = pos.getZ(i)
      const curv = col ? col.getX(i) : 0.5
      const { regionId, regionIdx, warmth } = classifyAnatomicalPoint(x, y, z, part.name)
      regionAttr[i] = regionIdx

      if (i % (isMobile ? 22 : 12) === 0) {
        outlineSample.push({ x, y, z, curvature: curv, warmth })
      }

      // Bias stratified spatial sampling slightly toward outer gyral ridges (curv > 0.44)
      if (curv > 0.42 || rng() > 0.65) {
        const key = `${Math.round(x / voxelSize)},${Math.round(y / voxelSize)},${Math.round(z / voxelSize)}`
        if (!occupied.has(key)) {
          occupied.set(key, {
            x,
            y,
            z,
            regionId,
            regionIdx,
            warmth,
            isSynapse: false,
          })
        }
      }
    }

    geo.setAttribute('aRegionId', new THREE.BufferAttribute(regionAttr, 1))
    const shellMesh = new THREE.Mesh(geo)
    shellMesh.name = part.name
    shellGroup.add(shellMesh)
  }

  rootGroup.add(shellGroup)

  const nodes = Array.from(occupied.values())
  const nodeCount = nodes.length

  // Guarantee primary region seed hubs sit right at anatomical region epicenters
  const regionSynapseIndices: number[][] = [[], [], [], [], []]
  for (let i = 0; i < nodeCount; i++) {
    const n = nodes[i]
    // Mark ~7-9% as brighter synaptic convergence nodes + extra weight near seed epicenters
    let nearEpicenter = false
    for (const reg of BRAIN_REGIONS) {
      const d = Math.hypot(n.x - reg.seedPoint[0], n.y - reg.seedPoint[1], n.z - reg.seedPoint[2])
      if (d < 0.28 && regionSynapseIndices[REGION_INDEX[reg.id]].length < (isMobile ? 9 : 16)) {
        nearEpicenter = true
        break
      }
    }
    if (nearEpicenter || rng() < (isMobile ? 0.08 : 0.075)) {
      n.isSynapse = true
      regionSynapseIndices[n.regionIdx].push(i)
    }
  }

  // Build Layer 2 surface-following k-NN axon graph (constrained edge distance prevents air cuts)
  const adjacency: number[][] = Array.from({ length: nodeCount }, () => [])
  const edges: [number, number][] = []
  const edgeSet = new Set<string>()
  const maxEdgeDist = isMobile ? 0.34 : 0.27
  const maxDegree = isMobile ? 4 : 5

  // Spatial hash lookup avoids O(N^2) neighbor search
  const bucketCell = maxEdgeDist
  const grid = new Map<string, number[]>()
  for (let i = 0; i < nodeCount; i++) {
    const n = nodes[i]
    const k = `${Math.floor(n.x / bucketCell)},${Math.floor(n.y / bucketCell)},${Math.floor(n.z / bucketCell)}`
    const arr = grid.get(k)
    if (arr) arr.push(i)
    else grid.set(k, [i])
  }

  for (let i = 0; i < nodeCount; i++) {
    const a = nodes[i]
    const bx = Math.floor(a.x / bucketCell)
    const by = Math.floor(a.y / bucketCell)
    const bz = Math.floor(a.z / bucketCell)
    const candidates: { j: number; d: number }[] = []

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const list = grid.get(`${bx + dx},${by + dy},${bz + dz}`)
          if (!list) continue
          for (const j of list) {
            if (j === i) continue
            const b = nodes[j]
            const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
            if (d < maxEdgeDist) {
              // Encourage intra-hemisphere folds plus subtle corpus callosum cross-links near midline
              const crossesDeepGap = (a.x < -0.14 && b.x > 0.14) || (a.x > 0.14 && b.x < -0.14)
              if (!crossesDeepGap || (a.y > -0.1 && a.y < 0.35 && rng() < 0.25)) {
                candidates.push({ j, d })
              }
            }
          }
        }
      }
    }

    candidates.sort((u, v) => u.d - v.d)
    const targetLinks = Math.min(maxDegree, candidates.length)
    for (let k = 0; k < targetLinks; k++) {
      const j = candidates[k].j
      if (adjacency[i].length >= maxDegree + 1) break
      const edgeKey = i < j ? `${i}-${j}` : `${j}-${i}`
      if (!edgeSet.has(edgeKey)) {
        edgeSet.add(edgeKey)
        edges.push([i, j])
        adjacency[i].push(j)
        adjacency[j].push(i)
      }
    }
  }

  // Subdivide each axon edge slightly outward along radial surface curve for organic neural filaments
  const subSegments = isMobile ? 2 : 3
  const lineVertCount = edges.length * subSegments * 2
  const linePos = new Float32Array(lineVertCount * 3)
  const lineRegion = new Float32Array(lineVertCount)
  const lineSeed = new Float32Array(lineVertCount)
  const lineWarmth = new Float32Array(lineVertCount)
  const lineProg = new Float32Array(lineVertCount)

  let ptr = 0
  for (let eIdx = 0; eIdx < edges.length; eIdx++) {
    const [ia, ib] = edges[eIdx]
    const a = nodes[ia]
    const b = nodes[ib]
    const edgeSeed = rng()
    const bendOffset = (rng() - 0.5) * 0.028

    for (let s = 0; s < subSegments; s++) {
      const t0 = s / subSegments
      const t1 = (s + 1) / subSegments
      const midBulge0 = Math.sin(t0 * Math.PI) * bendOffset
      const midBulge1 = Math.sin(t1 * Math.PI) * bendOffset

      const p0x = THREE.MathUtils.lerp(a.x, b.x, t0) + midBulge0
      const p0y = THREE.MathUtils.lerp(a.y, b.y, t0) + midBulge0 * 0.6
      const p0z = THREE.MathUtils.lerp(a.z, b.z, t0) - midBulge0 * 0.4

      const p1x = THREE.MathUtils.lerp(a.x, b.x, t1) + midBulge1
      const p1y = THREE.MathUtils.lerp(a.y, b.y, t1) + midBulge1 * 0.6
      const p1z = THREE.MathUtils.lerp(a.z, b.z, t1) - midBulge1 * 0.4

      linePos[ptr * 3] = p0x
      linePos[ptr * 3 + 1] = p0y
      linePos[ptr * 3 + 2] = p0z
      lineRegion[ptr] = a.regionIdx
      lineSeed[ptr] = edgeSeed
      lineWarmth[ptr] = a.warmth
      lineProg[ptr] = t0
      ptr++

      linePos[ptr * 3] = p1x
      linePos[ptr * 3 + 1] = p1y
      linePos[ptr * 3 + 2] = p1z
      lineRegion[ptr] = b.regionIdx
      lineSeed[ptr] = edgeSeed
      lineWarmth[ptr] = b.warmth
      lineProg[ptr] = t1
      ptr++
    }
  }

  const lineGeo = new THREE.BufferGeometry()
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))
  lineGeo.setAttribute('aRegionId', new THREE.BufferAttribute(lineRegion, 1))
  lineGeo.setAttribute('aSeed', new THREE.BufferAttribute(lineSeed, 1))
  lineGeo.setAttribute('aWarmth', new THREE.BufferAttribute(lineWarmth, 1))
  lineGeo.setAttribute('aProgress', new THREE.BufferAttribute(lineProg, 1))
  const pathwayLines = new THREE.LineSegments(lineGeo)
  pathwayLines.name = 'Layer2_NeuralPathways'
  rootGroup.add(pathwayLines)

  // Layer 3 (Soma Neurons) & Layer 4 (Synaptic Hubs)
  const somaNodes = nodes.filter((n) => !n.isSynapse)
  const synapseNodes = nodes.filter((n) => n.isSynapse)

  const somaGeo = new THREE.BufferGeometry()
  const somaPos = new Float32Array(somaNodes.length * 3)
  const somaReg = new Float32Array(somaNodes.length)
  const somaPhase = new Float32Array(somaNodes.length)
  const somaScale = new Float32Array(somaNodes.length)
  const somaWarmth = new Float32Array(somaNodes.length)
  const somaFlash = new Float32Array(somaNodes.length)

  for (let i = 0; i < somaNodes.length; i++) {
    const n = somaNodes[i]
    somaPos[i * 3] = n.x
    somaPos[i * 3 + 1] = n.y
    somaPos[i * 3 + 2] = n.z
    somaReg[i] = n.regionIdx
    somaPhase[i] = rng()
    somaScale[i] = 0.7 + rng() * 0.9
    somaWarmth[i] = n.warmth
    somaFlash[i] = 0
  }

  somaGeo.setAttribute('position', new THREE.BufferAttribute(somaPos, 3))
  somaGeo.setAttribute('aRegionId', new THREE.BufferAttribute(somaReg, 1))
  somaGeo.setAttribute('aPhase', new THREE.BufferAttribute(somaPhase, 1))
  somaGeo.setAttribute('aScale', new THREE.BufferAttribute(somaScale, 1))
  somaGeo.setAttribute('aWarmth', new THREE.BufferAttribute(somaWarmth, 1))
  somaGeo.setAttribute('aFlash', new THREE.BufferAttribute(somaFlash, 1))
  const neuronPoints = new THREE.Points(somaGeo)
  neuronPoints.name = 'Layer3_SomaNeurons'
  rootGroup.add(neuronPoints)

  const synGeo = new THREE.BufferGeometry()
  const synPos = new Float32Array(synapseNodes.length * 3)
  const synReg = new Float32Array(synapseNodes.length)
  const synPhase = new Float32Array(synapseNodes.length)
  const synScale = new Float32Array(synapseNodes.length)
  const synWarmth = new Float32Array(synapseNodes.length)
  const synapseFlashArray = new Float32Array(synapseNodes.length)

  for (let i = 0; i < synapseNodes.length; i++) {
    const n = synapseNodes[i]
    synPos[i * 3] = n.x
    synPos[i * 3 + 1] = n.y
    synPos[i * 3 + 2] = n.z
    synReg[i] = n.regionIdx
    synPhase[i] = rng()
    synScale[i] = 0.85 + rng() * 0.85 + (n.warmth > 0.65 ? 0.4 : 0)
    synWarmth[i] = n.warmth
    synapseFlashArray[i] = 0
  }

  synGeo.setAttribute('position', new THREE.BufferAttribute(synPos, 3))
  synGeo.setAttribute('aRegionId', new THREE.BufferAttribute(synReg, 1))
  synGeo.setAttribute('aPhase', new THREE.BufferAttribute(synPhase, 1))
  synGeo.setAttribute('aScale', new THREE.BufferAttribute(synScale, 1))
  synGeo.setAttribute('aWarmth', new THREE.BufferAttribute(synWarmth, 1))
  const synapseFlashAttr = new THREE.BufferAttribute(synapseFlashArray, 1)
  synGeo.setAttribute('aFlash', synapseFlashAttr)
  const synapsePoints = new THREE.Points(synGeo)
  synapsePoints.name = 'Layer4_SynapticNodes'
  rootGroup.add(synapsePoints)

  // Layer 5: Multi-hop Electrical Action Potential Pulses (Head + 3 Wake Points = 4 pts/pulse)
  const pulseCount = isMobile ? 95 : 190
  const signalTrackers: SignalPathTracker[] = []
  const trailLen = 4
  const totalPulseVerts = pulseCount * trailLen
  const signalPositions = new Float32Array(totalPulseVerts * 3)
  const signalRegion = new Float32Array(totalPulseVerts)
  const signalTailFade = new Float32Array(totalPulseVerts)
  const signalWarmth = new Float32Array(totalPulseVerts)

  for (let p = 0; p < pulseCount; p++) {
    let curr = Math.floor(rng() * nodeCount)
    const waypoints = [curr]
    const hopCount = 4 + Math.floor(rng() * 4)
    for (let h = 0; h < hopCount; h++) {
      const nbrs = adjacency[curr]
      if (!nbrs || nbrs.length === 0) break
      const prev = waypoints.length > 1 ? waypoints[waypoints.length - 2] : -1
      const filtered = nbrs.filter((nIdx) => nIdx !== prev)
      const pickList = filtered.length > 0 ? filtered : nbrs
      curr = pickList[Math.floor(rng() * pickList.length)]
      waypoints.push(curr)
    }

    const startNode = nodes[waypoints[0]]
    signalTrackers.push({
      waypoints,
      hopIndex: 0,
      t: rng(),
      speed: 0.42 + rng() * 0.95,
      delay: rng() * 0.8,
      regionIdx: startNode.regionIdx,
      warmth: startNode.warmth,
    })

    for (let k = 0; k < trailLen; k++) {
      const vi = p * trailLen + k
      signalPositions[vi * 3] = startNode.x
      signalPositions[vi * 3 + 1] = startNode.y
      signalPositions[vi * 3 + 2] = startNode.z
      signalRegion[vi] = startNode.regionIdx
      signalTailFade[vi] = 1 - k / trailLen
      signalWarmth[vi] = startNode.warmth
    }
  }

  const signalGeo = new THREE.BufferGeometry()
  const signalPosAttr = new THREE.BufferAttribute(signalPositions, 3)
  signalGeo.setAttribute('position', signalPosAttr)
  signalGeo.setAttribute('aRegionId', new THREE.BufferAttribute(signalRegion, 1))
  signalGeo.setAttribute('aTailFade', new THREE.BufferAttribute(signalTailFade, 1))
  signalGeo.setAttribute('aWarmth', new THREE.BufferAttribute(signalWarmth, 1))
  const signalPoints = new THREE.Points(signalGeo)
  signalPoints.name = 'Layer5_ElectricalSignals'
  rootGroup.add(signalPoints)

  // Layer 6A: Delicate tilted orbital ellipses framing the brain (matching reference visual)
  const orbitalGroup = new THREE.Group()
  orbitalGroup.name = 'Layer6_OrbitalField'
  const orbitSpecs = [
    { rx: 1.56, ry: 1.24, tiltX: 1.22, tiltZ: 0.14, opacity: 0.28 },
    { rx: 1.72, ry: 1.38, tiltX: 1.36, tiltZ: -0.22, opacity: 0.18 },
    { rx: 1.28, ry: 1.15, tiltX: 0.92, tiltZ: 0.35, opacity: 0.14 },
  ]
  for (const spec of orbitSpecs) {
    const curve = new THREE.EllipseCurve(0, 0, spec.rx, spec.ry, 0, Math.PI * 2, false, 0)
    const pts = curve.getPoints(96).map((pt) => new THREE.Vector3(pt.x, 0, pt.y))
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts)
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0x56a5ff,
      transparent: true,
      opacity: spec.opacity,
      depthWrite: false,
    })
    const ring = new THREE.LineLoop(orbitGeo, orbitMat)
    ring.rotation.set(spec.tiltX, 0, spec.tiltZ)
    orbitalGroup.add(ring)
  }
  rootGroup.add(orbitalGroup)

  // Layer 6B: Subtle ambient atmospheric neural filaments (extremely restrained opacity)
  const ambientGroup = new THREE.Group()
  ambientGroup.name = 'Layer6_AmbientNetwork'
  const ambientCount = isMobile ? 28 : 54
  const ambPositions: number[] = []
  const ambNodes: THREE.Vector3[] = []
  for (let i = 0; i < ambientCount; i++) {
    const theta = rng() * Math.PI * 2
    const phi = Math.acos(2 * rng() - 1)
    const rad = 1.65 + rng() * 1.4
    ambNodes.push(
      new THREE.Vector3(
        rad * Math.sin(phi) * Math.cos(theta) * 1.2,
        rad * Math.cos(phi) * 0.85,
        rad * Math.sin(phi) * Math.sin(theta) * 0.95,
      ),
    )
  }
  for (let i = 0; i < ambNodes.length; i++) {
    for (let j = i + 1; j < ambNodes.length; j++) {
      if (ambNodes[i].distanceTo(ambNodes[j]) < 1.15) {
        ambPositions.push(
          ambNodes[i].x,
          ambNodes[i].y,
          ambNodes[i].z,
          ambNodes[j].x,
          ambNodes[j].y,
          ambNodes[j].z,
        )
      }
    }
  }
  const ambLineGeo = new THREE.BufferGeometry()
  ambLineGeo.setAttribute('position', new THREE.Float32BufferAttribute(ambPositions, 3))
  const ambLineMat = new THREE.LineBasicMaterial({
    color: 0x387bff,
    transparent: true,
    opacity: 0.11,
    depthWrite: false,
  })
  ambientGroup.add(new THREE.LineSegments(ambLineGeo, ambLineMat))

  const ambPtsGeo = new THREE.BufferGeometry().setFromPoints(ambNodes)
  const ambPtsMat = new THREE.PointsMaterial({
    color: 0x67c3ff,
    size: 0.032,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  })
  ambientGroup.add(new THREE.Points(ambPtsGeo, ambPtsMat))

  // Layer 6C: Restrained outer floating particle dust mostly outside brain perimeter
  const outerDustCount = isMobile ? 40 : 88
  const dustPos = new Float32Array(outerDustCount * 3)
  for (let i = 0; i < outerDustCount; i++) {
    const theta = rng() * Math.PI * 2
    const phi = Math.acos(2 * rng() - 1)
    const r = 1.65 + rng() * 1.45
    dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.25
    dustPos[i * 3 + 1] = r * Math.cos(phi) * 0.92
    dustPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) * 1.1
  }
  const dustGeo = new THREE.BufferGeometry()
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
  const dustMat = new THREE.PointsMaterial({
    color: 0x9bd6ff,
    size: 0.022,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  })
  ambientGroup.add(new THREE.Points(dustGeo, dustMat))
  rootGroup.add(ambientGroup)

  // Raycast invisible spherical interaction proxies centered on the 5 portfolio brain regions
  const regionProxies: THREE.Mesh[] = []
  const proxyMat = new THREE.MeshBasicMaterial({
    visible: false,
    colorWrite: false,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  })
  for (const reg of BRAIN_REGIONS) {
    const proxyGeo = new THREE.SphereGeometry(reg.id === 'experiment' ? 0.42 : 0.48, 12, 12)
    const proxy = new THREE.Mesh(proxyGeo, proxyMat)
    proxy.position.set(reg.seedPoint[0], reg.seedPoint[1], reg.seedPoint[2])
    proxy.userData = { regionId: reg.id }
    proxy.name = `RegionProxy_${reg.id}`
    rootGroup.add(proxy)
    regionProxies.push(proxy)
  }

  return {
    rootGroup,
    shellGroup,
    pathwayLines,
    neuronPoints,
    synapsePoints,
    signalPoints,
    orbitalGroup,
    ambientGroup,
    regionProxies,
    synapseNodes,
    synapseFlashArray,
    synapseFlashAttr,
    signalTrackers,
    signalPositions,
    signalPosAttr,
    adjacency,
    nodes,
    blueprint: {
      nodes,
      edges,
      outlineSample,
    },
  }
}

export function disposeBuiltNeuralBrain(built: BuiltNeuralBrain): void {
  built.rootGroup.traverse((obj) => {
    const anyObj = obj as THREE.Mesh
    if (anyObj.geometry) {
      anyObj.geometry.dispose()
    }
    if (anyObj.material) {
      const mats = Array.isArray(anyObj.material) ? anyObj.material : [anyObj.material]
      for (const m of mats) {
        m.dispose()
      }
    }
  })
}

