import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

type Props = { whatsapp: string; image: string; style?: React.CSSProperties }

const css = `
.hp{--stone:#EFEDE6;--plate:#EFEDE6;--deep:#4B5B30;--deep2:#1C2417;--ink:#1C2417;--e:cubic-bezier(.23,1,.32,1);
  position:relative;width:100%;container-type:inline-size;background:var(--stone);overflow:hidden;font-family:"Hanken Grotesk",system-ui,sans-serif;color:var(--ink)}
.hp *{box-sizing:border-box}
.hp-in{position:relative;min-height:clamp(660px,min(56cqi,100svh),940px);display:flex;align-items:center;padding:112px 40px 56px}
.hp-media{position:absolute;inset:0;overflow:hidden;background:#EFEDE6}
.hp-media img{position:absolute;inset:-4% 0;width:100%;height:108%;object-fit:cover;object-position:50% 50%;display:block;transform:translate3d(0,var(--py,0px),0) scale(1.06);animation:hp-settle 2.2s var(--e) both}
@keyframes hp-settle{from{transform:translate3d(0,0,0) scale(1.14);opacity:.4}to{transform:translate3d(0,0,0) scale(1.06);opacity:1}}
.hp-plate{position:relative;width:min(560px,46cqi);background:rgba(239,237,230,.94);padding:40px;display:flex;flex-direction:column;gap:24px;animation:hp-plate 1s var(--e) .15s both}
@keyframes hp-plate{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
.hp h1{margin:0;font-weight:500;font-size:clamp(40px,3.8cqi,60px);line-height:1.04;letter-spacing:-.035em}
.hp-l{display:block;overflow:hidden;padding-bottom:.06em}
.hp-l>span{display:block;animation:hp-rise .9s var(--e) both}
.hp-l:nth-child(1)>span{animation-delay:.3s}.hp-l:nth-child(2)>span{animation-delay:.38s}.hp-l:nth-child(3)>span{animation-delay:.46s}
@keyframes hp-rise{from{transform:translateY(105%)}to{transform:none}}
.hp-p{margin:0;font-size:18px;line-height:1.6;max-width:420px;text-wrap:pretty}
.hp-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:4px}
.hp-b{display:inline-flex;align-items:center;gap:12px;height:56px;padding:0 24px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;transition:background-color .2s var(--e),transform .14s var(--e)}
.hp-b:active{transform:scale(.97)}
.hp-b1{background:var(--deep);color:var(--plate)}.hp-b1:hover{background:var(--deep2)}
.hp-b2{box-shadow:inset 0 0 0 1.5px var(--deep);color:var(--deep)}.hp-b2:hover{background:rgba(75,91,48,.08)}
.hp-b i{font-style:normal;display:inline-block;transition:transform .2s var(--e)}
.hp-b1:hover i{transform:translateX(4px)}.hp-b2:hover i{transform:translate(3px,-3px)}
.hp-b:focus-visible{outline:2px solid var(--deep);outline-offset:3px}
@container (max-width:820px){
  .hp-in{display:flex;flex-direction:column;align-items:stretch;min-height:0;padding:0}
  .hp-media{position:relative;inset:auto;aspect-ratio:4/3}
  .hp-media img{object-position:58% 50%}
  .hp-plate{order:-1;width:auto;background:var(--stone);padding:128px 24px 40px;animation:none}
}
@container (max-width:480px){
  .hp-plate{padding:100px 20px 32px;gap:20px}
  .hp h1{font-size:34px;letter-spacing:-.03em}
  .hp-p{font-size:17px}
  .hp-act{flex-direction:column;align-items:stretch}.hp-b{justify-content:space-between;height:52px}
  .hp-media{aspect-ratio:1/1}.hp-media img{object-position:56% 50%}
}
@media (prefers-reduced-motion:reduce){
  .hp-media img,.hp-plate,.hp-l>span{animation:none}
  .hp-media img{transform:scale(1.06)}
}
`

/**
 * mosa-4 opening: the arch photograph full-bleed, the headline on a plate laid over the wall.
 * On tablet and phone the text comes first and the photograph follows.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaHeroPhoto4({ whatsapp, image, style }: Props) {
    const media = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let raf = 0
        const update = () => {
            raf = 0
            const el = media.current
            if (!el) return
            const r = el.getBoundingClientRect()
            if (r.bottom < 0 || r.top > window.innerHeight) return
            el.style.setProperty("--py", (Math.max(0, -r.top) * 0.18).toFixed(1) + "px")
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            window.removeEventListener("scroll", onScroll)
            if (raf) cancelAnimationFrame(raf)
        }
    }, [])

    const plate = (
        <div className="hp-plate">
            <h1>
                <span className="hp-l"><span>Cuisines, dressings</span></span>{" "}
                <span className="hp-l"><span>et mobilier pour</span></span>{" "}
                <span className="hp-l"><span>votre maison.</span></span>
            </h1>
            <p className="hp-p">Dessinés sur mesure avec un conseiller, de la première esquisse à la livraison.</p>
            <div className="hp-act">
                <a className="hp-b hp-b1" href={whatsapp} target="_blank" rel="noopener">
                    Démarrer un projet <i aria-hidden="true">→</i>
                </a>
                <a className="hp-b hp-b2" href="#esquisse">
                    Planificateur 2D/3D <i aria-hidden="true">↗</i>
                </a>
            </div>
        </div>
    )

    return (
        <section className="hp" style={style} aria-label="Accueil">
            <style dangerouslySetInnerHTML={{ __html: css + ".hp-media::after{content:\"\";position:absolute;inset:auto 0 0;height:88px;background:linear-gradient(0deg,#EFEDE6,rgba(239,237,230,0));pointer-events:none}.hp-plate{border-radius:4px}.hp-b{border-radius:3px}@container(max-width:480px){.hp-media::after{height:56px}}" }} />
            <div className="hp-in">
                <div className="hp-media" ref={media}>
                    <img src={image} alt="Cuisine en noyer et pierre claire, vue à travers une arche, lumière filtrée par les feuilles" fetchPriority="high" decoding="async" />
                </div>
                {plate}
            </div>
        </section>
    )
}

addPropertyControls(MosaHeroPhoto4, {
    whatsapp: {
        type: ControlType.String,
        title: "WhatsApp",
        defaultValue: "https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20je%20souhaite%20d%C3%A9marrer%20un%20projet.",
    },
    image: {
        type: ControlType.String,
        title: "Image URL",
        defaultValue: "https://framerusercontent.com/images/YkvqPrv043ny76MKJfsK0155WRo.png",
    },
})
