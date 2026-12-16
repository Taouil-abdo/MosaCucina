import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

const countries = ["Maroc", "France", "Belgique", "Espagne", "Suisse", "Canada", "Autre pays"]
const cities = ["Agadir", "Marrakech", "Autre ville"]
const lines = ["Cuisine", "Dressing", "Ameublement"]

/**
 * Project request that opens WhatsApp with the message already written.
 * Nothing is stored or sent by the site.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaProjectForm({ phone, style }: { phone: string; style?: React.CSSProperties }) {
    const [wanted, setWanted] = React.useState<string[]>(["Cuisine"])
    const [error, setError] = React.useState("")
    const toggle = (l: string) => setWanted((w) => (w.includes(l) ? w.filter((x) => x !== l) : [...w, l]))
    const submit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const f = e.currentTarget
        if (!wanted.length) { setError("Choisissez au moins un projet : cuisine, dressing ou ameublement."); return }
        if (!f.reportValidity()) return
        setError("")
        const d = new FormData(f)
        const lines = [
            "Bonjour Mosa Cucina,",
            "",
            "Projet : " + wanted.join(", "),
            "Nom : " + d.get("name"),
            "Pays de résidence : " + d.get("country"),
            "Ville du projet : " + d.get("city"),
        ]
        if (d.get("budget")) lines.push("Budget indicatif : " + d.get("budget"))
        if (d.get("message")) lines.push("", String(d.get("message")))
        window.open("https://wa.me/" + phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener")
    }
    return (
        <form className="mf" onSubmit={submit} style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mf-title">
                <span className="mf-title-l">Fiche projet</span>
                <span className="mf-title-r">Mosa Cucina · sur mesure</span>
            </div>
            <fieldset className="mf-cell mf-lines">
                <legend>Votre projet</legend>
                <div className="mf-row">
                    {lines.map((l) => (
                        <button key={l} type="button" className="mf-pill" aria-pressed={wanted.includes(l)} onClick={() => toggle(l)}>{l}</button>
                    ))}
                </div>
            </fieldset>
            <div className="mf-grid">
            <label className="mf-cell mf-span">Nom et prénom<input name="name" required autoComplete="name" /></label>
            <label className="mf-cell">Pays de résidence<select name="country" defaultValue="Maroc">{countries.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="mf-cell">Ville du projet<select name="city" defaultValue="Agadir">{cities.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className="mf-cell mf-span">Budget indicatif <span className="mf-opt">facultatif, en dirhams ou en euros</span><input name="budget" /></label>
            <label className="mf-cell mf-span">Quelques mots sur la pièce <span className="mf-opt">facultatif</span><textarea name="message" rows={4} placeholder="Dimensions approximatives, style souhaité, délai…" /></label>
            </div>
            {error ? <p className="mf-error" role="alert">{error}</p> : null}
            <button type="submit" className="mf-send">Envoyer sur WhatsApp</button>
            <p className="mf-note">Votre message s'ouvre dans WhatsApp, prêt à envoyer. Rien n'est envoyé avant que vous appuyiez sur envoyer.</p>
        </form>
    )
}

addPropertyControls(MosaProjectForm, {
    phone: { type: ControlType.String, title: "WhatsApp", defaultValue: "212662585897" },
})

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".mf{box-sizing:border-box;width:100%;display:flex;flex-direction:column;gap:20px;font-family:'Hanken Grotesk',Helvetica,sans-serif;color:#392C23}",
    ".mf-title{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:16px 20px;background:#70543D;color:#FFFFFF;margin-bottom:-20px}",
    ".mf-title-l{font:500 30px/1.1 'Hanken Grotesk',Helvetica,sans-serif}.mf-title-r{font-size:15px;color:#D3C9B1}",
    ".mf-lines{border:2px solid #70543D!important;border-bottom:0!important;padding:16px 20px!important;background:#FFFFFF}",
    ".mf-lines legend{float:left;width:100%;margin:0 0 12px}.mf-lines .mf-row{clear:both}",
    ".mf-grid{display:grid;grid-template-columns:1fr 1fr;border:2px solid #70543D;border-top:0;margin-top:-20px;background:#FFFFFF;padding-bottom:8px}",
    ".mf-cell{padding:14px 20px}",
    
    
    ".mf-span{grid-column:1/-1}",
    ".mf-grid input,.mf-grid select,.mf-grid textarea{border:0!important;background:#F0EEEA!important;padding:10px 12px!important}",
    ".mf *{box-sizing:border-box}",
    ".mf label,.mf legend{display:flex;flex-direction:column;gap:8px;font-size:16px;font-weight:500}",
    ".mf legend{padding:0;margin-bottom:10px}.mf fieldset{border:0;margin:0;padding:0}",
    ".mf-opt{font-weight:400;color:#6D6257;font-size:15px}",
    ".mf input,.mf select,.mf textarea{width:100%;font:400 18px/1.4 'Hanken Grotesk',Helvetica,sans-serif;color:#392C23;background:#FFFFFF;border:1px solid #D3C9B1;border-radius:0;padding:13px 14px;min-height:50px;transition:border-color .16s ease}",
    ".mf textarea{resize:vertical}",
    ".mf input:focus,.mf select:focus,.mf textarea:focus{outline:2px solid #70543D;outline-offset:0;border-color:#70543D}",
    ".mf ::placeholder{color:#6D6257}",
    ".mf-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}",
    ".mf-row{display:flex;flex-wrap:wrap;gap:8px}",
    ".mf-pill{appearance:none;border:1px solid #D3C9B1;border-radius:0;background:#FFFFFF;color:#392C23;font:500 16px/1 'Hanken Grotesk',Helvetica,sans-serif;height:44px;padding:0 18px;cursor:pointer;transition:background .16s ease,color .16s ease,border-color .16s ease,transform .14s " + ease + "}",
    ".mf-pill:active,.mf-send:active{transform:scale(.97)}",
    ".mf-pill[aria-pressed=true]{background:#70543D;border-color:#70543D;color:#FFFFFF}",
    ".mf-send{appearance:none;border:0;border-radius:0;background:#70543D;color:#FFFFFF;font:500 16px/1 'Hanken Grotesk',Helvetica,sans-serif;height:56px;padding:0 28px;cursor:pointer;align-self:flex-start;transition:background .2s ease,transform .14s " + ease + "}",
    ".mf-send:hover{background:#4A382A}",
    ".mf button:focus-visible{outline:2px solid #70543D;outline-offset:3px}",
    ".mf-note{margin:0;font-size:15px;line-height:1.45;color:#6D6257}",
    ".mf-error{margin:0;font-size:15px;color:#9B1C1C}",
    "@media (max-width:560px){.mf-grid{grid-template-columns:1fr}.mf-title{flex-direction:column;gap:4px}.mf-send{align-self:stretch}}",
    "@media (prefers-reduced-motion:reduce){.mf *{transition:none!important}}",
].join("\n")
