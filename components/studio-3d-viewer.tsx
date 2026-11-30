"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { RotateCcw, SunMedium } from "lucide-react"
import { DissolveSegmented } from "@/components/dissolve-segmented"

type CameraPreset = "overview" | "room1" | "room2"
type NeonMode = "blue" | "violet"

interface PresetTarget {
  theta: number
  phi: number
  radius: number
  target: [number, number, number]
}

const CAMERA_PRESETS: Record<CameraPreset, PresetTarget> = {
  overview: {
    theta: 0.72,
    phi: 0.94,
    radius: 17.8,
    target: [0, 0.8, 0.4],
  },
  room1: {
    theta: 0.62,
    phi: 1.1,
    radius: 9.8,
    target: [-0.4, 1.0, 2.2],
  },
  room2: {
    theta: 0.76,
    phi: 1.02,
    radius: 8.4,
    target: [-0.15, 0.95, -5.5],
  },
}

interface Studio3DViewerProps {
  language: "fr" | "en"
}

export function Studio3DViewer({ language }: Studio3DViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [preset, setPreset] = useState<CameraPreset>("overview")
  const [neonMode, setNeonMode] = useState<NeonMode>("blue")
  const [webglError, setWebglError] = useState(false)

  const targetStateRef = useRef<PresetTarget>({ ...CAMERA_PRESETS.overview })
  const userInteractedRef = useRef(false)
  const neonMatRef = useRef<THREE.MeshStandardMaterial | null>(null)
  const neonLightRef = useRef<THREE.PointLight | null>(null)

  useEffect(() => {
    targetStateRef.current = {
      ...CAMERA_PRESETS[preset],
      target: [...CAMERA_PRESETS[preset].target] as [number, number, number],
    }
  }, [preset])

  useEffect(() => {
    const hex = neonMode === "blue" ? 0x3b82f6 : 0x9333ea
    if (neonMatRef.current) {
      neonMatRef.current.color.setHex(hex)
      neonMatRef.current.emissive.setHex(hex)
    }
    if (neonLightRef.current) {
      neonLightRef.current.color.setHex(hex)
    }
  }, [neonMode])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
    } catch {
      setWebglError(true)
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 540)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf4f3f0)

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 800) / (container.clientHeight || 540),
      0.1,
      100
    )

    // Architectural studio daylight + cyclorama overhead rig + Room 2 neon glow
    const hemi = new THREE.HemisphereLight(0xf2f6ff, 0xd4cfc7, 1.1)
    scene.add(hemi)

    const dirLight = new THREE.DirectionalLight(0xf7faff, 1.25)
    dirLight.position.set(10, 16, 10)
    dirLight.castShadow = true
    dirLight.shadow.mapSize.set(1024, 1024)
    dirLight.shadow.camera.near = 1
    dirLight.shadow.camera.far = 42
    dirLight.shadow.camera.left = -12
    dirLight.shadow.camera.right = 12
    dirLight.shadow.camera.top = 12
    dirLight.shadow.camera.bottom = -12
    dirLight.shadow.bias = -0.0008
    scene.add(dirLight)

    const cycloLight = new THREE.PointLight(0xeef5ff, 4.4, 11, 1.5)
    cycloLight.position.set(-0.6, 2.35, -0.3)
    scene.add(cycloLight)

    const room2NeonLight = new THREE.PointLight(0x3b82f6, 6.2, 10, 1.5)
    room2NeonLight.position.set(0, 2.25, -5.5)
    scene.add(room2NeonLight)
    neonLightRef.current = room2NeonLight

    // Materials — matched to real Studio Glace14 photographs & floor-plan.jpeg
    const concreteFloorMat = new THREE.MeshStandardMaterial({
      color: 0xdce3ef,
      roughness: 0.72,
      metalness: 0.05,
    })
    const room2FloorMat = new THREE.MeshStandardMaterial({
      color: 0xcbc6bd,
      roughness: 0.85,
    })
    const whiteWallMat = new THREE.MeshStandardMaterial({
      color: 0xf4f7fc,
      roughness: 0.88,
    })
    const exteriorWallMat = new THREE.MeshStandardMaterial({
      color: 0x1b1d23,
      roughness: 0.72,
    })
    const blackAcousticMat = new THREE.MeshStandardMaterial({
      color: 0x1d212d,
      roughness: 0.88,
    })
    const cycloWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      emissive: 0xeaf2ff,
      emissiveIntensity: 0.16,
    })
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x5c3d30,
      roughness: 0.5,
    })
    const warmWoodChairMat = new THREE.MeshStandardMaterial({
      color: 0x8e4f2d,
      roughness: 0.48,
    })
    const oakMat = new THREE.MeshStandardMaterial({
      color: 0xc69e76,
      roughness: 0.58,
    })
    const whiteChairMat = new THREE.MeshStandardMaterial({
      color: 0xf5f5f4,
      roughness: 0.4,
    })
    const greySofaMat = new THREE.MeshStandardMaterial({
      color: 0x6a7188,
      roughness: 0.88,
    })
    const tealSofaMat = new THREE.MeshStandardMaterial({
      color: 0x0e7490,
      roughness: 0.8,
    })
    const rugMat = new THREE.MeshStandardMaterial({
      color: 0x2c303a,
      roughness: 0.96,
    })
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e2028,
      roughness: 0.35,
      metalness: 0.65,
    })
    const silverMetalMat = new THREE.MeshStandardMaterial({
      color: 0xc1c8d2,
      roughness: 0.28,
      metalness: 0.72,
    })
    const doorBeigeMat = new THREE.MeshStandardMaterial({
      color: 0xd9cbb8,
      roughness: 0.7,
    })
    const redAccentMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      roughness: 0.4,
    })
    const lampGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xeaf3ff,
      emissiveIntensity: 1.7,
    })
    const neonMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x3b82f6,
      emissiveIntensity: 2.3,
    })
    neonMatRef.current = neonMat

    const studio = new THREE.Group()
    scene.add(studio)

    const addBox = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      cast = true,
      receive = true
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
      mesh.position.set(x, y, z)
      mesh.castShadow = cast
      mesh.receiveShadow = receive
      studio.add(mesh)
      return mesh
    }

    // Plinth under exact 5.90m x 16.40m footprint (1 unit = 1 meter)
    addBox(6.4, 0.24, 16.9, 0, -0.14, 0, exteriorWallMat, false, true)

    // 1. FLOORS (Room 1 Z: -2.7..+8.2 = 10.9m; Room 2 Z: -8.2..-2.7 = 5.5m)
    addBox(5.9, 0.08, 10.9, 0, 0.02, 2.75, concreteFloorMat, false, true)
    addBox(5.9, 0.08, 5.5, 0, 0.02, -5.45, room2FloorMat, false, true)

    // 2. ARCHITECTURAL CUTAWAY SHELL WALLS
    const wallT = 0.16
    // West (left) wall: Room 1 white, Room 2 charcoal acoustic
    addBox(wallT, 2.65, 10.9, -2.95, 1.35, 2.75, whiteWallMat)
    addBox(wallT, 2.65, 5.5, -2.95, 1.35, -5.45, blackAcousticMat)
    // North (back) wall: Room 2 charcoal acoustic
    addBox(5.9 + wallT, 2.65, wallT, 0, 1.35, -8.2, blackAcousticMat)
    // Partition wall between Room 1 & Room 2 (Z = -2.72) with connecting doorway at X = +1.15..+2.05
    addBox(4.05, 2.65, 0.14, -0.92, 1.35, -2.72, blackAcousticMat)
    addBox(0.88, 2.65, 0.14, 2.51, 1.35, -2.72, blackAcousticMat)
    addBox(4.05, 2.6, 0.04, -0.92, 1.33, -2.63, whiteWallMat, false, true)
    // Low cutaway perimeter edges on East & South so interior stays unobstructed
    addBox(wallT, 0.42, 16.4, 2.95, 0.23, 0, exteriorWallMat, false, true)
    addBox(4.45, 0.42, wallT, -0.72, 0.23, 8.2, exteriorWallMat, false, true)
    addBox(0.55, 0.42, wallT, 2.68, 0.23, 8.2, exteriorWallMat, false, true)
    // Entrance door + fire extinguisher (south-east corner, matching floor-plan.jpeg)
    addBox(0.88, 2.05, 0.06, 2.0, 1.05, 8.15, doorBeigeMat)
    const ext = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.48, 12),
      redAccentMat
    )
    ext.position.set(2.65, 0.3, 7.85)
    studio.add(ext)

    // 3. WHITE 3-SIDED INFINITY CYCLORAMA (4.2m W x 4.5m D x 2.5m H)
    // Raised pristine white stage floor
    addBox(4.2, 0.14, 4.5, -0.78, 0.12, -0.35, cycloWhiteMat, true, true)
    // Seamless concave cove fillets along back (Z=-2.55) & west (X=-2.82) edges using ExtrudeGeometry
    const coveRadius = 0.48
    const coveShape = new THREE.Shape()
    coveShape.moveTo(0, 0)
    coveShape.lineTo(coveRadius, 0)
    coveShape.absarc(coveRadius, coveRadius, coveRadius, -Math.PI / 2, Math.PI, true)
    coveShape.lineTo(0, 0)

    const backCoveGeo = new THREE.ExtrudeGeometry(coveShape, {
      depth: 4.18,
      bevelEnabled: false,
      curveSegments: 16,
    })
    backCoveGeo.rotateY(Math.PI / 2)
    const backCove = new THREE.Mesh(backCoveGeo, cycloWhiteMat)
    backCove.position.set(-2.87, 0.19, -2.58)
    backCove.receiveShadow = true
    studio.add(backCove)

    const sideCoveGeo = new THREE.ExtrudeGeometry(coveShape, {
      depth: 4.48,
      bevelEnabled: false,
      curveSegments: 16,
    })
    const sideCove = new THREE.Mesh(sideCoveGeo, cycloWhiteMat)
    sideCove.position.set(-2.86, 0.19, -2.59)
    sideCove.receiveShadow = true
    studio.add(sideCove)

    // White cyclorama vertical back & left skins
    addBox(4.2, 2.48, 0.06, -0.78, 1.38, -2.59, cycloWhiteMat, false, true)
    addBox(0.06, 2.48, 4.5, -2.85, 1.38, -0.35, cycloWhiteMat, false, true)

    // Overhead lighting truss & 4 black rigged studio spots over Cyclorama
    addBox(3.4, 0.045, 0.045, -0.75, 2.62, -0.7, silverMetalMat, false, false)
    addBox(3.4, 0.045, 0.045, -0.75, 2.62, 0.45, silverMetalMat, false, false)
    const lightPositions: [number, number, number][] = [
      [-1.9, 2.42, -0.7],
      [-0.75, 2.42, -0.7],
      [0.35, 2.42, -0.65],
      [0.7, 2.42, 0.45],
    ]
    for (const [lx, ly, lz] of lightPositions) {
      addBox(0.28, 0.22, 0.22, lx, ly, lz, darkMetalMat)
      addBox(0.22, 0.05, 0.16, lx, ly - 0.12, lz, lampGlowMat, false, false)
    }

    // Wall-mounted TV & white radiator beside cyclorama (west wall)
    addBox(0.06, 0.5, 0.84, -2.82, 1.65, 2.35, darkMetalMat)
    addBox(0.12, 0.66, 0.72, -2.8, 0.52, 2.4, whiteChairMat)

    // 4. ROOM 1 FOREGROUND LOUNGE, TABLE & PREP STATIONS (100% matched to floor-plan.jpeg)
    // Dark charcoal rug
    addBox(3.6, 0.02, 4.5, -0.45, 0.07, 5.4, rugMat, false, true)
    // Large dark walnut dining/production table
    addBox(1.15, 0.07, 2.75, 0.05, 0.76, 5.95, walnutMat)
    addBox(0.09, 0.74, 0.09, -0.44, 0.39, 4.7, walnutMat)
    addBox(0.09, 0.74, 0.09, 0.54, 0.39, 4.7, walnutMat)
    addBox(0.09, 0.74, 0.09, -0.44, 0.39, 7.2, walnutMat)
    addBox(0.09, 0.74, 0.09, 0.54, 0.39, 7.2, walnutMat)

    // 6 white studio chairs along table sides + 1 signature curved walnut head chair (north end)
    const addChair = (cx: number, cz: number, rot: number, mat: THREE.Material) => {
      const chair = new THREE.Group()
      chair.position.set(cx, 0.08, cz)
      chair.rotation.y = rot
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), mat)
      seat.position.set(0, 0.42, 0)
      seat.castShadow = true
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.4), mat)
      back.position.set(-0.19, 0.64, 0)
      back.castShadow = true
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.06), silverMetalMat)
      leg.position.set(0, 0.21, 0)
      chair.add(seat, back, leg)
      studio.add(chair)
    }
    const sideChairs: [number, number, number][] = [
      [-0.75, 5.15, 0],
      [-0.75, 5.95, 0],
      [-0.75, 6.75, 0],
      [0.85, 5.15, Math.PI],
      [0.85, 5.95, Math.PI],
      [0.85, 6.75, Math.PI],
    ]
    for (const [cx, cz, rot] of sideChairs) addChair(cx, cz, rot, whiteChairMat)
    // Iconic warm wood chair at north head of table (visible in Hero & floor-plan.jpeg!)
    addChair(0.05, 4.35, -Math.PI / 2, warmWoodChairMat)

    // Grey 3-seat studio sofa on west wall + side table/lamp + dark coffee table
    addBox(0.88, 0.42, 2.45, -2.32, 0.27, 4.55, greySofaMat)
    addBox(0.2, 0.76, 2.45, -2.68, 0.5, 4.55, greySofaMat)
    addBox(0.88, 0.58, 0.18, -2.32, 0.36, 3.4, greySofaMat)
    addBox(0.88, 0.58, 0.18, -2.32, 0.36, 5.7, greySofaMat)
    addBox(0.45, 0.48, 0.45, -2.42, 0.3, 2.95, darkMetalMat)
    addBox(0.62, 0.34, 1.05, -1.25, 0.22, 4.25, darkMetalMat)

    // Styling / Makeup station + chair (south-west corner)
    addBox(0.62, 0.76, 1.15, -2.48, 0.42, 7.2, whiteChairMat)
    addBox(0.05, 0.76, 0.88, -2.8, 1.24, 7.2, lampGlowMat, false, false)
    addChair(-1.82, 7.2, Math.PI, whiteChairMat)

    // East wall middle (Z = -2.2 .. +1.8): Open industrial metallic equipment racks
    for (let z = -2.1; z <= 1.7; z += 1.25) {
      // 4 vertical posts + 4 shelf decks (open architectural shelving)
      addBox(0.03, 2.05, 0.03, 2.32, 1.06, z - 0.56, silverMetalMat, false, false)
      addBox(0.03, 2.05, 0.03, 2.78, 1.06, z - 0.56, silverMetalMat, false, false)
      addBox(0.03, 2.05, 0.03, 2.32, 1.06, z + 0.56, silverMetalMat, false, false)
      addBox(0.03, 2.05, 0.03, 2.78, 1.06, z + 0.56, silverMetalMat, false, false)
      for (const sy of [0.35, 0.92, 1.48, 2.02]) {
        addBox(0.48, 0.035, 1.16, 2.55, sy, z, silverMetalMat, true, true)
      }
      // Equipment cases on shelves
      addBox(0.32, 0.24, 0.42, 2.55, 0.49, z - 0.2, darkMetalMat)
      addBox(0.3, 0.22, 0.36, 2.55, 1.05, z + 0.18, darkMetalMat)
    }

    // East wall front: Espresso sideboard, mini fridge, clothing rack (matching floor-plan.jpeg!)
    addBox(0.55, 0.92, 1.35, 2.52, 0.5, 3.85, oakMat)
    addBox(0.28, 0.32, 0.28, 2.52, 1.12, 3.5, darkMetalMat)
    addBox(0.55, 0.95, 0.58, 2.52, 0.52, 5.15, whiteChairMat)
    // Wardrobe clothing rack (H-bar near entrance on east wall)
    addBox(0.04, 1.65, 0.04, 2.52, 0.88, 6.05, darkMetalMat)
    addBox(0.04, 1.65, 0.04, 2.52, 0.88, 7.05, darkMetalMat)
    addBox(0.04, 0.04, 1.04, 2.52, 1.68, 6.55, silverMetalMat)

    // 5. ROOM 2 — SOUND-PROOF DARK PRODUCTION SUITE (100% matched to floor-plan.jpeg & SIMON_PHOTOS)
    // Continuous 4-wall glowing LED neon ceiling cove strips
    addBox(5.65, 0.05, 0.05, 0, 2.52, -8.08, neonMat, false, false)
    addBox(0.05, 0.05, 5.25, -2.82, 2.52, -5.45, neonMat, false, false)
    addBox(3.9, 0.05, 0.05, -0.92, 2.52, -2.86, neonMat, false, false)
    addBox(0.05, 0.05, 5.25, 2.82, 2.52, -5.45, neonMat, false, false)

    // Partition south side of Room 2 (Z = -3.35): Wardrobe rack + Teal designer sofa + 2 lounge armchairs
    addBox(0.45, 1.6, 0.9, -2.55, 0.85, -3.5, darkMetalMat)
    // Vibrant teal designer sofa
    addBox(1.75, 0.42, 0.82, -0.82, 0.27, -3.38, tealSofaMat)
    addBox(1.75, 0.72, 0.16, -0.82, 0.48, -3.02, tealSofaMat)
    // Two lounge chairs right beside teal sofa (matching floor-plan.jpeg!)
    for (const ax of [0.48, 1.18]) {
      addBox(0.56, 0.38, 0.6, ax, 0.25, -3.36, greySofaMat)
      addBox(0.56, 0.65, 0.14, ax, 0.44, -3.08, greySofaMat)
    }

    // Center of Room 2 (Z = -5.1): Two wooden dual-monitor production workstations facing North
    const deskPositions: [number, number][] = [
      [-1.35, -5.15],
      [0.45, -5.15],
    ]
    for (const [dx, dz] of deskPositions) {
      addBox(1.32, 0.06, 0.78, dx, 0.74, dz, oakMat)
      addBox(0.06, 0.72, 0.7, dx - 0.58, 0.38, dz, darkMetalMat)
      addBox(0.06, 0.72, 0.7, dx + 0.58, 0.38, dz, darkMetalMat)
      // Dual dark displays facing South/operator
      addBox(0.5, 0.32, 0.04, dx - 0.27, 1.02, dz - 0.16, darkMetalMat)
      addBox(0.5, 0.32, 0.04, dx + 0.27, 1.02, dz - 0.16, darkMetalMat)
      // Ergonomic studio chair
      addBox(0.46, 0.08, 0.46, dx, 0.45, dz + 0.58, darkMetalMat)
      addBox(0.44, 0.48, 0.07, dx, 0.72, dz + 0.78, darkMetalMat)
    }

    // North-west console desk + oval center table + 3 round back armchairs (exact floor-plan.jpeg!)
    addBox(0.68, 0.74, 1.45, -2.45, 0.41, -7.25, oakMat)
    const ovalTable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.06, 28),
      oakMat
    )
    ovalTable.scale.set(1.55, 1, 0.85)
    ovalTable.position.set(-0.22, 0.64, -6.55)
    ovalTable.castShadow = true
    studio.add(ovalTable)

    const ottomanCoords: [number, number][] = [
      [0.05, -7.55],
      [1.22, -7.55],
      [2.28, -7.35],
    ]
    for (const [ox, oz] of ottomanCoords) {
      const seat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.34, 0.44, 20),
        greySofaMat
      )
      seat.position.set(ox, 0.28, oz)
      seat.castShadow = true
      studio.add(seat)
    }

    // East side of Room 2: Steel mezzanine staircase rising Northward + hanging rack
    for (let s = 0; s < 5; s++) {
      addBox(0.98, 0.2, 0.3, 2.25, 0.16 + s * 0.23, -4.55 - s * 0.32, darkMetalMat)
    }
    addBox(1.08, 0.12, 1.25, 2.25, 1.34, -6.55, oakMat)
    // Black steel stair handrail
    addBox(0.04, 0.85, 0.04, 1.78, 0.95, -4.55, darkMetalMat)
    addBox(0.04, 0.85, 0.04, 1.78, 1.55, -5.95, darkMetalMat)

    // Smooth Spherical Camera Controller (Mouse + Touch drag, Wheel zoom)
    const current = {
      theta: CAMERA_PRESETS.overview.theta,
      phi: CAMERA_PRESETS.overview.phi,
      radius: CAMERA_PRESETS.overview.radius,
      tx: CAMERA_PRESETS.overview.target[0],
      ty: CAMERA_PRESETS.overview.target[1],
      tz: CAMERA_PRESETS.overview.target[2],
    }

    let dragging = false
    let lastX = 0
    let lastY = 0
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      userInteractedRef.current = true
      lastX = e.clientX
      lastY = e.clientY
      renderer.domElement.setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      targetStateRef.current.theta -= dx * 0.0065
      targetStateRef.current.phi = Math.max(
        0.32,
        Math.min(1.42, targetStateRef.current.phi - dy * 0.0055)
      )
    }

    const onPointerUp = (e: PointerEvent) => {
      dragging = false
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId)
      }
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      userInteractedRef.current = true
      targetStateRef.current.radius = Math.max(
        6.2,
        Math.min(24, targetStateRef.current.radius + e.deltaY * 0.01)
      )
    }

    renderer.domElement.addEventListener("pointerdown", onPointerDown)
    renderer.domElement.addEventListener("pointermove", onPointerMove)
    renderer.domElement.addEventListener("pointerup", onPointerUp)
    renderer.domElement.addEventListener("pointercancel", onPointerUp)
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false })

    const ro = new ResizeObserver(() => {
      if (!container) return
      const w = container.clientWidth || 800
      const h = container.clientHeight || 540
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    ro.observe(container)

    let rafId = 0
    const animate = () => {
      rafId = window.requestAnimationFrame(animate)

      if (!dragging && !userInteractedRef.current && !reducedMotion) {
        targetStateRef.current.theta += 0.0014
      }

      const t = targetStateRef.current
      const damp = reducedMotion ? 0.3 : 0.085
      current.theta += (t.theta - current.theta) * damp
      current.phi += (t.phi - current.phi) * damp
      current.radius += (t.radius - current.radius) * damp
      current.tx += (t.target[0] - current.tx) * damp
      current.ty += (t.target[1] - current.ty) * damp
      current.tz += (t.target[2] - current.tz) * damp

      const sinPhi = Math.sin(current.phi)
      camera.position.set(
        current.tx + current.radius * sinPhi * Math.sin(current.theta),
        current.ty + current.radius * Math.cos(current.phi),
        current.tz + current.radius * sinPhi * Math.cos(current.theta)
      )
      camera.lookAt(current.tx, current.ty, current.tz)
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      window.cancelAnimationFrame(rafId)
      ro.disconnect()
      renderer.domElement.removeEventListener("pointerdown", onPointerDown)
      renderer.domElement.removeEventListener("pointermove", onPointerMove)
      renderer.domElement.removeEventListener("pointerup", onPointerUp)
      renderer.domElement.removeEventListener("pointercancel", onPointerUp)
      renderer.domElement.removeEventListener("wheel", onWheel)
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose()
        const mat = (obj as THREE.Mesh).material
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else if (mat) mat.dispose()
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (webglError) {
    return (
      <div className="flex h-[480px] items-center justify-center rounded-3xl bg-[#f4f3f0] p-8 text-center text-sm text-muted-foreground">
        {language === "fr"
          ? "La vue 3D interactive nécessite WebGL."
          : "The interactive 3D view requires WebGL."}
      </div>
    )
  }

  return (
    <div className="studio-glass relative overflow-hidden rounded-3xl bg-[#f4f3f0]">
      <div
        ref={mountRef}
        className="h-[460px] w-full cursor-grab touch-none select-none active:cursor-grabbing sm:h-[560px] md:h-[620px]"
        aria-label={
          language === "fr"
            ? "Modèle 3D interactif du Studio Glace14"
            : "Interactive 3D model of Studio Glace14"
        }
      />

      {/* Top-right Room 2 LED Neon Ambience Toggle + Reset */}
      <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setNeonMode((m) => (m === "blue" ? "violet" : "blue"))}
          className="studio-glass inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-white/90 px-3.5 text-xs font-medium text-[#0b0b0b] transition-transform duration-200 hover:bg-white active:scale-95"
        >
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full"
            style={{
              backgroundColor: neonMode === "blue" ? "#3b82f6" : "#9333ea",
            }}
          />
          <SunMedium className="size-3.5 opacity-70" aria-hidden="true" />
          <span>
            {language === "fr"
              ? neonMode === "blue"
                ? "Néon Bleu"
                : "Néon Violet"
              : neonMode === "blue"
                ? "Blue Neon"
                : "Violet Neon"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            userInteractedRef.current = false
            setPreset("overview")
            targetStateRef.current = {
              ...CAMERA_PRESETS.overview,
              target: [...CAMERA_PRESETS.overview.target] as [number, number, number],
            }
          }}
          aria-label={language === "fr" ? "Réinitialiser la vue 3D" : "Reset 3D view"}
          title={language === "fr" ? "Réinitialiser la vue" : "Reset view"}
          className="studio-glass inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0b0b0b] transition-transform duration-200 hover:bg-white active:scale-90"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Camera Viewpoint Controls */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="pointer-events-auto">
          <DissolveSegmented<CameraPreset>
            compact
            surface="light"
            value={preset}
            onChange={(next) => {
              userInteractedRef.current = true
              setPreset(next)
            }}
            ariaLabel={
              language === "fr" ? "Choisir un angle de vue 3D" : "Select 3D camera view"
            }
            options={[
              {
                value: "overview",
                label: language === "fr" ? "Vue Globale" : "Overview",
              },
              {
                value: "room1",
                label: language === "fr" ? "Salle 1 & Cyclo" : "Room 1 & Cyclo",
              },
              {
                value: "room2",
                label: language === "fr" ? "Salle 2 Audio" : "Room 2 Audio",
              },
            ]}
          />
        </div>

        <span className="studio-glass hidden rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-medium text-[#555555] sm:inline-flex">
          {language === "fr"
            ? "Glisser pour pivoter · Molette pour zoomer"
            : "Drag to orbit · Scroll to zoom"}
        </span>
      </div>
    </div>
  )
}
