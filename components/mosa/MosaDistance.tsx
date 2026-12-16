import * as React from "react"

const WA = "https://wa.me/212662585897?text=" + encodeURIComponent("Bonjour Mosa Cucina, je vis à l'étranger et je prépare un projet pour ma maison au Maroc.")

function useNow() {
    const [now, setNow] = React.useState<Date | null>(null)
    React.useEffect(() => {
        setNow(new Date())
        const t = setInterval(() => setNow(new Date()), 30000)
        return () => clearInterval(t)
    }, [])
    return now
}
const time = (d: Date, tz?: string) => new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(d)
const place = () => {
    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""
        const city = tz.split("/").pop() || ""
        return { tz, city: city.replace(/_/g, " ") }
    } catch (e) { return { tz: "", city: "" } }
}

/**
 * Full-bleed "Vous vivez à l'étranger ?" with the visitor's time beside the time in Morocco.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaDistance({ style }: { style?: React.CSSProperties }) {
    const now = useNow()
    const [here, setHere] = React.useState({ tz: "", city: "" })
    React.useEffect(() => setHere(place()), [])
    const sameZone = now ? time(now) === time(now, "Africa/Casablanca") : false
    return (
        <div className="mdx" style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mdx-in">
            <img className="mdx-photo" src="https://images.unsplash.com/photo-1544234674-d099c6efdb0d?auto=format&fit=crop&q=80&w=2400" alt="Couloir d'une maison marocaine aux arcs blancs, avec banquette et lanternes" loading="lazy" />
            <div className="mdx-plate">
                <h2 className="mdx-h">Vous vivez à l'étranger ?</h2>
                <p className="mdx-p">Vous préparez votre maison au Maroc depuis la France, la Belgique, l'Espagne ou le Canada ? Le projet peut commencer à distance, sur WhatsApp, en français ou en darija. Budget en dirhams ou en euros.</p>
                <div className="mdx-clocks" aria-live="off">
                    <div className="mdx-clock">
                        <span className="mdx-t">{now ? time(now) : "--:--"}</span>
                        <span className="mdx-l">{sameZone ? "Chez vous, au Maroc" : "Chez vous" + (here.city ? " · " + here.city : "")}</span>
                    </div>
                    {sameZone ? null : (
                        <div className="mdx-clock mdx-ma">
                            <span className="mdx-t">{now ? time(now, "Africa/Casablanca") : "--:--"}</span>
                            <span className="mdx-l">Au Maroc</span>
                        </div>
                    )}
                </div>
                <a className="mdx-btn" href={WA} target="_blank" rel="noopener">Écrire à un conseiller</a>
            </div>
            </div>
        </div>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".mdx{box-sizing:border-box;width:100%;font-family:Jost,Helvetica,sans-serif;color:#22242A;container-type:inline-size}",
    ".mdx-in{position:relative;width:100%;min-height:780px;display:flex;align-items:flex-end;justify-content:flex-end;padding:40px;overflow:hidden}",
    ".mdx *{box-sizing:border-box}",
    ".mdx-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.06);transition:transform 1.6s " + ease + "}",
    ".mdx-in:hover .mdx-photo{transform:scale(1.03)}",
    ".mdx-plate{position:relative;width:min(560px,100%);background:#F8F8F7;padding:48px;display:flex;flex-direction:column;gap:24px}",
    ".mdx-h{margin:0;font:400 64px/1.04 'Bodoni Moda',Didot,serif;letter-spacing:-.015em;text-wrap:balance}",
    ".mdx-p{margin:0;font-size:18px;line-height:1.6;text-wrap:pretty}",
    ".mdx-clocks{display:grid;grid-template-columns:1fr 1fr;gap:12px}",
    ".mdx-clock{display:flex;flex-direction:column;gap:6px;padding:18px 20px;background:#ECECEA}",
    ".mdx-ma{background:#1E3A7B;color:#FFFFFF}",
    ".mdx-t{font:400 64px/1 'Bodoni Moda',Didot,serif;font-variant-numeric:tabular-nums;letter-spacing:-.01em}",
    ".mdx-l{font-size:15px;line-height:1.3}",
    ".mdx-ma .mdx-l{color:#DDE3F0}",
    ".mdx-btn{align-self:flex-start;display:inline-flex;align-items:center;height:56px;padding:0 28px;background:#1E3A7B;color:#FFFFFF;font:500 16px/1 Jost,Helvetica,sans-serif;text-decoration:none;transition:background .2s ease,transform .14s " + ease + "}",
    ".mdx-btn:hover{background:#16295A}.mdx-btn:active{transform:scale(.97)}.mdx-btn:focus-visible{outline:2px solid #1E3A7B;outline-offset:3px}",
    "@container (max-width:760px){.mdx-in{min-height:0;display:block;padding:0}.mdx-photo{position:relative;aspect-ratio:4/3;height:auto;transform:none}.mdx-plate{width:100%;padding:32px 24px}.mdx-h{font-size:40px}.mdx-t{font-size:40px}.mdx-btn{align-self:stretch;justify-content:center}}",
    "@media (prefers-reduced-motion:reduce){.mdx *{transition:none!important}.mdx-photo{transform:none}}",
].join("\n")
