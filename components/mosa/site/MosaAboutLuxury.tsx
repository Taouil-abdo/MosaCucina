import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Group = "Direction" | "Conseil" | "Coulisses" | "Digital"
type Member = { n: string; g: Group; photo?: string; li?: string; fr: [string, string]; en: [string, string] }

const U = (id: string, w = 1600) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w
const IMG = {
    hero: U("1772567732969-c1506edf80a0", 2400),
    atelier: U("1547609434-b732edfee020", 1600),
    atelier2: U("1659930087003-2d64e33181f7", 900),
    values: [U("1701422052139-e72ee5e67249", 1000), U("1762304817469-1d6c808324ee", 1000), U("1609347744403-2306e8a9ae27", 1000), U("1772475385442-9e2c59cab288", 1000)],
}

const TEAM: Member[] = [
    { n: "Youssef Mosa", g: "Direction", fr: ["Responsable de Mosa Cucina", "Suit chaque cuisine, chaque dressing, du premier croquis à la pose."], en: ["Head of Mosa Cucina", "Follows every kitchen and every wardrobe, from the first sketch to installation."] },
    { n: "Hamza", g: "Conseil", fr: ["Conseiller Mosa Cucina", "Vous aide à choisir la disposition, les façades et les finitions."], en: ["Mosa Cucina advisor", "Helps you choose the layout, the fronts and the finishes."] },
    { n: "Hichame", g: "Conseil", photo: "https://framerusercontent.com/images/5I8tSadu0sw1ftJAZtbw4glWJEw.png", fr: ["Directeur commercial", "Reçoit votre premier message et vous oriente vers le bon conseiller."], en: ["Sales director", "Receives your first message and points you to the right advisor."] },
    { n: "Mustapha Boualim", g: "Coulisses", photo: "https://framerusercontent.com/images/jHnp6USEGIe6YxWHZ8E2rC7YjyQ.jpg", fr: ["Commandes, projets et finances", "Coordonne les commandes avec nos fournisseurs et nos artisans, et suit les finances du groupe TAM."], en: ["Orders, projects and finance", "Coordinates orders with our suppliers and craftsmen, and follows the TAM group’s finances."] },
    { n: "Mohamed El Asri", g: "Coulisses", fr: ["Finance et validation", "Valide les devis et suit les factures."], en: ["Finance and approval", "Approves quotes and follows invoices."] },
    { n: "Abdelhakim Baalla", g: "Digital", photo: "https://framerusercontent.com/images/DEdly7kaiXusS5ynSLvhQAZVzI.jpg", li: "https://www.linkedin.com/in/abdelhakimbaalla/", fr: ["Tech lead et architecte des systèmes IA", "Dirige la technique du groupe et conçoit le système TAM et ses fonctions d’intelligence artificielle."], en: ["Tech lead and AI systems architect", "Leads the group’s technology and designs the TAM system and its artificial intelligence features."] },
    { n: "Ayman Elhamioui", g: "Digital", photo: "https://framerusercontent.com/images/58DBu8aiLZ2nPWNrMfewfdAcbB4.jpg", li: "https://www.linkedin.com/in/ayman-elhamioui/", fr: ["Développeur web et mobile", "Développe les applications web et mobiles du système TAM et les sites du groupe."], en: ["Web and mobile developer", "Builds the TAM system’s web and mobile apps and the group’s websites."] },
    { n: "Abdellatif Taouil", g: "Digital", photo: "https://framerusercontent.com/images/yL43ENHREPi00SRvEST5W62j474.jpg", li: "https://www.linkedin.com/in/abdellatif-taouil/", fr: ["Développeur web et mobile", "Développe les sites et les outils en ligne du groupe, dont celui de Mosa Cucina."], en: ["Web and mobile developer", "Builds the group’s websites and online tools, including Mosa Cucina’s."] },
]
const GROUPS: Group[] = ["Direction", "Conseil", "Coulisses", "Digital"]

const T = {
    fr: {
        aria: "À propos de Mosa Cucina",
        langLabel: "Langue",
        eye: "À propos",
        h1a: "Nous dessinons des intérieurs",
        h1b: "qui vous ressemblent.",
        lead: "Mosa Cucina dessine des cuisines, des dressings et du mobilier sur mesure, puis les réalise à la main, chez vous. Une société du groupe TAM — Ton Avenir au Maroc.",
        heroAlt: "Cuisine en bois clair avec un îlot en marbre",
        scroll: "Notre histoire",
        manifestoEye: "Ce que nous croyons",
        manifesto: "Une cuisine se dessine autour de vos gestes, de votre pièce et de vos envies. Chez Mosa Cucina, le même conseiller vous suit de la première esquisse à la pose, et notre équipe réalise chaque meuble à la main, sur place, chez vous.",
        factsAria: "Mosa Cucina en bref",
        fShowroom: "Notre showroom",
        fDelay: (d: string) => d + " sem.",
        fDelayL: "du devis signé à la pose",
        fYears: (y: string) => y + " ans",
        fProjects: (p: string) => "d’expérience, " + p + " projets réalisés",
        fGuarantee: "10 ans",
        fGuaranteeL: "de garantie sur la structure et les mécanismes",
        brandsL: "Mécanismes et équipements",
        vEye: "Ce qui nous guide",
        vTitle: "Quatre engagements, sur chaque projet.",
        values: [
            ["Le vrai sur-mesure", "Chaque meuble est dessiné pour votre pièce, ses dimensions et vos usages."],
            ["Des matières qu’on touche", "Noyer, marbre, laiton : vous voyez et touchez chaque matière au showroom avant de décider."],
            ["Un seul interlocuteur", "Votre conseiller dédié suit le projet du relevé des cotes jusqu’à la réception."],
            ["Le geste juste", "Notre équipe travaille à la main, dans votre pièce, et ajuste chaque porte au millimètre sur vos murs."],
        ],
        aEye: "Le savoir-faire",
        aTitle: "Fait main, chez vous.",
        aText: "Notre équipe vient chez vous et réalise chaque meuble sur place, à la main, d’après le plan dessiné avec vous ou avec votre architecte. Chaque élément suit vos murs, vos angles et votre lumière. La maison reste protégée pendant le travail, et nous laissons la pièce propre.",
        aList: ["Matières choisies avec vous au showroom", "Réalisé sur place, d’après le plan validé", "10 ans de garantie sur la structure et les mécanismes"],
        aAlt: "Artisan travaillant une pièce de bois à la main",
        aAlt2: "Ébéniste traçant une coupe au crayon",
        aLink: "Voir notre méthode",
        tEye: "L’équipe",
        tTitle: "Les personnes derrière votre projet.",
        tLead: "Du premier message à la pose, voici qui vous accompagne.",
        all: "Tous",
        groups: { Direction: "Direction", Conseil: "Conseil", Coulisses: "Coulisses", Digital: "Digital" } as Record<Group, string>,
        li: "Profil LinkedIn de ",
        gEye: "Le groupe",
        gText: "Mosa Cucina est une société du groupe TAM — Ton Avenir au Maroc.",
        ctaEye: "Venez nous rencontrer",
        ctaTitle: "Parlons de votre pièce.",
        ctaLead: "Au showroom, chez vous pour la prise de mesures, ou directement sur WhatsApp. Un conseiller vous répond en français ou en darija.",
        ctaWa: "Écrire sur WhatsApp",
        ctaStart: "Démarrer un projet",
        ctaWork: "Voir les réalisations",
        waMsg: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
    },
    en: {
        aria: "About Mosa Cucina",
        langLabel: "Language",
        eye: "About us",
        h1a: "We design interiors",
        h1b: "that feel like you.",
        lead: "Mosa Cucina designs bespoke kitchens, wardrobes and furniture, then makes them by hand, in your home. A company of the TAM group — Ton Avenir au Maroc.",
        heroAlt: "Light wood kitchen with a marble island",
        scroll: "Our story",
        manifestoEye: "What we believe",
        manifesto: "A kitchen is drawn around your gestures, your room and what you want. At Mosa Cucina, the same advisor follows you from the first sketch to installation, and our team makes every piece by hand, on site, in your home.",
        factsAria: "Mosa Cucina at a glance",
        fShowroom: "Our showroom",
        fDelay: (d: string) => d + " weeks",
        fDelayL: "from signed quote to installation",
        fYears: (y: string) => y + " years",
        fProjects: (p: string) => "of experience, " + p + " homes completed",
        fGuarantee: "10 years",
        fGuaranteeL: "guarantee on structure and mechanisms",
        brandsL: "Mechanisms and appliances",
        vEye: "What guides us",
        vTitle: "Four commitments, on every project.",
        values: [
            ["Truly bespoke", "Every piece is drawn for your room, its dimensions and the way you use it."],
            ["Materials you can touch", "Walnut, marble, brass: you see and touch every material in the showroom before you decide."],
            ["One point of contact", "Your dedicated advisor follows the project from the first measurements to the handover."],
            ["The right gesture", "Our team works by hand, in your room, and fits every door to the millimetre against your walls."],
        ],
        aEye: "The craft",
        aTitle: "Handmade, in your home.",
        aText: "Our team comes to your home and makes each piece on site, by hand, following the plan drawn with you or your architect. Every element follows your walls, your corners and your light. Your home stays protected while we work, and we leave the room clean.",
        aList: ["Materials chosen with you at the showroom", "Made on site, from the agreed plan", "10-year guarantee on structure and mechanisms"],
        aAlt: "Craftsman working a piece of wood by hand",
        aAlt2: "Cabinetmaker marking a cut with a pencil",
        aLink: "See our method",
        tEye: "The team",
        tTitle: "The people behind your project.",
        tLead: "From the first message to installation, here is who works with you.",
        all: "All",
        groups: { Direction: "Management", Conseil: "Advice", Coulisses: "Behind the scenes", Digital: "Digital" } as Record<Group, string>,
        li: "LinkedIn profile of ",
        gEye: "The group",
        gText: "Mosa Cucina is a company of the TAM group — Ton Avenir au Maroc.",
        ctaEye: "Come and meet us",
        ctaTitle: "Let’s talk about your room.",
        ctaLead: "At the showroom, at your home for the measurements, or straight on WhatsApp. An advisor replies in French or Darija.",
        ctaWa: "Message on WhatsApp",
        ctaStart: "Start a project",
        ctaWork: "See our work",
        waMsg: "Hello Mosa Cucina, I’d like to talk about a project.",
    },
}

const css = [
    '.ma{--stone:#EFEDE6;--mist:#E6E2D6;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--pale:#D9DFC6;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--nav:76px;position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    '.ma *{box-sizing:border-box}',
    '.ma img{display:block;width:100%;height:100%;object-fit:cover}',
    '.ma-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',
    '.ma-eye{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:12px}',
    '.ma-eye::before{content:"";width:28px;height:1px;background:currentColor}',
    '.ma h1,.ma h2,.ma h3{margin:0;font-weight:500;letter-spacing:-.035em;text-wrap:balance}',
    '.ma p{text-wrap:pretty}',
    '.ma h2{font-size:clamp(36px,4cqi,60px);line-height:1.03;margin-top:0}',
    '.ma-lead{margin:0;font-size:18px;line-height:1.6;color:var(--muted);max-width:460px}',
    '.ma a:focus-visible,.ma button:focus-visible{outline:2px solid var(--olive);outline-offset:3px}',
    '.ma-b{display:inline-flex;align-items:center;justify-content:space-between;gap:14px;height:56px;padding:0 26px;border-radius:3px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    '.ma-b:active{transform:scale(.97)}',
    '.ma-b i{font-style:normal;transition:transform .22s var(--e)}',
    '@media (hover:hover){.ma-b:hover i{transform:translateX(4px)}}',
    '.ma-u{position:relative;color:inherit;text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:10px;padding:10px 0;min-height:44px}',
    '.ma-u::after,.ma-u::before{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:currentColor}',
    '.ma-u::before{opacity:.25}',
    '.ma-u::after{transform-origin:right;transform:scaleX(.0001);transition:transform .45s var(--e)}',
    '.ma-u i{font-style:normal;transition:transform .22s var(--e)}',
    '@media (hover:hover){.ma-u:hover::after{transform-origin:left;transform:none}.ma-u:hover i{transform:translateX(4px)}}',
    '.ma-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}',
    '.ma-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    '.ma-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}',
    '.ma-lang button:active{transform:scale(.96)}',
    '.ma-head{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:end}',

    '.ma-hero{padding-top:28px}',
    '.ma-hrow{display:flex;justify-content:space-between;align-items:center;gap:24px}',
    '.ma-top{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:56px;align-items:end;margin-top:32px}',
    '.ma .ma-h1{font-size:clamp(54px,7cqi,120px);line-height:.96;letter-spacing:-.05em}',
    '.ma-l{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}',
    '.ma-l>span{display:block}',
    '.ma-l+.ma-l{color:var(--olive)}',
    '.ma-side{display:flex;flex-direction:column;gap:24px;padding-bottom:10px}',
    '.ma-pan{--k:calc(1 - clamp(0, (var(--p,1) - .05) * 2.4, 1));position:relative;margin-top:64px;height:min(78vh,760px);overflow:hidden;background:#E2DED3;clip-path:inset(0 calc(var(--k) * 30%) 0 calc(var(--k) * 30%) round calc(var(--k) * 360px) calc(var(--k) * 360px) 4px 4px)}',
    '.ma-pan img{transform:scale(calc(1.02 + var(--k) * .2))}',
    '.ma-pan-cap{position:absolute;left:24px;bottom:22px;z-index:1;display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border-radius:999px;background:rgba(239,237,230,.92);font-size:14px;font-weight:500;color:var(--ink);opacity:calc(1 - var(--k) * 3)}',

    '.ma-mani{position:relative}',
    '.ma-mani-in{display:flex;flex-direction:column;justify-content:center;gap:32px;padding-top:140px;padding-bottom:140px}',
    '.ma[data-motion=on] .ma-mani{height:220vh}',
    '.ma[data-motion=on] .ma-mani-in{position:sticky;top:var(--nav);height:calc(100vh - var(--nav));padding-top:0;padding-bottom:0}',
    '.ma-mtext{margin:0;font-size:clamp(32px,4.2cqi,68px);line-height:1.12;letter-spacing:-.035em;font-weight:500;max-width:22ch}',
    '.ma-mtext span{transition:opacity .25s linear}',
    '.ma[data-motion=on] .ma-mtext span{opacity:calc(.16 + clamp(0, var(--p,1) * var(--n) * 1.25 - var(--i), 1) * .84)}',

    '.ma-facts-sec{padding-bottom:40px}',
    '.ma-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '.ma-fact{padding:32px 28px 32px 0;display:flex;flex-direction:column;gap:8px}',
    '.ma-fact+.ma-fact{padding-left:28px;border-left:1px solid var(--line)}',
    '.ma-fact b{font-weight:500;font-size:clamp(28px,2.8cqi,44px);letter-spacing:-.03em;line-height:1.05;font-variant-numeric:tabular-nums}',
    '.ma-fact span{font-size:15px;color:var(--muted);line-height:1.5}',
    '.ma-brands{margin:0;padding:20px 0;display:flex;flex-wrap:wrap;gap:8px 24px;align-items:baseline;justify-content:space-between;border-bottom:1px solid var(--line);font-size:15px;color:var(--muted)}',
    '.ma-brands b{font-weight:500;color:var(--ink)}',

    '.ma-values{padding:150px 0 80px}',
    '.ma-vgrid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(40px,6cqi,96px);align-items:center;margin-top:56px}',
    '.ma-vlist{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}',
    '.ma-v{display:grid;grid-template-columns:64px minmax(0,1fr);gap:16px;width:100%;padding:28px 0;border:0;border-bottom:1px solid var(--line);background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer;transition:padding .45s var(--e),opacity .35s var(--e)}',
    '.ma-v b{font-size:14px;font-weight:500;letter-spacing:.08em;color:var(--olive);padding-top:10px;font-variant-numeric:tabular-nums}',
    '.ma .ma-v h3{font-size:clamp(26px,2.8cqi,42px);line-height:1.08}',
    '.ma-v p{margin:0;max-height:0;opacity:0;overflow:hidden;font-size:17px;line-height:1.6;color:var(--muted);max-width:520px;transition:max-height .5s var(--e),opacity .4s var(--e),margin .5s var(--e)}',
    '.ma-v[aria-expanded=true]{padding-left:12px}',
    '.ma-v[aria-expanded=true] p{max-height:140px;opacity:1;margin-top:12px}',
    '.ma-vlist:hover .ma-v[aria-expanded=false]{opacity:.5}',
    '.ma-vfig{position:relative;aspect-ratio:4/5;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3}',
    '.ma-vfig img{position:absolute;inset:0;opacity:0;scale:1.08;transition:opacity .7s var(--e),scale 1.2s var(--e)}',
    '.ma-vfig img[data-on=true]{opacity:1;scale:1}',
    '.ma-vfig span{position:absolute;left:50%;bottom:20px;z-index:1;transform:translateX(-50%);padding:8px 14px;border-radius:999px;background:rgba(239,237,230,.92);font-size:13px;font-weight:500;font-variant-numeric:tabular-nums}',

    '.ma-atelier{background:var(--ink);color:var(--stone);padding:150px 0;margin-top:80px}',
    '.ma-atelier .ma-eye{color:var(--sage)}',
    '.ma-agrid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(40px,6cqi,96px);align-items:center}',
    '.ma-afig{position:relative;padding-bottom:64px}',
    '.ma-afig>div:first-child{aspect-ratio:4/5;overflow:hidden;border-radius:4px;background:#2A3324}',
    '.ma-afig>div:first-child img{scale:1.18;translate:0 calc((var(--p,.5) - .5) * -10%);filter:saturate(.85)}',
    '.ma-afig>div+div{position:absolute;right:-28px;bottom:0;width:42%;aspect-ratio:1;border:10px solid var(--ink);border-radius:4px;overflow:hidden;translate:0 calc((.5 - var(--p,.5)) * 70px)}',
    '.ma .ma-atelier h2{margin-top:0}',
    '.ma-atext{margin:28px 0 0;font-size:18px;line-height:1.7;color:rgba(239,237,230,.78);max-width:520px}',
    '.ma-alist{list-style:none;margin:32px 0 0;padding:0;border-top:1px solid rgba(239,237,230,.16)}',
    '.ma-alist li{display:flex;align-items:center;gap:14px;padding:16px 0;border-bottom:1px solid rgba(239,237,230,.16);font-size:17px}',
    '.ma-alist li::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--sage);flex:0 0 auto}',
    '.ma-atelier .ma-u{color:var(--stone);margin-top:20px}',
    '.ma-atelier a:focus-visible{outline-color:var(--stone)}',

    '.ma-team{padding:150px 0 120px}',
    '.ma-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:40px}',
    '.ma-chip{height:40px;padding:0 16px;border:0;border-radius:999px;background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    '.ma-chip[aria-pressed=true]{background:var(--ink);color:var(--stone);box-shadow:none}',
    '.ma-chip:active{transform:scale(.96)}',
    '@media (hover:hover){.ma-chip[aria-pressed=false]:hover{box-shadow:inset 0 0 0 1px rgba(28,36,23,.5)}}',
    '.ma-tgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:40px 20px;margin-top:40px}',
    '.ma-m{display:flex;flex-direction:column;gap:14px}',
    '.ma-m-fig{position:relative;aspect-ratio:4/5;border-radius:999px 999px 4px 4px;overflow:hidden;background:var(--mist);transition:transform .5s var(--e)}',
    '.ma-m:nth-child(even) .ma-m-fig{border-radius:4px}',
    '.ma-m-fig img{filter:grayscale(.15);transition:transform 1s var(--e),filter .5s var(--e)}',
    '.ma-mono{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(44px,5cqi,72px);font-weight:500;letter-spacing:-.04em;color:var(--olive);background:linear-gradient(160deg,var(--pale),var(--mist))}',
    '@media (hover:hover){.ma-m:hover .ma-m-fig img{transform:scale(1.03);filter:none}}',
    '.ma-m-g{position:absolute;left:12px;top:12px;z-index:1;padding:6px 10px;border-radius:999px;background:rgba(239,237,230,.92);font-size:12px;font-weight:500}',
    '.ma-m:nth-child(odd) .ma-m-g{top:auto;bottom:12px}',
    '.ma-m b{font-size:20px;font-weight:500;letter-spacing:-.02em}',
    '.ma-m small{display:block;font-size:14px;color:var(--olive);margin-top:-8px}',
    '.ma-m p{margin:0;font-size:15px;line-height:1.55;color:var(--muted)}',
    '.ma-m a{align-self:flex-start;font-size:14px}',

    '.ma-group{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '.ma-group-in{display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:40px;padding-bottom:40px}',
    '.ma-group p:not(.ma-eye){margin:0;font-size:clamp(22px,2.2cqi,32px);line-height:1.25;letter-spacing:-.02em;font-weight:500;max-width:30ch}',
    '.ma-cta{background:var(--olive);color:var(--stone);padding:130px 0}',
    '.ma-cta .ma-eye{color:var(--pale)}',
    '.ma-cta-in{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:end}',
    '.ma-cta-side>p{margin:0;font-size:18px;line-height:1.6;color:rgba(239,237,230,.82);max-width:460px}',
    '.ma-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}',
    '.ma-cta .ma-b1{background:var(--stone);color:var(--olive)}',
    '.ma-cta .ma-b2{color:var(--stone);box-shadow:inset 0 0 0 1.5px rgba(239,237,230,.6)}',
    '@media (hover:hover){.ma-cta .ma-b1:hover{background:#fff}.ma-cta .ma-b2:hover{background:rgba(239,237,230,.1)}}',
    '.ma-cta a:focus-visible{outline-color:var(--stone)}',

    '@keyframes ma-rise{from{transform:translateY(105%)}to{transform:none}}',
    '@keyframes ma-fade{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}',
    '@keyframes ma-in{from{opacity:0;translate:0 32px}to{opacity:1;translate:0 0}}',
    '.ma[data-motion=on] .ma-l>span{animation:ma-rise 1s var(--e) backwards}',
    '.ma[data-motion=on] .ma-l+.ma-l>span{animation-delay:.09s}',
    '.ma[data-motion=on] .ma-hrow,.ma[data-motion=on] .ma-side{animation:ma-fade .9s var(--e) .35s backwards}',
    '.ma[data-motion=on] [data-rv]>*{transition:opacity 1s var(--e),translate 1s var(--e)}',
    '.ma[data-motion=on] [data-rv]:not([data-in])>*{opacity:0;translate:0 28px}',
    '.ma[data-motion=on] [data-rv]>*:nth-child(2){transition-delay:.08s}',
    '.ma[data-motion=on] [data-rv]>*:nth-child(3){transition-delay:.16s}',
    '.ma[data-motion=on] [data-rv]>*:nth-child(4){transition-delay:.24s}',
    '.ma[data-motion=on] .ma-tgrid:not([data-in]) .ma-m{opacity:0}',
    '.ma[data-motion=on] .ma-tgrid[data-in] .ma-m{animation:ma-in .9s var(--e) backwards;animation-delay:calc(var(--i,0) * 60ms)}',

    '@container (max-width:1000px){',
    '.ma-wrap{padding-left:32px;padding-right:32px}',
    '.ma-top,.ma-head,.ma-vgrid,.ma-agrid,.ma-cta-in{grid-template-columns:minmax(0,1fr);gap:36px}',
    '.ma-facts{grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.ma-fact:nth-child(3){padding-left:0;border-left:0}',
    '.ma-fact:nth-child(n+3){border-top:1px solid var(--line)}',
    '.ma-vfig{width:min(100%,440px);justify-self:center;order:-1}',
    '.ma-tgrid{grid-template-columns:repeat(3,minmax(0,1fr))}',
    '.ma-afig{width:min(100%,560px);justify-self:center}',
    '.ma-afig>div+div{right:-14px}',
    '.ma-values,.ma-team{padding-top:110px}',
    '.ma-atelier{padding:110px 0}',
    '.ma-pan{height:min(64vh,620px)}',
    '}',
    '@container (max-width:600px){',
    '.ma-wrap{padding-left:20px;padding-right:20px}',
    '.ma>*{--nav:64px}',
    '.ma .ma-h1{font-size:42px;letter-spacing:-.04em}',
    '.ma h2{font-size:32px}',
    '.ma-lead,.ma-atext,.ma-cta-side>p{font-size:16px}',
    '.ma-pan{margin-top:40px;height:66vh}',
    '.ma-mtext{font-size:30px}',
    '.ma-mani-in{padding-top:96px;padding-bottom:96px}',
    '.ma-fact{padding:22px 14px 22px 0}',
    '.ma-fact+.ma-fact{padding-left:14px}',
    '.ma-fact:nth-child(3){padding-left:0}',
    '.ma-fact b{font-size:24px}',
    '.ma-fact span{font-size:13px}',
    '.ma-vfig{display:none}',
    '.ma-v{grid-template-columns:44px minmax(0,1fr);padding:22px 0}',
    '.ma-v p{max-height:none;opacity:1;margin-top:10px}',
    '.ma-tgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 14px}',
    '.ma-m b{font-size:17px}',
    '.ma-m p{font-size:14px}',
    '.ma-group-in{flex-direction:column;align-items:flex-start}',
    '.ma-values,.ma-team{padding-top:88px}',
    '.ma-atelier{padding:88px 0;margin-top:40px}',
    '.ma-cta{padding:96px 0}',
    '.ma-act .ma-b{flex:1 1 100%}',
    '}',
    '@media (prefers-reduced-motion:reduce){.ma *{animation:none!important;transition-duration:.01ms!important}}',
].join("\n")

interface Props {
    defaultLang?: Lang
    showroomCity?: string
    delayWeeks?: string
    years?: string
    projects?: string
    brands?: string
    whatsappUrl?: string
    contactUrl?: string
    servicesUrl?: string
    realisationsUrl?: string
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — À propos. A panorama that opens on scroll, a manifesto that lights up word
 * by word, key facts, four values, the workshop, the team with filters, the group and a CTA.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaAboutLuxury(props: Props) {
    const {
        defaultLang = "fr",
        showroomCity = "Casablanca",
        delayWeeks = "6–8",
        years = "12",
        projects = "300+",
        brands = "Blum · Gaggenau · Bora",
        whatsappUrl = "https://wa.me/212662585897",
        contactUrl = "/mosa-website/contact",
        servicesUrl = "/mosa-website/services",
        realisationsUrl = "/mosa-website/realisations",
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const uid = "ma" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [val, setVal] = React.useState(0)
    const [group, setGroup] = React.useState<Group | "all">("all")
    const t = T[lang]
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = "https://wa.me/" + number + "?text=" + encodeURIComponent(t.waMsg)
    const words = t.manifesto.split(" ")
    const team = TEAM.filter((m) => group === "all" || m.g === group)
    const initials = (n: string) => n.split(" ").map((x) => x[0]).slice(0, 2).join("")

    const chooseLang = (l: Lang) => {
        setLang(l)
        try {
            window.localStorage.setItem("mosa-lang", l)
        } catch (e) {}
    }

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion("on")
    }, [isCanvas])

    React.useEffect(() => {
        const el = root.current
        if (motion !== "on" || !el) return
        const scenes = Array.from(el.querySelectorAll<HTMLElement>("[data-sc]"))
        let raf = 0
        const update = () => {
            raf = 0
            const vh = window.innerHeight
            const nav = el.clientWidth <= 600 ? 64 : 76
            const rects = scenes.map((s) => s.getBoundingClientRect())
            scenes.forEach((s, i) => {
                const r = rects[i]
                if (r.bottom < -vh || r.top > vh * 2) return
                const mode = s.getAttribute("data-sc")
                let p = 0
                if (mode === "pin") {
                    const span = r.height - (vh - nav)
                    p = span > 1 ? (nav - r.top) / span : 1
                } else p = (vh - r.top) / (vh + r.height)
                s.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4))
            })
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        update()
        const opts: AddEventListenerOptions = { passive: true, capture: true }
        window.addEventListener("scroll", onScroll, opts)
        window.addEventListener("resize", onScroll)
        const rv = Array.from(el.querySelectorAll("[data-rv], .ma-tgrid"))
        let io: IntersectionObserver | null = null
        if ("IntersectionObserver" in window) {
            io = new IntersectionObserver(
                (es) => es.forEach((e) => {
                    if (e.isIntersecting && io) {
                        e.target.setAttribute("data-in", "")
                        io.unobserve(e.target)
                    }
                }),
                { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
            )
            rv.forEach((x) => io && io.observe(x))
        } else rv.forEach((x) => x.setAttribute("data-in", ""))
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScroll, opts)
            window.removeEventListener("resize", onScroll)
            if (io) io.disconnect()
        }
    }, [motion])

    return (
        <section ref={root} className="ma" data-motion={motion} lang={lang} style={style} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <header className="ma-hero">
                <div className="ma-wrap">
                    <div className="ma-hrow">
                        <span aria-hidden="true" />
                        <div className="ma-lang" role="group" aria-label={t.langLabel}>
                            <button type="button" lang="fr" aria-pressed={lang === "fr"} onClick={() => chooseLang("fr")}>FR</button>
                            <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>EN</button>
                        </div>
                    </div>
                    <div className="ma-top">
                        <h1 className="ma-h1">
                            <span className="ma-l"><span>{t.h1a}</span></span>{" "}
                            <span className="ma-l"><span>{t.h1b}</span></span>
                        </h1>
                        <div className="ma-side">
                            <p className="ma-lead">{t.lead}</p>
                        </div>
                    </div>
                </div>
                <div className="ma-wrap">
                    <figure className="ma-pan" data-sc="pass" style={{ margin: "64px 0 0" }}>
                        <img src={IMG.hero} alt={t.heroAlt} loading="eager" decoding="async" />
                        <span className="ma-pan-cap" aria-hidden="true">{t.scroll} ↓</span>
                    </figure>
                </div>
            </header>

            <section className="ma-mani" data-sc="pin" aria-label={t.manifestoEye}>
                <div className="ma-wrap ma-mani-in">
                    <p className="ma-mtext" style={{ ["--n" as any]: words.length }}>
                        {words.map((w, i) => (
                            <React.Fragment key={i}>
                                <span style={{ ["--i" as any]: i }}>{w}</span>{" "}
                            </React.Fragment>
                        ))}
                    </p>
                </div>
            </section>

            <section className="ma-facts-sec" aria-label={t.factsAria}>
                <div className="ma-wrap">
                    <div className="ma-facts" data-rv="">
                        <div className="ma-fact"><b>{showroomCity}</b><span>{t.fShowroom}</span></div>
                        <div className="ma-fact"><b>{t.fDelay(delayWeeks)}</b><span>{t.fDelayL}</span></div>
                        <div className="ma-fact"><b>{t.fYears(years)}</b><span>{t.fProjects(projects)}</span></div>
                        <div className="ma-fact"><b>{t.fGuarantee}</b><span>{t.fGuaranteeL}</span></div>
                    </div>
                    <p className="ma-brands"><span>{t.brandsL}</span><b>{brands}</b></p>
                </div>
            </section>

            <section className="ma-values" aria-labelledby={uid + "-v"}>
                <div className="ma-wrap">
                    <div data-rv="">
                        <h2 id={uid + "-v"}>{t.vTitle}</h2>
                    </div>
                    <div className="ma-vgrid">
                        <ul className="ma-vlist">
                            {t.values.map(([title, text], i) => (
                                <li key={i}>
                                    <button type="button" className="ma-v" aria-expanded={val === i} onMouseEnter={() => setVal(i)} onFocus={() => setVal(i)} onClick={() => setVal(i)}>
                                        <b>{"0" + (i + 1)}</b>
                                        <span>
                                            <h3>{title}</h3>
                                            <p>{text}</p>
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="ma-vfig" aria-hidden="true">
                            {IMG.values.map((src, i) => (
                                <img key={src} src={src} alt="" data-on={val === i ? "true" : "false"} loading="lazy" decoding="async" />
                            ))}
                            <span>{"0" + (val + 1)} / 04</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ma-atelier" aria-labelledby={uid + "-a"}>
                <div className="ma-wrap ma-agrid">
                    <div className="ma-afig" data-sc="pass">
                        <div><img src={IMG.atelier} alt={t.aAlt} loading="lazy" decoding="async" /></div>
                        <div><img src={IMG.atelier2} alt={t.aAlt2} loading="lazy" decoding="async" /></div>
                    </div>
                    <div data-rv="">
                        <h2 id={uid + "-a"}>{t.aTitle}</h2>
                        <p className="ma-atext">{t.aText}</p>
                        <ul className="ma-alist">{t.aList.map((x) => <li key={x}>{x}</li>)}</ul>
                        <a className="ma-u" href={servicesUrl}>{t.aLink} <i aria-hidden="true">→</i></a>
                    </div>
                </div>
            </section>

            <section className="ma-team" aria-labelledby={uid + "-t"}>
                <div className="ma-wrap">
                    <div className="ma-head" data-rv="">
                        <div>
                            <h2 id={uid + "-t"}>{t.tTitle}</h2>
                        </div>
                        <p className="ma-lead">{t.tLead}</p>
                    </div>
                    <div className="ma-chips" role="group" aria-label={t.tEye}>
                        <button type="button" className="ma-chip" aria-pressed={group === "all"} onClick={() => setGroup("all")}>{t.all}</button>
                        {GROUPS.map((g) => (
                            <button key={g} type="button" className="ma-chip" aria-pressed={group === g} onClick={() => setGroup(g)}>{t.groups[g]}</button>
                        ))}
                    </div>
                    <div className="ma-tgrid">
                        {team.map((m, i) => (
                            <article key={group + m.n} className="ma-m" style={{ ["--i" as any]: i }}>
                                <div className="ma-m-fig">
                                    {m.photo ? <img src={m.photo} alt={m.n} loading="lazy" decoding="async" /> : <span className="ma-mono" aria-hidden="true">{initials(m.n)}</span>}
                                    <span className="ma-m-g">{t.groups[m.g]}</span>
                                </div>
                                <b>{m.n}</b>
                                <small>{m[lang][0]}</small>
                                <p>{m[lang][1]}</p>
                                {m.li && <a className="ma-u" href={m.li} target="_blank" rel="noopener" aria-label={t.li + m.n}>LinkedIn <i aria-hidden="true">↗</i></a>}
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="ma-group" aria-label={t.gEye}>
                <div className="ma-wrap ma-group-in" data-rv="">
                    <p>{t.gText}</p>
                </div>
            </section>

            <section className="ma-cta" aria-labelledby={uid + "-c"}>
                <div className="ma-wrap ma-cta-in" data-rv="">
                    <div>
                        <h2 id={uid + "-c"}>{t.ctaTitle}</h2>
                    </div>
                    <div className="ma-cta-side">
                        <p>{t.ctaLead}</p>
                        <div className="ma-act">
                            <a className="ma-b ma-b1" href={wa} target="_blank" rel="noopener">{t.ctaWa} <i aria-hidden="true">→</i></a>
                            <a className="ma-b ma-b2" href={contactUrl}>{t.ctaStart} <i aria-hidden="true">↗</i></a>
                        </div>
                        <a className="ma-u" href={realisationsUrl} style={{ marginTop: 12 }}>{t.ctaWork} <i aria-hidden="true">→</i></a>
                    </div>
                </div>
            </section>
        </section>
    )
}

addPropertyControls(MosaAboutLuxury, {
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
    showroomCity: { type: ControlType.String, title: "Showroom", defaultValue: "Casablanca" },
    delayWeeks: { type: ControlType.String, title: "Délai (sem.)", defaultValue: "6–8" },
    years: { type: ControlType.String, title: "Années", defaultValue: "12" },
    projects: { type: ControlType.String, title: "Projets", defaultValue: "300+" },
    brands: { type: ControlType.String, title: "Marques", defaultValue: "Blum · Gaggenau · Bora" },
    whatsappUrl: { type: ControlType.String, title: "WhatsApp", defaultValue: "https://wa.me/212662585897" },
    contactUrl: { type: ControlType.String, title: "Contact", defaultValue: "/mosa-website/contact" },
    servicesUrl: { type: ControlType.String, title: "Services", defaultValue: "/mosa-website/services" },
    realisationsUrl: { type: ControlType.String, title: "Réalisations", defaultValue: "/mosa-website/realisations" },
})
