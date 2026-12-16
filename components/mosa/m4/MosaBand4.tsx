import * as React from "react"

const U = "https://images.unsplash.com/photo-"
const HOME = "https://framerusercontent.com/images/bwDQkOJabfBvoyed55dF7qnv8yE.jpg"
const PRO_WA =
    "https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20je%20suis%20architecte%20ou%20d%C3%A9corateur%20et%20je%20souhaite%20parler%20d'un%20projet."
const SAMPLES = [
    { name: "Noyer", bg: "url(" + U + "1611600700192-d87eaeed4f81?auto=format&fit=crop&q=70&w=900) center/cover" },
    { name: "Marbre", bg: "url(" + U + "1762304817469-1d6c808324ee?auto=format&fit=crop&q=70&w=900) center/cover" },
    { name: "Laiton", bg: "url(" + U + "1645743754938-98b77f7524bd?auto=format&fit=crop&q=70&w=900) center/cover" },
    { name: "Olive", bg: "#4B5B30" },
]
const ROWS = [
    {
        key: "maison",
        title: "Pour la maison",
        text: "Une cuisine, un dressing ou un meuble pour la maison que vous construisez, achetez ou rénovez.",
        href: "#cuisines",
        ext: false,
    },
    {
        key: "pro",
        title: "Pour les professionnels",
        text: "Architectes et décorateurs : parlons des cuisines et dressings de vos projets.",
        href: PRO_WA,
        ext: true,
    },
]

const css = `
.mb{--olive:#4B5B30;--deep:#4B5B30;--plate:#EFEDE6;--mist:#F6F1E8;--stone:#EFEDE6;--e:cubic-bezier(.23,1,.32,1);
  position:relative;width:100%;container-type:inline-size;background:var(--olive);color:var(--plate);font-family:"Hanken Grotesk",system-ui,sans-serif;overflow:hidden}
.mb *{box-sizing:border-box}
.mb-in{display:grid;grid-template-columns:minmax(0,1fr) 56%;min-height:640px}
.mb-txt{padding:112px 56px 112px 40px;display:flex;flex-direction:column;gap:24px;justify-content:center}
.mb h2{margin:0;font-weight:500;font-size:clamp(40px,4.4cqi,64px);line-height:1.04;letter-spacing:-.035em;color:var(--plate)}
.mb-p{margin:0;font-size:18px;line-height:1.6;color:var(--plate);max-width:460px;text-wrap:pretty}
.mb-rows{display:flex;flex-direction:column;gap:8px;margin-top:24px}
.mb-row{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:24px;padding:24px 28px;text-decoration:none;color:var(--plate);background:transparent;transition:background-color .22s var(--e)}
.mb-row::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--plate);transform:scaleY(0);transform-origin:top;transition:transform .3s var(--e)}
.mb-row[data-on=true]{background:var(--deep)}
.mb-row[data-on=true]::before{transform:none}
.mb-row b{display:block;font-weight:500;font-size:30px;letter-spacing:-.025em;line-height:1.1}
.mb-row span{display:block;margin-top:8px;font-size:16px;line-height:1.5;color:var(--mist);max-width:420px}
.mb-row i{font-style:normal;font-size:30px;line-height:1;transition:transform .22s var(--e)}
.mb-row:hover i,.mb-row:focus-visible i{transform:translateX(6px)}
.mb-row:active{transform:scale(.99)}
.mb-row:focus-visible{outline:2px solid var(--plate);outline-offset:-2px}
.mb-fig{position:relative;margin:0;overflow:hidden;clip-path:inset(0 0 0 100%);transition:clip-path 1.3s var(--e)}
.mb[data-seen=true] .mb-fig{clip-path:inset(0 0 0 0)}
.mb-lay{position:absolute;inset:0;opacity:0;transition:opacity .5s var(--e)}
.mb-lay[data-on=true]{opacity:1}
.mb-home{inset:-40px 0;background:url(${HOME}) center/cover;transform:translate3d(0,var(--py,0px),0) scale(1.06);transition:opacity .5s var(--e)}
.mb-board{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px;padding:16px;background:var(--stone)}
.mb-s{position:relative;transform:scale(.96);transition:transform .7s var(--e)}
.mb-lay[data-on=true] .mb-s{transform:none}
.mb-s:nth-child(2){transition-delay:.05s}.mb-s:nth-child(3){transition-delay:.1s}.mb-s:nth-child(4){transition-delay:.15s}
.mb-s em{position:absolute;left:16px;bottom:16px;padding:6px 12px;background:var(--plate);color:var(--deep);font:500 16px/1.2 "Hanken Grotesk",system-ui,sans-serif;font-style:normal}
@container (max-width:900px){
  .mb-in{grid-template-columns:1fr;min-height:0}
  .mb-txt{padding:80px 24px 48px}
  .mb-fig{height:min(80cqi,520px)}
  .mb-row{padding:20px}
  .mb-row b{font-size:26px}
}
@container (max-width:480px){
  .mb-txt{padding:64px 20px 40px;gap:20px}
  .mb h2{font-size:36px}
  .mb-p{font-size:17px}
  .mb-row{padding:18px 16px;gap:12px}.mb-row b{font-size:22px}.mb-row i{font-size:24px}
  .mb-board{gap:10px;padding:10px}.mb-s em{left:10px;bottom:10px;font-size:15px}
}
@media (prefers-reduced-motion:reduce){
  .mb-fig{clip-path:none;transition:none}
  .mb-home{transform:none}
  .mb-s{transform:none;transition:none}
}
`

/**
 * Olive band for mosa-4: two audiences as large rows; the picture beside them answers the row in focus
 * (a dressing for the home, a sample board for architects and decorators).
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaBand4({ style }: { style?: React.CSSProperties }) {
    const ref = React.useRef<HTMLElement>(null)
    const figRef = React.useRef<HTMLElement>(null)
    const [on, setOn] = React.useState(0)
    const [seen, setSeen] = React.useState(false)

    React.useEffect(() => {
        const el = ref.current
        if (!el) return
        let raf = 0
        const update = () => {
            raf = 0
            const r = el.getBoundingClientRect()
            const vh = window.innerHeight || 800
            if (r.top < vh * 0.8 && r.bottom > 0) setSeen(true)
            const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)
            const clamped = Math.max(-1, Math.min(1, p))
            figRef.current?.style.setProperty("--py", (clamped * 28).toFixed(1) + "px")
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => {
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
            if (raf) cancelAnimationFrame(raf)
        }
    }, [])

    return (
        <section ref={ref} className="mb" style={style} data-seen={seen} aria-labelledby="mb-h">
            <style dangerouslySetInnerHTML={{ __html: css + ".mb{background:#EFEDE6;color:#1C2417}.mb-in{padding:80px 40px 0;gap:48px;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);min-height:560px}.mb-txt{padding:32px 0 48px;gap:24px}.mb h2,.mb-p{color:#1C2417}.mb-row{color:#1C2417;padding:20px 24px;border-bottom:1px solid #EFEDE6}.mb-row span{color:#4B5B30}.mb-row[data-on=true]{background:#F6F1E8;color:#1C2417}.mb-row[data-on=true] span{color:#4B5B30}.mb-row::before{background:#4B5B30}.mb-fig{border-radius:160px 160px 8px 8px;min-height:500px}.mb-rows{margin-top:8px}@container(max-width:900px){.mb-in{padding:64px 24px 0;gap:32px;grid-template-columns:1fr}.mb-txt{padding:0}.mb-fig{min-height:420px;border-radius:120px 120px 8px 8px}}@container(max-width:480px){.mb-in{padding:48px 20px 0;gap:28px}.mb-txt{padding:0}.mb-fig{min-height:340px;border-radius:100px 100px 6px 6px}.mb-row{padding:18px 16px}}" }} />
            <div className="mb-in">
                <div className="mb-txt">
                    <h2 id="mb-h">Explorez votre espace.</h2>
                    <p className="mb-p">
                        Découvrez nos cuisines, dressings et meubles, et voyez comment ils s’adaptent à votre maison ou à vos projets.
                    </p>
                    <div className="mb-rows">
                        {ROWS.map((r, n) => (
                            <a
                                key={r.key}
                                className="mb-row"
                                href={r.href}
                                target={r.ext ? "_blank" : undefined}
                                rel={r.ext ? "noopener" : undefined}
                                data-on={on === n}
                                onPointerEnter={() => setOn(n)}
                                onFocus={() => setOn(n)}
                            >
                                <div>
                                    <b>{r.title}</b>
                                    <span>{r.text}</span>
                                </div>
                                <i aria-hidden="true">→</i>
                            </a>
                        ))}
                    </div>
                </div>
                <figure className="mb-fig" ref={figRef as any}>
                    <div className="mb-lay mb-home" data-on={on === 0} role="img" aria-label="Dressing sur mesure éclairé, portes en verre" />
                    <div className="mb-lay mb-board" data-on={on === 1} aria-hidden={on !== 1}>
                        {SAMPLES.map((s) => (
                            <div key={s.name} className="mb-s" style={{ background: s.bg }}>
                                <em>{s.name}</em>
                            </div>
                        ))}
                    </div>
                </figure>
            </div>
        </section>
    )
}
