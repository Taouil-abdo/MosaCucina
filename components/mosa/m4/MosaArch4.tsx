import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

type Props = { whatsapp: string; style?: React.CSSProperties }

const ROOMS = [
    {
        key: "cuisine",
        label: "Cuisine",
        note: "En L, en îlot ou en couloir, à la mesure de la pièce.",
        src: "https://framerusercontent.com/images/2ZCP0H75mIyjkUsJqkTgAwYe4NA.jpg",
        alt: "Cuisine en bois clair avec un îlot, sous une grande fenêtre",
        pos: "50% 60%",
    },
    {
        key: "dressing",
        label: "Dressing",
        note: "Ouvert, fermé ou en alcôve, pensé pour vos rangements.",
        src: "https://images.unsplash.com/photo-1649361811423-a55616f7ab11?auto=format&fit=crop&q=80&w=1600",
        alt: "Dressing sur mesure avec penderies et étagères",
        pos: "50% 50%",
    },
    {
        key: "mobilier",
        label: "Mobilier",
        note: "Assorti aux façades et aux poignées de la maison.",
        src: "https://images.unsplash.com/photo-1631679893114-7957e44879db?auto=format&fit=crop&q=80&w=1600",
        alt: "Séjour meublé en bois et tissus clairs",
        pos: "50% 50%",
    },
]

const LEAVES = "https://framerusercontent.com/images/n2F4cbQdQd6WQyDHRr616B2M.jpg"

const css = `
.ah{--stone:#F0EEEA;--plate:#F0EEEA;--olive:#C2A780;--deep:#70543D;--deep2:#4A382A;--ink:#392C23;--soft:#6D6257;--edge:#E8E0D0;--e:cubic-bezier(.23,1,.32,1);
  position:relative;width:100%;container-type:inline-size;background:var(--stone);overflow:hidden;font-family:"Hanken Grotesk",system-ui,sans-serif;color:var(--ink)}
.ah *{box-sizing:border-box}
.ah-leaves{position:absolute;inset:-6%;background:url(${LEAVES}) center/cover;opacity:.13;mix-blend-mode:multiply;filter:sepia(.4);pointer-events:none;animation:ah-sway 18s ease-in-out infinite alternate}
@keyframes ah-sway{from{transform:translate3d(0,0,0) rotate(0deg) scale(1.02)}to{transform:translate3d(-1.6%,1.2%,0) rotate(.7deg) scale(1.06)}}
.ah-in{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,480px) 112px;column-gap:48px;min-height:760px;padding:0 0 0 40px}
.ah-txt{align-self:center;padding:96px 0 64px;display:flex;flex-direction:column;gap:28px;max-width:600px}
.ah h1{margin:0;font-weight:500;font-size:clamp(44px,4.4cqi,72px);line-height:1.04;letter-spacing:-.035em;color:var(--ink)}
.ah-l{display:block;overflow:hidden;padding-bottom:.06em}
.ah-l>span{display:block;animation:ah-rise .9s var(--e) both}
.ah-l:nth-child(2)>span{animation-delay:.08s}.ah-l:nth-child(3)>span{animation-delay:.16s}
@keyframes ah-rise{from{transform:translateY(105%)}to{transform:none}}
.ah-p{margin:0;font-size:18px;line-height:1.6;color:var(--ink);max-width:440px;text-wrap:pretty}
.ah-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
.ah-b{display:inline-flex;align-items:center;gap:12px;height:56px;padding:0 24px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}
.ah-b:active{transform:scale(.97)}
.ah-b1{background:var(--deep);color:var(--plate)}.ah-b1:hover{background:var(--deep2)}
.ah-b2{box-shadow:inset 0 0 0 1.5px var(--deep);color:var(--deep)}.ah-b2:hover{background:rgba(112,84,61,.08)}
.ah-b i{font-style:normal;display:inline-block;transition:transform .2s var(--e)}
.ah-b:hover i{transform:translateX(4px)}.ah-b2:hover i{transform:translate(3px,-3px)}
.ah-b:focus-visible,.ah-r button:focus-visible{outline:2px solid var(--deep);outline-offset:3px}
.ah-fig{position:relative;align-self:end;margin:0;padding-top:72px}
.ah-arch{position:relative;height:640px;background:var(--edge);border-radius:999px 999px 0 0;padding:24px 24px 0;animation:ah-open 1.2s var(--e) .1s both}
@keyframes ah-open{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}
.ah-win{position:relative;height:100%;border-radius:999px 999px 0 0;overflow:hidden;background:#D3C9B1}
.ah-img{position:absolute;inset:-14px;opacity:0;transition:opacity .6s var(--e)}
.ah-img.on{opacity:1}
.ah-img img{width:100%;height:100%;object-fit:cover;display:block;transform:translate3d(var(--px,0),var(--py,0),0) scale(1.1);transition:transform 1.4s var(--e)}
.ah-img.on img{transform:translate3d(var(--px,0),var(--py,0),0) scale(1.04)}
.ah-cap{position:absolute;left:-40px;bottom:40px;background:var(--plate);padding:20px 24px;width:300px;animation:ah-up .8s var(--e) .7s both}
.ah-cap b{display:block;font-weight:600;font-size:20px;letter-spacing:-.01em;margin-bottom:6px}
.ah-cap span{display:block;font-size:15px;line-height:1.5;color:var(--soft)}
.ah-cap>div{transition:opacity .25s var(--e),transform .25s var(--e)}
.ah-cap>div.sw{opacity:0;transform:translateY(6px)}
@keyframes ah-up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.ah-r{position:relative;align-self:stretch;margin-top:120px;background:var(--olive);display:flex;flex-direction:column;justify-content:flex-end;padding:0 0 32px;transform-origin:bottom;animation:ah-grow 1s var(--e) both}
@keyframes ah-grow{from{transform:scaleY(0)}to{transform:none}}
.ah-r button{all:unset;cursor:pointer;display:flex;flex-direction:column;gap:6px;padding:16px 20px;color:#E8E0D0;font:500 18px/1.2 "Hanken Grotesk",system-ui,sans-serif;position:relative;transition:color .2s var(--e)}
.ah-r button::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;background:var(--plate);transform:scaleY(0);transform-origin:top;transition:transform .3s var(--e)}
.ah-r button:hover{color:var(--plate)}
.ah-r button[aria-selected=true]{color:var(--plate)}
.ah-r button[aria-selected=true]::before{transform:none}
@container (max-width:1100px){
  .ah-in{grid-template-columns:minmax(0,1fr) minmax(0,400px) 96px;column-gap:40px;padding-left:24px;min-height:680px}
  .ah-arch{height:560px}.ah-cap{left:-24px;width:260px}
  .ah-r button{padding:14px 14px}
}
@container (max-width:820px){
  .ah-in{grid-template-columns:1fr;padding:0;min-height:0}
  .ah-txt{padding:136px 24px 48px;max-width:none}
  .ah h1{font-size:44px}
  .ah-fig{padding:0 24px}
  .ah-arch{height:min(118cqi,620px);max-width:560px;margin:0 auto;padding:16px 16px 0}
  .ah-cap{left:24px;bottom:24px;width:auto;right:auto;max-width:calc(100% - 48px);padding:16px 20px}
  .ah-r{margin:0;flex-direction:row;justify-content:stretch;padding:0;animation:none}
  .ah-r button{flex:1;padding:18px 12px;align-items:center;text-align:center}
  .ah-r button::before{left:16px;right:16px;top:0;bottom:auto;width:auto;height:3px;transform:scaleX(0);transform-origin:left}
  .ah-r button[aria-selected=true]::before{transform:none}
}
@container (max-width:480px){
  .ah-txt{padding:108px 20px 36px;gap:20px}
  .ah h1{font-size:34px;letter-spacing:-.03em}
  .ah-p{font-size:17px}
  .ah-act{flex-direction:column;align-items:stretch}.ah-b{justify-content:space-between;height:52px}
  .ah-fig{padding:0 20px}
  .ah-cap{left:20px;max-width:calc(100% - 40px)}.ah-cap span{display:none}.ah-cap b{margin:0;font-size:17px}
}
@media (prefers-reduced-motion:reduce){
  .ah-leaves,.ah-l>span,.ah-arch,.ah-cap,.ah-r{animation:none}
  .ah-img,.ah-img img,.ah-cap>div{transition:opacity .2s linear}
}
`

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaArch4({ whatsapp, style }: Props) {
    const [i, setI] = React.useState(0)
    const [sw, setSw] = React.useState(false)
    const winRef = React.useRef<HTMLDivElement>(null)
    const tabs = React.useRef<(HTMLButtonElement | null)[]>([])

    const pick = (n: number) => {
        if (n === i) return
        setSw(true)
        window.setTimeout(() => {
            setI(n)
            setSw(false)
        }, 180)
    }

    const onKey = (e: React.KeyboardEvent) => {
        const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0
        if (!d) return
        e.preventDefault()
        const n = (i + d + ROOMS.length) % ROOMS.length
        pick(n)
        tabs.current[n]?.focus()
    }

    const onMove = (e: React.PointerEvent) => {
        if (e.pointerType !== "mouse") return
        const el = winRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty("--px", `${(-x * 14).toFixed(1)}px`)
        el.style.setProperty("--py", `${(-y * 10).toFixed(1)}px`)
    }
    const onLeave = () => {
        winRef.current?.style.setProperty("--px", "0px")
        winRef.current?.style.setProperty("--py", "0px")
    }

    const room = ROOMS[i]

    return (
        <section className="ah" style={style} aria-label="Accueil">
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="ah-leaves" aria-hidden="true" />
            <div className="ah-in">
                <div className="ah-txt">
                    <h1>
                        <span className="ah-l"><span>Cuisines, dressings</span></span>{" "}
                        <span className="ah-l"><span>et mobilier pour</span></span>{" "}
                        <span className="ah-l"><span>votre maison.</span></span>
                    </h1>
                    <p className="ah-p">Dessinés sur mesure avec un conseiller, de la première esquisse à la livraison.</p>
                    <div className="ah-act">
                        <a className="ah-b ah-b1" href={whatsapp} target="_blank" rel="noopener">
                            Démarrer un projet <i aria-hidden="true">→</i>
                        </a>
                        <a className="ah-b ah-b2" href="#esquisse">
                            Planificateur 2D/3D <i aria-hidden="true">↗</i>
                        </a>
                    </div>
                </div>
                <figure className="ah-fig">
                    <div className="ah-arch">
                        <div className="ah-win" ref={winRef} onPointerMove={onMove} onPointerLeave={onLeave} id="ah-panel" role="tabpanel" aria-label={room.label}>
                            {ROOMS.map((r, n) => (
                                <div key={r.key} className={"ah-img" + (n === i ? " on" : "")} aria-hidden={n !== i}>
                                    <img src={r.src} alt={n === i ? r.alt : ""} style={{ objectPosition: r.pos }} loading={n === 0 ? "eager" : "lazy"} decoding="async" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <figcaption className="ah-cap" aria-live="polite">
                        <div className={sw ? "sw" : ""}>
                            <b>{room.label}</b>
                            <span>{room.note}</span>
                        </div>
                    </figcaption>
                </figure>
                <div className="ah-r" role="tablist" aria-label="Choisir une pièce" aria-orientation="vertical" onKeyDown={onKey}>
                    {ROOMS.map((r, n) => (
                        <button
                            key={r.key}
                            ref={(el) => { tabs.current[n] = el }}
                            role="tab"
                            aria-selected={n === i}
                            aria-controls="ah-panel"
                            tabIndex={n === i ? 0 : -1}
                            onClick={() => pick(n)}
                            onMouseEnter={() => pick(n)}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(MosaArch4, {
    whatsapp: {
        type: ControlType.String,
        title: "WhatsApp",
        defaultValue: "https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20je%20souhaite%20d%C3%A9marrer%20un%20projet.",
    },
})
