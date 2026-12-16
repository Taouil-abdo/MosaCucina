import * as React from "react"

type Finish = { name: string; color: string; edge: string }
const finishes: Finish[] = [
    { name: "Noyer", color: "#8A6A53", edge: "#5C4536" },
    { name: "Blanc mat", color: "#E4E1DA", edge: "#B4B0A7" },
    { name: "Chêne brun", color: "#9F7B56", edge: "#70543D" },
]
const navy = "#70543D"
const ink = "#392C23"
const PHOTO =
    "https://images.unsplash.com/photo-1771372125074-5c7c4332095f?auto=format&fit=crop&q=80&w=2400"
const WA =
    "https://wa.me/212662585897?text=" +
    encodeURIComponent(
        "Bonjour Mosa Cucina, je souhaite prendre rendez-vous pour un projet."
    )

type Part = { id: string; label: string; x: number; y: number }
const parts: Part[] = [
    { id: "hauts", label: "Meubles hauts", x: 450, y: 250 },
    { id: "hotte", label: "Hotte et plaque", x: 753, y: 140 },
    { id: "ilot", label: "Îlot central", x: 742, y: 740 },
    { id: "colonnes", label: "Colonnes four", x: 1398, y: 270 },
]

const fmt = (n: number) =>
    Math.round(n)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " mm"
const clamp = (n: number) =>
    Math.min(9000, Math.max(1800, Math.round(n / 100) * 100))

function useTween(target: number) {
    const [v, setV] = React.useState(target)
    const ref = React.useRef(target)
    React.useEffect(() => {
        if (
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            ref.current = target
            setV(target)
            return
        }
        let raf = 0
        const tick = () => {
            ref.current += (target - ref.current) * 0.18
            if (Math.abs(target - ref.current) < 1) {
                ref.current = target
                setV(target)
                return
            }
            setV(ref.current)
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [target])
    return v
}

function Dim({
    x1,
    y1,
    x2,
    y2,
    label,
    vertical,
}: {
    x1: number
    y1: number
    x2: number
    y2: number
    label: string
    vertical?: boolean
}) {
    const mx = (x1 + x2) / 2,
        my = (y1 + y2) / 2
    const t = 14
    return (
        <g className="ps-dim">
            <line
                className="ps-draw"
                pathLength={1}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
            />
            {vertical ? (
                <>
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={x1 - t}
                        y1={y1}
                        x2={x1 + t}
                        y2={y1}
                    />
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={x2 - t}
                        y1={y2}
                        x2={x2 + t}
                        y2={y2}
                    />
                </>
            ) : (
                <>
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={x1}
                        y1={y1 - t}
                        x2={x1}
                        y2={y1 + t}
                    />
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={x2}
                        y1={y2 - t}
                        x2={x2}
                        y2={y2 + t}
                    />
                </>
            )}
            <g
                transform={
                    vertical
                        ? "translate(" + mx + " " + my + ") rotate(-90)"
                        : "translate(" + mx + " " + my + ")"
                }
            >
                <rect
                    x={-78}
                    y={-22}
                    width={156}
                    height={44}
                    className="ps-tag"
                />
                <text x={0} y={8} textAnchor="middle" className="ps-tagtext">
                    {label}
                </text>
            </g>
        </g>
    )
}

function Elevation({
    w,
    l,
    hover,
    setHover,
}: {
    w: number
    l: number
    hover: string
    setHover: (s: string) => void
}) {
    const g = (id: string, label: string, children: React.ReactNode) => (
        <g
            className="ps-part"
            data-on={hover === id}
            tabIndex={0}
            role="img"
            aria-label={label}
            onMouseEnter={() => setHover(id)}
            onMouseLeave={() => setHover("")}
            onFocus={() => setHover(id)}
            onBlur={() => setHover("")}
        >
            {children}
        </g>
    )
    return (
        <svg
            className="ps-svg"
            viewBox="0 0 1500 1000"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden={false}
            role="group"
            aria-label="Plan d'élévation dessiné sur la cuisine"
        >
            {g(
                "hauts",
                "Meubles hauts",
                <>
                    <rect
                        className="ps-draw ps-hit"
                        pathLength={1}
                        x={300}
                        y={225}
                        width={915}
                        height={395}
                        style={{ ["--i" as any]: 1 }}
                    />
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={450}
                        y1={225}
                        x2={450}
                        y2={620}
                        style={{ ["--i" as any]: 2 }}
                    />
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={1065}
                        y1={225}
                        x2={1065}
                        y2={620}
                        style={{ ["--i" as any]: 2 }}
                    />
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={300}
                        y1={420}
                        x2={450}
                        y2={420}
                        style={{ ["--i" as any]: 3 }}
                    />
                    <line
                        className="ps-draw"
                        pathLength={1}
                        x1={1065}
                        y1={420}
                        x2={1215}
                        y2={420}
                        style={{ ["--i" as any]: 3 }}
                    />
                </>
            )}
            {g(
                "hotte",
                "Hotte et plaque de cuisson",
                <>
                    <rect
                        className="ps-draw ps-hit"
                        pathLength={1}
                        x={640}
                        y={110}
                        width={228}
                        height={380}
                        style={{ ["--i" as any]: 3 }}
                    />
                    {[0, 1].map((r) =>
                        [0, 1].map((c) => (
                            <circle
                                key={r + "-" + c}
                                className="ps-draw"
                                pathLength={1}
                                cx={712 + c * 84}
                                cy={575 + r * 26}
                                r={11}
                                style={{ ["--i" as any]: 5 }}
                            />
                        ))
                    )}
                </>
            )}
            {[570, 905].map((x, i) => (
                <g key={x}>
                    <line
                        className="ps-draw ps-thin"
                        pathLength={1}
                        x1={x}
                        y1={0}
                        x2={x}
                        y2={372}
                        style={{ ["--i" as any]: 4 + i }}
                    />
                    <path
                        className="ps-draw"
                        pathLength={1}
                        d={
                            "M" +
                            (x - 50) +
                            " 440 L" +
                            x +
                            " 372 L" +
                            (x + 50) +
                            " 440 Z"
                        }
                        style={{ ["--i" as any]: 5 + i }}
                    />
                </g>
            ))}
            {g(
                "ilot",
                "Îlot central avec évier",
                <>
                    <rect
                        className="ps-draw ps-hit"
                        pathLength={1}
                        x={292}
                        y={645}
                        width={900}
                        height={45}
                        style={{ ["--i" as any]: 4 }}
                    />
                    <rect
                        className="ps-draw"
                        pathLength={1}
                        x={302}
                        y={690}
                        width={880}
                        height={250}
                        style={{ ["--i" as any]: 5 }}
                    />
                    <rect
                        className="ps-draw"
                        pathLength={1}
                        x={700}
                        y={652}
                        width={110}
                        height={30}
                        style={{ ["--i" as any]: 6 }}
                    />
                </>
            )}
            {g(
                "colonnes",
                "Colonnes avec four",
                <>
                    <rect
                        className="ps-draw ps-hit"
                        pathLength={1}
                        x={1312}
                        y={240}
                        width={175}
                        height={470}
                        style={{ ["--i" as any]: 4 }}
                    />
                    <rect
                        className="ps-draw"
                        pathLength={1}
                        x={1340}
                        y={360}
                        width={70}
                        height={150}
                        style={{ ["--i" as any]: 6 }}
                    />
                </>
            )}
            <path
                className="ps-draw ps-thin"
                pathLength={1}
                d="M232 750 L232 365 L300 365"
                style={{ ["--i" as any]: 6 }}
            />
            <path
                className="ps-draw ps-thin"
                pathLength={1}
                d="M232 750 A 70 70 0 0 1 300 690"
                style={{ ["--i" as any]: 7 }}
            />
            <Dim x1={292} y1={60} x2={1215} y2={60} label={fmt(w)} />
            <Dim x1={190} y1={225} x2={190} y2={940} label={fmt(l)} vertical />
            {parts.map((p) =>
                hover === p.id ? (
                    <g
                        key={p.id}
                        transform={"translate(" + p.x + " " + p.y + ")"}
                        className="ps-label"
                    >
                        <rect x={-120} y={-30} width={240} height={52} />
                        <text x={0} y={5} textAnchor="middle">
                            {p.label}
                        </text>
                    </g>
                ) : null
            )}
        </svg>
    )
}

function Plan({ w, l, finish }: { w: number; l: number; finish: Finish }) {
    const s = Math.min(1100 / w, 540 / l)
    const W = w * s,
        L = l * s,
        x = (1500 - W) / 2,
        y = 140 + (540 - L) / 2
    const d = 600 * s
    const iw = Math.min(2400, w - 1800) * s,
        id = Math.min(1000, l - 2000) * s
    const showIsland = iw > 120 && id > 60
    return (
        <svg
            className="ps-svg ps-plan"
            viewBox="0 0 1500 1000"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={
                "Plan de la pièce : " +
                fmt(w) +
                " sur " +
                fmt(l) +
                ", façades " +
                finish.name
            }
        >
            <rect x={0} y={0} width={1500} height={1000} fill="#F0EEEA" />
            <rect
                x={x}
                y={y}
                width={W}
                height={d}
                fill={finish.color}
                stroke={finish.edge}
                strokeWidth={2}
            />
            <rect
                x={x + W - d}
                y={y + d}
                width={d}
                height={Math.min(L - d, 2400 * s)}
                fill={finish.color}
                stroke={finish.edge}
                strokeWidth={2}
            />
            {showIsland ? (
                <rect
                    x={x + (W - iw) / 2}
                    y={y + L / 2 + 20}
                    width={iw}
                    height={id}
                    fill={finish.color}
                    stroke={finish.edge}
                    strokeWidth={2}
                />
            ) : null}
            {showIsland ? (
                <rect
                    x={x + W / 2 - 300 * s}
                    y={y + L / 2 + 20 + id / 2 - 200 * s}
                    width={600 * s}
                    height={400 * s}
                    fill="#FFFFFF"
                    stroke={navy}
                    strokeWidth={2}
                />
            ) : null}
            {[0, 1].map((r) =>
                [0, 1].map((c) => (
                    <circle
                        key={r + "" + c}
                        cx={x + W / 2 - 40 + c * 80}
                        cy={y + d / 2 - 22 + r * 44}
                        r={14}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth={3}
                    />
                ))
            )}
            <rect
                x={x}
                y={y}
                width={W}
                height={L}
                fill="none"
                stroke={navy}
                strokeWidth={8}
            />
            <rect
                x={x - 6}
                y={y + L * 0.62}
                width={14}
                height={Math.min(160, L * 0.25)}
                fill="#F0EEEA"
            />
            <path
                d={
                    "M" +
                    (x + 2) +
                    " " +
                    (y + L * 0.62) +
                    " A " +
                    Math.min(160, L * 0.25) +
                    " " +
                    Math.min(160, L * 0.25) +
                    " 0 0 1 " +
                    (x + Math.min(160, L * 0.25)) +
                    " " +
                    (y + L * 0.62 + Math.min(160, L * 0.25))
                }
                fill="none"
                stroke={navy}
                strokeWidth={2}
            />
            <Dim x1={x} y1={y - 60} x2={x + W} y2={y - 60} label={fmt(w)} />
            <Dim
                x1={x - 70}
                y1={y}
                x2={x - 70}
                y2={y + L}
                label={fmt(l)}
                vertical
            />
        </svg>
    )
}

/**
 * Organized "room plan" section: photograph with a self-drawing elevation,
 * live dimensions, a plan view, finishes, and a hand-off to MosaStage.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaPlanScene({
    style,
}: {
    style?: React.CSSProperties
}) {
    const [width, setWidth] = React.useState(4800)
    const [length, setLength] = React.useState(3200)
    const [draftW, setDraftW] = React.useState("4800")
    const [draftL, setDraftL] = React.useState("3200")
    const [view, setView] = React.useState<"Photo" | "Plan">("Photo")
    const [fi, setFi] = React.useState(0)
    const [hover, setHover] = React.useState("")
    const [seen, setSeen] = React.useState(false)
    const stage = React.useRef<HTMLDivElement>(null)
    const w = useTween(width),
        l = useTween(length)

    React.useEffect(() => {
        const el = stage.current
        if (!el) {
            setSeen(true)
            return
        }
        const check = () => {
            const r = el.getBoundingClientRect()
            if (r.top < window.innerHeight * 0.75 && r.bottom > 0) {
                setSeen(true)
                window.removeEventListener("scroll", check)
            }
        }
        check()
        window.addEventListener("scroll", check, { passive: true })
        return () => window.removeEventListener("scroll", check)
    }, [])

    const commit = (
        v: string,
        set: (n: number) => void,
        setDraft: (s: string) => void
    ) => {
        const n = Number(v.replace(/\s/g, ""))
        const c = Number.isFinite(n) && n > 0 ? clamp(n) : 1800
        set(c)
        setDraft(String(c))
    }
    const openPlanner = () => {
        const detail = { width, length, finish: finishes[fi].name }
        try {
            sessionStorage.setItem("mosa:plan", JSON.stringify(detail))
        } catch (e) {}
        window.dispatchEvent(new CustomEvent("mosa:plan", { detail }))
        const t = document.getElementById("esquisse")
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    return (
        <div className="ps" style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <header className="ps-head">
                <h2 className="ps-h">
                    Une pièce, dessinée autour de votre vie.
                </h2>
                <p className="ps-sub">
                    Cuisine, dressing ou meuble : tout part des dimensions de
                    votre pièce.
                </p>
                <div className="ps-actions">
                    <button
                        type="button"
                        className="ps-btn ps-primary"
                        onClick={openPlanner}
                    >
                        Commencer mon plan <span aria-hidden="true">→</span>
                    </button>
                    <a
                        className="ps-btn ps-ghost"
                        href={WA}
                        target="_blank"
                        rel="noopener"
                    >
                        Prendre rendez-vous
                    </a>
                    <a className="ps-btn ps-ghost" href="#projet">
                        Demander un devis
                    </a>
                </div>
            </header>
            <div className="ps-stage" ref={stage} data-seen={seen}>
                <div
                    className="ps-layer"
                    data-on={view === "Photo"}
                    aria-hidden={view !== "Photo"}
                >
                    <img
                        className="ps-photo"
                        src={PHOTO}
                        alt="Cuisine blanche avec îlot en bois et deux suspensions"
                        loading="lazy"
                    />
                    <Elevation w={w} l={l} hover={hover} setHover={setHover} />
                </div>
                <div
                    className="ps-layer"
                    data-on={view === "Plan"}
                    aria-hidden={view !== "Plan"}
                >
                    <Plan w={w} l={l} finish={finishes[fi]} />
                </div>
                <form
                    className="ps-bar"
                    onSubmit={(e) => {
                        e.preventDefault()
                        openPlanner()
                    }}
                >
                    <label className="ps-field">
                        <span className="ps-lab">
                            Largeur <em>(mm)</em>
                        </span>
                        <input
                            inputMode="numeric"
                            value={draftW}
                            onChange={(e) => setDraftW(e.target.value)}
                            onBlur={(e) =>
                                commit(e.target.value, setWidth, setDraftW)
                            }
                            onKeyDown={(e) => {
                                if (e.key === "Enter")
                                    commit(
                                        (e.target as HTMLInputElement).value,
                                        setWidth,
                                        setDraftW
                                    )
                            }}
                        />
                    </label>
                    <label className="ps-field">
                        <span className="ps-lab">
                            Longueur <em>(mm)</em>
                        </span>
                        <input
                            inputMode="numeric"
                            value={draftL}
                            onChange={(e) => setDraftL(e.target.value)}
                            onBlur={(e) =>
                                commit(e.target.value, setLength, setDraftL)
                            }
                            onKeyDown={(e) => {
                                if (e.key === "Enter")
                                    commit(
                                        (e.target as HTMLInputElement).value,
                                        setLength,
                                        setDraftL
                                    )
                            }}
                        />
                    </label>
                    <div className="ps-seg" role="group" aria-label="Vue">
                        {(["Photo", "Plan"] as const).map((v) => (
                            <button
                                key={v}
                                type="button"
                                aria-pressed={view === v}
                                onClick={() => setView(v)}
                            >
                                {v}
                            </button>
                        ))}
                    </div>
                    <div
                        className="ps-swatches"
                        role="radiogroup"
                        aria-label="Façades"
                    >
                        {finishes.map((f, i) => (
                            <button
                                key={f.name}
                                type="button"
                                role="radio"
                                aria-checked={fi === i}
                                aria-label={f.name}
                                title={f.name}
                                style={{ background: f.color }}
                                onClick={() => {
                                    setFi(i)
                                    setView("Plan")
                                }}
                            />
                        ))}
                    </div>
                    <button type="submit" className="ps-btn ps-primary ps-go">
                        Ouvrir le planificateur{" "}
                        <span aria-hidden="true">→</span>
                    </button>
                </form>
            </div>
        </div>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".ps{box-sizing:border-box;width:100%;font-family:Jost,Helvetica,sans-serif;color:" +
        ink +
        ";container-type:inline-size}",
    ".ps *{box-sizing:border-box}",
    ".ps-head{display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px;padding:0 0 48px}",
    ".ps-h{margin:0;font:400 64px/1.04 'Bodoni Moda',Didot,serif;letter-spacing:-.015em;max-width:15ch;text-wrap:balance}",
    ".ps-sub{margin:0;font-size:18px;line-height:1.6;max-width:52ch}",
    ".ps-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:8px}",
    ".ps-btn{appearance:none;border:0;border-radius:0;height:52px;padding:0 24px;display:inline-flex;align-items:center;gap:10px;font:500 16px/1 Jost,Helvetica,sans-serif;cursor:pointer;text-decoration:none;white-space:nowrap;transition:background .2s ease,color .2s ease,transform .14s " +
        ease +
        "}",
    ".ps-btn:active{transform:scale(.97)}",
    ".ps-primary{background:" +
        navy +
        ";color:#FFFFFF}.ps-primary:hover{background:#4A382A}",
    ".ps-primary span{transition:transform .2s " +
        ease +
        "}.ps-primary:hover span{transform:translateX(4px)}",
    ".ps-ghost{background:#F0EEEA;color:" +
        ink +
        "}.ps-ghost:hover{background:#FFFFFF}",
    ".ps-btn:focus-visible,.ps button:focus-visible,.ps input:focus-visible,.ps-part:focus-visible{outline:2px solid " +
        navy +
        ";outline-offset:3px}",
    ".ps-stage{position:relative;width:100%;aspect-ratio:3/2;max-height:900px;overflow:hidden;background:#DADAD7}",
    ".ps-layer{position:absolute;inset:0;opacity:0;transition:opacity .45s " +
        ease +
        ";pointer-events:none}",
    ".ps-layer[data-on=true]{opacity:1;pointer-events:auto}",
    ".ps-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
    ".ps-svg{position:absolute;inset:0;width:100%;height:100%}",
    ".ps-draw{fill:none;stroke:" +
        navy +
        ";stroke-width:2.5;stroke-dasharray:2;stroke-dashoffset:2;vector-effect:non-scaling-stroke;transition:stroke-dashoffset 1.2s " +
        ease +
        " calc(var(--i,0) * 90ms),stroke-width .2s ease}",
    ".ps-thin{stroke-width:1.5}",
    ".ps-stage[data-seen=true] .ps-draw{stroke-dashoffset:0}",
    ".ps-plan .ps-draw{stroke-dashoffset:0;transition:none}",
    ".ps-part{cursor:pointer;outline:none}.ps-hit{fill:rgba(30,58,123,0);transition:fill .2s ease,stroke-dashoffset 1.2s " +
        ease +
        " calc(var(--i,0) * 90ms)}",
    ".ps-part[data-on=true] .ps-hit{fill:rgba(30,58,123,.10)}.ps-part[data-on=true] .ps-draw{stroke-width:4}",
    ".ps-tag{fill:#F0EEEA}.ps-tagtext{font:500 22px Jost,Helvetica,sans-serif;fill:" +
        navy +
        ";font-variant-numeric:tabular-nums}",
    ".ps-dim .ps-draw{stroke-width:2}",
    ".ps-label rect{fill:" +
        navy +
        "}.ps-label text{font:500 24px Jost,Helvetica,sans-serif;fill:#FFFFFF}",
    ".ps-bar{position:absolute;left:24px;right:24px;bottom:24px;display:grid;grid-template-columns:minmax(160px,1fr) 124px 124px auto auto auto;align-items:end;gap:14px;padding:20px 24px;background:#F0EEEA}",
    ".ps-intro{align-self:center;padding-right:8px}",
    ".ps-intro-t{margin:0;font:400 30px/1.1 'Bodoni Moda',Didot,serif}",
    ".ps-intro-s{margin:6px 0 0;font-size:15px;line-height:1.4;color:#4F525A}",
    ".ps-field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:500}.ps-lab em{font-style:normal;font-weight:400;color:#4F525A}",
    ".ps-field input{width:100%;height:48px;border:1px solid #C6C6C2;border-radius:0;background:#FFFFFF;padding:0 12px;font:400 18px Jost,Helvetica,sans-serif;color:" +
        ink +
        ";font-variant-numeric:tabular-nums}",
    ".ps-field input:focus{border-color:" +
        navy +
        ";outline:2px solid " +
        navy +
        ";outline-offset:0}",
    ".ps-seg{display:flex;height:48px;background:#ECECEA;padding:4px;gap:4px}",
    ".ps-seg button{appearance:none;border:0;border-radius:0;background:transparent;padding:0 16px;font:500 15px Jost,Helvetica,sans-serif;color:" +
        ink +
        ";cursor:pointer;transition:background .2s ease,color .2s ease}",
    ".ps-seg button[aria-pressed=true]{background:" + navy + ";color:#FFFFFF}",
    ".ps-swatches{display:flex;gap:8px;height:48px;align-items:center}",
    ".ps-swatches button{appearance:none;border:0;border-radius:0;width:40px;height:40px;cursor:pointer;box-shadow:inset 0 0 0 0 #fff;transition:box-shadow .2s " +
        ease +
        ",transform .14s " +
        ease +
        "}",
    ".ps-swatches button:active{transform:scale(.94)}",
    ".ps-swatches button[aria-checked=true]{box-shadow:inset 0 0 0 3px #FFFFFF,0 0 0 2px " +
        navy +
        "}",
    ".ps-go{justify-self:end;height:48px}",
    "@container (max-width:1080px){.ps-stage{aspect-ratio:auto;max-height:none;overflow:visible;background:none}.ps-layer{position:relative;aspect-ratio:3/2;display:none;overflow:hidden}.ps-layer[data-on=true]{display:block}.ps-bar{position:static;margin-top:12px;grid-template-columns:1fr 1fr auto auto}.ps-intro{grid-column:1/-1}.ps-go{grid-column:1/-1;justify-self:stretch;justify-content:center}}",
    "@container (max-width:760px){.ps-h{font-size:36px}.ps-sub{font-size:18px}.ps-head{padding-bottom:32px}.ps-actions{flex-direction:column;align-items:stretch;width:100%}.ps-btn{justify-content:center}.ps-stage{aspect-ratio:auto;max-height:none;overflow:visible;background:none}.ps-layer{aspect-ratio:4/5}.ps-bar{grid-template-columns:1fr 1fr}}",
    "@media (prefers-reduced-motion:reduce){.ps *{transition:none!important}.ps-draw{stroke-dashoffset:0}}",
].join("\n")
