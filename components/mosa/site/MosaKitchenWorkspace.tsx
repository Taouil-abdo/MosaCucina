import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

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

type Box = { id?: string; x: number; z: number; w: number; d: number; kind: "base" | "tall" | "island"; facing?: "x" | "z"; reverse?: boolean }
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

type Opts = { layout: Layout; W: number; D: number; H?: number; furniture?: FurnitureUnit[] | null; selectedId?:string|null; finish: Finish; top: (typeof tops)[number]; handle: (typeof handlesList)[number] }

function buildKitchen(T: any, o: Opts) {
    const g = new T.Group()
    const { W, D } = o
    const H = o.H ?? 2.7
    const furniture = o.furniture ?? seedFurniture(o.layout,W,D)
    const p = furniturePlan(o.layout,W,D,furniture)
    const sinkUnit=furniture.find(u=>u.kind==="sink"),cooktopUnit=furniture.find(u=>u.kind==="cooktop")
    let activeFurnitureId: string | null = null
    const surfaceAt=(x:number,z:number)=>p.base.concat(p.island?[p.island]:[]).some(b=>x>=b.x-.01&&x<=b.x+b.w+.01&&z>=b.z-.01&&z<=b.z+b.d+.01)
    const mat = (color: string, rough = 0.8, metal = 0, map: any = null) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, map })
    const add = (geo: any, m: any, x: number, y: number, z: number, cast = true) => {
        const mesh = new T.Mesh(geo, m); mesh.position.set(x, y, z); mesh.castShadow = cast; mesh.receiveShadow = true; if (activeFurnitureId) mesh.userData.furnitureId = activeFurnitureId; g.add(mesh); return mesh
    }
    const box = (w: number, h: number, d: number) => new T.BoxGeometry(w, h, d)
    const fixtureGroup=(unit:FurnitureUnit,draw:()=>void,rotate=true,center?:{x:number;z:number})=>{const start=g.children.length;activeFurnitureId=unit.id;draw();activeFurnitureId=null;const sub=new T.Group();g.children.slice(start).forEach((obj:any)=>{obj.userData.furnitureId=unit.id;sub.add(obj)});const pivot=new T.Group(),cx=center?.x??unit.x+unit.w/2,cz=center?.z??unit.z+unit.d/2;pivot.position.set(cx,0,cz);sub.position.set(-cx,0,-cz);pivot.add(sub);pivot.rotation.y=rotate&&unit.facing==="x"?Math.PI/2:0;g.add(pivot)}

    // room shell
    const floorTex = grainTexture(T, "#C9AE8E", true); floorTex.repeat.set(W / 1.2, D / 1.2); floorTex.rotation = Math.PI / 2
    add(box(W, 0.04, D), mat("#ffffff", 0.7, 0, floorTex), W / 2, -0.02, D / 2, false)
    const wallM = mat("#ECEAE5", 0.95)
    add(box(W, H, 0.08), wallM, W / 2, H / 2, -0.04, false)
    add(box(0.08, H, D), wallM, -0.04, H / 2, D / 2, false)
    // soft contact shadows (blob textures)
    const blobTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d") as CanvasRenderingContext2D; const gr = x.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, "rgba(0,0,0,0.55)"); gr.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); return t })()
    const blob = (w: number, d: number, x: number, z: number, o = 0.6) => { const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: o, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.002, z); if (activeFurnitureId) m.userData.furnitureId = activeFurnitureId; g.add(m) }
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
        activeFurnitureId = b.id || null
        baseRun(b, b.facing || (i === 1 && o.layout === "En L" ? "x" : "z"))
        activeFurnitureId = null
        if (b.reverse || (!Array.isArray(furniture) && i === 1 && o.layout === "Couloir")) {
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
    p.tall.forEach((t) => { const start=g.children.length;activeFurnitureId=t.id||null;baseRun(t,t.facing||"z",true);activeFurnitureId=null;if(t.reverse){const sub=new T.Group();g.children.slice(start).forEach((c:any)=>sub.add(c));const pivot=new T.Group();pivot.position.set(t.x+t.w/2,0,t.z+t.d/2);sub.position.set(-(t.x+t.w/2),0,-(t.z+t.d/2));pivot.add(sub);pivot.rotation.y=Math.PI;g.add(pivot)}})
    p.base.concat(p.tall).forEach((b) => { activeFurnitureId=b.id||null; (g as any).userData.blob(b.w + 0.3, b.d + 0.35, b.x + b.w / 2, b.z + b.d / 2 + 0.05, 0.55); activeFurnitureId=null })

    // wall cabinets + hood
    const wallEnd = p.tall.length ? W - 0.62 : W
    const hoodX = p.hob.x
    const wcH = 0.72, wcY = 1.45 + wcH / 2
    const segs: [number, number][] = Array.isArray(furniture)?[]:[[0, hoodX - 0.45], [hoodX + 0.45, wallEnd]]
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

    if (Array.isArray(furniture)) furniture.filter(u=>u.kind==="wall").forEach(u=>{
        activeFurnitureId=u.id
        const side=u.facing==="x",h=.72,cy=1.45+h/2
        add(box(u.w,h,u.d),carcass,u.x+u.w/2,cy,u.z+u.d/2)
        if(side){const frontX=u.reverse?u.x-.01:u.x+u.w+.01,handleX=frontX+(u.reverse?-.025:.025);add(box(.02,h-.004,u.d-.008),front,frontX,cy,u.z+u.d/2);add(box(.014,.16,.012),handleM,handleX,cy-.2,u.z+.08)}
        else {const frontZ=u.reverse?u.z-.012:u.z+u.d+.012;add(box(u.w-.008,h-.004,.02),front,u.x+u.w/2,cy,frontZ);add(box(.012,.16,.012),handleM,u.x+u.w-.07,cy-.2,frontZ+(u.reverse?-.025:.025))}
        const strip=new T.Mesh(box(Math.max(.1,u.w-.04),.01,.03),new T.MeshStandardMaterial({color:"#FFF4DF",emissive:"#FFE8C2",emissiveIntensity:1.6}));strip.position.set(u.x+u.w/2,1.445,u.z+u.d-.04);strip.userData.furnitureId=u.id;g.add(strip)
        activeFurnitureId=null
    })

    if(cooktopUnit){
        fixtureGroup(cooktopUnit,()=>{
            const cx=p.hob.x,cz=p.hob.z,ringX=Math.min(.14,cooktopUnit.w*.22),ringZ=Math.min(.1,cooktopUnit.d*.2),radius=Math.min(.07,cooktopUnit.w*.14,cooktopUnit.d*.14)
            add(box(Math.max(.65,cooktopUnit.w+.15),0.12,Math.max(.42,cooktopUnit.d+.08)),mat("#C9C7C2",0.35,0.6),cx,1.6,cz)
            add(box(0.32,1.0,0.3),mat("#C9C7C2",0.35,0.6),cx,2.16,cz-.15)
            add(box(cooktopUnit.w,0.006,cooktopUnit.d),mat("#0E0F11",0.08,0.3),cx,0.863,cz,false)
            ;[[-ringX,-ringZ],[ringX,-ringZ],[-ringX,ringZ],[ringX,ringZ]].forEach(([dx,dz])=>{const ring=new T.Mesh(new T.TorusGeometry(radius,0.003,6,40),mat("#5A5C60",0.4,0.5));ring.rotation.x=Math.PI/2;ring.position.set(cx+dx,0.867,cz+dz);g.add(ring)})
        })
    }
    // backsplash
    add(box(wallEnd, 0.6, 0.012), mat(o.top.color, Math.min(0.5, o.top.rough + 0.1)), wallEnd / 2, 1.15, 0.006, false)

    // island
    if (p.island) {
        const I = p.island
        activeFurnitureId=I.id||null
        baseRun({ id:I.id, x: I.x, z: I.z, w: I.w, d: 0.6, kind: "base" }, I.facing==="x"?"x":"z")
        add(box(I.w + 0.06, 0.05, I.d + 0.04), topM, I.x + I.w / 2, 0.845, I.z + I.d / 2 - 0.02)
        // waterfall ends
        add(box(0.05, 0.84, I.d + 0.04), topM, I.x - 0.005, 0.42, I.z + I.d / 2 - 0.02)
        add(box(0.05, 0.84, I.d + 0.04), topM, I.x + I.w + 0.005, 0.42, I.z + I.d / 2 - 0.02)
        ;(g as any).userData.blob(I.w + 0.5, I.d + 0.5, I.x + I.w / 2, I.z + I.d / 2, 0.75)
            // stools are separate editable units
        // pendants
        ;[-0.5, 0.5].forEach((f) => {
            const px = I.facing==="x"?I.x+I.w/2:I.x+I.w/2+f*Math.min(1,I.w*.45), pz = I.facing==="x"?I.z+I.d/2+f*Math.min(1,I.d*.45):I.z+I.d/2
            add(new T.CylinderGeometry(0.004, 0.004, H - 1.75, 6), mat("#1F2023", 0.5), px, 1.75 + (H - 1.75) / 2, pz, false)
            const shade = add(new T.ConeGeometry(0.2, 0.18, 40, 1, true), new T.MeshStandardMaterial({ color: "#E8E4DC", roughness: 0.6, side: T.DoubleSide, emissive: "#FFE2B0", emissiveIntensity: 0.15 }), px, 1.67, pz, false)
            shade.castShadow = false
            const bulb = new T.PointLight("#FFD9A0", 1.4, 3.2, 2); bulb.position.set(px, 1.6, pz); if(activeFurnitureId)bulb.userData.furnitureId=activeFurnitureId; g.add(bulb)
        })
        activeFurnitureId=null
    }

    if(Array.isArray(furniture)) furniture.filter(u=>u.kind==="stool").forEach(u=>fixtureGroup(u,()=>{
        const cx=u.x+u.w/2,cz=u.z+u.d/2,seat=add(new T.CylinderGeometry(.19,.19,.05,32),mat("#8C6A4E",.6),cx,.66,cz)
        seat.scale.set(u.w/.38,1,u.d/.38)
        ;(g as any).userData.blob(u.w+.15,u.d+.15,cx,cz,.5)
        ;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const lx=Math.min(.12,u.w*.32),lz=Math.min(.12,u.d*.32),leg=add(new T.CylinderGeometry(.012,.012,.64,8),mat("#1F2023",.4,.6),cx+a*lx,.32,cz+b*lz);leg.rotation.z=a*.06;leg.rotation.x=-b*.06})
    }))
    if(sinkUnit){
        const sk=p.sink
        fixtureGroup(sinkUnit,()=>{
            const sw=sinkUnit.w,sd=sinkUnit.d,tapZ=sk.onIsland?sk.z+Math.min(.25,sd*.55):sk.z-Math.min(.2,sd*.45)
            add(box(sw,0.008,sd),mat("#9EA2A6",0.25,0.9),sk.x,0.864,sk.z,false)
            add(box(Math.max(.12,sw-.05),0.004,Math.max(.12,sd-.05)),mat("#5E6266",0.35,0.9),sk.x,0.869,sk.z,false)
            add(new T.CylinderGeometry(0.014,0.016,0.32,16),handleM,sk.x,1.02,tapZ)
            const spout=add(new T.TorusGeometry(0.1,0.012,10,24,Math.PI),handleM,sk.x,1.18,tapZ+(sk.onIsland?-.1:.1));spout.rotation.y=Math.PI/2
        })
    }
    if(Array.isArray(furniture)) furniture.filter(u=>u.kind==="window").forEach(u=>{const cx=u.facing==="x"?.005:u.x+u.w/2,cz=u.facing==="x"?u.z+u.w/2:.005,y=u.elevation??.98,h=u.d,glass=new T.MeshStandardMaterial({color:"#F4F7FA",emissive:"#EAF1F8",emissiveIntensity:.8,roughness:.1,transparent:true,opacity:.78}),frame=mat("#2A2B2E",.5,.3);fixtureGroup(u,()=>{if(u.facing==="x"){add(box(.02,h,u.w),glass,cx,y+h/2,cz,false);add(box(.05,.05,u.w+.08),frame,cx+.01,y,cz,false);add(box(.05,.05,u.w+.08),frame,cx+.01,y+h,cz,false);add(box(.05,h+.08,.05),frame,cx+.01,y+h/2,u.z-.025,false);add(box(.05,h+.08,.05),frame,cx+.01,y+h/2,u.z+u.w+.025,false);add(box(.05,.025,u.w),frame,cx+.01,y+h/2,cz,false)}else{add(box(u.w,h,.02),glass,cx,y+h/2,cz,false);add(box(u.w+.08,.05,.05),frame,cx,y,cz+.01,false);add(box(u.w+.08,.05,.05),frame,cx,y+h,cz+.01,false);add(box(.05,h+.08,.05),frame,u.x-.025,y+h/2,cz+.01,false);add(box(.05,h+.08,.05),frame,u.x+u.w+.025,y+h/2,cz+.01,false);add(box(.025,h,.05),frame,cx,y+h/2,cz+.01,false)}},false,{x:cx,z:cz})})
    const selected=furniture.find(u=>u.id===o.selectedId)
    if(selected){const isWindow=selected.kind==="window",fixture=selected.kind==="sink"||selected.kind==="cooktop",sh=isWindow?selected.d:selected.kind==="tall"?2.2:selected.kind==="wall"?.72:selected.kind==="stool"?.68:fixture?.18:.9,sy=isWindow?(selected.elevation??.98)+sh/2:selected.kind==="wall"?1.45+sh/2:fixture?.94:sh/2,ow=isWindow&&selected.facing==="x"?.06:selected.w,od=isWindow?(selected.facing==="x"?selected.w:.06):selected.d,ox=isWindow&&selected.facing==="x"?.005:selected.x+selected.w/2,oz=isWindow?(selected.facing==="x"?selected.z+selected.w/2:.005):selected.z+selected.d/2;const outline=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(ow+.05,sh+.05,od+.05)),new T.LineBasicMaterial({color:"#C59B63"}));outline.position.set(ox,sy,oz);outline.userData.furnitureId=selected.id;g.add(outline)}
    return g
}

function Kitchen3D({ opts, view, onFail, onMove, onSelect }: { opts: Opts; view: View; onFail: () => void; onMove:(id:string,patch:Partial<FurnitureUnit>)=>void; onSelect:(id:string)=>void }) {
    const host = React.useRef<HTMLDivElement>(null)
    const api = React.useRef<any>(null)
    const optsRef = React.useRef(opts), onMoveRef=React.useRef(onMove),onSelectRef=React.useRef(onSelect)
    optsRef.current=opts;onMoveRef.current=onMove;onSelectRef.current=onSelect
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
            const raycaster = new T.Raycaster(), ndc = new T.Vector2(), ground = new T.Plane(new T.Vector3(0,1,0),0), hitPoint = new T.Vector3()
            let drag: {id:string;x:number;z:number;offsetX:number;offsetZ:number;w:number;d:number;moved:boolean;pointerId:number}|null=null
            const setRay = (e:PointerEvent) => { const r=renderer.domElement.getBoundingClientRect();ndc.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);raycaster.setFromCamera(ndc,camera) }
            const onPointerDown = (e:PointerEvent) => {
                if(!group)return
                setRay(e)
                const hits=raycaster.intersectObjects(group.children,true)
                let id:string|null=null
                for(const h of hits){let n:any=h.object;while(n&&n!==group){if(n.userData?.furnitureId){id=n.userData.furnitureId;break}n=n.parent}if(id)break}
                if(!id)return
                onSelectRef.current(id)
                const current=optsRef.current, units=current.furniture??seedFurniture(current.layout,current.W,current.D),unit=units.find(u=>u.id===id)
                if(!unit||!raycaster.ray.intersectPlane(ground,hitPoint))return
                drag={id,x:unit.x,z:unit.z,offsetX:hitPoint.x-unit.x,offsetZ:hitPoint.z-unit.z,w:unit.w,d:unit.d,moved:false,pointerId:e.pointerId}
                controls.enabled=false;tween=null;renderer.domElement.style.cursor="grabbing"
                try{renderer.domElement.setPointerCapture(e.pointerId)}catch{}
                e.preventDefault();e.stopImmediatePropagation()
            }
            const onPointerMove = (e:PointerEvent) => {
                if(!drag)return
                setRay(e)
                if(!raycaster.ray.intersectPlane(ground,hitPoint))return
                const current=optsRef.current,unit=(current.furniture??seedFurniture(current.layout,current.W,current.D)).find(u=>u.id===drag?.id);let nx:number,nz:number;if(unit?.kind==="window"&&unit.facing==="x"){nx=0;nz=Math.round(Math.min(current.D-drag.w,Math.max(0,hitPoint.z-drag.offsetZ))*20)/20}else if(unit?.kind==="window"){nx=Math.round(Math.min(current.W-drag.w,Math.max(0,hitPoint.x-drag.offsetX))*20)/20;nz=0}else{nx=Math.round(Math.min(current.W-drag.w,Math.max(0,hitPoint.x-drag.offsetX))*20)/20;nz=Math.round(Math.min(current.D-drag.d,Math.max(0,hitPoint.z-drag.offsetZ))*20)/20}
                const dx=nx-drag.x,dz=nz-drag.z
                if(Math.abs(dx)+Math.abs(dz)<0.001)return
                group?.updateMatrixWorld(true)
                group?.traverse((obj:any)=>{if(obj.userData?.furnitureId===drag?.id&&obj.parent){const wp=new T.Vector3();obj.getWorldPosition(wp);wp.x+=dx;wp.z+=dz;obj.parent.worldToLocal(wp);obj.position.copy(wp)}})
                group?.updateMatrixWorld(true)
                drag.x=nx;drag.z=nz;drag.moved=true
                e.preventDefault();e.stopImmediatePropagation()
            }
            const onPointerUp = (e:PointerEvent) => {
                if(!drag)return
                const finished=drag;drag=null;controls.enabled=true;renderer.domElement.style.cursor="grab"
                try{if(renderer.domElement.hasPointerCapture(e.pointerId))renderer.domElement.releasePointerCapture(e.pointerId)}catch{}
                if(finished.moved)onMoveRef.current(finished.id,{x:finished.x,z:finished.z})
                e.stopImmediatePropagation()
            }
            renderer.domElement.style.cursor="grab"
            renderer.domElement.addEventListener("pointerdown",onPointerDown,true)
            renderer.domElement.addEventListener("pointermove",onPointerMove,true)
            renderer.domElement.addEventListener("pointerup",onPointerUp,true)
            renderer.domElement.addEventListener("pointercancel",onPointerUp,true)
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
            api.current = { rebuild, goTo, cleanup: () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); renderer.domElement.removeEventListener("pointerdown",onPointerDown,true); renderer.domElement.removeEventListener("pointermove",onPointerMove,true); renderer.domElement.removeEventListener("pointerup",onPointerUp,true); renderer.domElement.removeEventListener("pointercancel",onPointerUp,true); controls.dispose(); if (group) dispose(group); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove() }, first: true }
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
    }, [state, opts.layout, opts.W, opts.D, opts.H, opts.furniture, opts.selectedId, opts.finish, opts.top, opts.handle])

    React.useEffect(() => {
        const a = api.current
        if (a && state === "ready" && !a.first) a.goTo(view, opts.W, opts.D)
    }, [view, state])

    return (
        <div className="mp-3d" ref={host} role="application" aria-label={"Cuisine " + opts.layout + " en 3D, " + opts.W.toFixed(2) + " par " + opts.D.toFixed(2) + " mètres, façades " + opts.finish.name + ", plan de travail " + opts.top.name + ", poignées " + opts.handle.name}>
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



type FurnitureKind = "base" | "wall" | "tall" | "island" | "sink" | "cooktop" | "stool" | "window"
type FurnitureUnit = {id:string;kind:FurnitureKind;x:number;z:number;w:number;d:number;elevation?:number;facing:"x"|"z";reverse:boolean}
const furnitureLabels:Record<FurnitureKind,string>={base:"Meuble bas",wall:"Meuble haut",tall:"Colonne",island:"Îlot",sink:"Évier",cooktop:"Plaque de cuisson",stool:"Tabouret",window:"Fenêtre"}
function seedFurniture(layout:Layout,W:number,D:number):FurnitureUnit[]{
 const p=planFor(layout,W,D),units:FurnitureUnit[]=[]
 p.base.forEach((b,run)=>{const side=run===1&&layout==="En L";const len=side?b.d:b.w;const count=Math.max(1,Math.round(len/.6));for(let i=0;i<count;i++)units.push({id:"base-"+run+"-"+i,kind:"base",x:b.x+(side?0:i*len/count),z:b.z+(side?i*len/count:0),w:side?b.w:len/count,d:side?len/count:b.d,facing:side?"x":"z",reverse:run===1&&layout==="Couloir"})})
 p.tall.forEach((b,i)=>units.push({...b,id:"tall-"+i,kind:"tall",facing:"z",reverse:false}))
 if(p.island){units.push({...p.island,id:"island-0",kind:"island",facing:"z",reverse:false});const seats=Math.max(2,Math.floor(p.island.w/.6));for(let i=0;i<seats;i++)units.push({id:"stool-"+i,kind:"stool",x:Math.min(W-.38,Math.max(0,p.island.x+(i+.5)*(p.island.w/seats)-.19)),z:Math.min(D-.38,Math.max(0,p.island.z+p.island.d+.12)),w:.38,d:.38,facing:"z",reverse:false})}
 const end=p.tall.length?W-.62:W;const hx=p.hob.x
 ;[[0,hx-.45],[hx+.45,end]].forEach(([a,b],seg)=>{if(b-a<.3)return;const n=Math.max(1,Math.round((b-a)/.6));for(let i=0;i<n;i++)units.push({id:"wall-"+seg+"-"+i,kind:"wall",x:a+i*(b-a)/n,z:0,w:(b-a)/n,d:.34,facing:"z",reverse:false})})
 units.push({id:"fixture-sink",kind:"sink",x:p.sink.x-.275,z:p.sink.z-.21,w:.55,d:.42,facing:"z",reverse:false})
 units.push({id:"fixture-cooktop",kind:"cooktop",x:p.hob.x-.3,z:p.hob.z-.25,w:.6,d:.5,facing:"z",reverse:false})
 units.push({id:"window-0",kind:"window",x:0,z:Math.min(Math.max(0,D-1),2.6),w:1,d:1.1,elevation:.98,facing:"x",reverse:false})
 const movable=units.filter(u=>u.kind==="sink"||u.kind==="cooktop"||u.kind==="stool"||u.kind==="window")
 return [...units.filter(u=>u.kind!=="sink"&&u.kind!=="cooktop"&&u.kind!=="stool"&&u.kind!=="window").slice(0,30-movable.length),...movable]
}
function sanitizeFurniture(raw:any,W:number,D:number,layout:Layout="En L",migrateFixtures=false,migrateStools=false,migrateWindows=false,H=2.7):FurnitureUnit[]|null {
 if(!Array.isArray(raw))return null
 const items:any[]=raw.slice(0,30).filter(u=>u&&["base","wall","tall","island","sink","cooktop","stool","window"].includes(u.kind))
 if(migrateFixtures||migrateStools||migrateWindows){seedFurniture(layout,W,D).filter(u=>(migrateFixtures&&(u.kind==="sink"||u.kind==="cooktop"))||(migrateStools&&u.kind==="stool")||(migrateWindows&&u.kind==="window")).forEach(f=>{if(items.length<30&&!items.some(u=>u.id===f.id||u.kind===f.kind&&u.kind!=="stool"&&u.kind!=="window"))items.push(f)})}
 return items.map((u,i)=>{const fixture=u.kind==="sink"||u.kind==="cooktop",stool=u.kind==="stool",windowUnit=u.kind==="window",facing=u.facing==="x"?"x":"z",wallLength=facing==="x"?D:W;const w=bounded(u.w,windowUnit?.4:fixture?.2:stool?.25:.3,windowUnit?Math.min(3,wallLength):Math.min(3,W),windowUnit?1:u.kind==="sink"?.55:stool?.38:.6),d=bounded(u.d,windowUnit?.4:fixture?.18:stool?.25:.25,windowUnit?Math.min(2.2,H-.2):Math.min(1.5,D),windowUnit?1.1:u.kind==="sink"?.42:u.kind==="cooktop"?.5:stool?.38:.6);return{id:typeof u.id==="string"?u.id.slice(0,80):"unit-"+i,kind:u.kind,x:windowUnit?(facing==="x"?0:bounded(u.x,0,W-w,0)):bounded(u.x,0,W-w,0),z:windowUnit?(facing==="x"?bounded(u.z,0,D-w,0):0):bounded(u.z,0,D-d,0),w,d,elevation:windowUnit?bounded(u.elevation,.2,Math.max(.2,H-d),.98):u.elevation,facing,reverse:!!u.reverse}})
}
function furniturePlan(layout:Layout,W:number,D:number,units:FurnitureUnit[]|null|undefined):Plan {
 const p=planFor(layout,W,D);if(!Array.isArray(units))return p
 const base=units.filter(u=>u.kind==="base") as Box[],tall=units.filter(u=>u.kind==="tall") as Box[],island=(units.find(u=>u.kind==="island")||null) as Box|null
 const sinkUnit=units.find(u=>u.kind==="sink"),hobUnit=units.find(u=>u.kind==="cooktop")
 const sink=sinkUnit?{x:sinkUnit.x+sinkUnit.w/2,z:sinkUnit.z+sinkUnit.d/2,onIsland:!!island&&sinkUnit.x+sinkUnit.w/2>=island.x&&sinkUnit.x+sinkUnit.w/2<=island.x+island.w&&sinkUnit.z+sinkUnit.d/2>=island.z&&sinkUnit.z+sinkUnit.d/2<=island.z+island.d}:p.sink
 const hob=hobUnit?{x:hobUnit.x+hobUnit.w/2,z:hobUnit.z+hobUnit.d/2}:p.hob
 return {...p,base,tall,island,sink,hob}
}
function furnitureOverlap(a:FurnitureUnit,b:FurnitureUnit){
 if(a.kind==="window"||b.kind==="window")return false
 const fixture=(u:FurnitureUnit)=>u.kind==="sink"||u.kind==="cooktop",mounted=(u:FurnitureUnit)=>u.kind==="base"||u.kind==="island"||u.kind==="wall"
 if((fixture(a)&&mounted(b))||(fixture(b)&&mounted(a)))return false
 if((a.kind==="wall"&&(b.kind==="base"||b.kind==="island"||b.kind==="stool"))||(b.kind==="wall"&&(a.kind==="base"||a.kind==="island"||a.kind==="stool")))return false
 return a.x<b.x+b.w-.015&&a.x+a.w>b.x+.015&&a.z<b.z+b.d-.015&&a.z+a.d>b.z+.015
}
function freeFurniturePosition(unit:FurnitureUnit,units:FurnitureUnit[],W:number,D:number):FurnitureUnit|null{
 const step=.1,initial={...unit,x:Math.min(W-unit.w,Math.max(0,unit.x)),z:Math.min(D-unit.d,Math.max(0,unit.z))}
 if(!units.some(o=>furnitureOverlap(initial,o)))return initial
 for(let zi=0;zi<=Math.floor((D-unit.d)/step);zi++)for(let xi=0;xi<=Math.floor((W-unit.w)/step);xi++){const u={...unit,x:Math.round(xi*step*100)/100,z:Math.round(zi*step*100)/100};if(!units.some(o=>furnitureOverlap(u,o)))return u}
 return null
}




function FurnitureEditor({units,W,D,H,onAdd,onPatch,onRemove,onReset,onSelect,onDuplicate,selectedId,message}:{units:FurnitureUnit[];W:number;D:number;H:number;onAdd:(kind:FurnitureKind,width?:number)=>void;onPatch:(id:string,patch:Partial<FurnitureUnit>)=>void;onRemove:(id:string)=>void;onReset:()=>void;onSelect:(id:string)=>void;onDuplicate:(id:string)=>void;selectedId:string|null;message:string}) {
 const [category,setCategory]=React.useState("Tous"),[query,setQuery]=React.useState("")
 const selectedRow=React.useRef<HTMLDivElement|null>(null)
 React.useEffect(()=>{selectedRow.current?.scrollIntoView({block:"nearest",behavior:"smooth"})},[selectedId])
 const conflicts=units.filter((u,i)=>u.kind!=="window"&&units.some((v,j)=>i!==j&&furnitureOverlap(u,v))).length
 const furniturePhotos={
  compact:"https://images.unsplash.com/photo-1721274505165-49edde1875cc?auto=format&fit=crop&w=640&q=80",
  classic:"https://images.unsplash.com/photo-1778074976002-6e5d96cc294a?auto=format&fit=crop&w=640&q=80",
  wide:"https://images.unsplash.com/photo-1761656630581-69a58e4e1c09?auto=format&fit=crop&w=640&q=80",
  wall:"https://images.unsplash.com/photo-1764526624453-db32c24eca55?auto=format&fit=crop&w=640&q=80",
  island:"https://images.unsplash.com/photo-1764526624453-db32c24eca55?auto=format&fit=crop&w=640&q=80",
  sink:"https://images.unsplash.com/photo-1778040971614-06f2329d8d31?auto=format&fit=crop&w=640&q=80",
  cooktop:"https://images.unsplash.com/photo-1713707131882-5086e8fd53b8?auto=format&fit=crop&w=640&q=80",
  stool:"https://images.unsplash.com/photo-1774521044355-508615f287ca?auto=format&fit=crop&w=640&q=80",
  window:"https://images.unsplash.com/photo-1713707131882-5086e8fd53b8?auto=format&fit=crop&w=640&q=80"
 }
 const catalog=[
  {kind:"base" as FurnitureKind,label:"Meuble bas · 40 cm",width:.4,detail:"Rangement compact",photo:furniturePhotos.compact},
  {kind:"base" as FurnitureKind,label:"Meuble bas · 60 cm",width:.6,detail:"Format classique",photo:furniturePhotos.classic},
  {kind:"base" as FurnitureKind,label:"Meuble bas · 80 cm",width:.8,detail:"Grand rangement",photo:furniturePhotos.wide},
  {kind:"wall" as FurnitureKind,label:"Meuble haut · 60 cm",width:.6,detail:"Rangement mural",photo:furniturePhotos.wall},
  {kind:"tall" as FurnitureKind,label:"Colonne · 60 cm",width:.6,detail:"Four ou réserve",photo:furniturePhotos.wide},
  {kind:"island" as FurnitureKind,label:"Îlot central",width:1.8,detail:"Plan et assises",photo:furniturePhotos.island},
  {kind:"sink" as FurnitureKind,label:"Évier",width:.55,detail:"Bac et robinet déplaçables",photo:furniturePhotos.sink},
  {kind:"cooktop" as FurnitureKind,label:"Plaque de cuisson",width:.6,detail:"Plaque et hotte déplaçables",photo:furniturePhotos.cooktop},
  {kind:"stool" as FurnitureKind,label:"Tabouret",width:.38,detail:"Assise indépendante pour l’îlot",photo:furniturePhotos.stool},
  {kind:"window" as FurnitureKind,label:"Fenêtre · 100 cm",width:1,detail:"Ouverture vitrée indépendante",photo:furniturePhotos.window}
 ]
 const categories=["Tous","Îlot","Bas","Hauts","Électro","Assises","Fenêtre"]
 const visibleCatalog=catalog.filter(item=>{const group=item.kind==="window"?"Fenêtre":item.kind==="sink"||item.kind==="cooktop"?"Électro":item.kind==="island"?"Îlot":item.kind==="stool"?"Assises":item.kind==="base"?"Bas":"Hauts";return(category==="Tous"||category===group)&&(!query.trim()||(item.label+" "+item.detail).toLowerCase().includes(query.trim().toLowerCase()))})
 const selected=units.find(u=>u.id===selectedId)||null
 const selectedIndex=selected?units.findIndex(u=>u.id===selected.id): -1
 const isWindow=selected?.kind==="window"
 const wallLength=selected?.facing==="x"?D:W
 const fields:Array<["w"|"d"|"x"|"z"|"elevation",string,number,number]>=selected?(isWindow?[["w","Largeur (m)",.4,Math.min(3,wallLength)],["d","Hauteur (m)",.4,Math.min(2.2,H-.2)],[selected.facing==="x"?"z":"x","Position sur le mur (m)",0,wallLength-selected.w],["elevation","Bas de la fenêtre (m)",.2,Math.max(.2,H-selected.d)]]:[["w","Largeur (m)",selected.kind==="stool"?.25:selected.kind==="sink"||selected.kind==="cooktop"?.2:.3,Math.min(3,W)],["d","Profondeur (m)",selected.kind==="stool"?.25:selected.kind==="sink"||selected.kind==="cooktop"?.18:.25,Math.min(1.5,D)],["x","Position X (m)",0,W-selected.w],["z","Position profondeur (m)",0,D-selected.d]]):[]
 const description=selected?(selected.kind==="wall"?"Meuble haut placé à 1,45 m du sol dans l’esquisse.":selected.kind==="tall"?"Colonne de hauteur indicative 2,20 m.":selected.kind==="island"?"L’îlot comprend un plan de travail et des assises indicatives.":selected.kind==="sink"?"Évier indépendant : déplacez-le sur le plan de travail de votre choix.":selected.kind==="cooktop"?"Plaque indépendante : la hotte se déplace avec elle.":selected.kind==="stool"?"Tabouret indépendant : déplacez-le dans la pièce ou près de l’îlot.":isWindow?"Fenêtre indépendante : choisissez son mur, sa taille et sa hauteur.":"Meuble bas avec plan de travail, de hauteur indicative 0,87 m."):""
 return <section className="kw-furniture"><div className="kw-furn-heading"><div><span className="kw-section-label">CATALOGUE D’AGENCEMENT</span><h3>Meubles & modules</h3></div><span className="kw-count-pill">{units.length} / 30</span></div><p className="kw-help">Choisissez un module, puis ajustez son placement dans la scène 3D.</p>
 {selected?<div className="kw-inspector"><div className="kw-inspector-head"><div><span className="kw-selected-tag">Objet sélectionné</span><h4>{furnitureLabels[selected.kind]}</h4><p>Objet {String(selectedIndex+1).padStart(2,"0")} · {Math.round(selected.w*100)} × {Math.round(selected.d*100)} cm</p></div><button type="button" className="kw-inspector-close" aria-label="Désélectionner l’objet" onClick={()=>onSelect("")}>×</button></div><div className="kw-fields kw-inspector-fields">{fields.map(([key,label,min,max])=><label key={key} className="kw-field"><span>{label}</span><input type="number" min={min} max={max} step=".05" value={Math.round(Number(selected[key]??0)*100)/100} onChange={e=>{if(e.target.value!=="")onPatch(selected.id,{[key]:Number(e.target.value)})}}/></label>)}</div><label className="kw-field kw-orientation-field"><span>{isWindow?"Mur":selected.kind==="sink"||selected.kind==="cooktop"||selected.kind==="stool"?"Rotation":selected.kind==="island"?"Orientation des façades":"Orientation de la façade"}</span><select value={isWindow?(selected.facing==="x"?"Mur gauche":"Mur du fond"):selected.facing==="x"?"90°":selected.reverse?"Fond":"0°"} onChange={e=>{if(isWindow){const side=e.target.value==="Mur gauche"?"x":"z",position=side==="x"?selected.z:selected.x;onPatch(selected.id,{facing:side,x:side==="x"?0:bounded(position,0,W-selected.w,0),z:side==="x"?bounded(position,0,D-selected.w,0):0})}else onPatch(selected.id,{facing:e.target.value==="90°"?"x":"z",reverse:selected.kind==="island"?false:e.target.value==="Fond"})}}>{isWindow?<><option>Mur gauche</option><option>Mur du fond</option></>:selected.kind==="sink"||selected.kind==="cooktop"||selected.kind==="island"||selected.kind==="stool"?<><option value="0°">0°</option><option value="90°">90°</option></>:<><option value="0°">Avant</option><option value="90°">Droite</option><option value="Fond">Fond</option></>}</select></label><div className="kw-inspector-footer"><p className="kw-help">{description}</p><div className="kw-inspector-actions">{!["island","sink","cooktop"].includes(selected.kind)&&<button type="button" className="kw-secondary" onClick={()=>onDuplicate(selected.id)}>Dupliquer</button>}<button type="button" className="kw-link" onClick={()=>onRemove(selected.id)}>Retirer</button></div></div></div>:<div className="kw-inspector-empty"><span>✦</span><div><strong>Aucun objet sélectionné</strong><p>Sélectionnez un objet dans la scène 3D ou dans votre liste pour afficher ses réglages ici.</p></div></div>}
 <div className="kw-library-toolbar"><div className="kw-library-tabs" role="group" aria-label="Catégorie d’objets" style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:5}}>{categories.map(c=><button type="button" key={c} style={{width:"100%",minWidth:0,padding:"6px 3px",textAlign:"center",whiteSpace:"nowrap"}} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="kw-library-search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Rechercher un objet" placeholder="Rechercher…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" aria-label="Effacer la recherche" onClick={()=>setQuery("")}>×</button>}</label></div>
 <div className="kw-catalog-meta"><span>{visibleCatalog.length} objets à ajouter</span><span>Choisissez un modèle</span></div>
 <div className="kw-furn-catalog">{visibleCatalog.map(item=><button type="button" key={item.label} disabled={units.length>=30||(["island","sink","cooktop"].includes(item.kind)&&units.some(u=>u.kind===item.kind))} onClick={()=>onAdd(item.kind,item.width)}><img className="kw-catalog-image" src={item.photo} alt="" loading="lazy" decoding="async"/><strong>{item.label}</strong><small>{item.detail}</small><em>{units.some(u=>u.kind===item.kind)&&["island","sink","cooktop"].includes(item.kind)?"Déjà ajouté":"+ Ajouter"}</em></button>)}</div>
 {!visibleCatalog.length&&<div className="kw-empty kw-search-empty">Aucun objet ne correspond. Essayez un autre terme ou une autre catégorie.</div>}
 {message&&<p className="kw-furn-status" role="status">{message}</p>}
 {conflicts>0&&<p className="kw-furn-status" role="status">{conflicts} éléments se chevauchent. Vérifiez leurs positions et leurs dimensions sur le plan.</p>}
 <div className="kw-object-section"><div className="kw-object-heading"><div><span className="kw-section-label">VOTRE PROJET</span><h4>Objets dans la pièce</h4></div><span>{units.length} objet{units.length===1?"":"s"}</span></div>
 
 <div className="kw-object-list">{!units.length&&<div className="kw-empty">La pièce est vide. Ajoutez votre premier objet.</div>}{units.map((u,i)=>{const active=selectedId===u.id,meta=u.kind==="window"?(u.facing==="x"?"Mur gauche":"Mur du fond")+" · "+Math.round(u.w*100)+" × "+Math.round(u.d*100)+" cm":Math.round(u.w*100)+" × "+Math.round(u.d*100)+" cm";return <div className="kw-object-row" key={u.id} ref={active?selectedRow:undefined}><button type="button" className="kw-object-select" aria-pressed={active} onClick={()=>onSelect(u.id)}><span className="kw-object-index">{String(i+1).padStart(2,"0")}</span><span className="kw-object-name"><strong>{furnitureLabels[u.kind]}</strong><small>{meta}</small></span><span className="kw-object-arrow" aria-hidden="true">{active?"●":"›"}</span></button><button type="button" className="kw-object-remove" aria-label={"Retirer "+furnitureLabels[u.kind]+" "+(i+1)} onClick={()=>onRemove(u.id)}>×</button></div>})}</div></div>
 <button type="button" className="kw-link kw-reset" onClick={onReset}>Recharger les meubles et fenêtres de cette implantation</button><p className="kw-help">Les dimensions sont indicatives. Ouvertures, réseaux et faisabilité restent à vérifier avec votre conseiller.</p></section>
}
type Repere = { id: string; type: string; wall: string; offset: number; size: number }
type ProjectDraft = { furniture?: FurnitureUnit[] | null; fixtureControlMigrated?:boolean; stoolControlMigrated?:boolean; windowControlMigrated?:boolean; W: number; D: number; H: number; layout: Layout; fi: number; ti: number; hi: number; points: Repere[]; cooks: string; priorities: string[]; appliances: string[]; usage: string; budget: string; currency: string; timing: string; name: string; notes: string }
const initialDraft: ProjectDraft = { furniture:null, fixtureControlMigrated:true, stoolControlMigrated:true, windowControlMigrated:true, W: 4.8, D: 3.6, H: 2.7, layout: "Îlot", fi: 0, ti: 0, hi: 0, points: [], cooks: "2", priorities: ["Rangements"], appliances: ["Four", "Réfrigérateur"], usage: "", budget: "", currency: "MAD", timing: "", name: "", notes: "" }
const draftKey = "mosa:kitchen-workspace:v1"
const bounded = (n: unknown, low: number, high: number, fallback: number) => typeof n === "number" && Number.isFinite(n) ? Math.min(high, Math.max(low,n)) : fallback
function normalizeDraft(raw: any): ProjectDraft {
 const d = raw && typeof raw === "object" ? raw : {}
 const W=bounded(d.W,2.4,8,4.8),D=bounded(d.D,2.4,8,3.6),H=bounded(d.H,2.2,3.4,2.7),layout:Layout=layouts.includes(d.layout)?d.layout:"Îlot"
 const str=(v:any,max=1500)=> typeof v==="string"?v.slice(0,max):""
 const allowed=(v:any,opts:string[])=>Array.isArray(v)?v.filter((x:any)=>opts.includes(x)):[]
 const points:Repere[]=(Array.isArray(d.points)?d.points:[]).slice(0,12).map((p:any,i:number)=>{const wall=["Fond","Gauche","Droite","Avant"].includes(p.wall)?p.wall:"Fond";const limit=wall==="Fond"||wall==="Avant"?W:D;const size=bounded(p.size,.1,Math.min(2,limit),.9);return{id:String(i),type:["Porte","Fenêtre","Eau","Prise"].includes(p.type)?p.type:"Porte",wall,size,offset:bounded(p.offset,0,limit-size,0)}})
 return {furniture:sanitizeFurniture(d.furniture,W,D,layout,d.fixtureControlMigrated!==true,d.stoolControlMigrated!==true,d.windowControlMigrated!==true,H),fixtureControlMigrated:true,stoolControlMigrated:true,windowControlMigrated:true,W,D,H,layout,fi:Math.round(bounded(d.fi,0,finishes.length-1,0)),ti:Math.round(bounded(d.ti,0,tops.length-1,0)),hi:Math.round(bounded(d.hi,0,handlesList.length-1,0)),points,cooks:["1","2","3 ou plus"].includes(d.cooks)?d.cooks:"2",priorities:allowed(d.priorities,["Rangements","Repas sur place","Cuisine à plusieurs","Plan de travail","Entretien simple"]),appliances:allowed(d.appliances,["Four","Réfrigérateur","Lave-vaisselle","Micro-ondes","Plaque","Hotte"]),usage:str(d.usage),budget:str(d.budget,60),currency:d.currency==="EUR"?"EUR":"MAD",timing:str(d.timing,120),name:str(d.name,100),notes:str(d.notes)}
}


function ConstraintPlan({draft,onMove,onSelect,selectedId}:{draft:ProjectDraft;onMove:(id:string,patch:Partial<FurnitureUnit>)=>void;onSelect:(id:string)=>void;selectedId:string|null}) {
 const {W,D}=draft;const s=Math.min(700/W,460/D),x=90,y=75,w=W*s,h=D*s;const plan=furniturePlan(draft.layout,W,D,draft.furniture);const drag=React.useRef<{id:string;offsetX:number;offsetZ:number}|null>(null);const units=draft.furniture??seedFurniture(draft.layout,W,D)
 const point=(e:React.PointerEvent<SVGGElement>)=>{const svg=e.currentTarget.ownerSVGElement,ctm=svg?.getScreenCTM();if(!svg||!ctm)return null;const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(ctm.inverse())}
 const stop=(e:React.PointerEvent<SVGGElement>)=>{if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);drag.current=null}
 return <svg viewBox="0 0 900 650" role="application" aria-label="Plan de cuisine interactif. Sélectionnez un meuble ou une fenêtre puis faites-le glisser pour le déplacer. Utilisez les flèches du clavier pour l’ajuster." style={{width:"100%",height:"100%",display:"block",touchAction:"none"}}>
 <rect width="900" height="650" fill="#EFEDE6"/><rect x={x} y={y} width={w} height={h} fill="#F6F1E8" stroke="#4B5B30" strokeWidth="5"/>
 {[...plan.base,...plan.tall,...(plan.island?[plan.island]:[])].map((b,i)=><rect key={i} x={x+b.x*s} y={y+b.z*s} width={b.w*s} height={b.d*s} fill={finishes[draft.fi].color} stroke="#EFEDE6" strokeWidth="2"/>)}
 {units.map((u,i)=>{const isWindow=u.kind==="window",leftWindow=isWindow&&u.facing==="x",ux=isWindow?(leftWindow?x-4:x+u.x*s):x+u.x*s,uy=isWindow?(leftWindow?y+u.z*s:y-4):y+u.z*s,uw=isWindow?(leftWindow?8:u.w*s):u.w*s,uh=isWindow?(leftWindow?u.w*s:8):u.d*s,cy=isWindow?(leftWindow?y+(u.z+u.w/2)*s:y):y+(u.z+u.d/2)*s
 return <g key={u.id} role="button" tabIndex={0} aria-label={furnitureLabels[u.kind]+" "+(i+1)+(isWindow?", "+Math.round(u.w*100)+" cm wide by "+Math.round(u.d*100)+" cm high":", "+Math.round(u.w*100)+" by "+Math.round(u.d*100)+" centimètres")+". Faites glisser pour déplacer."} style={{cursor:"grab",touchAction:"none"}} onPointerDown={e=>{const p=point(e);if(!p)return;onSelect(u.id);e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:u.id,offsetX:(p.x-x)/s-u.x,offsetZ:(p.y-y)/s-u.z};e.preventDefault()}} onPointerMove={e=>{if(drag.current?.id!==u.id)return;const p=point(e);if(!p)return;if(isWindow){if(u.facing==="x"){const nz=Math.round(bounded((p.y-y)/s-drag.current.offsetZ,0,D-u.w,u.z)*20)/20;onMove(u.id,{x:0,z:nz})}else{const nx=Math.round(bounded((p.x-x)/s-drag.current.offsetX,0,W-u.w,u.x)*20)/20;onMove(u.id,{x:nx,z:0})}}else{const nx=Math.round(bounded((p.x-x)/s-drag.current.offsetX,0,W-u.w,u.x)*20)/20,nz=Math.round(bounded((p.y-y)/s-drag.current.offsetZ,0,D-u.d,u.z)*20)/20;onMove(u.id,{x:nx,z:nz})}}} onPointerUp={stop} onPointerCancel={stop} onKeyDown={e=>{const delta=e.shiftKey?.5:.1;const patch:Partial<FurnitureUnit>={};if(isWindow){if(u.facing==="x"){if(e.key==="ArrowUp"||e.key==="ArrowLeft")patch.z=Math.max(0,u.z-delta);if(e.key==="ArrowDown"||e.key==="ArrowRight")patch.z=Math.min(D-u.w,u.z+delta)}else{if(e.key==="ArrowLeft"||e.key==="ArrowUp")patch.x=Math.max(0,u.x-delta);if(e.key==="ArrowRight"||e.key==="ArrowDown")patch.x=Math.min(W-u.w,u.x+delta)}}else{if(e.key==="ArrowLeft")patch.x=Math.max(0,u.x-delta);if(e.key==="ArrowRight")patch.x=Math.min(W-u.w,u.x+delta);if(e.key==="ArrowUp")patch.z=Math.max(0,u.z-delta);if(e.key==="ArrowDown")patch.z=Math.min(D-u.d,u.z+delta)}if(Object.keys(patch).length){e.preventDefault();onSelect(u.id);onMove(u.id,patch)}}}>
 <rect x={ux} y={uy} width={uw} height={uh} rx={isWindow?1:3} fill={isWindow?"#D7EDF0":u.kind==="wall"?"rgba(255,255,255,.65)":u.kind==="sink"?"#E6EEF0":u.kind==="cooktop"?"#45484B":"rgba(255,255,255,.24)"} stroke={selectedId===u.id?"#B98955":isWindow?"#4C8994":u.kind==="wall"?"#1C2417":"#4B5B30"} strokeWidth={selectedId===u.id?4:2} strokeDasharray={u.kind==="wall"?"6 3":undefined}/>
 {isWindow?<><line x1={leftWindow?x-1:ux+uw/2} x2={leftWindow?x+3:ux+uw/2} y1={leftWindow?uy+uh/2:uy-1} y2={leftWindow?uy+uh/2:uy+3} stroke="#4C8994" strokeWidth="2"/><text x={leftWindow?x+8:ux+uw/2} y={leftWindow?cy+4:y+12} textAnchor={leftWindow?"start":"middle"} fill="#1C2417" fontWeight="700" fontSize="11" pointerEvents="none">Fenêtre {i+1}</text></>:u.kind==="sink"?<><rect x={x+(u.x+.08)*s} y={y+(u.z+.07)*s} width={Math.max(0,(u.w-.16)*s)} height={Math.max(0,(u.d-.14)*s)} rx="4" fill="none" stroke="#87969A" strokeWidth="2"/><text x={x+(u.x+u.w/2)*s} y={y+(u.z+u.d/2)*s+4} textAnchor="middle" fill="#1C2417" fontWeight="700" fontSize="11" pointerEvents="none">Évier</text></>:u.kind==="cooktop"?<><circle cx={x+(u.x+u.w*.32)*s} cy={y+(u.z+u.d*.32)*s} r={Math.min(u.w,u.d)*s*.11} fill="none" stroke="#EFEDE6" strokeWidth="2"/><circle cx={x+(u.x+u.w*.68)*s} cy={y+(u.z+u.d*.32)*s} r={Math.min(u.w,u.d)*s*.11} fill="none" stroke="#EFEDE6" strokeWidth="2"/><circle cx={x+(u.x+u.w*.32)*s} cy={y+(u.z+u.d*.68)*s} r={Math.min(u.w,u.d)*s*.11} fill="none" stroke="#EFEDE6" strokeWidth="2"/><circle cx={x+(u.x+u.w*.68)*s} cy={y+(u.z+u.d*.68)*s} r={Math.min(u.w,u.d)*s*.11} fill="none" stroke="#EFEDE6" strokeWidth="2"/></>:<text x={x+(u.x+u.w/2)*s} y={y+(u.z+u.d/2)*s+5} textAnchor="middle" fill="#1C2417" fontWeight="700" fontSize="14" pointerEvents="none">{i+1}</text>}</g>})}
 <text x={x+w/2} y={35} textAnchor="middle" fill="#1C2417" fontSize="20">{W.toFixed(2)} m · Mur du fond</text><text x={x+w/2} y={y+h+42} textAnchor="middle" fill="#1C2417" fontSize="18">{D.toFixed(2)} m de profondeur · {draft.layout}</text>
 {draft.points.map((p,i)=>{const horiz=p.wall==="Fond"||p.wall==="Avant";const limit=horiz?W:D;const offset=Math.min(p.offset,limit-p.size),cx=horiz?x+(offset+p.size/2)*s:p.wall==="Gauche"?x:x+w,cy=horiz?(p.wall==="Fond"?y:y+h):y+(offset+p.size/2)*s;const span=p.size*s;return <g key={p.id}>{(p.type==="Porte"||p.type==="Fenêtre")?<line x1={horiz?cx-span/2:cx} x2={horiz?cx+span/2:cx} y1={horiz?cy:cy-span/2} y2={horiz?cy:cy+span/2} stroke={p.type==="Fenêtre"?"#4B5B30":"#EFEDE6"} strokeWidth="12"/>:<circle cx={cx} cy={cy} r="11" fill="#EFEDE6" stroke="#4B5B30" strokeWidth="3"/>}<circle cx={cx} cy={cy} r="13" fill="#4B5B30"/><text x={cx} y={cy+5} textAnchor="middle" fill="white" fontSize="15">{i+1}</text></g>})}
 <text x="90" y="617" fill="#4B5B30" fontSize="16">Sélectionnez un meuble ou une fenêtre et faites-le glisser · grille de 5 cm</text></svg>
}
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaKitchenWorkspace({style, initialStep=1, initialView="3D"}:{style?:React.CSSProperties;initialStep?:number;initialView?:"3D"|"Plan"}) {
 const [draft,setDraft]=React.useState<ProjectDraft>(initialDraft),[step,setStep]=React.useState(Math.max(0,Math.min(2,initialStep-1))),[mode,setMode]=React.useState<"3D"|"Plan">(initialView),[view,setView]=React.useState<View>("Face"),[no3d,setNo3d]=React.useState(false),[ready,setReady]=React.useState(false),[saved,setSaved]=React.useState(false),[notice,setNotice]=React.useState("")
 const [selectedFurnitureId,setSelectedFurnitureId]=React.useState<string|null>(null),[plannerFullscreen,setStageFullscreen]=React.useState(false)
 const studioRef=React.useRef<HTMLDivElement|null>(null)
 React.useEffect(()=>{const sync=()=>setStageFullscreen(document.fullscreenElement===studioRef.current);document.addEventListener("fullscreenchange",sync);return()=>document.removeEventListener("fullscreenchange",sync)},[])
 const togglePlannerFullscreen=()=>{const target=studioRef.current;if(!target)return;if(document.fullscreenElement===target){void document.exitFullscreen().catch(()=>{})}else if(target.requestFullscreen){void target.requestFullscreen().catch(()=>{})}}
 React.useEffect(()=>{try{const raw=localStorage.getItem(draftKey);if(raw)setDraft(normalizeDraft(JSON.parse(raw)))}catch{}setReady(true)},[])
 React.useEffect(()=>{if(!ready)return;try{localStorage.setItem(draftKey,JSON.stringify(draft));setSaved(true)}catch{setSaved(false)}},[draft,ready])
 const update=(patch:Partial<ProjectDraft>)=>setDraft(d=>normalizeDraft({...d,...patch}))

 const units=React.useMemo(()=>draft.furniture??seedFurniture(draft.layout,draft.W,draft.D),[draft.furniture,draft.layout,draft.W,draft.D])
 const selectedUnit=units.find(u=>u.id===selectedFurnitureId)||null
 const [furnitureNotice,setFurnitureNotice]=React.useState("")
 const selectUnit=(id:string)=>{setSelectedFurnitureId(id);setStep(0)}
 const addUnit=(kind:FurnitureKind,width?:number)=>{
   if(units.length>=30){setFurnitureNotice("La limite est de 30 unités.");return}
   if(kind==="island"&&units.some(u=>u.kind==="island"))return
   const plan=planFor(draft.layout,draft.W,draft.D),start=kind==="sink"?{x:plan.sink.x-.275,z:plan.sink.z-.21}:kind==="cooktop"?{x:plan.hob.x-.3,z:plan.hob.z-.25}:kind==="stool"?{x:plan.island?plan.island.x+plan.island.w/2-.19:.6,z:plan.island?plan.island.z+plan.island.d+.12:.6}:kind==="window"?{x:0,z:Math.min(Math.max(0,draft.D-1),2.6)}:{x:0,z:0}
   const candidate:FurnitureUnit={id:"added-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),kind,x:start.x,z:start.z,w:width??(kind==="island"?1.8:kind==="sink"?.55:kind==="cooktop"?.6:kind==="stool"?.38:kind==="window"?1:.6),d:kind==="island"?.95:kind==="wall"?.34:kind==="sink"?.42:kind==="cooktop"?.5:kind==="stool"?.38:kind==="window"?1.1:.6,elevation:kind==="window"?.98:undefined,facing:kind==="window"?"x":"z",reverse:false}
   const placed=freeFurniturePosition(candidate,units,draft.W,draft.D)
   if(!placed){setFurnitureNotice("Pas d’emplacement libre pour cet objet. Déplacez ou retirez une unité, ou ajustez les dimensions de la pièce.");return}
   update({furniture:[...units,placed]});setSelectedFurnitureId(placed.id);setFurnitureNotice(kind==="window"?"Fenêtre ajoutée. Sa fiche de réglages est ouverte.":furnitureLabels[kind]+" ajouté. Sa fiche de réglages est ouverte.")
 }
 const patchUnit=(id:string,patch:Partial<FurnitureUnit>)=>{update({furniture:units.map(u=>u.id===id?{...u,...patch}:u)});setFurnitureNotice("")}
 const removeUnit=(id:string)=>{update({furniture:units.filter(u=>u.id!==id)});if(selectedFurnitureId===id)setSelectedFurnitureId(null);setFurnitureNotice("Objet retiré de la 3D et du plan.")}
 const resetUnits=()=>{if(window.confirm("Remplacer vos meubles et fenêtres actuels par la proposition de cette implantation ?")){update({furniture:null});setSelectedFurnitureId(null);setFurnitureNotice("Proposition rechargée.")}}
 const changeLayout=(layout:Layout)=>{if(draft.furniture&&!window.confirm("Changer d’implantation remplacera vos meubles personnalisés par une nouvelle proposition. Continuer ?"))return;update({layout,furniture:null});setSelectedFurnitureId(null);setFurnitureNotice("")}

 const toggle=(field:"priorities"|"appliances",v:string)=>setDraft(d=>({...d,[field]:d[field].includes(v)?d[field].filter(x=>x!==v):[...d[field],v]}))
 const duplicateUnit=(id:string)=>{if(units.length>=30){setFurnitureNotice("La limite est de 30 unités.");return}const original=units.find(u=>u.id===id);if(!original||["island","sink","cooktop"].includes(original.kind))return;const copy={...original,id:"copy-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),x:original.x+.1,z:original.z+.1};const placed=freeFurniturePosition(copy,units,draft.W,draft.D);if(!placed){setFurnitureNotice("Pas d’emplacement libre pour cet objet.");return}update({furniture:[...units,placed]});setSelectedFurnitureId(placed.id);setFurnitureNotice(furnitureLabels[placed.kind]+" dupliqué.")}
 const opts=React.useMemo(()=>({layout:draft.layout,W:draft.W,D:draft.D,H:draft.H,furniture:draft.furniture,selectedId:selectedFurnitureId,finish:finishes[draft.fi],top:tops[draft.ti],handle:handlesList[draft.hi]}),[draft.layout,draft.W,draft.D,draft.H,draft.fi,draft.ti,draft.hi,draft.furniture,selectedFurnitureId])
 const summary=()=>["Bonjour Mosa Cucina, je souhaite parler de mon projet de cuisine.",draft.name?"Nom : "+draft.name:"","Pièce : "+draft.W.toFixed(2)+" × "+draft.D.toFixed(2)+" m · hauteur "+draft.H.toFixed(2)+" m","Implantation envisagée : "+draft.layout,"Mobilier : "+units.length+" unités — "+units.map(u=>u.kind==="window"?"Fenêtre "+Math.round(u.w*100)+"×"+Math.round(u.d*100)+" cm · mur "+(u.facing==="x"?"gauche":"du fond")+" · position "+(u.facing==="x"?u.z:u.x).toFixed(2)+" m · bas "+(u.elevation??.98).toFixed(2)+" m":furnitureLabels[u.kind]+" "+Math.round(u.w*100)+"×"+Math.round(u.d*100)+" cm · X "+u.x.toFixed(2)+" / profondeur "+u.z.toFixed(2)+" m").join(" ; "),"Repères : "+(draft.points.length?draft.points.map((p,i)=>(i+1)+". "+p.type+" · mur "+p.wall+" · départ "+p.offset+" m · largeur "+p.size+" m").join("; "):"à préciser"),"Personnes qui cuisinent : "+draft.cooks,"Priorités : "+(draft.priorities.join(", ")||"à préciser"),"Équipements envisagés : "+(draft.appliances.join(", ")||"à préciser"),draft.usage?"Usages : "+draft.usage:"","Façades : "+finishes[draft.fi].name+" · plan : "+tops[draft.ti].name+" · poignées : "+handlesList[draft.hi].name,"Budget indicatif : "+(draft.budget?draft.budget+" "+draft.currency:"à préciser"),"Calendrier souhaité : "+(draft.timing||"à préciser"),draft.notes?"Notes : "+draft.notes:"","Esquisse indicative, mesures et faisabilité à valider avec un conseiller."].filter(Boolean).join("\n")
 const download=()=>{const blob=new Blob([JSON.stringify({version:1,createdAt:new Date().toISOString(),project:draft,summary:summary()},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="mon-projet-mosa-cucina.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setNotice("Récapitulatif téléchargé.")}
 const field=(label:string,node:React.ReactNode)=><label className="kw-field"><span>{label}</span>{node}</label>
 const patchPoint=(id:string,patch:Partial<Repere>)=>update({points:draft.points.map(p=>p.id===id?{...p,...patch}:p)})
 return <section className="kw" style={style}><style>{css+workspaceCss}</style>
  <div className="kw-studio-shell" ref={studioRef}>
  <header className="kw-studio-header">
   <div className="kw-studio-brand"><span className="kw-studio-mark" aria-hidden="true">MC</span><div><div className="kw-studio-brand-line"><strong>Atelier Cuisine</strong><span>STUDIO 3D</span></div><small>Projet cuisine · {saved?"Sauvegardé":"Brouillon local"}</small></div></div>
   <nav className="kw-steps" aria-label="Étapes du projet">{["La pièce","Vos usages","Vos choix"].map((label,i)=><button key={label} type="button" aria-current={step===i?"step":undefined} onClick={()=>setStep(i)}><span>0{i+1}</span>{label}</button>)}</nav>
   <div className="kw-studio-actions"><a className="kw-studio-share" href={"https://wa.me/212662585897?text="+encodeURIComponent(summary())} target="_blank" rel="noopener noreferrer">Partager</a><button className="kw-primary kw-studio-cta" type="button" onClick={()=>document.getElementById("kw-summary")?.scrollIntoView({behavior:"smooth",block:"start"})}>Voir mon dossier</button></div>
  </header>
  <div className="kw-workspace"><div className="kw-form">
 {step===0&&<>
 <FurnitureEditor units={units} W={draft.W} D={draft.D} H={draft.H} onAdd={addUnit} onDuplicate={duplicateUnit} onPatch={patchUnit} onRemove={removeUnit} onReset={resetUnits} onSelect={selectUnit} selectedId={selectedFurnitureId} message={furnitureNotice}/><div className="kw-section-head"><span>01 / LES MESURES & LES CONTRAINTES</span><h2>Commençons par la pièce.</h2><p>Dimensions en mètres. Repérez ensuite les ouvertures et les réseaux sur le plan.</p></div>
 <div className="kw-fields">{(["W","D","H"] as const).map((key,i)=>field(["Largeur (m)","Profondeur (m)","Hauteur (m)"][i],<input type="number" min={key==="H"?2.2:2.4} max={key==="H"?3.4:8} step=".1" value={draft[key]} onChange={e=>{if(e.target.value!=="")update({[key]:Number(e.target.value)})}}/>))}</div>
 <div className="kw-subheading"><h3>Portes, fenêtres & réseaux</h3><button type="button" className="kw-link" disabled={draft.points.length>=12} onClick={()=>{setMode("Plan");update({points:[...draft.points,{id:Date.now().toString(),type:"Porte",wall:"Fond",offset:0,size:.9}]})}}>Ajouter un repère</button></div>
 <p className="kw-help">Départ mesuré depuis l’angle gauche pour les murs du fond et avant ; depuis le fond pour les côtés. Eau et prises sont des repères ponctuels. Pour ajouter une fenêtre dans la vue 3D, utilisez « Fenêtre » dans la liste des objets.</p>
 {!draft.points.length&&<div className="kw-empty">Aucun repère ajouté. Vous pouvez commencer par une porte, une fenêtre, une arrivée d’eau ou une prise.</div>}
 {draft.points.map((p,i)=><div className="kw-point" key={p.id}><div className="kw-point-head"><strong>Repère {i+1}</strong><button type="button" className="kw-link" aria-label={"Retirer le repère "+(i+1)} onClick={()=>update({points:draft.points.filter(x=>x.id!==p.id)})}>Retirer</button></div><div className="kw-fields">
 {field("Type",<select value={p.type} onChange={e=>patchPoint(p.id,{type:e.target.value,size:e.target.value==="Eau"||e.target.value==="Prise"?.1:e.target.value==="Fenêtre"?1.2:.9})}>{["Porte","Fenêtre","Eau","Prise"].map(x=><option key={x}>{x}</option>)}</select>)}
 {field("Mur",<select value={p.wall} onChange={e=>patchPoint(p.id,{wall:e.target.value})}>{["Fond","Gauche","Droite","Avant"].map(x=><option key={x}>{x}</option>)}</select>)}
 {field("Départ (m)",<input type="number" min="0" step=".1" max={(p.wall==="Fond"||p.wall==="Avant"?draft.W:draft.D)-p.size} value={p.offset} onChange={e=>patchPoint(p.id,{offset:Number(e.target.value)})}/>)}
 {(p.type==="Porte"||p.type==="Fenêtre")&&field("Largeur (m)",<input type="number" min=".1" max="2" step=".1" value={p.size} onChange={e=>patchPoint(p.id,{size:Number(e.target.value)})}/>)}
 </div></div>)}
 </>}
 {step===1&&<><div className="kw-section-head"><span>02 / LES USAGES AU QUOTIDIEN</span><h2>Une cuisine pour votre façon de vivre.</h2><p>Ces informations accompagnent votre projet ; elles ne sont pas des options de placement automatique.</p></div>
 
 {field("Combien de personnes cuisinent ?",<select value={draft.cooks} onChange={e=>update({cooks:e.target.value})}>{["1","2","3 ou plus"].map(x=><option key={x}>{x}</option>)}</select>)}
 <h3>Vos priorités</h3><div className="kw-pills">{["Rangements","Repas sur place","Cuisine à plusieurs","Plan de travail","Entretien simple"].map(x=><button type="button" key={x} aria-pressed={draft.priorities.includes(x)} onClick={()=>toggle("priorities",x)}>{x}</button>)}</div>
 <h3>Équipements à prévoir</h3><div className="kw-pills">{["Four","Réfrigérateur","Lave-vaisselle","Micro-ondes","Plaque","Hotte"].map(x=><button type="button" key={x} aria-pressed={draft.appliances.includes(x)} onClick={()=>toggle("appliances",x)}>{x}</button>)}</div>
 {field("Ce qui compte pour vous",<textarea rows={4} maxLength={1500} value={draft.usage} placeholder="Vos habitudes, ce que vous rangez, les équipements à conserver…" onChange={e=>update({usage:e.target.value})}/>)}</>}
 {step===2&&<><div className="kw-section-head"><span>03 / LES CHOIX À VALIDER</span><h2>Donnez le ton à votre projet.</h2><p>Les finitions et l’implantation modifient l’esquisse. Budget, équipements et calendrier seront précisés avec votre conseiller.</p></div>
 <Chips label="Implantation envisagée" options={layouts} value={draft.layout} onChange={v=>changeLayout(v as Layout)}/>
 {field("Façades",<select value={draft.fi} onChange={e=>update({fi:Number(e.target.value)})}>{finishes.map((x,i)=><option key={x.name} value={i}>{x.name}</option>)}</select>)}
 {field("Plan de travail",<select value={draft.ti} onChange={e=>update({ti:Number(e.target.value)})}>{tops.map((x,i)=><option key={x.name} value={i}>{x.name}</option>)}</select>)}
 {field("Poignées",<select value={draft.hi} onChange={e=>update({hi:Number(e.target.value)})}>{handlesList.map((x,i)=><option key={x.name} value={i}>{x.name}</option>)}</select>)}
 <div className="kw-fields">{field("Budget indicatif",<input maxLength={60} value={draft.budget} placeholder="À préciser" onChange={e=>update({budget:e.target.value})}/>)}{field("Devise",<select value={draft.currency} onChange={e=>update({currency:e.target.value})}><option>MAD</option><option>EUR</option></select>)}</div>
 {field("Calendrier souhaité",<input maxLength={120} value={draft.timing} placeholder="Ex. septembre 2027 ou à définir" onChange={e=>update({timing:e.target.value})}/>)}
 {field("Votre nom (facultatif)",<input maxLength={100} autoComplete="name" value={draft.name} onChange={e=>update({name:e.target.value})}/>)}
 {field("Questions pour votre conseiller",<textarea rows={3} maxLength={1500} value={draft.notes} onChange={e=>update({notes:e.target.value})}/>)}</>}
 <div className="kw-nav-actions">{step>0&&<button className="kw-secondary" type="button" onClick={()=>setStep(step-1)}>Précédent</button>}{step<2?<button className="kw-primary" type="button" onClick={()=>setStep(step+1)}>Continuer</button>:<button className="kw-primary" type="button" onClick={()=>{setNotice("Votre récapitulatif est prêt ci-dessous.");document.getElementById("kw-summary")?.scrollIntoView({behavior:"smooth",block:"start"})}}>Voir mon récapitulatif</button>}</div>
 </div>
 <aside className="kw-preview"><div className="kw-preview-head"><div><strong>Dessinez les premières lignes de votre cuisine.</strong><span>{draft.W.toFixed(2)} × {draft.D.toFixed(2)} m · {draft.layout}</span></div><div className="mp-row">{(["3D","Plan"] as const).map(v=><button className="mp-chip" type="button" key={v} aria-pressed={mode===v} disabled={v==="3D"&&no3d} onClick={()=>setMode(v)}>{v==="3D"?"Perspective 3D":"Plan 2D technique"}</button>)}</div></div>
 <div className="kw-canvas-context"><span className={mode==="3D"?"kw-context-live":"kw-context-plan"}>{mode==="3D"?"3D interactif":"Plan interactif"}</span><span>{selectedUnit?furnitureLabels[selectedUnit.kind]+" · sélectionné":mode==="3D"?"Cliquez sur un objet pour afficher ses informations dans la vue 3D.":"Sélectionnez un objet pour le déplacer."}</span><strong>{units.length} objets</strong></div>
 <div className="mp-stage kw-stage">{mode==="3D"?<Kitchen3D opts={opts} view={view} onSelect={selectUnit} onFail={()=>{setNo3d(true);setMode("Plan")}} onMove={patchUnit}/>:<ConstraintPlan draft={draft} onMove={patchUnit} onSelect={selectUnit} selectedId={selectedFurnitureId}/>}{mode==="3D"&&<aside className="kw-scene-selection" data-selected={selectedUnit?"true":"false"} aria-label="Informations sur l’objet sélectionné dans la vue 3D"><small>OBJET SÉLECTIONNÉ</small>{selectedUnit?<><strong>{furnitureLabels[selectedUnit.kind]}</strong><p>{selectedUnit.kind==="window"?"Largeur × hauteur":"Largeur × profondeur"} · {Math.round(selectedUnit.w*100)} × {Math.round(selectedUnit.d*100)} cm</p><p>Position · X {selectedUnit.x.toFixed(2)} m · Z {selectedUnit.z.toFixed(2)} m</p><button type="button" className="kw-scene-delete" aria-label={"Supprimer "+furnitureLabels[selectedUnit.kind]} onClick={e=>{e.stopPropagation();removeUnit(selectedUnit.id)}}><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5m-5.5 0 .6 9h5.8l.6-9M6.5 7v4.5M9.5 7v4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>Supprimer l’objet</button></>:<div className="kw-scene-empty"><strong>Aucun objet sélectionné</strong><p>Cliquez sur un élément de la scène pour voir ses informations.</p></div>}</aside>}
 {mode==="3D"&&<div className="mp-views">{(["Face","Plongée","Côté"] as const).map(v=><button key={v} className="mp-chip" type="button" aria-pressed={view===v} onClick={()=>setView(v)}>{v}</button>)}</div>}<button type="button" className="kw-stage-expand" onClick={togglePlannerFullscreen} aria-label={plannerFullscreen?"Quitter le plein écran":"Ouvrir l’atelier en plein écran"} title={plannerFullscreen?"Quitter le plein écran":"Afficher l’atelier en plein écran"}>{plannerFullscreen?"⤡":"⤢"}</button></div>
 {no3d&&<p className="kw-help" role="status">La vue 3D n’est pas disponible sur cet appareil. Le plan reste accessible.</p>}
 
 <p className="kw-help">Cliquez sur un élément pour voir ses informations et le supprimer directement dans la scène. Pour le déplacer, faites-le glisser dans la vue 3D ou dans « Plan ». La vue « Plongée » facilite le placement ; les flèches du clavier fonctionnent dans le plan. Les ouvertures et réseaux sont indicatifs.</p>
 
 </aside></div>
  <div className="kw-studio-bottom">
   <div className="kw-materials-active"><span className="kw-bottom-label">MATÉRIAUX ACTIFS</span><span className="kw-material-chip"><i style={{background:finishes[draft.fi].color}}/>Façade · {finishes[draft.fi].name}</span><span className="kw-material-chip"><i style={{background:tops[draft.ti].color}}/>Plan · {tops[draft.ti].name}</span><span className="kw-material-chip"><i className="kw-metal-dot"/>Poignées · {handlesList[draft.hi].name}</span></div>
   <div className="kw-studio-usage"><strong>{(draft.W*draft.D).toFixed(2)} m²</strong><span>Surface utile · {units.length}/30 éléments</span></div>
   <div className="kw-studio-bottom-actions"><button type="button" className="kw-secondary" onClick={()=>setStep(0)}>Modifier la pièce</button><button type="button" className="kw-primary" onClick={()=>{if(step<2)setStep(step+1);else document.getElementById("kw-summary")?.scrollIntoView({behavior:"smooth",block:"start"})}}>{step<2?"Continuer":"Préparer mon dossier"}</button></div>
  </div>
 </div>
 <section className="kw-summary" id="kw-summary"><div><p className="kw-kicker">VOTRE DOSSIER DE DÉPART</p><h2>Vos idées, prêtes à partager.</h2><p>Relisez votre récapitulatif. Le message s’ouvre dans WhatsApp ; vous choisissez ensuite de l’envoyer.</p><div className="kw-summary-actions"><a className="kw-primary" href={"https://wa.me/212662585897?text="+encodeURIComponent(summary())} target="_blank" rel="noopener noreferrer">Préparer le message WhatsApp</a><button className="kw-secondary" type="button" onClick={download}>Télécharger mon dossier</button></div><button className="kw-link kw-reset" type="button" onClick={()=>{if(window.confirm("Effacer ce brouillon et recommencer ?")){setDraft({...initialDraft});setStep(0);setNotice("Nouveau projet prêt.")}}}>Recommencer un projet</button><p role="status" className="kw-help">{notice}</p></div><pre>{summary()}</pre></section>
 </section>
}
const workspaceCss = `.kw-furniture{margin:0 0 28px;padding:20px;background:#EFEDE6;border:1px solid #EFEDE6;border-radius:5px}.kw-furn-heading{display:flex;justify-content:space-between;align-items:center;gap:12px}.kw-furn-heading h3{margin:0}.kw-furn-heading>span{font-size:12px;color:#4B5B30}.kw-furn-catalog{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:16px 0}.kw-furn-catalog button{min-height:118px;padding:12px;border:1px solid #EFEDE6;background:#F7F5EF;color:#1C2417;border-radius:6px;text-align:left;display:grid;grid-template-columns:38px 1fr;grid-template-rows:auto auto auto;column-gap:9px;align-items:center;transition:background .18s,border-color .18s,transform .18s}.kw-furn-catalog button:hover:not(:disabled){background:#fff;border-color:#4B5B30;transform:translateY(-2px)}.kw-catalog-icon{grid-row:1 / 4;width:38px;height:42px;background:#F6F1E8;border:1px solid #EFEDE6;border-radius:4px;display:flex;align-items:center;justify-content:center}.kw-catalog-icon i{display:block;background:#9B7759;border:2px solid #4B5B30;border-bottom-width:4px;border-radius:2px;box-shadow:inset 0 5px rgba(255,255,255,.18)}.kw-furn-catalog strong{font-weight:600;font-size:12px;line-height:1.25}.kw-furn-catalog small{font-size:10px;color:#4B5B30}.kw-furn-catalog em{font-size:10px;color:#4B5B30;font-style:normal;font-weight:600}.kw-furn-heading h3{font-size:16px}.kw-furn-catalog button:focus-visible{outline:3px solid #4B5B30;outline-offset:2px}.kw-unit-list{max-height:430px;overflow:auto;margin:16px 0;padding-right:4px;scrollbar-color:#4B5B30 #EFEDE6}.kw-unit{border-bottom:1px solid #EFEDE6;padding:0}.kw-unit summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0;cursor:pointer;list-style:none}.kw-unit summary::-webkit-details-marker{display:none}.kw-unit summary strong{font-size:14px;font-weight:500;display:block}.kw-unit summary small{display:block;font-size:12px;color:#4B5B30}.kw-unit summary .kw-link{font-size:12px}.kw-unit-body{padding:0 0 12px}.kw-unit-body .kw-field{font-size:12px;margin-bottom:8px}.kw-unit-body input,.kw-unit-body select{font-size:14px;padding:8px;min-height:40px}.kw-furn-status{font-size:13px;line-height:1.5;padding:10px 12px;border-left:3px solid #4B5B30;background:#F6F1E8}.kw-edit-furniture{width:100%;margin:4px 0 8px}@container(max-width:520px){.kw-furniture{padding:14px}.kw-unit-list{max-height:360px}.kw-furn-heading h3{font-size:16px}.kw-unit summary{gap:8px}}
.kw{width:100%;container-type:inline-size;color:#1C2417;background:#EFEDE6;font:400 16px/1.5 "Hanken Grotesk",Arial,sans-serif}.kw *{box-sizing:border-box}.kw button,.kw input,.kw select,.kw textarea{font:inherit}.kw button,.kw a{-webkit-tap-highlight-color:transparent}.kw button{cursor:pointer}.kw button:disabled{cursor:not-allowed;opacity:.45}.kw button:focus-visible,.kw a:focus-visible,.kw input:focus-visible,.kw select:focus-visible,.kw textarea:focus-visible{outline:3px solid #4B5B30;outline-offset:3px}.kw-heading{max-width:1200px;margin:auto;padding:64px 40px 40px}.kw-kicker{font-size:11px;letter-spacing:.14em;font-weight:600;color:#4B5B30;margin:0 0 20px}.kw h1{font-size:clamp(34px,4cqi,54px);letter-spacing:-.035em;line-height:1.08;font-weight:500;margin:0 0 24px}.kw-heading>p:last-child{max-width:760px;font-size:18px;color:#4B5B30;margin:0}.kw h2{font-weight:500;font-size:30px;line-height:1.15;letter-spacing:-.02em;margin:0 0 16px}.kw h3{font-size:18px;font-weight:500;margin:20px 0 12px}.kw-steps{max-width:1120px;margin:0 auto 32px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.kw-steps button{display:flex;align-items:center;gap:14px;text-align:left;padding:18px 20px;border:1px solid #EFEDE6;background:transparent;color:#4B5B30;border-radius:4px;transition:background .2s}.kw-steps button[aria-current]{background:#4B5B30;color:#fff;border-color:#4B5B30}.kw-steps span{font-size:12px;opacity:.75}.kw-workspace{max-width:1200px;margin:auto;padding:0 40px 64px;display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.15fr);gap:28px;align-items:start}.kw-form{padding:28px;background:#F6F1E8;border:1px solid #EFEDE6;border-radius:8px;min-width:0}.kw-section-head>span{display:block;font-size:10px;letter-spacing:.1em;color:#4B5B30;margin-bottom:20px;font-weight:600}.kw-section-head p{color:#4B5B30;font-size:15px;margin:0 0 24px}.kw-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.kw-field{display:flex;flex-direction:column;gap:8px;margin:0 0 16px;font-size:14px;min-width:0}.kw-field>span{font-weight:500}.kw input,.kw select,.kw textarea{width:100%;min-width:0;border:1px solid #CFC4B3;background:#EFEDE6;border-radius:3px;padding:12px;color:#1C2417;min-height:46px}.kw textarea{resize:vertical}.kw-subheading,.kw-point-head{display:flex;align-items:center;justify-content:space-between;gap:16px}.kw-subheading h3{margin:20px 0 16px}.kw-link{background:none;border:0;padding:4px 0;color:#4B5B30;text-decoration:underline;text-underline-offset:4px;font-size:13px}.kw-help{font-size:12px!important;line-height:1.5;color:#4B5B30;margin:12px 0}.kw-empty{border:1px dashed #4B5B30;padding:20px;border-radius:4px;font-size:14px;color:#4B5B30}.kw-point{padding:18px;background:#EFEDE6;margin:16px 0;border:1px solid #EFEDE6;border-radius:4px}.kw-point-head{margin-bottom:16px;font-size:14px}.kw-point .kw-field{margin-bottom:8px}.kw-pills{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}.kw-pills button{border:1px solid #4B5B30;background:#EFEDE6;color:#1C2417;border-radius:4px;padding:10px 12px;font-size:14px}.kw-pills button[aria-pressed=true]{background:#4B5B30;border-color:#4B5B30;color:#fff}.kw-nav-actions{display:flex;gap:12px;justify-content:flex-end;margin-top:28px}.kw-primary,.kw-secondary{display:inline-flex;justify-content:center;align-items:center;gap:10px;text-decoration:none;border-radius:4px;padding:14px 18px;line-height:1.4;font-size:14px;font-weight:500;border:1px solid #4B5B30;transition:background .2s,transform .2s}.kw-primary{background:#4B5B30;color:#fff}.kw-primary:hover{background:#1C2417;transform:translateY(-2px)}.kw-secondary{background:#EFEDE6;color:#4B5B30}.kw-secondary:hover{background:#F6F1E8}.kw-preview{position:sticky;top:96px;min-width:0;background:#F6F1E8;padding:20px;border-radius:8px;border:1px solid #EFEDE6}.kw-preview-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}.kw-preview-head strong{font-size:20px;font-weight:500;display:block}.kw-preview-head span{font-size:13px;color:#4B5B30;display:block;margin-top:4px}.kw-stage{height:400px!important;aspect-ratio:auto!important;background:#E2DACC!important}.kw-stage>div:not(.mp-views){width:100%;height:100%}.kw-scene-selection{position:absolute;top:14px;left:14px;z-index:8;width:min(250px,calc(100% - 28px));padding:13px 14px;border:1px solid rgba(255,255,255,.88);border-radius:12px;background:rgba(250,248,243,.97);box-shadow:0 10px 28px rgba(39,31,24,.18);backdrop-filter:blur(10px);color:#1C2417;pointer-events:auto}.kw-scene-selection small{display:block;margin-bottom:5px;color:#94795F;font-size:9px;font-weight:700;letter-spacing:.12em;line-height:1.2}.kw-scene-selection>strong,.kw-scene-empty strong{display:block;font-size:14px;font-weight:700;line-height:1.3}.kw-scene-selection p{margin:5px 0 0!important;color:#4B5B30;font-size:10px;line-height:1.4}.kw-scene-empty p{max-width:210px}.kw-scene-delete{width:100%;min-height:34px;display:flex;align-items:center;justify-content:center;gap:7px;margin-top:11px;padding:8px 10px;border:1px solid #E5C8C0;border-radius:8px;background:#FFF7F5;color:#99493F;font:600 11px/1.2 'Hanken Grotesk',Helvetica,sans-serif;cursor:pointer;transition:background .16s,border-color .16s,transform .16s}.kw-scene-delete:hover{background:#FCEBE7;border-color:#D7A99C}.kw-scene-delete:active{transform:scale(.98)}.kw-scene-delete:focus-visible{outline:2px solid #4B5B30;outline-offset:2px}@container(max-width:520px){.kw-scene-selection{top:8px;left:8px;width:min(228px,calc(100% - 16px));padding:10px 11px}.kw-scene-selection>strong,.kw-scene-empty strong{font-size:13px}.kw-scene-selection p{font-size:9px}.kw-scene-delete{margin-top:8px}}.kw-preview-foot{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.kw-preview-foot span{font-size:12px;background:#EFEDE6;padding:7px 10px;border-radius:3px}.kw-summary{max-width:1120px;margin:0 auto 72px;display:grid;grid-template-columns:1fr 1fr;gap:40px;padding:36px;background:linear-gradient(135deg,#F6F1E8,#EFEDE6);border-radius:8px;scroll-margin-top:100px}.kw-summary p{font-size:16px}.kw-summary pre{white-space:pre-wrap;overflow-wrap:anywhere;margin:0;background:#EFEDE6;border:1px solid #4B5B30;padding:24px;font:400 13px/1.7 "Hanken Grotesk",Arial,sans-serif;max-height:540px;overflow:auto;border-radius:4px}.kw-summary-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}.kw-reset{margin-top:24px}@container(max-width:900px){.kw-heading{padding:48px 24px 32px}.kw-steps{margin:0 24px 24px}.kw-workspace{padding:0 24px 48px;grid-template-columns:1fr}.kw-preview{position:static;order:-1}.kw-stage{height:400px!important}.kw-summary{margin:0 24px 56px;padding:28px;grid-template-columns:1fr}.kw h2{font-size:28px}}@container(max-width:520px){.kw-heading{padding:40px 20px 28px}.kw-heading>p:last-child{font-size:16px}.kw-steps{margin:0 20px 24px;gap:6px}.kw-steps button{padding:12px 8px;font-size:12px;gap:6px;flex-direction:column;align-items:flex-start}.kw-workspace{padding:0 20px 40px;gap:20px}.kw-form{padding:20px}.kw-preview{padding:14px}.kw-preview-head strong{font-size:17px}.kw-preview-head{align-items:flex-start}.kw-stage{height:300px!important}.kw-preview-head .mp-chip{padding:8px;font-size:12px}.kw-summary{margin:0 20px 48px;padding:24px;gap:24px}.kw-summary-actions>*{width:100%}.kw-point{padding:14px}.kw-subheading{align-items:baseline}.kw-subheading h3{font-size:16px}.kw-subheading .kw-link{font-size:12px}.kw-fields{gap:12px}.kw-nav-actions>*{flex:1}.kw h2{font-size:27px}}@media(prefers-reduced-motion:reduce){.kw *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}

.kw-heading{max-width:1240px;padding-top:54px;padding-bottom:32px}
.kw-steps{max-width:1240px;gap:10px}
.kw-steps button{border-radius:10px;box-shadow:0 2px 8px rgba(28,36,23,.035)}
.kw-steps button[aria-current]{box-shadow:0 8px 18px rgba(75,91,48,.16)}
.kw-workspace{max-width:1240px;gap:24px}
.kw-form,.kw-preview{box-shadow:0 12px 32px rgba(28,36,23,.055);border-radius:16px}
.kw-form{padding:26px}
.kw-preview{padding:18px;background:#F6F3EC}
.kw-furniture{padding:18px;background:#FBFAF7;border-color:#D8CEBE;border-radius:14px;box-shadow:0 5px 20px rgba(28,36,23,.045)}
.kw-furn-heading{align-items:flex-start}
.kw-furn-heading h3{font-size:18px;line-height:1.2;margin:4px 0 0}
.kw-section-label{display:block;color:#927454;font-size:9px;font-weight:700;letter-spacing:.14em;line-height:1.4}
.kw-count-pill{border:1px solid #E1D8CA;background:#F4F0E8;border-radius:999px;padding:5px 9px;font-size:11px!important;white-space:nowrap}
.kw-library-toolbar{display:grid;gap:9px;margin:14px 0 8px}
.kw-library-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.kw-library-tabs button{padding:6px 3px;text-align:center;white-space:nowrap;border:1px solid #DED5C7;border-radius:999px;background:#F5F2EB;color:#4B5B30;font-size:11px;line-height:1.25;transition:background .16s,border-color .16s,color .16s}
.kw-library-tabs button[aria-pressed=true]{background:#4B5B30;border-color:#4B5B30;color:#fff}
.kw-library-tabs button:hover:not([aria-pressed=true]){border-color:#4B5B30;background:#fff}
.kw-library-search{height:40px;display:flex;align-items:center;gap:8px;padding:0 10px;border:1px solid #DED5C7;border-radius:8px;background:#F7F5EF;color:#867866}
.kw-library-search>span{font-size:20px;line-height:1}
.kw-library-search input{height:36px;min-height:36px;padding:6px 0;border:0;background:transparent;font-size:12px;outline:none;box-shadow:none}
.kw-library-search input:focus-visible{outline:0}
.kw-library-search button{border:0;background:none;color:#4B5B30;font-size:18px;padding:0 3px}
.kw-catalog-meta{display:flex;justify-content:space-between;gap:8px;margin:11px 0 5px;color:#817564;font-size:10px}
.kw-furn-catalog{gap:8px;margin:8px 0 12px}
.kw-furn-catalog button{min-height:86px;padding:10px;border-radius:9px;background:#F8F6F1;grid-template-columns:34px minmax(0,1fr);column-gap:8px;box-shadow:0 2px 6px rgba(28,36,23,.025)}
.kw-furn-catalog button:hover:not(:disabled){box-shadow:0 7px 16px rgba(28,36,23,.08)}
.kw-catalog-icon{width:34px;height:36px;border-radius:7px}
.kw-furn-catalog strong{font-size:11px}
.kw-furn-catalog small{font-size:9px;line-height:1.35}
.kw-furn-catalog em{font-size:9px;margin-top:2px}
.kw-object-section{margin-top:20px;padding-top:16px;border-top:1px solid #E4DED3}
.kw-object-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:10px}
.kw-object-heading h4{margin:3px 0 0;font-size:15px;font-weight:600}
.kw-object-heading>span{color:#7A6E5F;font-size:11px}
.kw-inspector{padding:14px;margin:10px 0 12px;border:1px solid #D8CEBE;border-left:3px solid #4B5B30;border-radius:10px;background:#F5F2EB}
.kw-inspector-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px}
.kw-selected-tag{display:inline-flex;padding:4px 7px;border-radius:999px;background:#E7DCCB;color:#4B5B30;font-size:9px;font-weight:700;letter-spacing:.07em;text-transform:uppercase}
.kw-inspector-head h4{margin:7px 0 1px;font-size:17px;font-weight:600;line-height:1.25}
.kw-inspector-head p{margin:0;color:#766B5E;font-size:11px}
.kw-inspector-close{width:28px;height:28px;border:1px solid #DED5C7;border-radius:50%;background:#FBFAF7;color:#4B5B30;font-size:17px;line-height:1}
.kw-inspector-fields{gap:10px}
.kw-inspector-fields .kw-field{margin:0;font-size:11px;gap:5px}
.kw-inspector-fields input{min-height:38px;padding:7px 9px;border-radius:7px;background:#FBFAF7;font-size:13px}
.kw-orientation-field{margin:11px 0 0;font-size:11px;gap:5px}
.kw-orientation-field select{min-height:38px;padding:7px 9px;border-radius:7px;background:#FBFAF7;font-size:13px}
.kw-inspector-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px}
.kw-inspector-footer .kw-help{margin:4px 0;max-width:250px;font-size:10px!important}
.kw-inspector-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}
.kw-inspector-actions .kw-secondary{padding:7px 10px;border-radius:7px;font-size:11px}
.kw-inspector-actions .kw-link{font-size:11px}
.kw-inspector-empty{display:flex;align-items:center;gap:12px;padding:13px 14px;margin:10px 0 12px;border:1px dashed #D2C4AE;border-radius:10px;background:#F7F4ED}
.kw-inspector-empty>span{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:#E9E0D3;color:#8A6A49}
.kw-inspector-empty strong{font-size:12px;font-weight:600}
.kw-inspector-empty p{margin:2px 0 0;color:#7A6E5F;font-size:10px;line-height:1.4}
.kw-object-list{max-height:270px;overflow:auto;padding-right:3px;scrollbar-color:#4B5B30 #EFEDE6}
.kw-object-row{display:flex;align-items:center;gap:5px;padding:3px 4px;border-bottom:1px solid #E7E1D7;border-radius:7px;scroll-margin:8px}
.kw-object-row:has(.kw-object-select[aria-pressed=true]){background:#EFE8DC}
.kw-object-select{display:flex;align-items:center;gap:10px;flex:1;min-width:0;text-align:left;padding:7px 5px;border:0;border-radius:6px;background:transparent;color:#1C2417}
.kw-object-index{display:grid;place-items:center;width:27px;height:27px;flex:0 0 27px;border-radius:8px;background:#F0EBE2;color:#8B7358;font-size:9px;font-weight:700}
.kw-object-name{min-width:0;flex:1}
.kw-object-name strong,.kw-object-name small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kw-object-name strong{font-size:11px;font-weight:600}
.kw-object-name small{margin-top:1px;color:#827565;font-size:9px}
.kw-object-arrow{color:#9B8770;font-size:17px}
.kw-object-select[aria-pressed=true] .kw-object-index{background:#4B5B30;color:white}
.kw-object-select[aria-pressed=true] .kw-object-arrow{color:#4B5B30;font-size:10px}
.kw-object-remove{width:26px;height:26px;flex:0 0 26px;border:0;border-radius:50%;background:transparent;color:#9B8770;font-size:17px;line-height:1}
.kw-object-remove:hover{background:#E8DDD0;color:#4B5B30}
.kw-search-empty{margin:8px 0 12px}
.kw-reset{margin-top:16px}
.kw-preview-head strong{font-size:19px}
.kw-canvas-context{display:flex;align-items:center;gap:9px;min-height:34px;margin:-7px 0 10px;color:#766B5E;font-size:10px}
.kw-canvas-context>span:nth-child(2){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kw-canvas-context strong{font-size:10px;font-weight:600;color:#4B5B30;white-space:nowrap}
.kw-context-live,.kw-context-plan{display:inline-flex;align-items:center;gap:6px;padding:5px 8px;border:1px solid #DED5C7;border-radius:999px;background:#FBFAF7;color:#4B5B30;font-size:9px;font-weight:700;letter-spacing:.04em;white-space:nowrap}
.kw-context-live:before,.kw-context-plan:before{content:"";width:6px;height:6px;border-radius:50%;background:#91A37A}
.kw-context-plan:before{background:#C19B6A}
.kw-stage{position:relative;height:460px!important;overflow:hidden;border:1px solid #D7CCBA;border-radius:12px;background:#E2DACC!important;box-shadow:0 4px 12px rgba(28,36,23,.06)}
.kw-stage>div:not(.mp-views){width:100%;height:100%}
.kw-stage-expand{position:absolute;top:11px;right:11px;z-index:4;width:34px;height:34px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.65);border-radius:9px;background:rgba(250,248,242,.92);color:#4B5B30;font-size:19px;box-shadow:0 3px 10px rgba(28,36,23,.15);backdrop-filter:blur(8px)}
.kw-stage-expand:hover{background:#fff}
.kw-stage:fullscreen{width:100vw;height:100vh!important;max-width:none;border:0;border-radius:0;background:#E2DACC!important}
.kw-stage:fullscreen .kw-stage-expand{top:20px;right:20px;width:42px;height:42px}
.kw-stage:fullscreen .mp-views{bottom:20px;left:20px}
.kw-preview-foot span{border-radius:999px;background:#F7F5EF;padding:6px 11px;font-size:10px}
.kw-edit-furniture{border-radius:9px}
@container(max-width:900px){.kw-workspace{gap:18px}.kw-preview{padding:16px}.kw-stage{height:420px!important}}
@container(max-width:520px){.kw-heading{padding-top:36px}.kw-form{padding:17px}.kw-furniture{padding:14px}.kw-library-tabs{gap:4px}.kw-library-tabs button{padding:7px 8px;font-size:10px}.kw-inspector{padding:11px}.kw-inspector-footer{align-items:flex-start;flex-direction:column}.kw-inspector-actions{width:100%;justify-content:space-between}.kw-object-list{max-height:220px}.kw-stage{height:330px!important}.kw-canvas-context{gap:6px;font-size:9px}.kw-canvas-context strong{font-size:9px}.kw-context-live,.kw-context-plan{padding:4px 6px;font-size:8px}}
@media(prefers-reduced-motion:reduce){.kw-furn-catalog button,.kw-library-tabs button{transition:none!important}}


.kw-workspace{grid-template-columns:minmax(330px,.74fr) minmax(0,1.26fr)}
.kw-stage{height:600px!important}
.kw-furn-catalog button{min-height:92px;grid-template-columns:62px minmax(0,1fr);column-gap:9px}
.kw-catalog-image{grid-column:1;grid-row:1 / 4;display:block;width:62px;height:68px;object-fit:cover;border:1px solid #E3D9CA;border-radius:7px;background:#F6F1E8}
@container(max-width:900px){.kw-workspace{grid-template-columns:1fr}.kw-stage{height:500px!important}}
@container(max-width:520px){.kw-stage{height:360px!important}}
.kw-workspace{max-width:1800px;width:100%;padding:0 clamp(16px,2vw,36px) 64px;gap:16px;grid-template-columns:minmax(300px,.56fr) minmax(0,1.44fr)}
.kw-form{position:sticky;top:16px;height:calc(100vh - 190px);min-height:470px;max-height:860px;overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable}
.kw-preview{position:sticky;top:16px;min-width:0}
.kw-stage{height:min(680px,calc(100vh - 300px))!important;min-height:420px}
.kw-furn-catalog{grid-template-columns:1fr;gap:8px}
.kw-furn-catalog button{min-height:92px;grid-template-columns:88px minmax(0,1fr);column-gap:11px}
.kw-catalog-image{width:88px;height:78px}
.kw-workspace:fullscreen{max-width:none;width:100vw;height:100vh;min-height:100vh;margin:0;padding:16px;gap:16px;grid-template-columns:minmax(300px,360px) minmax(0,1fr);align-items:stretch;overflow:hidden;background:#F2F0EB}
.kw-workspace:fullscreen .kw-form{position:relative;top:auto;height:calc(100vh - 32px);min-height:0;max-height:none}
.kw-workspace:fullscreen .kw-preview{position:relative;top:auto;height:calc(100vh - 32px);min-height:0;overflow:auto}
.kw-workspace:fullscreen .kw-stage{height:calc(100vh - 250px)!important;max-height:none}
@container(max-width:900px){.kw-workspace{grid-template-columns:1fr;gap:18px}.kw-form{position:static;height:auto;min-height:0;max-height:none;overflow:visible}.kw-preview{position:static}.kw-stage{height:500px!important}}
@container(max-width:520px){.kw-furn-catalog button{grid-template-columns:78px minmax(0,1fr)}.kw-catalog-image{width:78px;height:70px}.kw-stage{height:360px!important}}
@container(max-width:600px){.kw-workspace:fullscreen{grid-template-columns:1fr;grid-template-rows:minmax(0,42vh) minmax(0,1fr);overflow:auto}.kw-workspace:fullscreen .kw-form{height:42vh;min-height:0}.kw-workspace:fullscreen .kw-preview{height:54vh}.kw-workspace:fullscreen .kw-stage{height:calc(54vh - 190px)!important;min-height:240px}}
.kw-studio-shell{max-width:1840px;width:100%;margin:0 auto 44px;padding:12px;border:5px solid #303338;border-radius:24px;background:#EFEDE6;box-shadow:0 24px 70px rgba(37,34,30,.16)}
.kw-studio-header{display:grid;grid-template-columns:minmax(190px,.8fr) minmax(360px,1.4fr) minmax(220px,.85fr);align-items:center;gap:14px;padding:10px 12px;background:#FBFAF7;border:1px solid #DED8CE;border-radius:14px}
.kw-studio-brand{display:flex;align-items:center;gap:10px;min-width:0;color:#1C2417}
.kw-studio-mark{display:grid;place-items:center;width:38px;height:38px;flex:0 0 38px;border-radius:9px;background:#4B5B30;color:#fff;font-size:13px;font-weight:700;letter-spacing:.04em}
.kw-studio-brand-line{display:flex;align-items:baseline;gap:8px;white-space:nowrap}
.kw-studio-brand-line strong{font-size:14px;font-weight:700}
.kw-studio-brand-line span{color:#847968;font-size:9px;letter-spacing:.12em;font-weight:700}
.kw-studio-brand small{display:block;margin-top:3px;color:#7B7164;font-size:10px}
.kw-studio-header .kw-steps{max-width:none;margin:0;padding:5px;display:flex;gap:4px;border:1px solid #E5DFD5;border-radius:999px;background:#F3F0E9}
.kw-studio-header .kw-steps button{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:7px;padding:9px 10px;border:1px solid transparent;border-radius:999px;background:transparent;color:#746B5E;font-size:10px;line-height:1.2;text-align:center;box-shadow:none}
.kw-studio-header .kw-steps button span{font-size:9px;font-weight:700;opacity:.65}
.kw-studio-header .kw-steps button[aria-current=step]{background:#4B5B30;color:#fff;box-shadow:0 3px 9px rgba(83,60,40,.18)}
.kw-studio-header .kw-steps button[aria-current=step] span{opacity:1}
.kw-studio-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px}
.kw-studio-share{display:inline-flex;align-items:center;justify-content:center;min-height:38px;padding:0 13px;border:1px solid #D7CDBD;border-radius:8px;background:#fff;color:#554431;font-size:11px;font-weight:600;text-decoration:none}
.kw-studio-share:hover{background:#F6F2EA;border-color:#BDA88C}
.kw-studio-cta{min-height:38px;padding:0 14px!important;border-radius:8px!important;font-size:11px!important;white-space:nowrap}
.kw-heading.kw-studio-intro{max-width:none;margin:0;padding:16px 8px 18px;display:flex;align-items:flex-end;justify-content:space-between;gap:18px}
.kw-studio-intro .kw-kicker{margin:0 0 5px;color:#927454;font-size:9px;font-weight:700;letter-spacing:.14em}
.kw-studio-intro h1{max-width:700px;margin:0;font-size:25px;line-height:1.12;font-weight:600;letter-spacing:-.025em}
.kw-studio-intro>div>p:last-child{max-width:700px;margin:7px 0 0;color:#746B5F;font-size:11px;line-height:1.5}
.kw-studio-room{display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;margin-bottom:3px;padding:8px 11px;border:1px solid #DDD5C8;border-radius:999px;background:#FBFAF7;color:#6F6251;font-size:11px;white-space:nowrap}
.kw-studio-room i{color:#B6A78F;font-style:normal}
.kw-workspace{max-width:none;width:100%;padding:0;gap:12px;grid-template-columns:minmax(300px,340px) minmax(0,1fr);align-items:stretch}
.kw-form{position:sticky;top:12px;height:calc(100vh - 160px);min-height:500px;max-height:860px;overflow:auto;padding:12px;background:#EAE5DB;border:1px solid #D5CCBD;border-radius:14px;overscroll-behavior:contain;scrollbar-gutter:stable}
.kw-preview{position:sticky;top:12px;min-width:0;padding:14px;background:#FBFAF7;border:1px solid #D7CDBE;border-radius:14px;box-shadow:0 8px 24px rgba(28,36,23,.07)}
.kw-stage{height:min(680px,calc(100vh - 300px))!important;min-height:440px;border-radius:10px}
.kw-preview-head{padding-bottom:10px;border-bottom:1px solid #E8E2D8}
.kw-preview-head strong{font-size:17px}
.kw-preview-head .mp-chip{border-radius:8px}
.kw-canvas-context{margin:6px 0 9px}
.kw-furniture{padding:12px;border:1px solid #D8CEBE;border-radius:12px;background:#FBFAF7;box-shadow:0 4px 14px rgba(28,36,23,.04)}
.kw-furn-heading h3{font-size:16px}
.kw-furn-catalog{grid-template-columns:1fr;gap:8px}
.kw-furn-catalog button{min-height:92px;grid-template-columns:86px minmax(0,1fr);column-gap:10px}
.kw-catalog-image{width:86px;height:76px}
.kw-object-section{margin-top:16px}
.kw-studio-bottom{display:grid;grid-template-columns:minmax(0,1.4fr) auto auto;align-items:center;gap:16px;margin-top:12px;padding:10px 12px;border:1px solid #D7CDBE;border-radius:12px;background:#FBFAF7;box-shadow:0 4px 12px rgba(28,36,23,.045)}
.kw-materials-active{display:flex;align-items:center;gap:7px;flex-wrap:wrap;min-width:0}
.kw-bottom-label{margin-right:3px;color:#857968;font-size:9px;font-weight:700;letter-spacing:.1em;white-space:nowrap}
.kw-material-chip{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 9px;border:1px solid #E3DCD1;border-radius:7px;background:#F7F5F0;color:#625747;font-size:10px;white-space:nowrap}
.kw-material-chip i{width:9px;height:9px;flex:0 0 9px;border:1px solid rgba(28,36,23,.14);border-radius:50%}
.kw-material-chip .kw-metal-dot{background:linear-gradient(135deg,#4B5B30 0%,#EEE3CF 50%,#92785B 100%)}
.kw-studio-usage{display:flex;flex-direction:column;gap:2px;min-width:112px;padding-left:14px;border-left:1px solid #E3DCD1;color:#625747}
.kw-studio-usage strong{font-size:13px;font-variant-numeric:tabular-nums}
.kw-studio-usage span{font-size:9px;white-space:nowrap}
.kw-studio-bottom-actions{display:flex;align-items:center;gap:7px}
.kw-studio-bottom-actions button{min-height:36px;padding:0 12px;border-radius:8px;font-size:10px;white-space:nowrap}
.kw-studio-shell:fullscreen{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:8px;width:100vw;max-width:none;height:100vh;min-height:100vh;margin:0;padding:12px;border:0;border-radius:0;overflow:hidden;background:#EFEDE6}
.kw-studio-shell:fullscreen .kw-workspace{height:100%;min-height:0;grid-template-columns:minmax(300px,340px) minmax(0,1fr)}
.kw-studio-shell:fullscreen .kw-form,.kw-studio-shell:fullscreen .kw-preview{position:relative;top:auto;height:100%;min-height:0;max-height:none}
.kw-studio-shell:fullscreen .kw-preview{overflow:auto}
.kw-studio-shell:fullscreen .kw-stage{height:calc(100vh - 300px)!important;min-height:320px;max-height:none}
@container(max-width:1100px){.kw-studio-header{grid-template-columns:minmax(180px,.8fr) minmax(0,1.3fr)}.kw-studio-actions{grid-column:1/-1;justify-content:flex-end}.kw-studio-header .kw-steps{grid-column:2;grid-row:1}.kw-studio-actions{grid-row:2}}
@container(max-width:900px){.kw-studio-shell{padding:9px;border-width:4px;border-radius:18px}.kw-studio-header{grid-template-columns:1fr;gap:9px}.kw-studio-header .kw-steps{grid-column:auto;grid-row:auto;flex-wrap:wrap;border-radius:12px}.kw-studio-actions{grid-column:auto;grid-row:auto;justify-content:flex-start}.kw-heading.kw-studio-intro{align-items:flex-start;flex-direction:column}.kw-workspace{grid-template-columns:1fr;gap:14px}.kw-form{position:static;height:auto;min-height:0;max-height:none;overflow:visible}.kw-preview{position:static;order:-1}.kw-stage{height:500px!important}}
@container(max-width:520px){.kw-studio-shell{padding:6px;border-width:3px;border-radius:15px}.kw-studio-header{padding:8px}.kw-studio-brand-line strong{font-size:13px}.kw-studio-header .kw-steps button{padding:8px 7px;font-size:9px}.kw-studio-actions{width:100%}.kw-studio-actions>*{flex:1}.kw-heading.kw-studio-intro{padding:13px 5px}.kw-studio-intro h1{font-size:21px}.kw-studio-room{font-size:10px}.kw-preview{padding:10px}.kw-stage{height:360px!important;min-height:300px}.kw-studio-bottom{grid-template-columns:1fr;gap:10px}.kw-materials-active{align-items:flex-start}.kw-studio-usage{padding:0;border:0}.kw-studio-bottom-actions{width:100%}.kw-studio-bottom-actions button{flex:1}.kw-furn-catalog button{grid-template-columns:78px minmax(0,1fr)}.kw-catalog-image{width:78px;height:70px}}
@container(max-width:600px){.kw-studio-shell:fullscreen{height:100vh;overflow:auto}.kw-studio-shell:fullscreen .kw-workspace{grid-template-columns:1fr}.kw-studio-shell:fullscreen .kw-preview{order:-1}.kw-studio-shell:fullscreen .kw-form,.kw-studio-shell:fullscreen .kw-preview{height:auto;min-height:0}.kw-studio-shell:fullscreen .kw-stage{height:54vh!important;min-height:240px}}
.kw-library-tabs{display:flex;flex-wrap:nowrap;gap:3px;overflow-x:auto;padding:0 1px 3px;scrollbar-width:none}
.kw-library-tabs::-webkit-scrollbar{display:none}
.kw-library-tabs button{flex:0 0 auto;white-space:nowrap;padding:6px 7px;font-size:9px}`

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

addPropertyControls(MosaKitchenWorkspace,{initialStep:{type:ControlType.Number,title:"Étape initiale",defaultValue:1,min:1,max:3,step:1,displayStepper:true},initialView:{type:ControlType.Enum,title:"Vue initiale",options:["3D","Plan"],defaultValue:"3D"}})
