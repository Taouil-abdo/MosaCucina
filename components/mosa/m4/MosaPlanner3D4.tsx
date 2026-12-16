import * as React from "react"

// ---------- data
type Layout = "En L" | "Îlot" | "Couloir"
type View = "Face" | "Plongée" | "Côté"
type Finish = { name: string; color: string; rough: number; wood: boolean }
const finishes: Finish[] = [
    { name: "Noyer", color: "#7A5A43", rough: 0.55, wood: true },
    { name: "Olive", color: "#4F5A3A", rough: 0.42, wood: false },
    { name: "Blanc mat", color: "#E6E3DC", rough: 0.85, wood: false },
    { name: "Graphite", color: "#3A3B3D", rough: 0.6, wood: false },
]
const tops = [
    { name: "Pierre claire", color: "#E9E6E0", rough: 0.28 },
    { name: "Chêne", color: "#B48A62", rough: 0.6 },
    { name: "Pierre noire", color: "#2A2B2D", rough: 0.22 },
]
const handlesList = [
    { name: "Laiton", color: "#B8935A", metal: 1, rough: 0.32 },
    { name: "Graphite", color: "#2E3033", metal: 0.7, rough: 0.45 },
]
const layouts: Layout[] = ["En L", "Îlot", "Couloir"]
const ink = "#1C2417", navy = "#4B5B30", soft = "#4B5B30"

type Box = { x: number; z: number; w: number; d: number; kind: "base" | "tall" | "island" }
type Plan = { base: Box[]; tall: Box[]; island: Box | null; sink: { x: number; z: number; onIsland: boolean }; hob: { x: number; z: number } }

function planFor(layout: Layout, W: number, D: number): Plan {
    const dep = 0.6
    const hasTall = W >= 3.2
    const backEnd = hasTall ? W - 0.62 : W
    const base: Box[] = [{ x: 0, z: 0, w: backEnd, d: dep, kind: "base" }]
    const tall: Box[] = hasTall ? [{ x: W - 0.62, z: 0, w: 0.62, d: 0.62, kind: "tall" }] : []
    let island: Box | null = null
    let sink = { x: Math.max(0.5, W * 0.28), z: 0.3, onIsland: false }
    if (layout === "En L") base.push({ x: 0, z: dep, w: dep, d: Math.max(0.6, Math.min(D - 1.2, 2.6) - dep), kind: "base" })
    if (layout === "Couloir" && D >= 2.2) base.push({ x: 0, z: D - dep, w: W, d: dep, kind: "base" })
    if (layout === "Îlot") {
        const iw = Math.max(1.2, Math.min(2.4, W - 1.8)), idp = 0.95
        const iz = Math.max(1.55, Math.min(D - idp - 0.9, D / 2 - 0.2))
        island = { x: (W - iw) / 2, z: iz, w: iw, d: idp, kind: "island" }
        sink = { x: W / 2, z: iz + 0.35, onIsland: true }
    }
    const hob = { x: Math.min(backEnd - 0.5, Math.max(1.2, W * 0.62)), z: 0.3 }
    return { base, tall, island, sink, hob }
}

// ---------- 3D
const THREE_URL = "https://esm.sh/three@0.160.0"
let threeCache: Promise<any> | null = null
function loadThree() {
    if (!threeCache) {
        threeCache = Promise.all([
            // @ts-ignore
            import(/* webpackIgnore: true */ THREE_URL),
            // @ts-ignore
            import(/* webpackIgnore: true */ THREE_URL + "/examples/jsm/controls/OrbitControls.js"),
            // @ts-ignore
            import(/* webpackIgnore: true */ THREE_URL + "/examples/jsm/environments/RoomEnvironment.js"),
        ]).then(([T, O, R]) => ({ T, OrbitControls: O.OrbitControls, RoomEnvironment: R.RoomEnvironment }))
    }
    return threeCache
}

function grainTexture(T: any, base: string, plank: boolean) {
    const c = document.createElement("canvas")
    c.width = c.height = 512
    const g = c.getContext("2d") as CanvasRenderingContext2D
    g.fillStyle = base
    g.fillRect(0, 0, 512, 512)
    const rows = plank ? 6 : 1
    for (let r = 0; r < rows; r++) {
        const y0 = (512 / rows) * r
        g.fillStyle = "rgba(0,0,0," + (0.03 + ((r * 37) % 7) / 120) + ")"
        g.fillRect(0, y0, 512, 512 / rows)
        for (let i = 0; i < 70; i++) {
            const y = y0 + Math.random() * (512 / rows)
            g.strokeStyle = Math.random() > 0.5 ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.05)"
            g.lineWidth = 0.6 + Math.random() * 1.6
            g.beginPath(); g.moveTo(0, y)
            for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 60 + i) * 2)
            g.stroke()
        }
        if (plank) { g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(0, y0, 512, 2) }
    }
    const t = new T.CanvasTexture(c)
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.colorSpace = T.SRGBColorSpace
    t.anisotropy = 8
    return t
}

type Opts = { layout: Layout; W: number; D: number; finish: Finish; top: (typeof tops)[number]; handle: (typeof handlesList)[number] }

function buildKitchen(T: any, o: Opts) {
    const g = new T.Group()
    const { W, D } = o
    const H = 2.7
    const p = planFor(o.layout, W, D)
    const mat = (color: string, rough = 0.8, metal = 0, map: any = null) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, map })
    const add = (geo: any, m: any, x: number, y: number, z: number, cast = true) => {
        const mesh = new T.Mesh(geo, m); mesh.position.set(x, y, z); mesh.castShadow = cast; mesh.receiveShadow = true; g.add(mesh); return mesh
    }
    const box = (w: number, h: number, d: number) => new T.BoxGeometry(w, h, d)

    // room shell
    const floorTex = grainTexture(T, "#C9AE8E", true); floorTex.repeat.set(W / 1.2, D / 1.2); floorTex.rotation = Math.PI / 2
    add(box(W, 0.04, D), mat("#ffffff", 0.7, 0, floorTex), W / 2, -0.02, D / 2, false)
    const wallM = mat("#ECEAE5", 0.95)
    add(box(W, H, 0.08), wallM, W / 2, H / 2, -0.04, false)
    add(box(0.08, H, D), wallM, -0.04, H / 2, D / 2, false)
    // window on the left wall
    const win = add(box(0.02, 1.1, 1.0), new T.MeshStandardMaterial({ color: "#F4F7FA", emissive: "#EAF1F8", emissiveIntensity: 0.9, roughness: 0.1 }), 0.005, 1.55, Math.min(D - 0.8, 2.6), false)
    win.castShadow = false
    const frameM = mat("#2A2B2E", 0.5, 0.3)
    const wz = Math.min(D - 0.8, 2.6)
    add(box(0.05, 0.05, 1.08), frameM, 0.02, 2.12, wz, false); add(box(0.05, 0.05, 1.08), frameM, 0.02, 0.98, wz, false)
    add(box(0.05, 1.19, 0.05), frameM, 0.02, 1.55, wz - 0.52, false); add(box(0.05, 1.19, 0.05), frameM, 0.02, 1.55, wz + 0.52, false)
    add(box(0.04, 1.1, 0.03), frameM, 0.02, 1.55, wz, false)
    // soft contact shadows (blob textures)
    const blobTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d") as CanvasRenderingContext2D; const gr = x.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, "rgba(0,0,0,0.55)"); gr.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); return t })()
    const blob = (w: number, d: number, x: number, z: number, o = 0.6) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: o, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.002, z); g.add(m) }
    ;(g as any).userData.blob = blob

    const front = o.finish.wood ? mat("#ffffff", o.finish.rough, 0, (() => { const t = grainTexture(T, o.finish.color, false); t.repeat.set(1, 1); return t })()) : mat(o.finish.color, o.finish.rough)
    const carcass = mat("#D8D5CF", 0.8)
    const plinthM = mat("#1E1F22", 0.7)
    const topM = o.top.name === "Chêne" ? mat("#ffffff", o.top.rough, 0, grainTexture(T, o.top.color, false)) : mat(o.top.color, o.top.rough)
    const handleM = mat(o.handle.color, o.handle.rough, o.handle.metal)
    const gap = 0.004

    // a run of base units along x (facing +z) or along z (facing +x)
    const baseRun = (b: Box, facing: "z" | "x", tall = false) => {
        const along = facing === "z" ? b.w : b.d
        const h = tall ? 2.2 : 0.72, y0 = 0.1
        const n = Math.max(1, Math.round(along / 0.6))
        const unit = along / n
        // carcass + plinth
        if (facing === "z") {
            add(box(b.w, h, b.d - 0.02), carcass, b.x + b.w / 2, y0 + h / 2, b.z + (b.d - 0.02) / 2)
            add(box(b.w, 0.1, b.d - 0.08), plinthM, b.x + b.w / 2, 0.05, b.z + (b.d - 0.08) / 2)
        } else {
            add(box(b.w - 0.02, h, b.d), carcass, b.x + (b.w - 0.02) / 2, y0 + h / 2, b.z + b.d / 2)
            add(box(b.w - 0.08, 0.1, b.d), plinthM, b.x + (b.w - 0.08) / 2, 0.05, b.z + b.d / 2)
        }
        for (let i = 0; i < n; i++) {
            const c = i * unit + unit / 2
            const drawers = !tall && i % 3 === 1
            const parts = tall ? [[0, 0.62], [0.64, 1.12], [1.14, 2.2]] : drawers ? [[0, 0.24], [0.244, 0.48], [0.484, 0.72]] : [[0, 0.72]]
            parts.forEach(([a, z2], k) => {
                const dh = z2 - a - gap, cy = y0 + a + (z2 - a) / 2
                if (tall && k === 1) {
                    // oven
                    if (facing === "z") {
                        add(box(unit - gap * 2, dh, 0.02), mat("#141518", 0.25, 0.4), b.x + c, cy, b.z + b.d)
                        add(box(unit * 0.8, dh * 0.62, 0.005), new T.MeshStandardMaterial({ color: "#0b0c0e", roughness: 0.05, metalness: 0.2 }), b.x + c, cy - 0.04, b.z + b.d + 0.012)
                    }
                    return
                }
                if (facing === "z") add(box(unit - gap * 2, dh, 0.02), front, b.x + c, cy, b.z + b.d)
                else add(box(0.02, dh, unit - gap * 2), front, b.x + b.w, cy, b.z + c)
                // handle: horizontal bar on drawers, vertical on doors
                const hl = drawers || tall ? Math.min(0.32, unit * 0.55) : 0.18
                const hy = drawers ? cy + dh / 2 - 0.05 : tall ? cy : y0 + a + dh - 0.09
                if (facing === "z") {
                    const hm = drawers ? box(hl, 0.012, 0.012) : box(0.012, hl, 0.012)
                    add(hm, handleM, b.x + c + (drawers ? 0 : unit / 2 - 0.07), hy, b.z + b.d + 0.025)
                } else {
                    const hm = drawers ? box(0.012, 0.012, hl) : box(0.012, hl, 0.012)
                    add(hm, handleM, b.x + b.w + 0.025, hy, b.z + c + (drawers ? 0 : unit / 2 - 0.07))
                }
            })
        }
        if (!tall) {
            // worktop
            if (facing === "z") add(box(b.w, 0.04, b.d + 0.02), topM, b.x + b.w / 2, 0.84, b.z + (b.d + 0.02) / 2)
            else add(box(b.w + 0.02, 0.04, b.d), topM, b.x + (b.w + 0.02) / 2, 0.84, b.z + b.d / 2)
        }
    }
    p.base.forEach((b, i) => {
        const start = g.children.length
        baseRun(b, i === 1 && o.layout === "En L" ? "x" : "z")
        if (i === 1 && o.layout === "Couloir") {
            const sub = new T.Group()
            g.children.slice(start).forEach((c: any) => sub.add(c))
            const pivot = new T.Group()
            pivot.position.set(b.x + b.w / 2, 0, b.z + b.d / 2)
            sub.position.set(-(b.x + b.w / 2), 0, -(b.z + b.d / 2))
            pivot.add(sub)
            pivot.rotation.y = Math.PI
            g.add(pivot)
        }
    })
    p.tall.forEach((t) => baseRun(t, "z", true))
    p.base.concat(p.tall).forEach((b) => (g as any).userData.blob(b.w + 0.3, b.d + 0.35, b.x + b.w / 2, b.z + b.d / 2 + 0.05, 0.55))

    // wall cabinets + hood
    const wallEnd = p.tall.length ? W - 0.62 : W
    const hoodX = p.hob.x
    const wcH = 0.72, wcY = 1.45 + wcH / 2
    const segs: [number, number][] = [[0, hoodX - 0.45], [hoodX + 0.45, wallEnd]]
    segs.forEach(([a, b]) => {
        if (b - a < 0.3) return
        const n = Math.max(1, Math.round((b - a) / 0.6)), unit = (b - a) / n
        add(box(b - a, wcH, 0.34), carcass, a + (b - a) / 2, wcY, 0.17)
        for (let i = 0; i < n; i++) {
            const c = a + i * unit + unit / 2
            add(box(unit - gap * 2, wcH - gap, 0.02), front, c, wcY, 0.35)
            add(box(0.012, 0.16, 0.012), handleM, c + unit / 2 - 0.07, wcY - wcH / 2 + 0.1, 0.375)
        }
        // under-cabinet light strip
        const strip = new T.Mesh(box(b - a - 0.04, 0.01, 0.03), new T.MeshStandardMaterial({ color: "#FFF4DF", emissive: "#FFE8C2", emissiveIntensity: 1.6 }))
        strip.position.set(a + (b - a) / 2, 1.445, 0.3); g.add(strip)
    })
    // hood
    add(box(0.9, 0.12, 0.5), mat("#C9C7C2", 0.35, 0.6), hoodX, 1.6, 0.25)
    add(box(0.32, 1.0, 0.3), mat("#C9C7C2", 0.35, 0.6), hoodX, 2.16, 0.15)
    // backsplash
    add(box(wallEnd, 0.6, 0.012), mat(o.top.color, Math.min(0.5, o.top.rough + 0.1)), wallEnd / 2, 1.15, 0.006, false)

    // hob
    add(box(0.6, 0.006, 0.5), mat("#0E0F11", 0.08, 0.3), p.hob.x, 0.863, p.hob.z, false)
    ;[[-0.14, -0.1], [0.14, -0.1], [-0.14, 0.12], [0.14, 0.12]].forEach(([dx, dz]) => {
        const ring = new T.Mesh(new T.TorusGeometry(0.07, 0.003, 6, 40), mat("#5A5C60", 0.4, 0.5))
        ring.rotation.x = Math.PI / 2; ring.position.set(p.hob.x + dx, 0.867, p.hob.z + dz); g.add(ring)
    })

    // island
    if (p.island) {
        const I = p.island
        baseRun({ x: I.x, z: I.z, w: I.w, d: 0.6, kind: "base" }, "z")
        add(box(I.w + 0.06, 0.05, I.d + 0.04), topM, I.x + I.w / 2, 0.845, I.z + I.d / 2 - 0.02)
        // waterfall ends
        add(box(0.05, 0.84, I.d + 0.04), topM, I.x - 0.005, 0.42, I.z + I.d / 2 - 0.02)
        add(box(0.05, 0.84, I.d + 0.04), topM, I.x + I.w + 0.005, 0.42, I.z + I.d / 2 - 0.02)
        ;(g as any).userData.blob(I.w + 0.5, I.d + 0.5, I.x + I.w / 2, I.z + I.d / 2, 0.75)
        // stools on the far side
        const seats = Math.max(2, Math.floor(I.w / 0.6))
        for (let i = 0; i < seats; i++) {
            const sx = I.x + (i + 0.5) * (I.w / seats), sz = I.z + I.d + 0.38
            add(new T.CylinderGeometry(0.19, 0.19, 0.05, 32), mat("#8C6A4E", 0.6), sx, 0.66, sz)
            ;(g as any).userData.blob(0.55, 0.55, sx, sz, 0.5)
            ;[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
                const leg = add(new T.CylinderGeometry(0.012, 0.012, 0.64, 8), mat("#1F2023", 0.4, 0.6), sx + a * 0.12, 0.32, sz + b * 0.12)
                leg.rotation.z = a * 0.06; leg.rotation.x = -b * 0.06
            })
        }
        // pendants
        ;[-0.5, 0.5].forEach((f) => {
            const px = I.x + I.w / 2 + f * Math.min(1, I.w * 0.45), pz = I.z + I.d / 2
            add(new T.CylinderGeometry(0.004, 0.004, H - 1.75, 6), mat("#1F2023", 0.5), px, 1.75 + (H - 1.75) / 2, pz, false)
            const shade = add(new T.ConeGeometry(0.2, 0.18, 40, 1, true), new T.MeshStandardMaterial({ color: "#E8E4DC", roughness: 0.6, side: T.DoubleSide, emissive: "#FFE2B0", emissiveIntensity: 0.15 }), px, 1.67, pz, false)
            shade.castShadow = false
            const bulb = new T.PointLight("#FFD9A0", 1.4, 3.2, 2); bulb.position.set(px, 1.6, pz); g.add(bulb)
        })
    }

    // sink
    const sk = p.sink
    add(box(0.55, 0.008, 0.42), mat("#9EA2A6", 0.25, 0.9), sk.x, 0.864, sk.onIsland ? sk.z : sk.z, false)
    add(box(0.5, 0.004, 0.37), mat("#5E6266", 0.35, 0.9), sk.x, 0.869, sk.z, false)
    const tapZ = sk.onIsland ? sk.z + 0.25 : sk.z - 0.2
    add(new T.CylinderGeometry(0.014, 0.016, 0.32, 16), handleM, sk.x, 1.02, tapZ)
    const spout = add(new T.TorusGeometry(0.1, 0.012, 10, 24, Math.PI), handleM, sk.x, 1.18, tapZ + (sk.onIsland ? -0.1 : 0.1))
    spout.rotation.y = Math.PI / 2

    return g
}

function Kitchen3D({ opts, view, onFail }: { opts: Opts; view: View; onFail: () => void }) {
    const host = React.useRef<HTMLDivElement>(null)
    const api = React.useRef<any>(null)
    const [state, setState] = React.useState<"loading" | "ready" | "error">("loading")

    React.useEffect(() => {
        let dead = false
        const el = host.current
        if (!el) return
        loadThree().then(({ T, OrbitControls, RoomEnvironment }) => {
            if (dead || !host.current) return
            let renderer: any
            try { renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" }) } catch (e) { setState("error"); onFail(); return }
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
            renderer.outputColorSpace = T.SRGBColorSpace
            renderer.toneMapping = T.ACESFilmicToneMapping
            renderer.toneMappingExposure = 0.88
            renderer.shadowMap.enabled = true
            renderer.shadowMap.type = T.PCFSoftShadowMap
            el.appendChild(renderer.domElement)
            renderer.domElement.style.display = "block"
            renderer.domElement.setAttribute("aria-hidden", "true")

            const scene = new T.Scene()
            scene.background = new T.Color("#E2DACC")
            const pmrem = new T.PMREMGenerator(renderer)
            scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture
            scene.add(new T.HemisphereLight("#ffffff", "#cbbfae", 0.12))
            const sun = new T.DirectionalLight("#FFF1DC", 3.6)
            sun.castShadow = true
            sun.shadow.mapSize.set(2048, 2048)
            sun.shadow.bias = -0.0004
            sun.shadow.normalBias = 0.02
            scene.add(sun, sun.target)

            const camera = new T.PerspectiveCamera(38, 1, 0.05, 60)
            const controls = new OrbitControls(camera, renderer.domElement)
            controls.enableDamping = true
            controls.dampingFactor = 0.08
            controls.maxPolarAngle = Math.PI * 0.47
            controls.minDistance = 1.8
            controls.maxDistance = 12
            controls.enablePan = false

            let group: any = null
            const dispose = (o: any) => o.traverse((m: any) => {
                if (m.geometry) m.geometry.dispose()
                if (m.material) { const mm = Array.isArray(m.material) ? m.material : [m.material]; mm.forEach((x: any) => { if (x.map) x.map.dispose(); x.dispose() }) }
            })
            let tween: { from: any; to: any; tf: any; tt: any; t0: number; dur: number } | null = null
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            const presetFor = (v: View, W: number, D: number) => {
                const t = new T.Vector3(W / 2, 0.85, D * 0.45)
                const pos = v === "Face" ? new T.Vector3(W / 2, 1.55, D + 3.4) : v === "Plongée" ? new T.Vector3(W * 0.9 + 1.5, 4.6, D + 2.6) : new T.Vector3(W + 3.2, 1.7, D * 0.8)
                return { pos, t }
            }
            const goTo = (v: View, W: number, D: number, instant = false) => {
                const { pos, t } = presetFor(v, W, D)
                if (instant || reduced) { camera.position.copy(pos); controls.target.copy(t); controls.update(); return }
                tween = { from: camera.position.clone(), to: pos, tf: controls.target.clone(), tt: t, t0: performance.now(), dur: 900 }
            }
            const rebuild = (o: Opts) => {
                if (group) { scene.remove(group); dispose(group) }
                group = buildKitchen(T, o)
                group.traverse((m: any) => { if (m.material && "envMapIntensity" in m.material) m.material.envMapIntensity = 0.38 })
                scene.add(group)
                const S = Math.max(o.W, o.D)
                sun.position.set(-1.2, 4.6, o.D + 2.4)
                sun.target.position.set(o.W / 2, 0, o.D / 2)
                const sc = sun.shadow.camera
                sc.left = -S; sc.right = S; sc.top = S; sc.bottom = -S; sc.near = 0.5; sc.far = 20; sc.updateProjectionMatrix()
            }
            const size = () => {
                const w = el.clientWidth, h = el.clientHeight
                if (!w || !h) return
                renderer.setSize(w, h, false)
                renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "100%"
                camera.aspect = w / h; camera.updateProjectionMatrix()
            }
            const ro = new ResizeObserver(size); ro.observe(el); size()
            let raf = 0, visible = true
            const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting }, { threshold: 0 }); io.observe(el)
            const ease = (x: number) => 1 - Math.pow(1 - x, 4)
            const loop = (now: number) => {
                raf = requestAnimationFrame(loop)
                if (!visible) return
                if (tween) {
                    const k = Math.min(1, (now - tween.t0) / tween.dur), e = ease(k)
                    camera.position.lerpVectors(tween.from, tween.to, e)
                    controls.target.lerpVectors(tween.tf, tween.tt, e)
                    if (k >= 1) tween = null
                }
                controls.update()
                renderer.render(scene, camera)
            }
            raf = requestAnimationFrame(loop)
            api.current = { rebuild, goTo, cleanup: () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); controls.dispose(); if (group) dispose(group); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove() }, first: true }
            setState("ready")
        }).catch(() => { if (!dead) { setState("error"); onFail() } })
        return () => { dead = true; if (api.current) api.current.cleanup(); api.current = null }
    }, [])

    React.useEffect(() => {
        const a = api.current
        if (!a || state !== "ready") return
        a.rebuild(opts)
        if (a.first) {
            // entrance: start wide and settle into the chosen view once
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            a.goTo("Plongée", opts.W + 4, opts.D + 3, true)
            if (!reduced) a.goTo(view, opts.W, opts.D)
            else a.goTo(view, opts.W, opts.D, true)
            a.first = false
        }
    }, [state, opts.layout, opts.W, opts.D, opts.finish, opts.top, opts.handle])

    React.useEffect(() => {
        const a = api.current
        if (a && state === "ready" && !a.first) a.goTo(view, opts.W, opts.D)
    }, [view, state])

    return (
        <div className="mp-3d" ref={host} role="img" aria-label={"Cuisine " + opts.layout + " en 3D, " + opts.W.toFixed(2) + " par " + opts.D.toFixed(2) + " mètres, façades " + opts.finish.name + ", plan de travail " + opts.top.name + ", poignées " + opts.handle.name}>
            {state === "loading" ? <div className="mp-msg">Chargement de la vue 3D…</div> : null}
            {state === "error" ? <div className="mp-msg">La vue 3D n'est pas disponible sur cet appareil. Le plan reste utilisable.</div> : null}
        </div>
    )
}

function Plan2D({ layout, W, D, finish, top }: { layout: Layout; W: number; D: number; finish: Finish; top: (typeof tops)[number] }) {
    const p = planFor(layout, W, D)
    const s = Math.min(560 / W, 360 / D), ox = (720 - W * s) / 2, oy = (470 - D * s) / 2 + 20
    const r = (b: Box, f: string) => <rect key={b.x + "-" + b.z + b.kind} x={ox + b.x * s} y={oy + b.z * s} width={b.w * s} height={b.d * s} fill={f} stroke={ink} strokeWidth={1} />
    const mm = (n: number) => Math.round(n * 1000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " mm"
    return (
        <svg className="mp-plan" viewBox="0 0 720 500" role="img" aria-label={"Plan " + layout + ", " + mm(W) + " par " + mm(D)}>
            <rect x={0} y={0} width={720} height={500} fill="#EFEDE6" />
            {p.base.map((b) => r(b, finish.color))}
            {p.tall.map((b) => r(b, "#55575C"))}
            {p.island ? r(p.island, finish.color) : null}
            {p.base.concat(p.island ? [p.island] : []).map((b, i) => <rect key={"t" + i} x={ox + b.x * s + 3} y={oy + b.z * s + 3} width={Math.max(0, b.w * s - 6)} height={Math.max(0, b.d * s - 6)} fill="none" stroke={top.color === "#2A2B2D" ? "#FFFFFF" : "#FFFFFF"} strokeOpacity={0.5} />)}
            <rect x={ox + (p.sink.x - 0.27) * s} y={oy + (p.sink.z - 0.2) * s} width={0.54 * s} height={0.4 * s} fill="#FFFFFF" stroke={ink} />
            {[[-0.14, -0.1], [0.14, -0.1], [-0.14, 0.12], [0.14, 0.12]].map(([dx, dz], i) => <circle key={i} cx={ox + (p.hob.x + dx) * s} cy={oy + (p.hob.z + dz) * s} r={0.07 * s} fill="none" stroke="#FFFFFF" strokeWidth={1.5} />)}
            <rect x={ox} y={oy} width={W * s} height={D * s} fill="none" stroke={navy} strokeWidth={5} />
            <g stroke={navy} strokeWidth={1.2}>
                <line x1={ox} y1={oy - 26} x2={ox + W * s} y2={oy - 26} /><line x1={ox} y1={oy - 34} x2={ox} y2={oy - 18} /><line x1={ox + W * s} y1={oy - 34} x2={ox + W * s} y2={oy - 18} />
                <line x1={ox + W * s + 26} y1={oy} x2={ox + W * s + 26} y2={oy + D * s} /><line x1={ox + W * s + 18} y1={oy} x2={ox + W * s + 34} y2={oy} /><line x1={ox + W * s + 18} y1={oy + D * s} x2={ox + W * s + 34} y2={oy + D * s} />
            </g>
            <text x={ox + (W * s) / 2} y={oy - 34} textAnchor="middle" className="mp-dimt">{mm(W)}</text>
            <text x={ox + W * s + 44} y={oy + (D * s) / 2} textAnchor="middle" className="mp-dimt" transform={"rotate(90 " + (ox + W * s + 44) + " " + (oy + (D * s) / 2) + ")"}>{mm(D)}</text>
        </svg>
    )
}

function Chips<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
    return (
        <div className="mp-field" role="group" aria-label={label}>
            <span className="mp-label">{label}</span>
            <div className="mp-row">{options.map((o) => <button key={o} type="button" className="mp-chip" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}</div>
        </div>
    )
}

function Stepper({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
    const set = (v: number) => onChange(Math.round(Math.min(8, Math.max(2.4, v)) * 10) / 10)
    return (
        <div className="mp-field">
            <span className="mp-label">{label}</span>
            <div className="mp-row mp-step">
                <button type="button" className="mp-chip" aria-label={"Réduire : " + label.toLowerCase()} onClick={() => set(value - 0.2)}>−</button>
                <output className="mp-val" aria-live="polite">{value.toFixed(2) + " m"}</output>
                <button type="button" className="mp-chip" aria-label={"Augmenter : " + label.toLowerCase()} onClick={() => set(value + 0.2)}>+</button>
            </div>
        </div>
    )
}

/**
 * Realistic 3D kitchen planner (three.js) with a matching 2D plan.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function MosaPlanner3D({ style }: { style?: React.CSSProperties }) {
    const [mode, setMode] = React.useState<"3D" | "Plan">("3D")
    const [no3d, setNo3d] = React.useState(false)
    const [view, setView] = React.useState<View>("Face")
    const [layout, setLayout] = React.useState<Layout>("Îlot")
    const [fi, setFi] = React.useState(0)
    const [ti, setTi] = React.useState(0)
    const [hi, setHi] = React.useState(0)
    const [W, setW] = React.useState(4.8)
    const [D, setD] = React.useState(3.6)
    React.useEffect(() => {
        const apply = (d: { width?: number; length?: number; finish?: string }) => {
            const m = (n?: number) => (typeof n === "number" ? Math.round(Math.min(8, Math.max(2.4, n / 1000)) * 10) / 10 : undefined)
            const w = m(d.width), l = m(d.length)
            if (w) setW(w)
            if (l) setD(l)
            const f = finishes.findIndex((x) => x.name === d.finish)
            if (f >= 0) setFi(f)
            setMode((m) => m)
        }
        const on = (e: Event) => apply((e as CustomEvent).detail || {})
        window.addEventListener("mosa:plan", on)
        try { const s = sessionStorage.getItem("mosa:plan"); if (s) apply(JSON.parse(s)) } catch (e) {}
        return () => window.removeEventListener("mosa:plan", on)
    }, [])
    const opts = React.useMemo(() => ({ layout, W, D, finish: finishes[fi], top: tops[ti], handle: handlesList[hi] }), [layout, W, D, fi, ti, hi])
    const reset = () => { setMode("3D"); setView("Face"); setLayout("Îlot"); setFi(0); setTi(0); setHi(0); setW(4.8); setD(3.6) }
    return (
        <div className="mp" style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mp-in">
                <div className="mp-head">
                    <div>
                        <p className="mp-title">Votre cuisine</p>
                        <p className="mp-meta">{W.toFixed(2) + " × " + D.toFixed(2) + " m · " + layout + " · " + finishes[fi].name + " · " + tops[ti].name}</p>
                    </div>
                    <div className="mp-row mp-nowrap" role="group" aria-label="Mode">
                        {(["3D", "Plan"] as const).map((v) => <button key={v} type="button" className="mp-chip" aria-pressed={mode === v} disabled={v === "3D" && no3d} title={v === "3D" && no3d ? "Vue 3D indisponible sur cet appareil" : undefined} onClick={() => setMode(v)}>{v}</button>)}
                    </div>
                </div>
                <div className="mp-stage">
                    <div className="mp-layer" data-on={mode === "3D"} aria-hidden={mode !== "3D"}><Kitchen3D opts={opts} view={view} onFail={() => { setNo3d(true); setMode("Plan") }} /></div>
                    <div className="mp-layer" data-on={mode === "Plan"} aria-hidden={mode !== "Plan"}><Plan2D layout={layout} W={W} D={D} finish={finishes[fi]} top={tops[ti]} /></div>
                    {mode === "3D" ? (
                        <div className="mp-views" role="group" aria-label="Point de vue">
                            {(["Face", "Plongée", "Côté"] as const).map((v) => <button key={v} type="button" className="mp-chip mp-chip-on" aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}
                        </div>
                    ) : null}
                </div>
                <div className="mp-controls">
                    <Chips label="Disposition" options={layouts} value={layout} onChange={(v) => setLayout(v as Layout)} />
                    <div className="mp-field" role="radiogroup" aria-label="Façades">
                        <span className="mp-label">{"Façades · " + finishes[fi].name}</span>
                        <div className="mp-row">{finishes.map((f, i) => <button key={f.name} type="button" role="radio" aria-checked={fi === i} aria-label={f.name} title={f.name} className="mp-sw" style={{ background: f.color }} onClick={() => setFi(i)} />)}</div>
                    </div>
                    <div className="mp-field" role="radiogroup" aria-label="Plan de travail">
                        <span className="mp-label">{"Plan de travail · " + tops[ti].name}</span>
                        <div className="mp-row">{tops.map((t, i) => <button key={t.name} type="button" role="radio" aria-checked={ti === i} aria-label={t.name} title={t.name} className="mp-sw" style={{ background: t.color }} onClick={() => setTi(i)} />)}</div>
                    </div>
                    <Chips label="Poignées" options={handlesList.map((h) => h.name)} value={handlesList[hi].name} onChange={(v) => setHi(handlesList.findIndex((h) => h.name === v))} />
                    <Stepper label="Largeur" value={W} onChange={setW} />
                    <Stepper label="Profondeur" value={D} onChange={setD} />
                </div>
                <div className="mp-foot">
                    <span>Esquisse indicative : les dimensions et les matières ne valent pas devis.</span>
                    <button type="button" className="mp-link" onClick={reset}>Recommencer</button>
                </div>
            </div>
        </div>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".mp{box-sizing:border-box;width:100%;height:100%;min-height:720px;font-family:'Hanken Grotesk',Helvetica,sans-serif;color:" + ink + ";container-type:inline-size}",
    ".mp *{box-sizing:border-box}.mp p{margin:0}",
    ".mp-in{width:100%;height:100%;display:flex;flex-direction:column;background:#EFEDE6}",
    ".mp-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:24px 28px}",
    ".mp-title{font:500 30px/1 'Hanken Grotesk',Helvetica,sans-serif;letter-spacing:-.01em}",
    ".mp-meta{margin-top:8px!important;font-size:15px;color:" + soft + ";font-variant-numeric:tabular-nums}",
    ".mp-stage{position:relative;flex:1 1 auto;min-height:340px;background:#E6DFD2}",
    ".mp-layer{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .4s " + ease + "}",
    ".mp-layer[data-on=true]{opacity:1;pointer-events:auto}",
    ".mp-3d{position:absolute;inset:0;cursor:grab;touch-action:none}.mp-3d:active{cursor:grabbing}",
    ".mp-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-size:15px;color:" + soft + "}",
    ".mp-plan{position:absolute;inset:0;width:100%;height:100%}",
    ".mp-dimt{font:500 13px 'Hanken Grotesk',Helvetica,sans-serif;fill:" + navy + "}",
    ".mp-views{position:absolute;left:16px;bottom:16px;display:flex;gap:4px;background:#EFEDE6;padding:4px}",
    ".mp-controls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 24px;padding:22px 28px}",
    "@container (max-width:900px){.mp-controls{grid-template-columns:1fr 1fr}}",
    "@container (max-width:520px){.mp-controls{grid-template-columns:1fr;padding:20px}.mp-head{padding:20px}.mp-foot{padding:14px 20px!important}.mp-stage{min-height:300px}}",
    ".mp-field{display:flex;flex-direction:column;gap:8px;min-width:0}",
    ".mp-label{font-size:15px;color:" + soft + "}",
    ".mp-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.mp-nowrap{flex-wrap:nowrap;flex-shrink:0}",
    ".mp-chip{appearance:none;border:0;border-radius:0;height:36px;padding:0 14px;display:inline-flex;align-items:center;background:rgba(28,36,23,.07);color:" + ink + ";font:500 15px/1 'Hanken Grotesk',Helvetica,sans-serif;cursor:pointer;transition:background .18s ease,color .18s ease,transform .14s " + ease + "}",
    ".mp-chip:hover{background:rgba(28,36,23,.13)}.mp-chip:active{transform:scale(.96)}",
    ".mp-chip[aria-pressed=true]{background:" + navy + ";color:#FFFFFF}.mp-chip:disabled{opacity:.45;cursor:not-allowed}",
    ".mp-views .mp-chip{background:transparent}.mp-views .mp-chip[aria-pressed=true]{background:" + navy + "}",
    ".mp-sw{appearance:none;border:0;border-radius:0;width:36px;height:36px;padding:0;cursor:pointer;transition:box-shadow .2s " + ease + ",transform .14s " + ease + "}",
    ".mp-sw:active{transform:scale(.94)}.mp-sw[aria-checked=true]{box-shadow:inset 0 0 0 3px #FFFFFF,0 0 0 2px " + navy + "}",
    ".mp-step .mp-chip{width:36px;padding:0;justify-content:center;font-size:18px}",
    ".mp-val{min-width:72px;text-align:center;font-size:15px;font-variant-numeric:tabular-nums}",
    ".mp-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 28px;font-size:15px;color:" + soft + ";background:#EFE8DC}",
    ".mp-link{appearance:none;border:0;background:none;padding:0;color:" + ink + ";font:500 15px 'Hanken Grotesk',Helvetica,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;white-space:nowrap}",
    ".mp button:focus-visible{outline:2px solid " + navy + ";outline-offset:2px}",
    "@media (prefers-reduced-motion:reduce){.mp *{transition:none!important}}",
].join("\n")
