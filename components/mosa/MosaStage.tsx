import * as React from "react"

type Layout = "En L" | "Îlot" | "Couloir"
type Appliance = "Évier" | "Plaque"
type Hardware = "Laiton" | "Graphite"
type Finish = { name: string; front: string; edge: string }

const finishes: Finish[] = [
    { name: "Noyer", front: "#8A6A53", edge: "#5C4536" },
    { name: "Bleu nuit", front: "#2B4A8C", edge: "#1E3A7B" },
    { name: "Blanc mat", front: "#E4E1DA", edge: "#B4B0A7" },
]
const layouts: Layout[] = ["En L", "Îlot", "Couloir"]
const ink = "#22242A"
const muted = "#4F525A"
const paper = "#F8F8F7"
const brass = "#B08A4A"
const serif = '"Bodoni Moda", Didot, serif'
const sans = 'Jost, Helvetica, sans-serif'

function project(px: number, py: number, pz: number, rotate: number, width: number, depth: number) {
    const a = (rotate * Math.PI) / 180
    const scale = (46 * 4.8) / Math.max(width, depth)
    const u = px * Math.cos(a) - py * Math.sin(a)
    const v = px * Math.sin(a) + py * Math.cos(a)
    return [360 + (u - v) * scale, 196 + (u + v) * scale * 0.5 - pz * 62] as const
}

type Room = { rotate: number; width: number; depth: number }

function Cuboid({ x, y, w, d, h, fill, edge, room, hardware }: { x: number; y: number; w: number; d: number; h: number; fill: string; edge: string; room: Room; hardware: Hardware }) {
    const p = (px: number, py: number, pz: number) => project(px, py, pz, room.rotate, room.width, room.depth)
    const c = [p(x, y, 0), p(x + w, y, 0), p(x + w, y + d, 0), p(x, y + d, 0), p(x, y, h), p(x + w, y, h), p(x + w, y + d, h), p(x, y + d, h)]
    const pts = (ids: number[]) => ids.map((i) => c[i].join(",")).join(" ")
    const doors = Math.min(6, Math.max(1, Math.floor(w / 0.6)))
    return (
        <g className="ms-solid">
            <polygon points={pts([0, 1, 5, 4])} style={{ fill: edge }} />
            <polygon points={pts([1, 2, 6, 5])} style={{ fill }} />
            <polygon points={pts([4, 5, 6, 7])} style={{ fill: "#ECECE9" }} />
            {Array.from({ length: doors }, (_, i) => {
                const hx = x + ((i + 0.5) * w) / doors
                const a = p(hx, y, 0.5)
                const b = p(hx, y, 0.66)
                return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: hardware === "Laiton" ? brass : "#2C302D" }} strokeWidth="3" strokeLinecap="round" />
            })}
        </g>
    )
}

function Scene({ layout, finish, appliance, hardware, room }: { layout: Layout; finish: Finish; appliance: Appliance; hardware: Hardware; room: Room }) {
    const { width, depth } = room
    const p = (x: number, y: number, z: number) => project(x, y, z, room.rotate, width, depth)
    const poly = (list: (readonly [number, number])[]) => list.map((v) => v.join(",")).join(" ")
    const run = Math.max(1, width - 0.6)
    const side = Math.max(0.8, depth - 0.7)
    const base = { h: 0.9, fill: finish.front, edge: finish.edge, room, hardware }
    let units: React.ReactNode
    if (layout === "En L") units = <><Cuboid {...base} x={0.3} y={0.3} w={run} d={0.62} /><Cuboid {...base} x={0.3} y={0.3} w={0.62} d={side} /></>
    else if (layout === "Îlot") units = <><Cuboid {...base} x={0.3} y={0.25} w={run} d={0.62} /><Cuboid {...base} x={Math.max(0.4, (width - 1.6) / 2)} y={Math.max(1.2, depth / 2 - 0.1)} w={Math.min(1.6, width - 0.8)} d={0.9} /></>
    else units = <><Cuboid {...base} x={0.3} y={0.24} w={run} d={0.62} /><Cuboid {...base} x={0.3} y={Math.max(1.3, depth - 0.86)} w={run} d={0.62} /></>
    const ax = layout === "Îlot" ? Math.max(0.65, (width - 1.6) / 2 + 0.55) : Math.min(width - 0.9, 0.3 + run * 0.62)
    const ay = layout === "Îlot" ? Math.max(1.4, depth / 2 + 0.12) : 0.42
    const top = [p(ax, ay, 0.92), p(ax + 0.56, ay, 0.92), p(ax + 0.56, ay + 0.42, 0.92), p(ax, ay + 0.42, 0.92)]
    return (
        <svg role="img" aria-label={"Cuisine " + layout + ", façades " + finish.name + ", " + "poignées " + hardware.toLowerCase()} viewBox="0 40 720 380" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block" }}>
            <polygon points={poly([p(0, 0, 0), p(width, 0, 0), p(width, 0, 2.6), p(0, 0, 2.6)])} fill="#E2E2DF" />
            <polygon points={poly([p(0, 0, 0), p(0, depth, 0), p(0, depth, 2.6), p(0, 0, 2.6)])} fill="#D3D3CF" />
            <polygon points={poly([p(0, 0, 0), p(width, 0, 0), p(width, depth, 0), p(0, depth, 0)])} fill="#EDEDEA" />
            <polygon points={poly([p(width * 0.55, 0, 1.25), p(width * 0.85, 0, 1.25), p(width * 0.85, 0, 2.15), p(width * 0.55, 0, 2.15)])} fill="#C9D3CC" />
            {units}
            <polygon points={poly(top)} fill={appliance === "Évier" ? "#B7C6C2" : "#2C302D"} />
        </svg>
    )
}

function Plan({ layout, finish, appliance, room }: { layout: Layout; finish: Finish; appliance: Appliance; room: Room }) {
    const { width, depth } = room
    const s = Math.min(380 / width, 230 / depth)
    const W = width * s
    const H = depth * s
    const x = (480 - W) / 2
    const y = (300 - H) / 2
    const t = 0.62 * s
    const r = (rx: number, ry: number, rw: number, rh: number, key: string) => <rect key={key} className="ms-solid" x={rx} y={ry} width={rw} height={rh} style={{ fill: finish.front }} />
    const units = layout === "En L" ? [r(x, y, W, t, "a"), r(x, y, t, H, "b")] : layout === "Îlot" ? [r(x, y, W, t, "a"), r(x + W / 2 - 0.8 * s, y + H / 2 - 0.1 * s, 1.6 * s, 0.9 * s, "b")] : [r(x, y, W, t, "a"), r(x, y + H - t, W, t, "b")]
    const ax = layout === "Îlot" ? x + W / 2 : x + W * 0.64
    const ay = layout === "Îlot" ? y + H / 2 + 0.35 * s : y + t / 2
    return (
        <svg role="img" aria-label={"Plan " + layout + ", " + width.toFixed(2) + " par " + depth.toFixed(2) + " mètres"} viewBox="0 0 480 330" preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block" }}>
            <rect x={x} y={y} width={W} height={H} fill="#EDEDEA" stroke={ink} strokeWidth="2" />
            {units}
            <rect x={ax - 0.28 * s} y={ay - 0.2 * s} width={0.56 * s} height={0.4 * s} fill={appliance === "Évier" ? "#B7C6C2" : "#2C302D"} />
            <text x={x + W / 2} y={y + H + 26} textAnchor="middle" fill={ink} fontFamily={sans} fontSize="14">{width.toFixed(2) + " m"}</text>
            <text x={x - 14} y={y + H / 2} textAnchor="middle" fill={ink} fontFamily={sans} fontSize="14" transform={"rotate(-90 " + (x - 14) + " " + (y + H / 2) + ")"}>{depth.toFixed(2) + " m"}</text>
        </svg>
    )
}

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
    return (
        <div className="ms-field" role="group" aria-label={label}>
            <span className="ms-label">{label}</span>
            <div className="ms-row">
                {options.map((o) => (
                    <button key={o} type="button" className="ms-chip" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
                ))}
            </div>
        </div>
    )
}

function Stepper({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
    const set = (v: number) => onChange(Math.round(Math.min(8, Math.max(2.4, v)) * 10) / 10)
    return (
        <div className="ms-field">
            <span className="ms-label">{label}</span>
            <div className="ms-row ms-stepper">
                <button type="button" className="ms-chip" aria-label={"Réduire : " + label.toLowerCase()} onClick={() => set(value - 0.2)}>−</button>
                <output className="ms-value" aria-live="polite">{value.toFixed(2) + " m"}</output>
                <button type="button" className="ms-chip" aria-label={"Augmenter : " + label.toLowerCase()} onClick={() => set(value + 0.2)}>+</button>
            </div>
        </div>
    )
}

/**
 * Live kitchen planner shown in the sticky half of the Mosa page.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function MosaStage({ style }: { style?: React.CSSProperties }) {
    const [view, setView] = React.useState<"3D" | "Plan">("3D")
    const [layout, setLayout] = React.useState<Layout>("En L")
    const [finishName, setFinishName] = React.useState(finishes[0].name)
    const [hardware, setHardware] = React.useState<Hardware>("Laiton")
    const [appliance, setAppliance] = React.useState<Appliance>("Évier")
    const [width, setWidth] = React.useState(4.8)
    const [depth, setDepth] = React.useState(3.6)
    const [rotate, setRotate] = React.useState(-10)
    const finish = finishes.find((f) => f.name === finishName) || finishes[0]
    const room = { rotate, width, depth }
    React.useEffect(() => {
        const apply = (d: { width?: number; length?: number; finish?: string }) => {
            const m = (n?: number) => (typeof n === "number" ? Math.round(Math.min(8, Math.max(2.4, n / 1000)) * 10) / 10 : undefined)
            const w = m(d.width), l = m(d.length)
            if (w) setWidth(w)
            if (l) setDepth(l)
            if (d.finish && finishes.some((f) => f.name === d.finish)) setFinishName(d.finish)
            setView("Plan")
        }
        const onPlan = (e: Event) => apply((e as CustomEvent).detail || {})
        window.addEventListener("mosa:plan", onPlan)
        return () => window.removeEventListener("mosa:plan", onPlan)
    }, [])
    const reset = () => { setView("3D"); setLayout("En L"); setFinishName(finishes[0].name); setHardware("Laiton"); setAppliance("Évier"); setWidth(4.8); setDepth(3.6); setRotate(-10) }

    return (
        <div data-ui className="ms" style={{ ...style }}>
            <style>{css}</style>
            <div className="ms-head">
                <div>
                    <p className="ms-title">Votre cuisine</p>
                    <p className="ms-meta">{width.toFixed(2) + " × " + depth.toFixed(2) + " m · " + layout + " · " + finish.name}</p>
                </div>
                <div className="ms-row" role="group" aria-label="Vue">
                    {(["3D", "Plan"] as const).map((v) => (
                        <button key={v} type="button" className="ms-chip" aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>
                    ))}
                </div>
            </div>
            <div className="ms-stage">
                <div className="ms-layer" data-on={view === "3D"} aria-hidden={view !== "3D"}><Scene layout={layout} finish={finish} appliance={appliance} hardware={hardware} room={room} /></div>
                <div className="ms-layer" data-on={view === "Plan"} aria-hidden={view !== "Plan"}><Plan layout={layout} finish={finish} appliance={appliance} room={room} /></div>
            </div>
            <div className="ms-controls">
                <Choice label="Disposition" options={layouts} value={layout} onChange={(v) => setLayout(v as Layout)} />
                <div className="ms-field" role="group" aria-label="Façades">
                    <span className="ms-label">{"Façades · " + finish.name}</span>
                    <div className="ms-row">
                        {finishes.map((f) => (
                            <button key={f.name} type="button" className="ms-swatch" aria-label={f.name} title={f.name} aria-pressed={f.name === finishName} onClick={() => setFinishName(f.name)} style={{ background: f.front }} />
                        ))}
                    </div>
                </div>
                <Choice label="Poignées" options={["Laiton", "Graphite"] as const} value={hardware} onChange={(v) => setHardware(v as Hardware)} />
                <Choice label="Élément principal" options={["Évier", "Plaque"] as const} value={appliance} onChange={(v) => setAppliance(v as Appliance)} />
                <Stepper label="Largeur" value={width} onChange={setWidth} />
                <Stepper label="Profondeur" value={depth} onChange={setDepth} />
                <label className="ms-field ms-wide">
                    <span className="ms-label">Tourner la pièce</span>
                    <input type="range" min={-35} max={20} value={rotate} onChange={(e) => setRotate(Number(e.target.value))} disabled={view === "Plan"} />
                </label>
            </div>
            <div className="ms-foot">
                <span>Esquisse indicative : les dimensions ne valent pas devis.</span>
                <button type="button" className="ms-link" onClick={reset}>Recommencer</button>
            </div>
        </div>
    )
}

const css = [
    ".ms{box-sizing:border-box;width:100%;height:100%;min-height:600px;display:flex;flex-direction:column;background:#E4E4E2;color:" + ink + ";font-family:" + sans + ";container-type:inline-size;overflow:hidden;animation:msIn .9s cubic-bezier(.16,1,.3,1) both}",
    ".ms *{box-sizing:border-box}.ms p{margin:0}",
    ".ms-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:24px 28px 0}",
    ".ms-title{font-family:" + serif + ";font-size:32px;line-height:1;letter-spacing:-.01em}",
    ".ms-meta{margin-top:8px!important;font-size:14px;color:" + muted + ";font-variant-numeric:tabular-nums}",
    ".ms-stage{position:relative;flex:1 1 auto;min-height:240px;margin:8px 0}",
    ".ms-layer{position:absolute;inset:0 12px;opacity:0;transform:scale(.98);transition:opacity .45s cubic-bezier(.16,1,.3,1),transform .45s cubic-bezier(.16,1,.3,1);pointer-events:none}",
    ".ms-layer[data-on=true]{opacity:1;transform:none}",
    ".ms-solid polygon,.ms-solid rect,.ms-solid line{transition:fill .5s ease,stroke .3s ease}",
    ".ms-controls{display:grid;grid-template-columns:1fr 1fr;gap:18px 24px;padding:22px 28px;background:" + paper + "}",
    "@container (max-width:520px){.ms-controls{grid-template-columns:1fr}.ms-head{padding:20px 20px 0}.ms-controls{padding:20px}.ms-foot{padding:14px 20px!important}}",
    ".ms-field{display:flex;flex-direction:column;gap:8px;min-width:0}.ms-wide{grid-column:1/-1}",
    ".ms-label{font-size:14px;color:" + muted + "}",
    ".ms-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.ms-head .ms-row{flex-wrap:nowrap;flex-shrink:0}.ms-head>div:first-child{min-width:0}",
    ".ms-chip{appearance:none;border:0;border-radius:0;height:36px;padding:0 14px;display:inline-flex;align-items:center;gap:8px;background:rgba(29,42,34,.07);color:" + ink + ";font:500 14px/1 " + sans + ";cursor:pointer;transition:background .18s ease,color .18s ease,transform .14s cubic-bezier(.16,1,.3,1)}",
    ".ms-chip:hover{background:rgba(29,42,34,.13)}.ms-chip:active{transform:scale(.96)}",
    ".ms-chip[aria-pressed=true]{background:#1E3A7B;color:#FFFFFF}",
    ".ms-swatch{appearance:none;border:0;border-radius:0;width:36px;height:36px;padding:0;cursor:pointer;box-shadow:inset 0 0 0 0 " + ink + ";transition:box-shadow .2s cubic-bezier(.16,1,.3,1),transform .14s cubic-bezier(.16,1,.3,1)}.ms-swatch:active{transform:scale(.94)}.ms-swatch[aria-pressed=true]{box-shadow:inset 0 0 0 3px #FFFFFF,0 0 0 2px #1E3A7B}",
    ".ms-stepper .ms-chip{width:36px;padding:0;justify-content:center;font-size:18px}",
    ".ms-value{min-width:72px;text-align:center;font-size:15px;font-variant-numeric:tabular-nums}",
    ".ms input[type=range]{width:100%;accent-color:#1E3A7B;height:28px;margin:0;cursor:pointer}.ms input[type=range]:disabled{opacity:.4;cursor:not-allowed}",
    ".ms-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 28px;background:" + paper + ";font-size:13px;color:" + muted + "}",
    ".ms-link{appearance:none;border:0;background:none;padding:0;color:" + ink + ";font:500 13px " + sans + ";text-decoration:underline;text-underline-offset:3px;cursor:pointer;white-space:nowrap}",
    ".ms button:focus-visible,.ms input:focus-visible{outline:2px solid #1E3A7B;outline-offset:2px}",
    "@keyframes msIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}",
    "@media (prefers-reduced-motion:reduce){.ms,.ms *{animation:none!important;transition:none!important}}",
].join("\n")
