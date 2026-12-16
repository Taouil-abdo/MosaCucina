import * as React from "react"

const links = [["Accueil", "/mosa-website/home"], ["Services", "/mosa-website/services"], ["Cuisines", "/mosa-website/services#cuisines"], ["Dressings", "/mosa-website/services#dressings"], ["Ameublement", "/mosa-website/services#mobilier"], ["Réalisations", "/mosa-website/realisations"], ["Studio 3D", "/mosa-website/configurateur"], ["À propos", "/mosa-website/a-propos"], ["Support", "/mosa-website/support"], ["Contact", "/mosa-website/contact"], ["Mon espace", "/mosa-website/mon-espace"]]
const WA = "https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20je%20souhaite%20parler%20d'un%20projet."

/**
 * Phone menu: a button that opens a full-screen sheet with the page sections and WhatsApp.
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function MosaMenu({ style }: { style?: React.CSSProperties }) {
    const [open, setOpen] = React.useState(false)
    const btn = React.useRef<HTMLButtonElement>(null)
    React.useEffect(() => {
        if (!open) return
        const prev = document.body.style.overflow
        document.body.style.overflow = "hidden"
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
        window.addEventListener("keydown", onKey)
        return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); btn.current?.focus() }
    }, [open])
    const go = (href: string) => (e: React.MouseEvent) => {
        if (!href.startsWith("#")) { setOpen(false); return }
        e.preventDefault()
        setOpen(false)
        const el = document.getElementById(href.slice(1))
        if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60)
        history.replaceState(null, "", href)
    }
    return (
        <div className="mmn" style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <button ref={btn} type="button" className="mmn-btn" aria-expanded={open} aria-controls="mmn-sheet" onClick={() => setOpen(true)}>
                <span className="mmn-bars" aria-hidden="true"><i /><i /></span>Menu
            </button>
            <div id="mmn-sheet" className="mmn-sheet" data-open={open} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
                <div className="mmn-top">
                    <span className="mmn-word">MOSA CUCINA</span>
                    <button type="button" className="mmn-close" onClick={() => setOpen(false)}>Fermer</button>
                </div>
                <nav className="mmn-links">
                    {links.map(([t, h], i) => <a key={h} href={h} onClick={go(h)} style={{ ["--i" as any]: i }}>{t}</a>)}
                </nav>
                <a className="mmn-wa" href={WA} target="_blank" rel="noopener">Écrire à un conseiller sur WhatsApp</a>
                <p className="mmn-note">Échanges en français ou en darija.</p>
            </div>
        </div>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    ".mmn{font-family:'Hanken Grotesk',Helvetica,sans-serif}",
    ".mmn-btn{appearance:none;border:0;border-radius:0;background:transparent;color:#1C2417;height:40px;padding:0 4px;display:inline-flex;align-items:center;gap:10px;font:500 16px/1 'Hanken Grotesk',Helvetica,sans-serif;cursor:pointer}",
    ".mmn-bars{display:inline-flex;flex-direction:column;gap:6px;width:20px}.mmn-bars i{display:block;height:2px;background:#1C2417}",
    ".mmn-btn:focus-visible,.mmn-close:focus-visible,.mmn-links a:focus-visible,.mmn-wa:focus-visible{outline:2px solid #4B5B30;outline-offset:3px}",
    ".mmn-sheet{position:fixed;inset:0;z-index:100;background:#EFEDE6;display:flex;flex-direction:column;padding:16px 20px 28px;overflow:auto}",
    ".mmn-sheet[hidden]{display:none}",
    ".mmn-sheet[data-open=true]{animation:mmnIn .32s " + ease + " both}",
    ".mmn-top{display:flex;justify-content:space-between;align-items:center;height:40px}",
    ".mmn-word{font:500 15px 'Hanken Grotesk',Helvetica,sans-serif;letter-spacing:.32em;color:#1C2417}",
    ".mmn-close{appearance:none;border:0;background:none;font:500 16px 'Hanken Grotesk',Helvetica,sans-serif;color:#1C2417;cursor:pointer;padding:8px 4px}",
    ".mmn-links{display:flex;flex-direction:column;gap:6px;margin:40px 0 32px}",
    ".mmn-links a{font:400 40px/1.15 'Hanken Grotesk',Helvetica,sans-serif;color:#1C2417;text-decoration:none;animation:mmnLink .5s " + ease + " both;animation-delay:calc(var(--i) * 50ms + 80ms)}",
    ".mmn-links a:active{color:#4B5B30}",
    ".mmn-wa{margin-top:auto;display:flex;align-items:center;justify-content:center;height:56px;background:#4B5B30;color:#FFFFFF;font:500 16px 'Hanken Grotesk',Helvetica,sans-serif;text-decoration:none}",
    ".mmn-note{margin:12px 0 0;text-align:center;font-size:15px;color:#4B5B30}",
    "@keyframes mmnIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}",
    "@keyframes mmnLink{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}",
    "@media (prefers-reduced-motion:reduce){.mmn *{animation:none!important}}",
].join("\n")
