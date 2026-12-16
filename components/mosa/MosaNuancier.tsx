import * as React from "react"

type Sample = { name: string; note: string; photo: string; alt: string; chip: string }

const samples: Sample[] = [
    { name: "Noyer", note: "Façades en noyer, plan de travail clair", photo: "https://images.unsplash.com/photo-1771371282665-545256b20dca?auto=format&fit=crop&q=80&w=2000", alt: "Cuisine aux façades en noyer devant de grandes fenêtres", chip: "url(https://images.unsplash.com/photo-1611600700192-d87eaeed4f81?auto=format&fit=crop&q=80&w=500)" },
    { name: "Marbre", note: "Îlot en marbre veiné", photo: "https://images.unsplash.com/photo-1785535573585-8f962fa3cda5?auto=format&fit=crop&q=80&w=2000", alt: "Îlot de cuisine en marbre blanc veiné", chip: "url(https://images.unsplash.com/photo-1762304817469-1d6c808324ee?auto=format&fit=crop&q=80&w=500)" },
    { name: "Laiton", note: "Façades sombres, poignées en laiton", photo: "https://images.unsplash.com/photo-1631048498692-af6262577031?auto=format&fit=crop&q=80&w=2000", alt: "Meubles de cuisine sombres avec poignées en laiton", chip: "url(https://images.unsplash.com/photo-1645743754938-98b77f7524bd?auto=format&fit=crop&q=80&w=500)" },
    { name: "Bleu nuit", note: "Laque bleu nuit, poignée en laiton", photo: "https://images.unsplash.com/photo-1596834868044-3d398d2a6f28?auto=format&fit=crop&q=80&w=2000", alt: "Porte laquée bleu nuit avec une poignée en laiton", chip: "#1E3A7B" },
    { name: "Graphite", note: "Façades graphite, plan en pierre", photo: "https://images.unsplash.com/photo-1656402887556-e727ffe1f6d7?auto=format&fit=crop&q=80&w=2000", alt: "Cuisine graphite avec une table et des chaises", chip: "#3A3B3D" },
]

/**
 * Hero sample board: one large photograph driven by a strip of named finishes.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function MosaNuancier({ style }: { style?: React.CSSProperties }) {
    const [active, setActive] = React.useState(0)
    const refs = React.useRef<(HTMLButtonElement | null)[]>([])
    const onKey = (e: React.KeyboardEvent, i: number) => {
        const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0
        if (!step) return
        e.preventDefault()
        const next = (i + step + samples.length) % samples.length
        setActive(next)
        refs.current[next]?.focus()
    }
    return (
        <div className="mn" style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mn-in">
            <figure className="mn-photo">
                {samples.map((s, i) => (
                    <img key={s.name} src={s.photo} alt={i === active ? s.alt : ""} aria-hidden={i !== active} data-on={i === active} loading={i === 0 ? "eager" : "lazy"} />
                ))}
                <figcaption className="mn-cap" aria-live="polite">{samples[active].note}</figcaption>
            </figure>
            <div className="mn-strip" role="radiogroup" aria-label="Exemples de finitions">
                {samples.map((s, i) => (
                    <button
                        key={s.name}
                        ref={(el) => { refs.current[i] = el }}
                        type="button"
                        role="radio"
                        aria-checked={i === active}
                        tabIndex={i === active ? 0 : -1}
                        className="mn-chip"
                        onClick={() => setActive(i)}
                        onKeyDown={(e) => onKey(e, i)}
                    >
                        <span className="mn-swatch" style={{ background: s.chip, backgroundSize: "cover", backgroundPosition: "center" }} />
                        <span className="mn-name">{s.name}</span>
                    </button>
                ))}
            </div>
            </div>
        </div>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".mn{box-sizing:border-box;width:100%;height:100%;min-height:420px;font-family:Jost,Helvetica,sans-serif;container-type:inline-size}",
    ".mn-in{width:100%;height:100%;display:grid;grid-template-columns:1fr 168px;gap:12px}",
    ".mn *{box-sizing:border-box}",
    ".mn-photo{position:relative;margin:0;overflow:hidden;background:#DADAD7;min-height:0}",
    ".mn-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.03);transition:opacity .32s " + ease + ",transform .9s " + ease + "}",
    ".mn-photo img[data-on=true]{opacity:1;transform:none}",
    ".mn-cap{position:absolute;left:0;bottom:0;margin:0;background:#F8F8F7;color:#22242A;font-size:15px;line-height:1.4;padding:12px 16px}",
    ".mn-strip{display:grid;grid-template-rows:repeat(5,1fr);gap:12px;min-height:0}",
    ".mn-chip{appearance:none;border:0;border-radius:0;padding:0;margin:0;display:flex;flex-direction:column;min-height:0;cursor:pointer;background:#F8F8F7;text-align:left;transition:transform .16s " + ease + "}",
    ".mn-chip:active{transform:scale(.97)}",
    ".mn-swatch{flex:1 1 auto;min-height:24px;display:block;transition:filter .2s ease}",
    ".mn-chip:hover .mn-swatch{filter:brightness(1.06)}",
    ".mn-name{display:block;padding:8px 12px;font:500 15px/1.2 Jost,Helvetica,sans-serif;color:#22242A;background:#F8F8F7;transition:background .2s ease,color .2s ease}",
    ".mn-chip[aria-checked=true] .mn-name{background:#1E3A7B;color:#FFFFFF}",
    ".mn-chip:focus-visible{outline:2px solid #1E3A7B;outline-offset:3px}",
    "@container (max-width:480px){.mn-in{grid-template-columns:1fr;grid-template-rows:1fr auto}.mn-strip{grid-template-rows:none;grid-template-columns:repeat(5,1fr);gap:6px}.mn-swatch{height:44px;flex:none}.mn-name{font-size:15px;padding:6px 4px}}",
    "@media (prefers-reduced-motion:reduce){.mn *{transition:none!important}}",
].join("\n")
