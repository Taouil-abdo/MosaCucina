import * as React from "react"

type M = {
    n: string
    r: string
    t: string
    d: string
    photo?: string
    tags?: string[]
    li?: string
}
// Names and roles as written in the group's discovery document; portraits from the team's photo session.
const TEAM: M[] = [
    {
        n: "Youssef Mosa",
        r: "Responsable de Mosa Cucina",
        t: "Direction",
        d: "Suit chaque cuisine, chaque dressing, du premier croquis à la pose.",
    },
    {
        n: "Hamza",
        r: "Conseiller Mosa Cucina",
        t: "Conseil",
        d: "Vous aide à choisir la disposition, les façades et les finitions.",
    },
    {
        n: "Hicham",
        photo: "https://framerusercontent.com/images/5I8tSadu0sw1ftJAZtbw4glWJEw.png",
        r: "Directeur commercial",
        t: "Conseil",
        d: "Reçoit votre premier message et vous oriente vers le bon conseiller.",
    },
    {
        n: "Mustapha Boualim",
        r: "Commandes, chantiers et finances",
        t: "Coulisses",
        d: "Gère les commandes entre les fournisseurs et l’atelier, et suit les finances du groupe TAM.",
        photo: "https://framerusercontent.com/images/jHnp6USEGIe6YxWHZ8E2rC7YjyQ.jpg",
    },
    {
        n: "Mohamed El Asri",
        r: "Finance et validation",
        t: "Coulisses",
        d: "Valide les devis et suit les factures.",
    },
    {
        n: "Abdelhakim Baalla",
        r: "Tech lead et architecte des systèmes IA",
        t: "Digital",
        d: "Dirige la technique du groupe et conçoit le système TAM et ses fonctions d’intelligence artificielle.",
        photo: "https://framerusercontent.com/images/DEdly7kaiXusS5ynSLvhQAZVzI.jpg",
        li: "https://www.linkedin.com/in/abdelhakimbaalla/",
    },
    {
        n: "Ayman Elhamioui",
        r: "Développeur web et mobile",
        t: "Digital",
        d: "Développe les applications web et mobiles du système TAM et les sites du groupe.",
        photo: "https://framerusercontent.com/images/58DBu8aiLZ2nPWNrMfewfdAcbB4.jpg",
        li: "https://www.linkedin.com/in/ayman-elhamioui/",
    },
    {
        n: "Abdellatif Taouil",
        r: "Développeur web et mobile",
        t: "Digital",
        d: "Développe les sites et les outils en ligne du groupe, dont celui de Mosa Cucina.",
        photo: "https://framerusercontent.com/images/yL43ENHREPi00SRvEST5W62j474.jpg",
        li: "https://www.linkedin.com/in/abdellatif-taouil/",
    },
]

const css = `.mq{--bg:var(--token-qYE66ub8J,#F3EEE4);--ink:var(--token-Z4tLzKnek,#2F3826);--olive:var(--token-cfFDbKU3v,#2F3826);--e:cubic-bezier(.23,1,.32,1);--m:40px;font-family:'Hanken Grotesk',system-ui,sans-serif;-webkit-font-smoothing:antialiased}.mq *{box-sizing:border-box}@container (max-width:600px){.mq *{--m:20px}}
.mq{width:100%;container-type:inline-size;background:var(--bg);color:var(--ink)}
.mq-in{padding:160px var(--m)}
.mq-hd{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;margin-bottom:48px}
.mq h2{grid-column:1/8;margin:0;font-weight:600;font-size:clamp(40px,4.4cqi,72px);line-height:.95;letter-spacing:-.035em;color:var(--ink);text-wrap:balance}
.mq-hd p{grid-column:9/13;margin:0;font-size:17px;line-height:1.55;color:#6A6656}
.mq-row{--rh:clamp(520px,48cqi,680px);display:flex;gap:6px;height:var(--rh)}
.mq-pn{all:unset;cursor:pointer;position:relative;flex:1 1 0;min-width:0;overflow:hidden;background:#D4C8B4;border-radius:999px 999px 0 0;transition:flex .7s var(--e)}
.mq-pn[data-on=true]{flex:0 0 calc(var(--rh) * .8);cursor:default}
.mq-pn:focus-visible{outline:2px solid #8A6A53;outline-offset:3px}
.mq-pn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 14%;filter:grayscale(1) brightness(.72);transform:scale(1.04);transition:filter .7s var(--e),transform 1.2s var(--e)}
.mq-pn[data-on=true] img{filter:none;transform:none;height:calc(100% - var(--ih,34%));object-position:50% 16%;transform:scale(1.06);transform-origin:50% 30%}
.mq-ini{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;font-size:clamp(80px,9cqi,150px);letter-spacing:-.05em;color:#F6F1E7;transition:opacity .5s var(--e)}
.mq-pn:not([data-on=true]) .mq-ini{opacity:.55;font-size:clamp(40px,4cqi,64px)}
.mq-v{position:absolute;left:0;bottom:0;padding:18px 0 18px;width:100%;display:flex;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-weight:700;font-size:18px;letter-spacing:.01em;color:#fff;white-space:nowrap;transition:opacity .35s var(--e)}
.mq-v small{font-weight:500;font-size:14px;opacity:.75;margin-top:10px}
.mq-pn[data-on=true] .mq-v{opacity:0}
.mq-info{position:absolute;left:0;right:0;bottom:0;padding:18px 22px 20px!important;min-height:var(--ih,34%);display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:24px 26px 26px;background:var(--olive);color:#F6F1E7;opacity:0;transform:translateY(16px);transition:opacity .3s var(--e),transform .45s var(--e);pointer-events:none}
.mq-pn[data-on=true] .mq-info{opacity:1;transform:none;transition-delay:.25s;pointer-events:auto}
.mq-info small{display:inline-block;margin-bottom:10px;padding:4px 10px;background:#8A6A53;color:#fff;font-weight:700;font-size:13px;letter-spacing:.04em}
.mq-info b{display:block;font-weight:800;font-size:clamp(26px,2.6cqi,40px);letter-spacing:-.03em;line-height:1}
.mq-info span{display:block;margin-top:6px;font-weight:600;font-size:16px;color:#E4DACA}
.mq-info p{margin:8px 0 0;font-size:15px;line-height:1.5;max-width:46ch;color:#DCD6C6}
.mq-li{display:inline-flex;align-items:center;margin-top:10px;padding:7px 12px;background:#0A66C2;color:#fff;font-weight:600;font-size:14px;text-decoration:none;pointer-events:auto;transition:background-color .2s var(--e)}.mq-li:hover{background:#004182}.mq-li:focus-visible{outline:2px solid #fff;outline-offset:2px}
.mq-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:12px}
.mq-tags em{font-style:normal;padding:4px 9px;background:rgba(255,255,255,.12);font-size:13px;font-weight:600}
.mq-leg{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:20px;font-size:15px;color:#6A6656}
.mq-leg b{color:var(--ink);font-weight:600}
@container (max-width:800px){.mq-in{padding:112px var(--m)}.mq-hd{grid-template-columns:1fr;row-gap:16px}.mq h2,.mq-hd p{grid-column:1}.mq-row{flex-direction:column;height:auto}.mq-pn{flex:none;height:76px;transition:height .6s var(--e)}.mq-pn img{object-position:50% 30%}.mq-pn[data-on=true]{flex:none;height:auto;min-height:360px}.mq-pn[data-on=true] img{position:relative;display:block;height:auto;aspect-ratio:1/1.08;object-position:50% 18%;transform:none}.mq-pn[data-on=true] .mq-info{position:relative;min-height:0}.mq-v{writing-mode:horizontal-tb;transform:none;justify-content:flex-start;align-items:baseline;gap:10px;padding:0 18px;height:100%;align-items:center}.mq-v small{margin:0}.mq-pn:not([data-on=true]) .mq-ini{font-size:32px;justify-content:end;padding-right:18px}.mq-pn{border-radius:0}}
@media (prefers-reduced-motion:reduce){.mq *{transition:none!important}}
`

/**
 * The Mosa Cucina team as a row of arch-topped portrait panels; the chosen one opens in colour with an olive panel describing their role.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaEquipe({ style }: { style?: React.CSSProperties }) {
    const first = Math.max(
        0,
        TEAM.findIndex((m) => m.photo)
    )
    const [on, setOn] = React.useState(first)
    const teams = Array.from(new Set(TEAM.map((m) => m.t)))
    return (
        <section
            className="mq mq"
            style={style}
            id="equipe"
            aria-labelledby="mq-h"
        >
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mq-in">
                <div className="mq-hd">
                    <h2 id="mq-h">Une équipe sur mesure.</h2>
                    <p>
                        Ceux qui dessinent votre cuisine, la fabriquent, la
                        posent, et ceux qui font tourner les coulisses.
                        Choisissez un portrait.
                    </p>
                </div>
                <div className="mq-row" role="list">
                    {TEAM.map((m, i) => (
                        <div
                            key={m.n}
                            role="listitem"
                            className="mq-pn"
                            data-on={on === i}
                            tabIndex={0}
                            aria-expanded={on === i}
                            aria-label={m.n + ", " + m.r}
                            onPointerEnter={(e) => {
                                if (e.pointerType === "mouse") setOn(i)
                            }}
                            onClick={() => setOn(i)}
                            onFocus={() => setOn(i)}
                        >
                            {m.photo ? (
                                <img
                                    src={m.photo}
                                    alt={"Portrait de " + m.n}
                                    loading="lazy"
                                    decoding="async"
                                />
                            ) : (
                                <div className="mq-ini" aria-hidden="true">
                                    {m.n.slice(0, 1)}
                                </div>
                            )}
                            <div className="mq-v" aria-hidden="true">
                                {m.n}
                                <small>{m.t}</small>
                            </div>
                            <div className="mq-info">
                                <small>{m.t}</small>
                                <b>{m.n}</b>
                                <span>{m.r}</span>
                                <p>{m.d}</p>
                                {m.li ? (
                                    <a
                                        className="mq-li"
                                        href={m.li}
                                        target="_blank"
                                        rel="noopener"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        LinkedIn ↗
                                    </a>
                                ) : null}
                                {m.tags && m.tags.length ? (
                                    <div className="mq-tags">
                                        {m.tags.map((t) => (
                                            <em key={t}>{t}</em>
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    ))}
                </div>
                <p className="mq-leg">
                    {teams.map((t) => (
                        <span key={t}>
                            <b>{t}</b> · {TEAM.filter((m) => m.t === t).length}
                        </span>
                    ))}
                </p>
            </div>
        </section>
    )
}
