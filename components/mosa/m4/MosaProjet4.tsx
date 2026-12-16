import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

const countries = ["Maroc", "France", "Belgique", "Espagne", "Suisse", "Canada", "Autre pays"]
const cities = ["Agadir", "Marrakech", "Autre ville"]
const LINES = ["Cuisine", "Dressing", "Ameublement"]

type Props = { phone: string; style?: React.CSSProperties }

function buildLines(s: { wanted: string[]; name: string; country: string; city: string; budget: string; message: string }) {
    const out: { k: string; t: string; empty?: boolean }[] = [
        { k: "hi", t: "Bonjour Mosa Cucina," },
        { k: "gap", t: "" },
        { k: "p", t: "Projet : " + (s.wanted.length ? s.wanted.join(", ") : "…"), empty: !s.wanted.length },
        { k: "n", t: "Nom : " + (s.name.trim() || "…"), empty: !s.name.trim() },
        { k: "c", t: "Pays de résidence : " + s.country },
        { k: "v", t: "Ville du projet : " + s.city },
    ]
    if (s.budget.trim()) out.push({ k: "b", t: "Budget indicatif : " + s.budget.trim() })
    if (s.message.trim()) out.push({ k: "gap2", t: "" }, { k: "m", t: s.message.trim() })
    return out
}

function Preview({ lines, phone, className }: { lines: ReturnType<typeof buildLines>; phone: string; className: string }) {
    return (
        <div className={"pj-msg " + className} aria-live="polite">
            <div className="pj-msg-h">
                <b>Votre message</b>
                <span>à {phone}</span>
            </div>
            <div className="pj-msg-b">
                {lines.map((l) => (
                    <p key={l.k + l.t} className={l.empty ? "is-empty" : l.t ? "" : "is-gap"}>
                        {l.t}
                    </p>
                ))}
                <span className="pj-caret" aria-hidden="true" />
            </div>
        </div>
    )
}

/**
 * "Décrire mon projet" for mosa-4: the project sheet on the right, and on the left the WhatsApp message it writes,
 * updating as the visitor fills it in. Nothing is stored or sent by the site.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaProjet4({ phone, style }: Props) {
    const [wanted, setWanted] = React.useState<string[]>(["Cuisine"])
    const [name, setName] = React.useState("")
    const [country, setCountry] = React.useState("Maroc")
    const [city, setCity] = React.useState("Agadir")
    const [budget, setBudget] = React.useState("")
    const [message, setMessage] = React.useState("")
    const [error, setError] = React.useState("")
    const ref = React.useRef<HTMLElement>(null)
    const [seen, setSeen] = React.useState(false)

    React.useEffect(() => {
        const el = ref.current
        if (!el) return
        const check = () => {
            const r = el.getBoundingClientRect()
            if (r.top < (window.innerHeight || 800) * 0.8) {
                setSeen(true)
                window.removeEventListener("scroll", check)
            }
        }
        check()
        window.addEventListener("scroll", check, { passive: true })
        return () => window.removeEventListener("scroll", check)
    }, [])

    const digits = phone.replace(/\D/g, "")
    const shown = "+" + digits.replace(/^(\d{3})(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5 $6")
    const lines = buildLines({ wanted, name, country, city, budget, message })
    const toggle = (l: string) => setWanted((w) => (w.includes(l) ? w.filter((x) => x !== l) : [...w, l]))

    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!wanted.length) {
            setError("Choisissez au moins un projet : cuisine, dressing ou ameublement.")
            return
        }
        if (!e.currentTarget.reportValidity()) return
        setError("")
        const text = lines.map((l) => l.t).join("\n")
        window.open("https://wa.me/" + digits + "?text=" + encodeURIComponent(text), "_blank", "noopener")
    }

    return (
        <section ref={ref} className="pj" style={style} data-seen={seen} aria-labelledby="pj-h">
            <style dangerouslySetInnerHTML={{ __html: css + ".pj{background:linear-gradient(180deg,#EFEDE6 0%,#F6F1E8 38%,#F6F1E8 78%,#EFEDE6 100%)}.pj-in{padding:88px 40px 80px;gap:56px}.pj-form{border-radius:8px;overflow:hidden}@container(max-width:900px){.pj-in{padding:72px 24px;gap:40px}}@container(max-width:520px){.pj-in{padding:56px 20px;gap:32px}}" }} />
            <div className="pj-in">
                <div className="pj-side">
                    <h2 id="pj-h">Décrire mon projet.</h2>
                    <p className="pj-p">
                        Quelques informations suffisent pour qu’un conseiller vous réponde avec les bonnes questions. Le formulaire prépare votre message dans WhatsApp.
                    </p>
                    <Preview lines={lines} phone={shown} className="pj-msg-wide" />
                    <div className="pj-links">
                        <a href={"https://wa.me/" + digits} target="_blank" rel="noopener">WhatsApp : {shown}</a>
                        <a href="https://www.instagram.com/mosa.cucina/" target="_blank" rel="noopener">Instagram : @mosa.cucina</a>
                    </div>
                </div>
                <form className="pj-form" onSubmit={submit} noValidate={false}>
                    <div className="pj-title">
                        <span>Fiche projet</span>
                        <small>Mosa Cucina · sur mesure</small>
                    </div>
                    <div className="pj-sheet">
                        <fieldset className="pj-cell pj-span">
                            <legend>Votre projet</legend>
                            <div className="pj-pills">
                                {LINES.map((l) => (
                                    <button key={l} type="button" className="pj-pill" aria-pressed={wanted.includes(l)} onClick={() => toggle(l)}>
                                        <i aria-hidden="true" />
                                        {l}
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                        <label className="pj-cell pj-span">
                            Nom et prénom
                            <input name="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                        </label>
                        <label className="pj-cell">
                            Pays de résidence
                            <select name="country" value={country} onChange={(e) => setCountry(e.target.value)}>
                                {countries.map((c) => <option key={c}>{c}</option>)}
                            </select>
                        </label>
                        <label className="pj-cell">
                            Ville du projet
                            <select name="city" value={city} onChange={(e) => setCity(e.target.value)}>
                                {cities.map((c) => <option key={c}>{c}</option>)}
                            </select>
                        </label>
                        <label className="pj-cell pj-span">
                            <span>Budget indicatif <em>facultatif, en dirhams ou en euros</em></span>
                            <input name="budget" value={budget} onChange={(e) => setBudget(e.target.value)} />
                        </label>
                        <label className="pj-cell pj-span">
                            <span>Quelques mots sur la pièce <em>facultatif</em></span>
                            <textarea name="message" rows={4} placeholder="Dimensions approximatives, style souhaité, délai…" value={message} onChange={(e) => setMessage(e.target.value)} />
                        </label>
                    </div>
                    <Preview lines={lines} phone={shown} className="pj-msg-narrow" />
                    {error ? <p className="pj-error" role="alert">{error}</p> : null}
                    <div className="pj-send-row">
                        <button type="submit" className="pj-send">
                            Envoyer sur WhatsApp <i aria-hidden="true">→</i>
                        </button>
                        <p className="pj-note">Le message s’ouvre dans WhatsApp, prêt à envoyer. Rien ne part avant que vous appuyiez sur envoyer.</p>
                    </div>
                </form>
            </div>
        </section>
    )
}

addPropertyControls(MosaProjet4, {
    phone: { type: ControlType.String, title: "WhatsApp", defaultValue: "212662585897" },
})

const css = `
.pj{--stone:#EFEDE6;--plate:#EFEDE6;--olive:#4B5B30;--deep:#4B5B30;--deep2:#1C2417;--ink:#1C2417;--soft:#4B5B30;--line:#EFEDE6;--e:cubic-bezier(.23,1,.32,1);
  width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif}
.pj *{box-sizing:border-box}
.pj-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:72px;max-width:1440px;margin:0 auto;padding:128px 40px 120px}
.pj-side{position:sticky;top:112px;align-self:start;display:flex;flex-direction:column;gap:28px}
.pj h2{margin:0;font-weight:500;font-size:clamp(44px,4.4cqi,64px);line-height:1.04;letter-spacing:-.035em}
.pj-p{margin:0;font-size:18px;line-height:1.6;max-width:460px}
.pj-msg{background:var(--deep);color:var(--plate);opacity:0;transform:translateY(16px);transition:opacity .8s var(--e) .15s,transform .8s var(--e) .15s}
.pj[data-seen=true] .pj-msg{opacity:1;transform:none}
.pj-msg-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:16px 24px;background:var(--olive)}
.pj-msg-h b{font-weight:500;font-size:18px}.pj-msg-h span{font-size:15px;color:#F6F1E8;font-variant-numeric:tabular-nums}
.pj-msg-b{padding:20px 24px 24px;font-size:16px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.pj-msg-b p{margin:0;animation:pj-in .35s var(--e) both}
.pj-msg-b p.is-gap{height:12px}
.pj-msg-b p.is-empty{color:#4B5B30}
@keyframes pj-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.pj-caret{display:inline-block;width:2px;height:18px;background:var(--plate);vertical-align:-3px;animation:pj-blink 1.1s steps(1) infinite}
@keyframes pj-blink{50%{opacity:0}}
.pj-links{display:flex;flex-direction:column;gap:10px;font-size:18px}
.pj-links a{color:var(--ink);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;text-decoration-color:rgba(28,36,23,.45);transition:text-decoration-color .2s var(--e)}
.pj-links a:hover{text-decoration-color:var(--ink)}
.pj-form{display:flex;flex-direction:column;gap:0;opacity:0;transform:translateY(20px);transition:opacity .8s var(--e),transform .8s var(--e)}
.pj[data-seen=true] .pj-form{opacity:1;transform:none}
.pj-title{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:18px 24px;background:var(--deep);color:#fff}
.pj-title span{font:500 30px/1.1 "Hanken Grotesk",system-ui,sans-serif}.pj-title small{font-size:15px;color:#EFEDE6}
.pj-sheet{display:grid;grid-template-columns:1fr 1fr;background:#fff;box-shadow:inset 0 0 0 2px var(--deep);padding:8px 2px 12px}
.pj .pj-cell{padding:14px 24px;margin:0;border:0;min-width:0}
.pj-span{grid-column:1/-1}
.pj label,.pj legend{display:flex;flex-direction:column;gap:8px;font-size:16px;font-weight:500;padding:0}
.pj legend{margin-bottom:10px;float:left;width:100%}
.pj-pills{clear:both;display:flex;flex-wrap:wrap;gap:8px}
.pj em{font-style:normal;font-weight:400;font-size:15px;color:var(--soft);display:block;margin-top:4px}
.pj input,.pj select,.pj textarea{width:100%;font:400 18px/1.4 "Hanken Grotesk",system-ui,sans-serif;color:var(--ink);background:var(--plate);border:0;border-radius:0;padding:12px 14px;min-height:50px;box-shadow:inset 0 -2px 0 transparent;transition:box-shadow .2s var(--e),background-color .2s var(--e)}
.pj textarea{resize:vertical}
.pj input:focus,.pj select:focus,.pj textarea:focus{outline:none;background:#fff;box-shadow:inset 0 0 0 2px var(--deep)}
.pj ::placeholder{color:#4B5B30}
.pj-pill{appearance:none;display:inline-flex;align-items:center;gap:10px;border:0;border-radius:0;background:var(--plate);color:var(--ink);font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;height:46px;padding:0 18px;cursor:pointer;transition:background-color .18s var(--e),color .18s var(--e),transform .14s var(--e)}
.pj-pill i{width:10px;height:10px;box-shadow:inset 0 0 0 1.5px currentColor;transition:background-color .18s var(--e)}
.pj-pill[aria-pressed=true]{background:var(--deep);color:#fff}
.pj-pill[aria-pressed=true] i{background:currentColor}
.pj-pill:hover{background:#F6F1E8}.pj-pill[aria-pressed=true]:hover{background:var(--deep2)}
.pj-pill:active,.pj-send:active{transform:scale(.97)}
.pj-send-row{display:flex;align-items:center;gap:24px;margin-top:24px}
.pj-send{appearance:none;flex:none;display:inline-flex;align-items:center;gap:12px;border:0;border-radius:0;background:var(--deep);color:#fff;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;height:56px;padding:0 28px;cursor:pointer;transition:background-color .2s var(--e),transform .14s var(--e)}
.pj-send i{font-style:normal;transition:transform .2s var(--e)}
.pj-send:hover{background:var(--deep2)}.pj-send:hover i{transform:translateX(4px)}
.pj button:focus-visible,.pj a:focus-visible{outline:2px solid var(--deep);outline-offset:3px}
.pj-note{margin:0;font-size:15px;line-height:1.5;color:var(--soft);max-width:340px}
.pj-error{margin:16px 0 0;font-size:15px;color:#9B1C1C}
.pj-msg-narrow{display:none}
@container (max-width:900px){
  .pj-in{grid-template-columns:1fr;gap:40px;padding:96px 24px 96px}
  .pj-side{position:static}
  .pj-msg-wide{display:none}
  .pj-msg-narrow{display:block;margin-top:24px}
}
@container (max-width:520px){
  .pj-in{padding:80px 20px 80px}
  .pj h2{font-size:36px}
  .pj-p,.pj-links{font-size:17px}
  .pj-sheet{grid-template-columns:1fr}
  .pj .pj-cell{padding:12px 16px}
  .pj-title{flex-direction:column;gap:4px;padding:16px}
  .pj-send-row{flex-direction:column;align-items:stretch;gap:12px}
  .pj-send{justify-content:space-between}
  .pj-msg-h,.pj-msg-b{padding-left:16px;padding-right:16px}
}
@media (prefers-reduced-motion:reduce){
  .pj-msg,.pj-form{opacity:1;transform:none;transition:none}
  .pj-msg-b p,.pj-caret{animation:none}
  .pj *{transition:none!important}
}
`
