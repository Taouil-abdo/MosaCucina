import * as React from "react"

type Line = { id: string; name: string; photo: string; alt: string; desc: string; items: string[]; cta: string; msg: string }
const lines: Line[] = [
    { id: "cuisines", name: "Cuisines", photo: "https://images.unsplash.com/photo-1758565811438-23e44c7c65fa?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600", alt: "Cuisine blanche avec îlot en marbre et banquette sous la fenêtre", desc: "Ouverte, en L, en couloir ou avec îlot : la disposition suit votre pièce et votre façon de cuisiner.", items: ["Façades, poignées et plans de travail au choix", "Rangements pensés pour l'usage de tous les jours", "Électroménager intégré selon vos besoins"], cta: "Parler de ma cuisine", msg: "Bonjour Mosa Cucina, je souhaite parler d'un projet de cuisine." },
    { id: "dressings", name: "Dressings", photo: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600", alt: "Dressing ouvert en bois clair avec penderies éclairées", desc: "Ouvert ou fermé, avec portes battantes ou coulissantes, dessiné pour ce que vous rangez vraiment.", items: ["Penderies, tiroirs et étagères à la bonne hauteur", "Finitions assorties à la cuisine", "Chambres, entrées et placards"], cta: "Parler de mon dressing", msg: "Bonjour Mosa Cucina, je souhaite parler d'un projet de dressing." },
    { id: "ameublement", name: "Ameublement", photo: "https://images.unsplash.com/photo-1781032392300-ed3bdf78ef4c?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600", alt: "Meuble de séjour en bois sur mesure", desc: "Meubles TV, bibliothèques, tables et rangements sur mesure pour le séjour et les chambres.", items: ["Dimensions adaptées à vos murs", "Mêmes matières que la cuisine", "Pièces pensées pour durer"], cta: "Parler de mon mobilier", msg: "Bonjour Mosa Cucina, je souhaite parler d'un projet de mobilier." },
]

/**
 * The three trades as one selector: huge names on the left drive the photograph and its plate.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaMetiers({ style }: { style?: React.CSSProperties }) {
    const [active, setActive] = React.useState(0)
    const refs = React.useRef<(HTMLButtonElement | null)[]>([])
    React.useEffect(() => {
        const fromHash = () => {
            const i = lines.findIndex((l) => "#" + l.id === window.location.hash)
            if (i >= 0) setActive(i)
        }
        fromHash()
        window.addEventListener("hashchange", fromHash)
        return () => window.removeEventListener("hashchange", fromHash)
    }, [])
    const onKey = (e: React.KeyboardEvent, i: number) => {
        const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0
        if (!step) return
        e.preventDefault()
        const n = (i + step + lines.length) % lines.length
        setActive(n)
        refs.current[n]?.focus()
    }
    const l = lines[active]
    return (
        <div className="mm" style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mm-in">
                <div className="mm-names" role="tablist" aria-label="Nos métiers" aria-orientation="vertical">
                    {lines.map((x, i) => (
                        <button key={x.id} ref={(el) => { refs.current[i] = el }} id={"mm-tab-" + x.id} role="tab" type="button" aria-selected={i === active} aria-controls="mm-panel" tabIndex={i === active ? 0 : -1}
                            className="mm-name" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}>
                            <span className="mm-mark" aria-hidden="true" />
                            <span className="mm-word">{x.name}</span>
                        </button>
                    ))}
                </div>
                <div className="mm-stage" id="mm-panel" role="tabpanel" aria-labelledby={"mm-tab-" + l.id}>
                    <div className="mm-photo">
                        {lines.map((x, i) => <img key={x.id} src={x.photo} alt={i === active ? x.alt : ""} aria-hidden={i !== active} data-on={i === active} loading="lazy" />)}
                    </div>
                    <div className="mm-plate" key={l.id}>
                        <p className="mm-desc">{l.desc}</p>
                        <ul className="mm-list">{l.items.map((t) => <li key={t}>{t}</li>)}</ul>
                        <a className="mm-cta" href={"https://wa.me/212662585897?text=" + encodeURIComponent(l.msg)} target="_blank" rel="noopener">{l.cta}<span aria-hidden="true"> →</span></a>
                    </div>
                </div>
            </div>
        </div>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".mm{box-sizing:border-box;width:100%;font-family:'Hanken Grotesk',Helvetica,sans-serif;color:#1C2417;container-type:inline-size}",
    ".mm *{box-sizing:border-box}",
    ".mm-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:stretch}",
    ".mm-names{display:flex;flex-direction:column;justify-content:center;gap:4px;padding:40px 32px 40px 0}",
    ".mm-name{appearance:none;border:0;background:none;padding:6px 0;display:flex;align-items:center;gap:16px;cursor:pointer;text-align:left;color:#4B5B30;transition:color .18s ease}",
    ".mm-word{font:500 clamp(44px,7.6cqi,104px)/1 'Hanken Grotesk',Helvetica,sans-serif;letter-spacing:-.02em;transition:transform .32s " + ease + "}",
    ".mm-mark{flex:none;width:16px;height:16px;background:#4B5B30;transform:scale(0);transition:transform .22s " + ease + "}",
    ".mm-name:hover{color:#1C2417}",
    ".mm-name[aria-selected=true]{color:#4B5B30}.mm-name[aria-selected=true] .mm-mark{transform:scale(1)}",
    ".mm-name:focus-visible{outline:2px solid #4B5B30;outline-offset:4px}",
    ".mm-stage{position:relative;min-height:640px}",
    ".mm-photo{position:absolute;inset:0;overflow:hidden;background:#EFEDE6}",
    ".mm-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.04);transition:opacity .32s " + ease + ",transform 1s " + ease + "}",
    ".mm-photo img[data-on=true]{opacity:1;transform:none}",
    ".mm-plate{position:absolute;left:0;bottom:0;width:min(440px,78%);background:#EFEDE6;padding:32px 36px;display:flex;flex-direction:column;gap:18px;animation:mmIn .42s " + ease + " both}",
    ".mm-desc{margin:0;font-size:18px;line-height:1.6;text-wrap:pretty}",
    ".mm-list{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;font-size:18px;line-height:1.5;color:#4B5B30;text-wrap:pretty}",
    ".mm-cta{align-self:flex-start;font:500 18px/1.3 'Hanken Grotesk',Helvetica,sans-serif;color:#1C2417;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px;transition:color .18s ease}",
    ".mm-cta:hover{color:#4B5B30}.mm-cta:focus-visible{outline:2px solid #4B5B30;outline-offset:3px}",
    "@keyframes mmIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}",
    "@container (max-width:760px){.mm-in{grid-template-columns:1fr}.mm-names{flex-direction:row;flex-wrap:wrap;gap:8px 20px;padding:0 0 16px}.mm-name{gap:10px}.mm-word{font-size:30px}.mm-mark{width:12px;height:12px}.mm-stage{min-height:0;display:flex;flex-direction:column}.mm-photo{position:relative;inset:auto;aspect-ratio:4/3}.mm-plate{position:relative;width:100%;padding:24px}}",
    "@media (prefers-reduced-motion:reduce){.mm *{transition:none!important;animation:none!important}}",
].join("\n")
