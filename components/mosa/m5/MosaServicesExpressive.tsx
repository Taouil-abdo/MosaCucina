import * as React from "react"
import { RenderTarget } from "framer"

type Service = { number: string; title: string; description: string; photo: string; alt: string; href: string; eyebrow: string }

const photos = {
    kitchen: "https://images.unsplash.com/photo-1758565811438-23e44c7c65fa?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600",
    dressing: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600",
    furniture: "https://images.unsplash.com/photo-1781032392300-ed3bdf78ef4c?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1600",
}

const services: Service[] = [
    { number: "01", title: "Cuisines", eyebrow: "Le cœur de la maison", photo: photos.kitchen, alt: "Cuisine contemporaine en bois avec îlot central et tabourets", description: "Une implantation dessinée pour votre pièce, vos habitudes et le plaisir de cuisiner.", href: "/mosa-v1/cuisines" },
    { number: "02", title: "Dressings", eyebrow: "Chaque chose à sa place", photo: photos.dressing, alt: "Dressing ouvert en bois chaleureux avec rangements éclairés", description: "Penderies, tiroirs et étagères organisés autour de votre quotidien.", href: "/mosa-v1/dressings" },
    { number: "03", title: "Ameublement", eyebrow: "Un intérieur cohérent", photo: photos.furniture, alt: "Meuble mural sur mesure en bois clair avec rangements intégrés", description: "Bibliothèques, meubles TV et rangements qui prolongent l’esprit de votre intérieur.", href: "/mosa-v1/ameublement" },
]

type ServiceDetail = { number: string; tab: string; kicker: string; title: string; description: string; features: string[]; photo: string; alt: string; photoCaption: string; href: string }

const serviceDetails: ServiceDetail[] = [
    { number: "01", tab: "Cuisines", kicker: "Agencement & matières", title: "Une cuisine pensée autour de vos gestes.", description: "L’implantation part de votre pièce et de votre quotidien : préparer, cuisiner, recevoir et partager.", features: ["Circulation et implantation adaptées", "Rangements pour les gestes de tous les jours", "Façades, plans et finitions à harmoniser"], photo: "https://images.unsplash.com/photo-1771371282665-545256b20dca?auto=format&fit=crop&w=1500&q=85", alt: "Cuisine lumineuse avec façades en bois et plan de travail clair", photoCaption: "01 · Imaginer la pièce", href: "/mosa-v1/cuisines" },
    { number: "02", tab: "Dressings", kicker: "Rangement & organisation", title: "Une place pour chaque chose.", description: "Un rangement réussi s’adapte à vos vêtements, vos habitudes et aux volumes disponibles dans la pièce.", features: ["Penderies, étagères et tiroirs", "Organisation des hauteurs et des angles", "Éclairage et accessoires à considérer"], photo: "https://images.unsplash.com/photo-1662454419622-a41092ecd245?auto=format&fit=crop&w=1500&q=85", alt: "Dressing contemporain avec armoires sur mesure et étagères éclairées", photoCaption: "02 · Organiser le quotidien", href: "/mosa-v1/dressings" },
    { number: "03", tab: "Ameublement", kicker: "Lignes & rangements", title: "Des meubles intégrés à votre intérieur.", description: "Bibliothèques, meubles TV et rangements composent un ensemble cohérent avec le reste de la maison.", features: ["Bibliothèques, niches et meubles TV", "Volumes ajustés à votre espace", "Matières et lignes coordonnées"], photo: "https://images.unsplash.com/photo-1631048501813-f9eda5b0b527?auto=format&fit=crop&w=1500&q=85", alt: "Séjour lumineux avec bibliothèque intégrée et rangements", photoCaption: "03 · Prolonger l’espace", href: "/mosa-v1/ameublement" },
]

const serviceFaqs: [string, string][] = [
    ["Comment préparer le premier échange ?", "Quelques photos de la pièce, des mesures même approximatives et une liste de vos priorités nous aideront à mieux comprendre votre projet. Vous pouvez aussi partager des images qui vous inspirent."],
    ["Puis-je modifier mon projet dans le configurateur 3D ?", "Oui. Vous pouvez sélectionner un élément pour le déplacer, le faire pivoter, ajuster ses dimensions ou le supprimer, puis continuer à explorer votre aménagement."],
    ["Peut-on penser plusieurs espaces ensemble ?", "Oui. Nous pouvons réfléchir à la cohérence des volumes, des rangements et des matières entre les différentes pièces de votre intérieur."],
    ["Comment choisir les matières et les finitions ?", "Nous vous aidons à comparer les teintes, textures et associations pour trouver un équilibre adapté à votre espace et à vos goûts."],
]

const marqueeWords = ["Cuisines", "Dressings", "Ameublement", "Sur mesure", "Pensé pour vivre"]

const delay = (n: number) => ({ "--d": n * 110 + "ms" } as React.CSSProperties)
const reveal = (n: number) => ({ "data-rv": "", style: { "--d": n * 90 + "ms" } as React.CSSProperties })

/**
 * Expressive services page for Mosa Cucina.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaServicesExpressive({ style }: { style?: React.CSSProperties }) {
    const rootRef = React.useRef<HTMLElement>(null)
    const [ready, setReady] = React.useState(false)
    const [activeDetail, setActiveDetail] = React.useState(0)
    const [openFaq, setOpenFaq] = React.useState(0)
    const detail = serviceDetails[activeDetail]

    React.useEffect(() => {
        const root = rootRef.current
        if (!root || RenderTarget.current() === RenderTarget.canvas || typeof IntersectionObserver === "undefined") return
        setReady(true)
        const els = Array.from(root.querySelectorAll("[data-rv]"))
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in")
                        io.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.06, rootMargin: "0px 0px -4% 0px" }
        )
        els.forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [])

    const marquee = [0, 1].map((copy) => (
        <div className="ms5-marquee-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
            {marqueeWords.map((word) => (
                <span key={word + copy}>{word}<b>✳</b></span>
            ))}
        </div>
    ))

    return (
        <main ref={rootRef} className={ready ? "ms5 is-ready" : "ms5"} style={style}>
            <style dangerouslySetInnerHTML={{ __html: fontImport }} />
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <div className="ms5-blob ms5-blob-a" aria-hidden="true" />
            <div className="ms5-blob ms5-blob-b" aria-hidden="true" />

            <section className="ms5-shell ms5-hero" aria-labelledby="ms5-title">
                <div className="ms5-intro">
                    <p className="ms5-kicker ms5-a" style={delay(0)}><i />Nos services, votre intérieur</p>
                    <h1 id="ms5-title" className="ms5-a" style={delay(1)}>
                        Des espaces pensés{" "}
                        <em>
                            pour vous.
                            <svg className="ms5-squig" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M3 12 C 40 2, 70 18, 110 9 S 190 3, 225 11 S 280 14, 297 5" pathLength="1" />
                            </svg>
                        </em>
                    </h1>
                    <p className="ms5-lead ms5-a" style={delay(3)}>Nous imaginons des pièces qui s’accordent à votre maison, à vos goûts et à votre façon de vivre — du premier plan aux dernières finitions.</p>
                    <div className="ms5-actions ms5-a" style={delay(4)}>
                        <a className="ms5-button" href="/mosa-website-v1/contact">Décrire mon projet <span aria-hidden="true">↗</span></a>
                        <p>Un premier échange, sans engagement.</p>
                    </div>
                    <div className="ms5-proof ms5-a" style={delay(5)}><span className="ms5-proof-mark">✳</span><span>Un seul regard pour toute la maison</span></div>
                </div>

                <div className="ms5-visual ms5-a" style={delay(2)}>
                    <div className="ms5-arch">
                        <img src={photos.kitchen} alt="Cuisine en bois avec îlot et rangements intégrés" fetchPriority="high" />
                    </div>
                    <svg className="ms5-badge" viewBox="0 0 120 120" aria-hidden="true">
                        <defs><path id="ms5-circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                        <text><textPath href="#ms5-circ" textLength="268" lengthAdjust="spacing">SUR MESURE ✳ SUR MESURE ✳ SUR MESURE ✳</textPath></text>
                    </svg>
                    <span className="ms5-badge-core" aria-hidden="true">✳</span>
                    <img className="ms5-orb" src={photos.dressing} alt="" aria-hidden="true" />
                    <div className="ms5-note">
                        <span>Mosa Cucina · 01—03</span>
                        <strong>De l’idée<br />à la pièce <em>finie.</em></strong>
                    </div>
                </div>
            </section>

            <div className="ms5-marquee" aria-hidden="false">
                <div className="ms5-marquee-track">{marquee}</div>
            </div>

            <section className="ms5-shell ms5-univers" aria-labelledby="ms5-univers-title">
                <div className="ms5-heading" {...reveal(0)}>
                    <div>
                        <p className="ms5-kicker"><i />Trois univers, une même signature</p>
                        <h2 id="ms5-univers-title">Chaque détail trouve <em>sa juste place.</em></h2>
                    </div>
                    <p className="ms5-heading-copy">Explorez nos solutions pour les pièces de vie, les rangements et les finitions. Chaque composition est pensée en fonction de l’espace et de vos habitudes.</p>
                </div>
                <div className="ms5-cards">
                    {services.map((service, index) => (
                        <a className={"ms5-card ms5-card-" + (index + 1)} href={service.href} key={service.number} {...reveal(index + 1)}>
                            <div className="ms5-card-image">
                                <img src={service.photo} alt={service.alt} loading="lazy" decoding="async" />
                                <span className="ms5-card-stamp">Sur mesure</span>
                            </div>
                            <div className="ms5-card-copy">
                                <div className="ms5-card-top">
                                    <span className="ms5-card-number">{service.number}</span>
                                    <p className="ms5-card-eyebrow">{service.eyebrow}</p>
                                </div>
                                <div className="ms5-card-title-row"><h3>{service.title}</h3><span className="ms5-card-arrow" aria-hidden="true">↗</span></div>
                                <p className="ms5-card-desc">{service.description}</p>
                                <span className="ms5-card-link">Découvrir <span aria-hidden="true">→</span></span>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            <div className="ms5-band">
                <section className="ms5-shell ms5-detail" aria-labelledby="ms5-detail-title">
                    <div className="ms5-heading" {...reveal(0)}>
                        <div>
                            <p className="ms5-kicker"><i />Une conception qui vous ressemble</p>
                            <h2 id="ms5-detail-title">Pensé dans le détail, <em>imaginé pour durer.</em></h2>
                        </div>
                        <p className="ms5-heading-copy">Choisissez un univers pour découvrir comment nous adaptons l’agencement, les rangements et les matières à votre intérieur.</p>
                    </div>
                    <div className="ms5-tabs" role="tablist" aria-label="Explorer nos services" {...reveal(1)}>
                        {serviceDetails.map((item, index) => (
                            <button
                                key={item.number}
                                type="button"
                                role="tab"
                                id={"ms5-tab-" + index}
                                aria-selected={activeDetail === index}
                                aria-controls="ms5-panel"
                                className={activeDetail === index ? "ms5-tab is-active" : "ms5-tab"}
                                onClick={() => setActiveDetail(index)}
                            >
                                <span>{item.number}</span>{item.tab}
                            </button>
                        ))}
                    </div>
                    <div className="ms5-panel" id="ms5-panel" role="tabpanel" aria-labelledby={"ms5-tab-" + activeDetail} {...reveal(2)}>
                        <div className="ms5-panel-photo">
                            <img key={detail.number} src={detail.photo} alt={detail.alt} loading="lazy" decoding="async" />
                            <span className="ms5-panel-caption">{detail.photoCaption}</span>
                            <span className="ms5-panel-num" aria-hidden="true">{detail.number}</span>
                        </div>
                        <div className="ms5-panel-copy" key={"copy-" + detail.number}>
                            <p className="ms5-kicker"><i />{detail.kicker}</p>
                            <h3>{detail.title}</h3>
                            <p className="ms5-panel-desc">{detail.description}</p>
                            <ul>{detail.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                            <a className="ms5-button ms5-button-clay" href={detail.href}>Explorer cet univers <span aria-hidden="true">↗</span></a>
                        </div>
                    </div>
                </section>
            </div>

            <section className="ms5-process" id="demarche" aria-labelledby="ms5-process-title">
                <div className="ms5-glow" aria-hidden="true" />
                <div className="ms5-process-inner">
                    <div className="ms5-process-intro" {...reveal(0)}>
                        <p className="ms5-kicker ms5-kicker-light"><i />Notre démarche</p>
                        <h2 id="ms5-process-title">Un projet clair, <em>à chaque étape.</em></h2>
                        <p className="ms5-process-text">On avance avec vous, du premier croquis aux derniers détails.</p>
                        <a href="/mosa-website-v1/contact" className="ms5-button ms5-button-light">Rencontrer l’équipe <span aria-hidden="true">↗</span></a>
                    </div>
                    <ol className="ms5-steps">
                        <li {...reveal(1)}><span className="ms5-step-num">01</span><div><strong>Écouter</strong><p>Comprendre votre pièce, vos envies et vos priorités.</p></div><b aria-hidden="true">↗</b></li>
                        <li {...reveal(2)}><span className="ms5-step-num">02</span><div><strong>Concevoir</strong><p>Définir les bonnes dimensions, matières et finitions.</p></div><b aria-hidden="true">↗</b></li>
                        <li {...reveal(3)}><span className="ms5-step-num">03</span><div><strong>Réaliser</strong><p>Donner forme à un projet conçu pour durer.</p></div><b aria-hidden="true">↗</b></li>
                    </ol>
                </div>
                <span className="ms5-orbit" aria-hidden="true">M · C</span>
            </section>

            <section className="ms5-shell ms5-faq" aria-labelledby="ms5-faq-title">
                <div className="ms5-faq-intro" {...reveal(0)}>
                    <p className="ms5-kicker"><i />Pour bien commencer</p>
                    <h2 id="ms5-faq-title">Vos questions, <em>nos réponses.</em></h2>
                    <p className="ms5-faq-text">Quelques repères pour préparer votre échange et avancer sereinement.</p>
                    <a className="ms5-link" href="/mosa-website-v1/support">Voir tout le centre d’aide <span aria-hidden="true">↗</span></a>
                </div>
                <div className="ms5-faq-list" {...reveal(1)}>
                    {serviceFaqs.map(([question, answer], index) => (
                        <div className={openFaq === index ? "ms5-faq-item is-open" : "ms5-faq-item"} key={question}>
                            <button
                                type="button"
                                aria-expanded={openFaq === index}
                                aria-controls={"ms5-faq-answer-" + index}
                                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                            >
                                <span>0{index + 1}</span><strong>{question}</strong><b aria-hidden="true">+</b>
                            </button>
                            <div id={"ms5-faq-answer-" + index} className="ms5-faq-answer" hidden={openFaq !== index}>
                                <p>{answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}

const fontImport = "@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Hanken+Grotesk:wght@400;500;600;700&display=swap');"

const css = [
    ".ms5{container-type:inline-size;--paper:#F4EFE7;--cream:#EADFCF;--blush:#EFD3BC;--sage:#DCDDBE;--ink:#241811;--walnut:#6E4B32;--clay:#C4623B;--brass:#B8935A;--olive:#5E6139;--muted:#7A6B5C;--serif:'Instrument Serif',Georgia,serif;position:relative;width:100%;overflow:hidden;background:var(--paper);color:var(--ink);font-family:'Hanken Grotesk',Helvetica,sans-serif;-webkit-font-smoothing:antialiased}",
    ".ms5 *{box-sizing:border-box}",
    ".ms5 h1,.ms5 h2,.ms5 h3,.ms5 p{margin:0}",
    ".ms5 a{color:inherit;text-decoration:none}",
    ".ms5 img{display:block}",
    ".ms5::after{content:'';position:absolute;inset:0;z-index:50;pointer-events:none;opacity:.28;mix-blend-mode:multiply;background:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .14 0 0 0 0 .09 0 0 0 0 .07 0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")}",
    ".ms5-shell{position:relative;z-index:2;width:min(100%,1400px);margin:0 auto;padding-left:clamp(20px,5cqw,72px);padding-right:clamp(20px,5cqw,72px)}",
    ".ms5-blob{position:absolute;z-index:0;border-radius:50%;filter:blur(70px);pointer-events:none}",
    ".ms5-blob-a{width:46cqw;height:46cqw;right:-12cqw;top:-10cqw;background:rgba(196,98,59,.26)}",
    ".ms5-blob-b{width:34cqw;height:34cqw;left:-14cqw;top:34cqw;background:rgba(184,147,90,.24)}",
    ".ms5-kicker{display:flex;align-items:center;gap:12px;margin-bottom:26px;color:var(--walnut);font-size:11px;line-height:1.2;font-weight:700;letter-spacing:.2em;text-transform:uppercase}",
    ".ms5-kicker>i{flex:0 0 auto;width:9px;height:9px;border-radius:50%;background:var(--clay);box-shadow:0 0 0 5px rgba(196,98,59,.18)}",
    ".ms5-kicker-light{color:#E7C9A5}",
    ".ms5 h1,.ms5 h2,.ms5 h3{font-family:var(--serif);font-weight:400}",
    ".ms5 em{font-style:italic;color:var(--clay)}",
    ".ms5-a{animation:ms5-up 1s var(--d,0ms) cubic-bezier(.2,.8,.2,1) both}",
    "@keyframes ms5-up{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}",
    ".ms5-hero{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);gap:clamp(30px,5cqw,84px);align-items:center;padding-top:clamp(44px,6cqw,96px);padding-bottom:clamp(70px,8cqw,120px)}",
    ".ms5 h1{margin-bottom:30px;font-size:clamp(56px,9.4cqw,138px);line-height:.88;letter-spacing:-.035em;text-wrap:balance}",
    ".ms5 h1 em{position:relative;display:inline-block}",
    ".ms5-squig{position:absolute;left:0;bottom:-.04em;width:100%;height:.17em;overflow:visible}",
    ".ms5-squig path{fill:none;stroke:var(--clay);stroke-width:5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;animation:ms5-draw 1.3s 1s cubic-bezier(.6,.1,.2,1) forwards}",
    "@keyframes ms5-draw{to{stroke-dashoffset:0}}",
    ".ms5-lead{max-width:480px;margin-bottom:34px;color:#5E5044;font-size:18px;line-height:1.65}",
    ".ms5-actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap}",
    ".ms5-actions>p{color:var(--muted);font-size:13px}",
    ".ms5-button{display:inline-flex;align-items:center;gap:22px;min-height:58px;padding:0 10px 0 28px;border-radius:999px;background:var(--ink);color:#fff!important;font-size:14px;font-weight:600;transition:background .25s,transform .25s,box-shadow .25s}",
    ".ms5-button span{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--clay);font-size:18px;transition:transform .3s}",
    ".ms5-button:hover{background:var(--walnut);transform:translateY(-3px);box-shadow:0 14px 30px rgba(36,24,17,.22)}",
    ".ms5-button:hover span{transform:rotate(45deg)}",
    ".ms5-button-clay{background:var(--clay)}",
    ".ms5-button-clay span{background:var(--ink)}",
    ".ms5-button-clay:hover{background:var(--ink)}",
    ".ms5-button-light{background:var(--paper);color:var(--ink)!important}",
    ".ms5-button-light:hover{background:var(--blush)}",
    ".ms5-proof{display:flex;align-items:center;gap:12px;margin-top:46px;color:#5E5044;font-size:13px;font-weight:500}",
    ".ms5-proof-mark{display:grid;place-items:center;width:32px;height:32px;border:1.5px solid var(--clay);border-radius:50%;color:var(--clay);font-size:15px;animation:ms5-spin 12s linear infinite}",
    "@keyframes ms5-spin{to{transform:rotate(360deg)}}",
    ".ms5-visual{position:relative;padding:0 0 44px 44px}",
    ".ms5-arch{overflow:hidden;aspect-ratio:.8;border-radius:999px 999px 14px 14px;background:var(--cream);box-shadow:0 40px 80px rgba(36,24,17,.2)}",
    ".ms5-arch img{width:100%;height:100%;object-fit:cover;transform:scale(1.08);animation:ms5-settle 2.2s .2s cubic-bezier(.2,.8,.2,1) forwards}",
    "@keyframes ms5-settle{to{transform:scale(1)}}",
    ".ms5-badge{position:absolute;left:0;top:8%;width:clamp(96px,11cqw,150px);height:auto;animation:ms5-spin 22s linear infinite;z-index:3}",
    ".ms5-badge text{fill:var(--ink);font:700 9.5px 'Hanken Grotesk',sans-serif;letter-spacing:.1em}",
    ".ms5-badge-core{position:absolute;left:calc(clamp(96px,11cqw,150px)/2 - 14px);top:calc(8% + clamp(96px,11cqw,150px)/2 - 18px);z-index:3;color:var(--clay);font-size:28px;line-height:1}",
    ".ms5-badge{background:var(--paper);border-radius:50%;padding:6px;box-shadow:0 10px 30px rgba(36,24,17,.15)}",
    ".ms5-orb{position:absolute;left:0;bottom:0;z-index:3;width:34%;aspect-ratio:1;object-fit:cover;border-radius:50%;border:8px solid var(--paper);box-shadow:0 20px 40px rgba(36,24,17,.2)}",
    ".ms5-note{position:absolute;right:-3%;bottom:11%;z-index:4;width:min(260px,52%);padding:22px 24px 24px;border-radius:22px;background:var(--clay);color:#FBEFE4;transform:rotate(3.5deg);box-shadow:0 24px 50px rgba(196,98,59,.38);animation:ms5-float 6s ease-in-out infinite}",
    "@keyframes ms5-float{0%,100%{transform:rotate(3.5deg) translateY(0)}50%{transform:rotate(1.5deg) translateY(-10px)}}",
    ".ms5-note>span{display:block;margin-bottom:14px;color:#F6D3BC;font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}",
    ".ms5-note strong{display:block;font-family:var(--serif);font-size:clamp(26px,2.9cqw,38px);font-weight:400;line-height:1}",
    ".ms5-note em{color:#fff}",
    ".ms5-marquee{position:relative;z-index:4;width:106%;margin:0 -3% clamp(70px,9cqw,130px);padding:20px 0;overflow:hidden;background:var(--ink);color:var(--paper);transform:rotate(-1.6deg);white-space:nowrap}",
    ".ms5-marquee-track{display:flex;width:max-content;animation:ms5-marquee 38s linear infinite}",
    ".ms5-marquee-group{display:flex;align-items:center}",
    ".ms5-marquee-group span{display:inline-flex;align-items:center;font-family:var(--serif);font-style:italic;font-size:clamp(28px,3.6cqw,50px);line-height:1}",
    ".ms5-marquee-group b{margin:0 clamp(22px,3cqw,44px);color:var(--clay);font-style:normal;font-size:.7em}",
    "@keyframes ms5-marquee{to{transform:translateX(-50%)}}",
    ".ms5-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:48px;margin-bottom:clamp(36px,4.4cqw,64px)}",
    ".ms5-heading .ms5-kicker{margin-bottom:22px}",
    ".ms5 h2{font-size:clamp(44px,6.8cqw,100px);line-height:.92;letter-spacing:-.03em;text-wrap:balance}",
    ".ms5-heading-copy{flex:0 0 auto;max-width:340px;margin-bottom:8px;color:var(--muted);font-size:15px;line-height:1.7}",
    ".ms5-univers{padding-bottom:clamp(80px,10cqw,150px)}",
    ".ms5-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2cqw,28px);align-items:start}",
    ".ms5-card{display:block;min-width:0;padding:14px 14px 4px;border-radius:32px;transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s}",
    ".ms5-card-1{background:var(--blush)}",
    ".ms5-card-2{background:var(--sage);margin-top:clamp(0px,6cqw,84px)}",
    ".ms5-card-3{background:var(--cream)}",
    ".ms5-card:hover{transform:translateY(-10px) rotate(-.6deg);box-shadow:0 34px 60px rgba(36,24,17,.16)}",
    ".ms5-card-image{position:relative;overflow:hidden;aspect-ratio:.86;background:var(--cream)}",
    ".ms5-card-1 .ms5-card-image,.ms5-card-3 .ms5-card-image{border-radius:999px 999px 18px 18px}",
    ".ms5-card-2 .ms5-card-image{border-radius:220px 18px 220px 18px}",
    ".ms5-card-image img{width:100%;height:100%;object-fit:cover;transition:transform .9s cubic-bezier(.2,.8,.2,1)}",
    ".ms5-card:hover .ms5-card-image img{transform:scale(1.08)}",
    ".ms5-card-stamp{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);padding:9px 16px;border-radius:999px;background:rgba(244,239,231,.92);color:var(--ink);font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap;backdrop-filter:blur(8px)}",
    ".ms5-card-copy{padding:22px 12px 20px}",
    ".ms5-card-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}",
    ".ms5-card-number{font-family:var(--serif);font-style:italic;font-size:24px;line-height:1;color:var(--clay)}",
    ".ms5-card-eyebrow{color:var(--walnut);font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}",
    ".ms5-card-title-row{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:12px}",
    ".ms5-card-title-row h3{font-size:clamp(38px,4.6cqw,64px);line-height:.95;letter-spacing:-.02em}",
    ".ms5-card-arrow{flex:0 0 auto;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--ink);color:#fff;font-size:18px;transition:transform .4s,background .3s}",
    ".ms5-card:hover .ms5-card-arrow{transform:rotate(45deg);background:var(--clay)}",
    ".ms5-card-desc{margin-bottom:22px;color:#5E5044;font-size:14px;line-height:1.6}",
    ".ms5-card-link{display:flex;justify-content:space-between;padding-top:14px;border-top:1px solid rgba(36,24,17,.2);font-size:12px;font-weight:600}",
    ".ms5-card-link span{color:var(--clay);font-size:18px;line-height:.8;transition:transform .3s}",
    ".ms5-card:hover .ms5-card-link span{transform:translateX(8px)}",
    ".ms5-band{position:relative;z-index:2;margin:0 clamp(8px,1.4cqw,22px);border-radius:clamp(30px,5cqw,76px);background:var(--cream)}",
    ".ms5-detail{padding-top:clamp(60px,8cqw,116px);padding-bottom:clamp(60px,8cqw,120px)}",
    ".ms5-tabs{display:flex;gap:10px;margin-bottom:clamp(28px,3.4cqw,48px);overflow-x:auto;padding-bottom:4px;scrollbar-width:none}",
    ".ms5-tabs::-webkit-scrollbar{display:none}",
    ".ms5-tab{flex:0 0 auto;min-height:52px;padding:0 24px;border:1.5px solid rgba(36,24,17,.2);border-radius:999px;background:transparent;color:var(--ink);font:600 14px 'Hanken Grotesk',Helvetica,sans-serif;cursor:pointer;transition:background .25s,color .25s,border-color .25s,transform .25s}",
    ".ms5-tab span{margin-right:10px;color:var(--clay);font-family:var(--serif);font-style:italic;font-size:17px}",
    ".ms5-tab:hover{transform:translateY(-3px);border-color:var(--clay)}",
    ".ms5-tab.is-active{background:var(--ink);border-color:var(--ink);color:var(--paper)}",
    ".ms5-tab.is-active span{color:#E7B792}",
    ".ms5-panel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,6cqw,90px);align-items:center}",
    ".ms5-panel-photo{position:relative;overflow:hidden;aspect-ratio:.92;border-radius:999px 999px 18px 18px;background:#DCCFBC}",
    ".ms5-panel-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:ms5-photo-in .6s cubic-bezier(.2,.8,.2,1) both}",
    "@keyframes ms5-photo-in{from{opacity:.3;transform:scale(1.07)}to{opacity:1;transform:scale(1)}}",
    ".ms5-panel-caption{position:absolute;left:50%;bottom:20px;transform:translateX(-50%);padding:11px 18px;border-radius:999px;background:var(--paper);color:var(--ink);font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}",
    ".ms5-panel-num{position:absolute;right:8%;top:6%;font-family:var(--serif);font-style:italic;font-size:clamp(64px,9cqw,130px);line-height:1;color:rgba(255,255,255,.9);text-shadow:0 6px 30px rgba(0,0,0,.25)}",
    ".ms5-panel-copy{animation:ms5-copy-in .6s cubic-bezier(.2,.8,.2,1) both}",
    "@keyframes ms5-copy-in{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}",
    ".ms5-panel-copy .ms5-kicker{margin-bottom:22px}",
    ".ms5-panel-copy h3{margin-bottom:22px;font-size:clamp(40px,5.4cqw,80px);line-height:.94;letter-spacing:-.03em;text-wrap:balance}",
    ".ms5-panel-desc{max-width:46ch;margin-bottom:26px;color:#5E5044;font-size:17px;line-height:1.7}",
    ".ms5-panel-copy ul{margin:0 0 32px;padding:0;list-style:none;border-top:1px solid rgba(36,24,17,.2)}",
    ".ms5-panel-copy li{position:relative;padding:15px 0 15px 34px;border-bottom:1px solid rgba(36,24,17,.2);color:#3C2F25;font-size:14px;font-weight:500;line-height:1.4}",
    ".ms5-panel-copy li::before{content:'✳';position:absolute;left:2px;top:14px;color:var(--clay);font-size:16px}",
    ".ms5-process{position:relative;z-index:2;overflow:hidden;margin-top:clamp(40px,6cqw,90px);background:var(--ink);color:var(--paper)}",
    ".ms5-glow{position:absolute;left:-10cqw;bottom:-18cqw;width:60cqw;height:60cqw;border-radius:50%;background:radial-gradient(circle,rgba(196,98,59,.45),rgba(196,98,59,0) 65%);pointer-events:none}",
    ".ms5-process-inner{position:relative;z-index:1;display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(40px,8cqw,130px);width:min(100%,1400px);margin:0 auto;padding:clamp(64px,9cqw,128px) clamp(20px,5cqw,72px)}",
    ".ms5-process h2{margin-bottom:24px;color:var(--paper)}",
    ".ms5-process h2 em{color:#F0A57B}",
    ".ms5-process-text{max-width:340px;margin-bottom:34px;color:#CDBFB1;font-size:16px;line-height:1.65}",
    ".ms5-steps{margin:0;padding:0;list-style:none}",
    ".ms5-steps li{display:grid;grid-template-columns:clamp(78px,10cqw,150px) 1fr 40px;gap:clamp(12px,2cqw,28px);align-items:center;padding:clamp(18px,2.4cqw,32px) 0;border-top:1px solid rgba(244,239,231,.2);transition:padding .45s cubic-bezier(.2,.8,.2,1),background .45s}",
    ".ms5-steps li:last-child{border-bottom:1px solid rgba(244,239,231,.2)}",
    ".ms5-steps li:hover{padding-left:18px;background:linear-gradient(90deg,rgba(196,98,59,.2),rgba(196,98,59,0))}",
    ".ms5-step-num{font-family:var(--serif);font-style:italic;font-size:clamp(60px,8.4cqw,128px);line-height:.9;color:transparent;-webkit-text-stroke:1.5px #E7B792;transition:color .4s}",
    ".ms5-steps li:hover .ms5-step-num{color:#E7B792}",
    ".ms5-steps li strong{display:block;margin-bottom:8px;font-family:var(--serif);font-size:clamp(30px,3.6cqw,50px);font-weight:400;line-height:1}",
    ".ms5-steps li p{color:#C9BBAC;font-size:14px;line-height:1.55}",
    ".ms5-steps li>b{display:grid;place-items:center;width:40px;height:40px;border:1px solid rgba(231,183,146,.5);border-radius:50%;color:#E7B792;font-size:16px;font-weight:400;transition:background .3s,color .3s,transform .4s}",
    ".ms5-steps li:hover>b{background:#E7B792;color:var(--ink);transform:rotate(45deg)}",
    ".ms5-orbit{position:absolute;right:-50px;top:-70px;display:grid;place-items:center;width:210px;height:210px;border:1px solid rgba(231,183,146,.28);border-radius:50%;color:rgba(231,183,146,.32);font-family:var(--serif);font-style:italic;font-size:30px;letter-spacing:.12em;animation:ms5-spin 40s linear infinite}",
    ".ms5-faq{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(40px,8cqw,120px);padding-top:clamp(70px,9cqw,130px);padding-bottom:clamp(76px,10cqw,140px)}",
    ".ms5-faq-intro h2{margin-bottom:22px}",
    ".ms5-faq-text{max-width:34ch;margin-bottom:28px;color:var(--muted);font-size:15px;line-height:1.65}",
    ".ms5-link{display:inline-flex;align-items:center;gap:18px;padding-bottom:8px;border-bottom:2px solid var(--clay);font-size:13px;font-weight:700;transition:gap .3s,color .3s}",
    ".ms5-link:hover{gap:28px;color:var(--clay)}",
    ".ms5-faq-list{display:grid;gap:12px;align-content:start}",
    ".ms5-faq-item{border-radius:26px;background:var(--cream);transition:background .35s}",
    ".ms5-faq-item.is-open{background:var(--blush)}",
    ".ms5-faq-item>button{width:100%;display:grid;grid-template-columns:44px 1fr 42px;gap:14px;align-items:center;padding:22px 22px 22px 26px;border:0;background:transparent;color:var(--ink);text-align:left;cursor:pointer;font-family:inherit}",
    ".ms5-faq-item>button>span{color:var(--clay);font-family:var(--serif);font-style:italic;font-size:22px}",
    ".ms5-faq-item>button strong{font-size:17px;font-weight:600;line-height:1.4}",
    ".ms5-faq-item>button b{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--ink);color:var(--paper);font-size:22px;font-weight:400;transition:transform .4s,background .3s}",
    ".ms5-faq-item.is-open>button b{transform:rotate(135deg);background:var(--clay)}",
    ".ms5-faq-answer{padding:0 30px 26px 84px;animation:ms5-faq-in .35s ease both}",
    ".ms5-faq-answer[hidden]{display:none}",
    ".ms5-faq-answer p{max-width:60ch;color:#5E5044;font-size:15px;line-height:1.7}",
    "@keyframes ms5-faq-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}",
    ".ms5.is-ready [data-rv]{opacity:0;transform:translateY(40px);transition:opacity .9s var(--d,0ms) cubic-bezier(.2,.8,.2,1),transform .9s var(--d,0ms) cubic-bezier(.2,.8,.2,1)}",
    ".ms5.is-ready [data-rv].in{opacity:1;transform:none}",
    "@container (max-width:980px){.ms5-hero{grid-template-columns:1fr}.ms5-visual{width:min(100%,640px);margin:0 auto;padding-left:36px}.ms5-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.ms5-card-2{margin-top:0}.ms5-card-3{grid-column:span 2}.ms5-card-3 .ms5-card-image{aspect-ratio:1.5;border-radius:240px 240px 18px 18px}.ms5-heading{flex-direction:column;align-items:flex-start;gap:20px}.ms5-panel{grid-template-columns:1fr 1fr}.ms5-process-inner{grid-template-columns:1fr;gap:48px}.ms5-faq{grid-template-columns:1fr;gap:34px}}",
    "@container (max-width:640px){.ms5-kicker{font-size:10px;letter-spacing:.16em;margin-bottom:20px}.ms5-lead{font-size:16px}.ms5-proof{margin-top:34px}.ms5-visual{padding:0 0 36px 24px}.ms5-arch{aspect-ratio:.78}.ms5-note{right:-2%;width:62%;padding:16px 18px 18px;border-radius:18px}.ms5-orb{border-width:6px}.ms5-cards{grid-template-columns:1fr}.ms5-card-3{grid-column:auto}.ms5-card-3 .ms5-card-image{aspect-ratio:.86;border-radius:999px 999px 18px 18px}.ms5-card{border-radius:26px}.ms5-card-title-row h3{font-size:44px}.ms5-panel{grid-template-columns:1fr;gap:26px}.ms5-panel-photo{aspect-ratio:.9}.ms5-panel-num{font-size:72px}.ms5-tab{min-height:46px;padding:0 18px;font-size:13px}.ms5-steps li{grid-template-columns:64px 1fr 34px}.ms5-steps li>b{width:34px;height:34px}.ms5-step-num{font-size:56px}.ms5-faq-item>button{grid-template-columns:30px 1fr 36px;gap:10px;padding:18px 14px 18px 18px}.ms5-faq-item>button b{width:36px;height:36px}.ms5-faq-item>button strong{font-size:15px}.ms5-faq-answer{padding:0 20px 22px 58px}.ms5-orbit{width:150px;height:150px;right:-60px;top:-60px;font-size:22px}.ms5-marquee{padding:14px 0}}",
    "@media(prefers-reduced-motion:reduce){.ms5 *{animation:none!important;transition:none!important}.ms5.is-ready [data-rv]{opacity:1;transform:none}}",
].join("\n")
