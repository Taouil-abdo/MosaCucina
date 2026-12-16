import * as React from "react"

const steps = [
    { tab: "Croquis", title: "Un premier échange", text: "Sur WhatsApp ou par téléphone, vous nous parlez de la pièce, de vos envies et de votre budget.", get: "Vos envies et votre budget, notés", icon: "M3 5h14v9H8l-4 3v-3H3z" },
    { tab: "Relevé", title: "Les mesures et les choix", text: "Nous précisons les dimensions puis choisissons avec vous la disposition, les façades et les finitions.", get: "Un plan coté de votre pièce", icon: "M2 13L13 2l5 5L7 18zM5 10l2 2M8 7l2 2M11 4l2 2" },
    { tab: "Devis", title: "Le devis", text: "Vous recevez un devis détaillé à relire et à valider. Le projet démarre avec votre accord.", get: "Un devis détaillé à valider", icon: "M5 2h7l4 4v12H5zM12 2v4h4M8 10h6M8 13h6" },
    { tab: "Réalisation", title: "La réalisation", text: "Nous réalisons votre projet et vous tenons au courant jusqu'à la livraison.", get: "Votre cuisine, réalisée", icon: "M3 10l4 4 10-10" },
]
const PHOTO = "https://images.unsplash.com/photo-1758565811438-23e44c7c65fa?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600"
const N = "#4B5B30"
const INK = "#1C2417"
const wood = "#8A6A53"
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")

function useCount(target: number, active: boolean, delay = 0) {
    const [v, setV] = React.useState(active ? target : 0)
    React.useEffect(() => {
        if (!active) { setV(0); return }
        if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(target); return }
        let raf = 0, t0 = 0
        const tick = (t: number) => {
            if (!t0) t0 = t + delay
            const k = Math.max(0, Math.min(1, (t - t0) / 900))
            setV(target * (1 - Math.pow(1 - k, 4)))
            if (k < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [active, target])
    return v
}

function Sheet({ stage, id, live }: { stage: number; id: string; live?: boolean }) {
    const on = (n: number) => (stage >= n ? "true" : "false")
    const counting = !!live && stage >= 1
    const w = useCount(4800, counting || (!live && stage >= 1), 250)
    const run = useCount(4200, counting || (!live && stage >= 1), 350)
    const d = useCount(3200, counting || (!live && stage >= 1), 450)
    const shown = (n: number) => (live ? n : stage >= 1 ? n : 0)
    const doors = [140, 200, 260, 320, 380, 440, 500]
    return (
        <svg className="bp-svg" viewBox="0 0 800 600" role="img" aria-label={"Plan de cuisine, étape : " + steps[stage].title}>
            <defs>
                <pattern id={id + "-g"} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke={N} strokeOpacity=".06" strokeWidth="1" /></pattern>
                <pattern id={id + "-G"} width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill={"url(#" + id + "-g)"} /><path d="M100 0H0V100" fill="none" stroke={N} strokeOpacity=".11" strokeWidth="1" /></pattern>
                <clipPath id={id + "-room"}><rect x={140} y={140} width={480} height={320} /></clipPath>
            </defs>
            <rect width="800" height="600" fill="#EFEDE6" />
            <rect width="800" height="600" fill={"url(#" + id + "-G)"} />
            <rect x={14} y={14} width={772} height={572} fill="none" stroke={N} strokeOpacity={0.5} strokeWidth={1.5} />

            <g transform="translate(728 64)">
                <circle r={22} fill="none" stroke={N} strokeWidth={1.2} />
                <path d="M0 -18 L7 10 L0 4 L-7 10 Z" fill={N} />
                <text y={-28} textAnchor="middle" className="bp-ts">N</text>
            </g>
            <g transform="translate(40 556)">
                {[0, 1].map((i) => <rect key={i} x={i * 100} y={0} width={100} height={6} fill={i === 0 ? N : "none"} stroke={N} strokeWidth={1} />)}
                <text x={0} y={-6} className="bp-ts">0</text><text x={100} y={-6} textAnchor="middle" className="bp-ts">1</text><text x={200} y={-6} textAnchor="middle" className="bp-ts">2 m</text>
            </g>

            <g className="bp-sketch" data-on={stage === 0 ? "true" : "false"}>
                <path className="bp-pen" d="M142 146 C 260 136, 480 150, 618 142 L 622 300 C 620 360, 616 420, 618 458 L 300 462 C 230 460, 180 464, 140 458 L 144 330 C 138 260, 146 200, 142 146 Z" />
                <path className="bp-pen" d="M150 410 q 40 -6 52 44" />
                <path className="bp-pen" d="M250 290 c 60 -20 170 -18 240 0 c 8 36 0 70 -6 92 c -70 10 -160 12 -232 0 c -6 -30 -8 -62 -2 -92 z" />
                <text x={292} y={348} className="bp-hand">un îlot pour manger ?</text>
                <text x={420} y={176} className="bp-hand">plaque ici</text>
                <path className="bp-pen" d="M470 182 q 20 20 0 40" />
                <text x={30} y={268} className="bp-hand">fenêtre</text>
                <path className="bp-pen" d="M92 262 q 30 -14 44 4" />
            </g>

            <g className="bp-walls" data-on={on(1)}>
                <path className="bp-draw bp-wall" pathLength={1} d="M140 330 L140 140 L620 140 L620 460 L250 460 M170 460 L140 460 L140 430" />
                <path className="bp-draw bp-thin" pathLength={1} d="M126 330 L126 126 L634 126 L634 474 L250 474 M170 474 L126 474 L126 430" />
                <path className="bp-draw bp-thin" pathLength={1} d="M126 230 L140 230 M126 320 L140 320 M133 230 L133 320" />
                <path className="bp-draw bp-thin" pathLength={1} d="M170 460 A 80 80 0 0 1 250 380 M170 460 L170 380" />
                <path className="bp-draw bp-dim" pathLength={1} d="M140 92 L620 92 M140 84 L140 100 M620 84 L620 100" />
                <path className="bp-draw bp-dim" pathLength={1} d="M140 112 L560 112 M560 104 L560 120 M620 112 L560 112" />
                <path className="bp-draw bp-dim" pathLength={1} d="M668 140 L668 460 M660 140 L676 140 M660 460 L676 460" />
                <text x={380} y={84} textAnchor="middle" className="bp-t">{fmt(shown(w))}</text>
                <text x={350} y={108} textAnchor="middle" className="bp-ts">{fmt(shown(run))}</text>
                <text x={590} y={108} textAnchor="middle" className="bp-ts">600</text>
                <text x={690} y={300} textAnchor="middle" className="bp-t" transform="rotate(90 690 300)">{fmt(shown(d))}</text>
                <text x={112} y={278} textAnchor="middle" className="bp-ts" transform="rotate(-90 112 278)">fenêtre 900</text>
                {live && stage === 1 ? (
                    <circle r={6} fill={N} className="bp-nib">
                        <animateMotion dur="1.1s" fill="freeze" path="M140 330 L140 140 L620 140 L620 460 L250 460" calcMode="spline" keyTimes="0;1" keySplines="0.23 1 0.32 1" />
                        <animate attributeName="opacity" from="1" to="0" begin="1.1s" dur="0.3s" fill="freeze" />
                    </circle>
                ) : null}
            </g>

            <g className="bp-units" data-on={on(2)}>
                {doors.map((x, i) => (
                    <g key={x} className="bp-u" style={{ ["--d" as any]: i * 70 + "ms" }}>
                        <rect x={x} y={140} width={60} height={60} className="bp-unit" />
                    </g>
                ))}
                <g className="bp-u" style={{ ["--d" as any]: "490ms" }}>
                    <rect x={560} y={140} width={60} height={60} className="bp-unit bp-tall" />
                    <path d="M560 140 L620 200 M620 140 L560 200" className="bp-div" />
                </g>
                <g className="bp-u" style={{ ["--d" as any]: "600ms" }}>
                    <rect x={260} y={300} width={240} height={95} className="bp-unit" />
                    <line x1={260} y1={360} x2={500} y2={360} className="bp-div" />
                    <rect x={350} y={318} width={60} height={34} fill="#FFFFFF" />
                    {[300, 350, 410, 460].map((x) => <circle key={x} cx={x} cy={420} r={13} fill="none" stroke={N} strokeOpacity={0.7} />)}
                </g>
                <g className="bp-u" style={{ ["--d" as any]: "420ms" }}>
                    {[[412, 158], [438, 158], [412, 182], [438, 182]].map(([x, y]) => <circle key={x + "-" + y} cx={x} cy={y} r={8} fill="none" stroke="#FFFFFF" />)}
                </g>
                {[["A", 200, 170, 760], ["B", 290, 336, 820], ["C", 590, 170, 880]].map(([t, x, y, dl]) => (
                    <g key={t as string} className="bp-u bp-tagg" style={{ ["--d" as any]: dl + "ms" }}><circle cx={x as number} cy={y as number} r={13} fill={N} /><text x={x as number} y={(y as number) + 5} textAnchor="middle" className="bp-tag">{t}</text></g>
                ))}
            </g>

            <g className="bp-photo" data-on={on(3)} clipPath={"url(#" + id + "-room)"}>
                <image href={PHOTO} x={140} y={140} width={480} height={320} preserveAspectRatio="xMidYMid slice" className="bp-img" />
            </g>
            <g className="bp-stamp" data-on={on(3)} transform="translate(560 420) rotate(-12)">
                <g className="bp-stamp-in">
                    <circle r={50} fill="#EFEDE6" fillOpacity={0.92} stroke={N} strokeWidth={3} />
                    <circle r={42} fill="none" stroke={N} strokeWidth={1} />
                    <text y={-6} textAnchor="middle" className="bp-st">RÉALISÉ</text>
                    <text y={14} textAnchor="middle" className="bp-st2">Mosa Cucina</text>
                </g>
            </g>

            <g>
                <rect x={500} y={500} width={280} height={80} fill="#EFEDE6" stroke={N} strokeOpacity={0.7} />
                <line x1={500} y1={526} x2={780} y2={526} stroke={N} strokeOpacity={0.5} />
                <line x1={680} y1={526} x2={680} y2={580} stroke={N} strokeOpacity={0.5} />
                <text x={512} y={518} className="bp-ct">MOSA CUCINA · Plan de cuisine</text>
                <text x={512} y={548} className="bp-cs">Étape</text>
                <text x={512} y={570} className="bp-cv">{steps[stage].title}</text>
                <text x={692} y={548} className="bp-cs">Échelle</text>
                <text x={692} y={570} className="bp-cv">1:50</text>
            </g>
        </svg>
    )
}

function Slip({ show }: { show: boolean }) {
    return (
        <div className="bp-slip" data-on={show} aria-hidden={!show}>
            <p className="bp-slip-h">Métré · exemple</p>
            <ul>
                <li><b>A</b><span>Meubles bas</span><em>4,20 m</em></li>
                <li><b>B</b><span>Îlot avec évier</span><em>2,40 × 0,95 m</em></li>
                <li><b>C</b><span>Colonne four</span><em>0,60 m</em></li>
                <li><b /><span>Plan de travail</span><em>6,6 m linéaires</em></li>
            </ul>
        </div>
    )
}

function Icon({ d }: { d: string }) {
    return <svg className="md-ico" viewBox="0 0 20 20" aria-hidden="true"><path d={d} fill="none" stroke={N} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

/**
 * "Comment se passe un projet": the plan develops on tracing paper, step by step, as you scroll or pick a tab.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaDemarche({ style }: { style?: React.CSSProperties }) {
    const [stage, setStage] = React.useState(0)
    const refs = React.useRef<(HTMLLIElement | null)[]>([])
    const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([])
    const [bar, setBar] = React.useState({ x: 4, w: 0 })
    React.useEffect(() => {
        let raf = 0
        const measure = () => {
            raf = 0
            const mid = window.innerHeight / 2
            let best = 0, dist = Infinity
            refs.current.forEach((el, i) => {
                if (!el) return
                const r = el.getBoundingClientRect()
                const d = Math.abs(r.top + r.height / 2 - mid)
                if (d < dist) { dist = d; best = i }
            })
            setStage((s) => (s === best ? s : best))
        }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure) }
        measure()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf) }
    }, [])
    React.useLayoutEffect(() => {
        const t = tabRefs.current[stage]
        if (t) setBar({ x: t.offsetLeft, w: t.offsetWidth })
    }, [stage])
    const pick = (i: number) => {
        setStage(i)
        const li = refs.current[i]
        if (li) li.scrollIntoView({ behavior: "smooth", block: "center" })
    }
    const onTabKey = (e: React.KeyboardEvent, i: number) => {
        const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
        if (!k) return
        e.preventDefault()
        const n = (i + k + steps.length) % steps.length
        pick(n); tabRefs.current[n]?.focus()
    }
    return (
        <div className="md" style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="md-in">
                <div className="md-top">
                    <h2 className="md-h">Comment se passe un projet.</h2>
                    <p className="md-intro">Le même plan s'affine à chaque étape, du premier croquis à la cuisine réalisée.</p>
                </div>
                <div className="md-grid">
                    <ol className="md-steps" style={{ ["--p" as any]: (stage + 1) / steps.length }}>
                        {steps.map((s, i) => (
                            <li key={s.title} ref={(el) => { refs.current[i] = el }} data-i={i} data-on={i === stage} data-done={i < stage} className="md-step">
                                <span className="md-mark" aria-hidden="true" />
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                                <div className="md-get"><Icon d={s.icon} /><span>{s.get}</span></div>
                                <div className="md-mini" aria-hidden="true"><Sheet stage={i} id={"m" + i} />{i === 2 ? <Slip show /> : null}</div>
                            </li>
                        ))}
                    </ol>
                    <div className="md-pin">
                        <div className="md-tabs" role="tablist" aria-label="Étapes du plan">
                            <span className="md-bar" aria-hidden="true" style={{ transform: "translateX(" + bar.x + "px)", width: bar.w + "px" }} />
                            {steps.map((s, i) => (
                                <button key={s.tab} ref={(el) => { tabRefs.current[i] = el }} type="button" role="tab" aria-selected={i === stage} tabIndex={i === stage ? 0 : -1}
                                    className="md-tab" data-done={i < stage} onClick={() => pick(i)} onKeyDown={(e) => onTabKey(e, i)}>
                                    <svg className="md-tick" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    {s.tab}
                                </button>
                            ))}
                        </div>
                        <div className="md-stack" data-stage={stage}>
                            <span className="md-calque md-c1" aria-hidden="true" />
                            <span className="md-calque md-c2" aria-hidden="true" />
                            <span className="md-calque md-c3" aria-hidden="true" />
                            <div className="md-sheet" key={stage} aria-live="polite"><Sheet stage={stage} id="pin" live /><Slip show={stage === 2} /></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".md{box-sizing:border-box;width:100%;color:" + INK + ";font-family:'Hanken Grotesk',Helvetica,sans-serif;container-type:inline-size}",
    ".md *{box-sizing:border-box}",
    ".md-in{width:100%}",
    ".md-top{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:end;margin-bottom:56px}",
    ".md-h{margin:0;font:500 64px/1.04 'Hanken Grotesk',Helvetica,sans-serif;letter-spacing:-.03em;color:" + INK + ";text-wrap:balance}",
    ".md-intro{margin:0;max-width:46ch;font-size:18px;line-height:1.6;color:" + INK + ";text-wrap:pretty}",
    ".md-grid{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:56px;align-items:start}",
    ".md-steps{list-style:none;margin:0;padding:0 0 0 32px;position:relative}",
    ".md-steps:before{content:'';position:absolute;left:7px;top:0;bottom:0;width:2px;background:rgba(75,91,48,.16)}",
    ".md-steps:after{content:'';position:absolute;left:7px;top:0;width:2px;height:100%;background:" + N + ";transform-origin:top;transform:scaleY(var(--p,0));transition:transform .6s " + ease + "}",
    ".md-step{position:relative;min-height:58vh;display:flex;flex-direction:column;justify-content:center;gap:12px;opacity:.72;transition:opacity .32s " + ease + "}",
    ".md-step[data-on=true]{opacity:1}",
    ".md-mark{position:absolute;left:-32px;top:50%;width:16px;height:16px;margin-top:-8px;background:#EFEDE6;box-shadow:inset 0 0 0 2px " + N + ";transition:background .22s ease,transform .22s " + ease + "}",
    ".md-step[data-on=true] .md-mark,.md-step[data-done=true] .md-mark{background:" + N + "}",
    ".md-step[data-on=true] .md-mark{transform:scale(1.25)}",
    ".md-step h3{margin:0;font:500 30px/1.1 'Hanken Grotesk',Helvetica,sans-serif;color:" + INK + "}",
    ".md-step p{margin:0;max-width:40ch;font-size:18px;line-height:1.6;color:" + INK + ";text-wrap:pretty}",
    ".md-get{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;margin-top:6px;padding:10px 14px;background:#EFEDE6;font-size:15px;color:" + INK + ";transform:translateY(6px);opacity:.0;transition:opacity .4s " + ease + ",transform .4s " + ease + "}",
    ".md-step[data-on=true] .md-get,.md-step[data-done=true] .md-get{opacity:1;transform:none}",
    ".md-ico{width:20px;height:20px;flex:none}",
    ".md-mini{display:none;position:relative}",
    ".md-pin{position:sticky;top:96px;display:flex;flex-direction:column;gap:14px}",
    ".md-tabs{position:relative;display:flex;gap:4px;align-self:flex-start;background:#EFEDE6;padding:4px}",
    ".md-bar{position:absolute;left:0;top:4px;bottom:4px;background:" + N + ";transition:transform .36s " + ease + ",width .36s " + ease + "}",
    ".md-tab{position:relative;z-index:1;appearance:none;border:0;border-radius:0;background:transparent;height:38px;padding:0 16px;display:inline-flex;align-items:center;gap:6px;font:500 15px 'Hanken Grotesk',Helvetica,sans-serif;color:" + INK + ";cursor:pointer;transition:color .2s ease,transform .14s " + ease + "}",
    ".md-tab:active{transform:scale(.96)}",
    ".md-tab[aria-selected=true]{color:#FFFFFF;background:" + N + "}",
    ".md-tab:focus-visible{outline:2px solid " + N + ";outline-offset:2px}",
    ".md-tick{width:0;height:12px;opacity:0;transition:width .22s " + ease + ",opacity .22s ease}",
    ".md-tab[data-done=true] .md-tick{width:12px;opacity:1}",
    ".md-stack{position:relative;padding:0 24px 24px 0}",
    ".md-calque{position:absolute;inset:0 24px 24px 0;opacity:0;transform:translate(0,0);transition:transform .6s " + ease + ",opacity .4s ease}",
    ".md-c1{background:#F6F1E8}.md-c2{background:#F6F1E8}.md-c3{background:#EFEDE6}",
    ".md-stack[data-stage='1'] .md-c1,.md-stack[data-stage='2'] .md-c1,.md-stack[data-stage='3'] .md-c1{opacity:1;transform:translate(8px,8px)}",
    ".md-stack[data-stage='2'] .md-c2,.md-stack[data-stage='3'] .md-c2{opacity:1;transform:translate(16px,16px)}",
    ".md-stack[data-stage='3'] .md-c3{opacity:1;transform:translate(24px,24px)}",
    ".md-sheet{position:relative;z-index:1;animation:mdSettle .42s " + ease + " both}",
    "@keyframes mdSettle{from{transform:translateY(8px) rotate(-.35deg)}to{transform:none}}",
    ".bp-svg{display:block;width:100%;height:auto}",
    ".bp-pen{fill:none;stroke:" + N + ";stroke-width:1.6;stroke-dasharray:5 6;stroke-linecap:round}",
    ".bp-hand{font:italic 400 17px 'Hanken Grotesk',Helvetica,sans-serif;fill:" + N + "}",
    ".bp-sketch{opacity:0;transition:opacity .45s " + ease + "}.bp-sketch[data-on=true]{opacity:1}",
    ".bp-draw{fill:none;stroke:" + N + ";stroke-dasharray:2;stroke-dashoffset:2;transition:stroke-dashoffset 1.1s " + ease + "}",
    ".bp-wall{stroke-width:4}.bp-thin{stroke-width:1.4}.bp-dim{stroke-width:1}",
    ".bp-walls{opacity:0;transition:opacity .3s ease}.bp-walls[data-on=true]{opacity:1}.bp-walls[data-on=true] .bp-draw{stroke-dashoffset:0}",
    ".bp-t{font:500 15px 'Hanken Grotesk',Helvetica,sans-serif;fill:" + N + ";font-variant-numeric:tabular-nums}.bp-ts{font:500 12px 'Hanken Grotesk',Helvetica,sans-serif;fill:" + N + ";font-variant-numeric:tabular-nums}",
    ".bp-u{opacity:0;transform:translateY(-10px);transition:opacity .35s " + ease + ",transform .45s " + ease + ";transition-delay:var(--d,0ms)}",
    ".bp-units{opacity:0;transition:opacity .2s ease}.bp-units[data-on=true]{opacity:1}.bp-units[data-on=true] .bp-u{opacity:1;transform:none}",
    ".bp-unit{fill:" + wood + ";stroke:" + N + ";stroke-width:1.5}.bp-tall{fill:#6E5442}.bp-div{stroke:#FFFFFF;stroke-opacity:.8;stroke-width:1}",
    ".bp-tag{font:600 13px 'Hanken Grotesk',Helvetica,sans-serif;fill:#FFFFFF}",
    ".bp-photo{opacity:0;transition:opacity .25s ease}.bp-photo[data-on=true]{opacity:1}",
    ".bp-photo .bp-img{clip-path:inset(0 100% 0 0);transition:clip-path 1.1s " + ease + "}",
    ".bp-photo[data-on=true] .bp-img{clip-path:inset(0 0 0 0)}",
    ".bp-stamp{opacity:0;transition:opacity .2s ease .9s}.bp-stamp[data-on=true]{opacity:1}",
    ".bp-stamp-in{transform:scale(1.35);transition:transform .32s " + ease + " .9s}.bp-stamp[data-on=true] .bp-stamp-in{transform:scale(1)}",
    ".bp-st{font:600 17px 'Hanken Grotesk',Helvetica,sans-serif;letter-spacing:.14em;fill:" + N + "}.bp-st2{font:italic 400 13px 'Hanken Grotesk',Helvetica,sans-serif;fill:" + N + "}",
    ".bp-ct{font:500 13px 'Hanken Grotesk',Helvetica,sans-serif;fill:" + N + ";letter-spacing:.04em}.bp-cs{font:500 11px 'Hanken Grotesk',Helvetica,sans-serif;fill:#4B5B30}.bp-cv{font:400 15px 'Hanken Grotesk',Helvetica,sans-serif;fill:" + INK + "}",
    ".bp-slip{position:absolute;left:5%;bottom:20%;width:min(300px,42%);background:#FFFFFF;padding:14px 16px;transform:translateY(16px) rotate(-1.5deg);opacity:0;pointer-events:none;transition:opacity .35s " + ease + " .5s,transform .45s " + ease + " .5s}",
    ".bp-slip[data-on=true]{opacity:1;transform:rotate(-1.5deg)}",
    ".bp-slip-h{margin:0 0 8px;font:500 15px 'Hanken Grotesk',Helvetica,sans-serif;color:#4B5B30}",
    ".bp-slip ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}",
    ".bp-slip li{display:grid;grid-template-columns:18px 1fr auto;gap:8px;font-size:15px;line-height:1.4;color:" + INK + "}",
    ".bp-slip b{color:" + N + "}.bp-slip em{font-style:normal;font-variant-numeric:tabular-nums}",
    "@container (max-width:860px){.md-top{grid-template-columns:1fr;gap:16px;margin-bottom:24px}.md-h{font-size:40px}.md-grid{grid-template-columns:1fr;gap:0}.md-pin{display:none}.md-steps{padding-left:28px}.md-step{min-height:0;opacity:1;padding:28px 0;gap:10px}.md-get{opacity:1;transform:none}.md-step .md-mark{top:40px;margin-top:0;background:" + N + ";transform:none}.md-steps:after{transform:none}.md-mini{display:block;margin-top:14px}.md-mini .bp-draw{stroke-dashoffset:0;transition:none}.md-mini .bp-u,.md-mini .bp-units{transition:none}.md-mini .bp-img{clip-path:none}.md-mini .bp-stamp,.md-mini .bp-stamp-in{transition:none}.md-mini .bp-slip{position:relative;left:auto;bottom:auto;width:100%;margin:8px 0 24px;transform:none;transition:none}}",
    "@media (prefers-reduced-motion:reduce){.md *{transition:none!important;animation:none!important}.bp-draw{stroke-dashoffset:0}.bp-img{clip-path:none!important}.bp-u{opacity:1;transform:none}}",
].join("\n")
