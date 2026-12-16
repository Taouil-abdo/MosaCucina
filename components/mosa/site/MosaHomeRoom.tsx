import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"

const URLS = {
    home: "/mosa-website/home",
    services: "/mosa-website/services",
    realisations: "/mosa-website/realisations",
    about: "/mosa-website/a-propos",
    contact: "/mosa-website/contact",
    studio: "/mosa-website/configurateur",
}
const THREE_URL = "https://esm.sh/three@0.170.0"

const U = (id: string, w = 1400) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w

const WORKS = [
    {
        img: U("1609347744403-2306e8a9ae27", 1200),
        fr: ["Cuisine Dar Bouazza", "Cuisine, Casablanca", "Noyer d’Amérique rainuré et quartzite Taj Mahal", "54 m², 6 semaines"],
        en: ["Dar Bouazza kitchen", "Kitchen, Casablanca", "Fluted American walnut and Taj Mahal quartzite", "54 m², 6 weeks"],
    },
    {
        img: U("1751806524616-47dd4fabd68d", 1200),
        fr: ["Dressing Villa Anfa", "Dressing, Casablanca", "Noyer Canaletto et marbre Calacatta Gold", "48 m², 7 semaines"],
        en: ["Villa Anfa wardrobe", "Wardrobe, Casablanca", "Canaletto walnut and Calacatta Gold marble", "48 m², 7 weeks"],
    },
    {
        img: U("1701422052139-e72ee5e67249", 1200),
        fr: ["Mobilier Riad Marrakech", "Mobilier, Marrakech", "Chêne teinté olive et cannelures", "28 ml, 4 semaines"],
        en: ["Marrakech riad furniture", "Furniture, Marrakech", "Olive-stained oak and fluting", "28 lm, 4 weeks"],
    },
    {
        img: U("1765766601532-90e9b96320c8", 1200),
        fr: ["Cuisine Anfa", "Cuisine, Casablanca", "Laque mate terre cuite et granit noir", "32 m², 6 semaines"],
        en: ["Anfa kitchen", "Kitchen, Casablanca", "Matte terracotta lacquer and black granite", "32 m², 6 weeks"],
    },
]

const T = {
    fr: {
        aria: "Accueil Mosa Cucina",
        nav: ["Services", "Réalisations", "À propos", "Contact"],
        start: "Démarrer un projet",
        menu: "Menu",
        close: "Fermer le menu",
        langLabel: "Langue",
        loading: "Préparation de la pièce",
        h1: "Cuisines, dressings et mobilier, faits main chez vous.",
        meta: ["Sur mesure, posé chez vous", "Casablanca, Marrakech, Rabat, Tanger"],
        giant: "Une pièce, sur mesure.",
        lead: "Nous dessinons votre cuisine avec vous, puis nous la réalisons et la posons à la main, chez vous. Un seul interlocuteur du relevé à la remise des clés.",
        seeWork: "Voir les réalisations",
        scroll: "Faites défiler",
        brk: ["Chaque cuisine", "commence par une pièce."],
        brkP: "La vôtre : ses murs, sa lumière, vos gestes. Nous la défaisons pour la redessiner, morceau par morceau.",
        apT: "Trois principes, une seule maison.",
        apP: "Chaque projet part de votre pièce, de sa lumière et de vos gestes, jamais d’un catalogue.",
        principles: [
            ["La lumière d’abord", "Nous dessinons avec les fenêtres, pas contre elles. Chaque plan de travail reçoit la lumière au bon moment de la journée."],
            ["La matière ensuite", "Noyer, marbre, laiton brossé, verre fumé. Vous touchez les finitions au showroom avant qu’elles n’entrent chez vous."],
            ["Le geste enfin", "Une porte qui ferme sans bruit, un tiroir qui vient à vous, un angle qui ne dépasse pas. Le détail est la structure."],
        ],
        wT: ["Quatre projets,", "quatre manières d’habiter."],
        wP: "Chaque pièce raconte une maison : ses matières, sa surface et le temps qu’il a fallu.",
        wAll: "Toutes les réalisations",
        wView: "Voir le projet",
        tmT: ["Une équipe,", "un seul interlocuteur."],
        tmP: "Votre conseiller vous suit du relevé à la pose. Derrière lui, une équipe commande, valide et construit les outils de votre projet.",
        tmLi: "Profil LinkedIn de ",
        pT: ["De l’idée", "à la pose."],
        steps: [
            ["Le relevé", "Nous mesurons la pièce chez vous : cotes, lumière, circulation."],
            ["Le dessin", "Plans, vue 3D et échantillons : vous choisissez les matières avant de valider."],
            ["La pose", "Chaque élément est réalisé et posé à la main chez vous, puis réglé et nettoyé."],
        ],
        fKick: "Votre prochain projet",
        fT: ["Créons-la", "ensemble."],
        fP: "Une pièce, une maison, un plan d’architecte. Dites-nous où vous en êtes : nous revenons vers vous avec les bonnes questions.",
        fWa: "Écrire sur WhatsApp",
        cLabels: ["Écrire", "WhatsApp", "Instagram"],
        waText: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
        legal: "© 2026 Mosa Cucina",
        top: "Retour en haut",
    },
    en: {
        aria: "Mosa Cucina home",
        nav: ["Services", "Projects", "About", "Contact"],
        start: "Start a project",
        menu: "Menu",
        close: "Close the menu",
        langLabel: "Language",
        loading: "Setting up the room",
        h1: "Kitchens, wardrobes and furniture, made by hand in your home.",
        meta: ["Made to measure, fitted in your home", "Casablanca, Marrakech, Rabat, Tangier"],
        giant: "One room, made to measure.",
        lead: "We design your kitchen with you, then make and fit it by hand, in your home. One contact from the first measurements to the handover.",
        seeWork: "See the projects",
        scroll: "Scroll",
        brk: ["Every kitchen", "starts with a room."],
        brkP: "Yours: its walls, its light, the way you move. We take it apart to draw it again, piece by piece.",
        apT: "Three principles, one house.",
        apP: "Every project starts from your room, its light and your habits, never from a catalogue.",
        principles: [
            ["Light first", "We design with the windows, not against them. Every worktop gets the light at the right hour of the day."],
            ["Material second", "Walnut, marble, brushed brass, smoked glass. You touch the finishes in the showroom before they enter your home."],
            ["Gesture last", "A door that closes without a sound, a drawer that comes to you, an edge that does not stick out. Detail is structure."],
        ],
        wT: ["Four projects,", "four ways of living."],
        wP: "Every room tells a house: its materials, its size and the time it took.",
        wAll: "All projects",
        wView: "View the project",
        tmT: ["One team,", "one point of contact."],
        tmP: "Your advisor follows you from the first measurements to the fitting. Behind them, a team orders, approves and builds the tools for your project.",
        tmLi: "LinkedIn profile of ",
        pT: ["From idea", "to fitting."],
        steps: [
            ["Measuring", "We measure the room in your home: dimensions, light, how you move."],
            ["Design", "Plans, 3D view and samples: you choose the materials before you approve."],
            ["Fitting", "Every piece is made and fitted by hand in your home, then adjusted and cleaned."],
        ],
        fKick: "Your next project",
        fT: ["Let’s make it", "together."],
        fP: "A room, a house, an architect’s plan. Tell us where you are: we come back with the right questions.",
        fWa: "Message on WhatsApp",
        cLabels: ["Write", "WhatsApp", "Instagram"],
        waText: "Hello Mosa Cucina, I’d like to talk about a project.",
        legal: "© 2026 Mosa Cucina",
        top: "Back to top",
    },
}

// The room: every piece is [kind, w|rTop, h, d|rBottom, x, y, z, colour]. Built in code, no model file.
type Piece = [string, number, number, number, number, number, number, string]
const WH = "#F3F1EB"
const FL = "#E7E2D7"
const ST = "#D6CFC1"
const OL = "#4B5B30"
const BR = "#B8955F"
const GL = "#C9D3D0"
const DK = "#8E8C84"
const WD = "#CDBFA6"
const LF = "#6F7D4E"
const ROOM: Piece[] = (() => {
    const R: Piece[] = []
    for (let x = -3; x < 3; x++) for (let z = -2; z < 2; z++) R.push(["b", 0.98, 0.12, 0.98, x + 0.5, -0.06, z + 0.5, FL])
    ;[-2.5, -1.5, 1.5, 2.5].forEach((x) => R.push(["b", 1, 2.6, 0.12, x, 1.3, -2.06, WH]))
    ;[-0.5, 0.5].forEach((x) => {
        R.push(["b", 1, 1, 0.12, x, 0.5, -2.06, WH])
        R.push(["b", 1, 0.4, 0.12, x, 2.4, -2.06, WH])
        R.push(["b", 0.96, 1.16, 0.02, x, 1.6, -2.05, GL])
    })
    R.push(["b", 0.05, 1.2, 0.08, 0, 1.6, -2.03, BR])
    ;[-1.5, -0.5, 0.5, 1.5].forEach((z) => R.push(["b", 0.12, 2.6, 1, -3.06, 1.3, z, WH]))
    ;[-2, -1.2, -0.4, 0.4, 1.2].forEach((x) => R.push(["b", 0.78, 0.82, 0.6, x, 0.41, -1.68, WH]))
    R.push(["b", 4.1, 0.05, 0.64, -0.4, 0.845, -1.7, ST])
    R.push(["b", 0.5, 0.02, 0.36, 0, 0.875, -1.68, DK])
    R.push(["c", 0.02, 0.3, 0.02, 0, 1.02, -1.9, BR])
    R.push(["b", 0.6, 0.015, 0.45, -1.2, 0.875, -1.68, "#3A3D36"])
    R.push(["b", 0.78, 0.7, 0.35, -2, 1.85, -1.82, WH])
    R.push(["b", 0.78, 0.7, 0.35, 1.2, 1.85, -1.82, WH])
    R.push(["b", 0.7, 0.45, 0.45, -1.2, 1.78, -1.78, WH])
    R.push(["b", 0.6, 2.2, 0.78, -2.68, 1.1, -0.9, WH])
    R.push(["b", 0.6, 2.2, 0.78, -2.68, 1.1, -0.1, WH])
    R.push(["b", 1.8, 0.82, 0.8, 0.4, 0.41, 0.3, WH])
    R.push(["b", 2, 0.05, 0.95, 0.4, 0.845, 0.3, ST])
    ;[0, 0.8].forEach((x, k) => {
        const c = k ? OL : WH
        R.push(["b", 0.34, 0.05, 0.34, x, 0.64, 1.02, c])
        ;[-0.13, 0.13].forEach((dx) => [-0.13, 0.13].forEach((dz) => R.push(["b", 0.03, 0.62, 0.03, x + dx, 0.31, 1.02 + dz, c])))
        R.push(["b", 0.012, 0.9, 0.012, x, 2.15, 0.3, DK])
        R.push(["c", 0.1, 0.2, 0.2, x, 1.62, 0.3, BR])
    })
    R.push(["b", 1.2, 0.05, 0.8, 2.2, 0.74, 1.0, WD])
    ;[-0.52, 0.52].forEach((dx) => [-0.32, 0.32].forEach((dz) => R.push(["b", 0.05, 0.72, 0.05, 2.2 + dx, 0.36, 1.0 + dz, WD])))
    R.push(["c", 0.1, 0.18, 0.08, 1.4, 0.96, -1.72, OL])
    R.push(["c", 0.18, 0.4, 0.02, 1.4, 1.25, -1.72, LF])
    R.push(["b", 0.25, 0.04, 1.1, -2.88, 1.5, 1.0, WH])
    R.push(["b", 0.25, 0.04, 1.1, -2.88, 1.95, 1.0, WH])
    return R
})()

// Names, roles and portraits from the team file (MosaEquipe.tsx).
const TEAM: { n: string; photo?: string; li?: string; fr: [string, string, string]; en: [string, string, string] }[] = [
    { n: "Youssef Mosa", fr: ["Direction", "Responsable de Mosa Cucina", "Suit chaque cuisine, chaque dressing, du premier croquis à la pose."], en: ["Management", "Head of Mosa Cucina", "Follows every kitchen and wardrobe, from the first sketch to the fitting."] },
    { n: "Hamza", fr: ["Conseil", "Conseiller Mosa Cucina", "Vous aide à choisir la disposition, les façades et les finitions."], en: ["Advice", "Mosa Cucina advisor", "Helps you choose the layout, the fronts and the finishes."] },
    { n: "Hicham", photo: "https://framerusercontent.com/images/5I8tSadu0sw1ftJAZtbw4glWJEw.png", fr: ["Conseil", "Directeur commercial", "Reçoit votre premier message et vous oriente vers le bon conseiller."], en: ["Advice", "Sales director", "Reads your first message and puts you in touch with the right advisor."] },
    { n: "Mustapha Boualim", photo: "https://framerusercontent.com/images/jHnp6USEGIe6YxWHZ8E2rC7YjyQ.jpg", fr: ["Coulisses", "Commandes, chantiers et finances", "Gère les commandes auprès des fournisseurs et suit les chantiers et les finances du groupe TAM."], en: ["Behind the scenes", "Orders, sites and finance", "Handles orders with suppliers and follows the sites and the finances of the TAM group."] },
    { n: "Mohamed El Asri", fr: ["Coulisses", "Finance et validation", "Valide les devis et suit les factures."], en: ["Behind the scenes", "Finance and approval", "Approves quotes and follows the invoices."] },
    { n: "Abdelhakim Baalla", photo: "https://framerusercontent.com/images/DEdly7kaiXusS5ynSLvhQAZVzI.jpg", li: "https://www.linkedin.com/in/abdelhakimbaalla/", fr: ["Digital", "Tech lead et architecte des systèmes IA", "Dirige la technique du groupe et conçoit le système TAM et ses fonctions d’intelligence artificielle."], en: ["Digital", "Tech lead and AI systems architect", "Leads the group’s technology and designs the TAM system and its AI features."] },
    { n: "Ayman Elhamioui", photo: "https://framerusercontent.com/images/58DBu8aiLZ2nPWNrMfewfdAcbB4.jpg", li: "https://www.linkedin.com/in/ayman-elhamioui/", fr: ["Digital", "Développeur web et mobile", "Développe les applications web et mobiles du système TAM et les sites du groupe."], en: ["Digital", "Web and mobile developer", "Builds the web and mobile apps of the TAM system and the group’s websites."] },
    { n: "Abdellatif Taouil", photo: "https://framerusercontent.com/images/yL43ENHREPi00SRvEST5W62j474.jpg", li: "https://www.linkedin.com/in/abdellatif-taouil/", fr: ["Digital", "Développeur web et mobile", "Développe les sites et les outils en ligne du groupe, dont celui de Mosa Cucina."], en: ["Digital", "Web and mobile developer", "Builds the group’s websites and online tools, including Mosa Cucina’s."] },
]
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("")

const rnd = (n: number) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
    return x - Math.floor(x)
}
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

const css = [
    '.mh{--stone:#EFEDE6;--mist:#E3DFD4;--olive:#4B5B30;--ink:#1C2417;--sage:#B9C49A;--dark:#1C2417;--bgc:var(--stone);--fg:var(--ink);--mut:rgba(28,36,23,.64);--ln:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--io:cubic-bezier(.32,.72,0,1);position:relative;width:100%;container:mh/inline-size;background:var(--bgc);color:var(--fg);font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;transition:background-color .8s var(--e),color .8s var(--e)}',
    '.mh *{box-sizing:border-box}',
    '.mh ::selection{background:var(--sage);color:var(--ink)}',
    '.mh[data-tone=dark]{--bgc:var(--dark);--fg:var(--stone);--mut:rgba(239,237,230,.68);--ln:rgba(239,237,230,.18)}',
    '.mh:not([data-motion=on]) .mh-dark{--fg:var(--stone);--mut:rgba(239,237,230,.68);--ln:rgba(239,237,230,.18);background:var(--dark);color:var(--fg)}',
    '.mh a{color:inherit;text-decoration:none}',
    '.mh h1,.mh h2,.mh h3,.mh p{margin:0}',
    '.mh :focus-visible{outline:2px solid currentColor;outline-offset:3px;border-radius:6px}',
    '.mh-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',
    '.mh-layer{position:absolute;inset:0;z-index:0;pointer-events:none}',
    '.mh-sticky{position:sticky;top:0;width:100%;height:100svh}',
    '.mh-sticky canvas{display:block;width:100%;height:100%}',
    '.mh[data-motion=still] .mh-layer{bottom:auto;height:100svh}',
    '.mh-main{position:relative;z-index:1}',
    '.mh-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border:0;border-radius:999px;background:var(--olive);color:var(--stone);font:500 15.5px/1 "Hanken Grotesk",system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .16s var(--e)}',
    '.mh[data-tone=dark] .mh-btn:not(.mh-btn--g),.mh-dark .mh-btn:not(.mh-btn--g){background:var(--stone);color:var(--ink)}',
    '.mh-btn--g{background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1px var(--ln)}',
    '.mh-btn svg{transition:transform .2s var(--e)}',
    '@media (hover:hover){.mh-btn:hover{transform:translateY(-1px)}.mh-btn:hover svg{transform:translateX(3px)}.mh-btn--g:hover{box-shadow:inset 0 0 0 1px currentColor}}',
    '.mh-btn:active{transform:scale(.97)}',
    '.mh-u{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .3s var(--e)}',
    '@media (hover:hover){.mh-u:hover{background-size:100% 1px}}',
    '.mh-head{position:sticky;top:0;z-index:6;height:72px;background:color-mix(in srgb,var(--bgc) 80%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:background-color .8s var(--e)}',
    '.mh-head .mh-wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;height:100%}',
    '.mh-logo{display:inline-flex;align-items:center;min-height:44px;font-size:19px;font-weight:600;letter-spacing:-.02em}',
    '.mh-nav{display:flex;gap:28px;font-size:15px;font-weight:500}',
    '.mh-nav a{display:inline-flex;align-items:center;min-height:44px}',
    '.mh-hr{display:flex;align-items:center;gap:12px}',
    '.mh-lang{display:flex;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--ln)}',
    '.mh-lang button{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:38px;border-radius:999px;font-size:13px;font-weight:600;color:var(--mut);transition:background-color .2s var(--e),color .2s var(--e)}',
    '.mh-lang button[aria-pressed=true]{background:var(--fg);color:var(--bgc)}',
    '.mh-head .mh-btn{height:44px;padding:0 20px;font-size:14.5px}',
    '.mh-mb{display:none}',
    '.mh-menu{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;padding:16px 20px 28px;background:var(--olive);color:var(--stone);transform:translateY(-100%);visibility:hidden;transition:transform .6s var(--io),visibility 0s .6s}',
    '.mh-menu[data-open=true]{transform:none;visibility:visible;transition:transform .6s var(--io)}',
    '.mh-menu-top{display:flex;justify-content:space-between;align-items:center;height:56px}',
    '.mh-menu nav{display:flex;flex-direction:column;gap:6px;margin-top:40px}',
    '.mh-menu nav a{font-size:40px;font-weight:500;letter-spacing:-.04em;min-height:56px;display:flex;align-items:center}',
    '.mh-menu .mh-btn{margin-top:auto;background:var(--stone);color:var(--ink)}',
    '.mh-x{all:unset;cursor:pointer;min-height:44px;padding:0 4px;font-size:15px;font-weight:500}',
    '.mh-load{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;justify-content:space-between;padding:32px 40px;background:var(--stone);color:var(--ink);transition:transform .9s var(--io);animation:mh-auto 0s 3.2s forwards}',
    '.mh[data-loaded=true] .mh-load{transform:translateY(-100%)}',
    '.mh-load b{font-size:clamp(56px,10cqi,160px);font-weight:500;letter-spacing:-.05em;line-height:.9;font-variant-numeric:tabular-nums}',
    '.mh-load-row{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}',
    '.mh-load span{font-size:14px;font-weight:500;color:var(--mut)}',
    '.mh-load-name{font-size:19px;font-weight:600;letter-spacing:-.02em}',
    '@keyframes mh-auto{to{transform:translateY(-100%);visibility:hidden}}',
    '@keyframes mh-rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}',
    '.mh[data-motion=on]:not([data-loaded=true]) .mh-in{opacity:0}',
    '.mh[data-motion=on][data-loaded=true] .mh-in{animation:mh-rise 1.1s var(--e) both;animation-delay:calc(var(--d,0) * 90ms + .25s)}',
    '.mh-hero{display:grid;grid-template-rows:auto minmax(0,1fr) auto auto;min-height:calc(100svh - 72px);padding:24px 0 32px}',
    '.mh-htop{display:flex;justify-content:space-between;align-items:flex-start;gap:32px}',
    '.mh-h1{max-width:18ch;font-size:clamp(26px,2.6cqi,40px);line-height:1.12;letter-spacing:-.03em;font-weight:500}',
    '.mh-meta{font-size:14px;font-weight:500;line-height:1.5;color:var(--mut);text-align:right}',
    '.mh-giant{font-size:clamp(48px,9.2cqi,152px);line-height:.9;letter-spacing:-.055em;font-weight:600;margin-bottom:28px}',
    '.mh-hbot{display:flex;justify-content:space-between;align-items:flex-end;gap:32px}',
    '.mh-lead{max-width:44ch;font-size:16px;line-height:1.55;color:var(--mut)}',
    '.mh-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}',
    '.mh-scroll{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:var(--mut)}',
    '.mh-scroll i{display:block;width:1px;height:36px;background:currentColor;transform-origin:top;animation:mh-line 2.4s var(--io) infinite}',
    '@keyframes mh-line{0%{transform:scaleY(0)}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}',
    '.mh-brk{display:flex;align-items:center;min-height:110svh;padding:120px 0}',
    '.mh-brk h2{font-size:clamp(40px,6.4cqi,104px);line-height:.98;letter-spacing:-.05em;font-weight:500}',
    '.mh-brk h2 span{display:block}',
    '.mh-brk h2 span+span{padding-left:12cqi}',
    '.mh-brk p{max-width:40ch;margin:36px 0 0 12cqi;font-size:17px;line-height:1.55;color:var(--mut)}',
    '.mh-sec{padding:clamp(96px,10cqi,160px) 0}',
    '.mh-h2{font-size:clamp(38px,4.6cqi,76px);line-height:1;letter-spacing:-.045em;font-weight:500}',
    '.mh-h2 span{display:block}',
    '.mh-shead{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:48px;align-items:end;margin-bottom:56px}',
    '.mh-shead p{max-width:42ch;font-size:17px;line-height:1.55;color:var(--mut)}',
    '.mh-pr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}',
    '.mh-pr article{padding-top:22px;border-top:1px solid var(--ln)}',
    '.mh-pr h3{font-size:clamp(22px,1.9cqi,28px);letter-spacing:-.025em;font-weight:500}',
    '.mh-pr p{margin-top:12px;max-width:36ch;font-size:16px;line-height:1.6;color:var(--mut)}',
    '.mh-wg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px 24px}',
    '.mh-card{display:flex;flex-direction:column;gap:18px;transition:transform .3s var(--e)}',
    '@media (hover:hover){.mh-card:hover{transform:translateY(-2px)}.mh-card:hover .mh-ph img{transform:scale(1.03)}.mh-card:hover .mh-ca{background:var(--olive);color:var(--stone)}}',
    '.mh-ph{position:relative;aspect-ratio:4/3;border-radius:18px;overflow:hidden;background:var(--mist)}',
    '.mh-ph img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .8s var(--e)}',
    '.mh-cm{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:start}',
    '.mh-cm small{font-size:13px;font-weight:500;color:var(--mut)}',
    '.mh-cm h3{grid-column:1;font-size:clamp(24px,2.2cqi,32px);letter-spacing:-.03em;font-weight:500}',
    '.mh-cm p{grid-column:1;font-size:15px;line-height:1.5;color:var(--mut)}',
    '.mh-ca{grid-column:2;grid-row:1/4;align-self:center;display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--ln);transition:background-color .25s var(--e),color .25s var(--e)}',
    '.mh-all{margin-top:56px;display:flex;justify-content:center}',
    '.mh-tg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:48px 20px}',
    '.mh-tm{position:relative;display:flex;flex-direction:column;gap:14px;min-width:0}',
    '.mh-tp{position:relative;aspect-ratio:4/5;border-radius:18px;overflow:hidden;background:var(--mist)}',
    '.mh-tp img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 18%;filter:grayscale(1);transition:filter .5s var(--e),transform .8s var(--e)}',
    '@media (hover:hover){.mh-tm:hover .mh-tp img{filter:none;transform:scale(1.03)}}',
    '.mh-ti{display:grid;place-items:center;width:100%;height:100%;background:var(--olive);color:var(--stone);font-size:clamp(56px,6cqi,96px);font-weight:500;letter-spacing:-.05em}',
    '.mh-tm:nth-child(even) .mh-ti{background:var(--mist);color:var(--olive)}',
    '.mh-tm small{font-size:13px;font-weight:500;color:var(--mut)}',
    '.mh-tm h3{margin-top:4px;font-size:clamp(20px,1.6cqi,24px);letter-spacing:-.025em;font-weight:500}',
    '.mh-tr{margin-top:2px;font-size:15px;font-weight:500}',
    '.mh-tm p.mh-td{font-size:15px;line-height:1.5;color:var(--mut)}',
    '.mh-tl{position:absolute;top:12px;right:12px;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--stone);color:var(--ink);transition:transform .2s var(--e),background-color .2s var(--e)}',
    '@media (hover:hover){.mh-tl:hover{transform:translateY(-1px);background:#fff}}',
    '.mh-tl:active{transform:scale(.95)}',
    '@container mh (max-width:1099px){.mh-tg{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@container mh (max-width:809px){.mh-tg{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 12px}.mh-tm p.mh-td{display:none}.mh-tr{font-size:14px}}',
    '.mh-pose{position:relative;height:320svh}',
    '.mh-pst{position:sticky;top:72px;height:calc(100svh - 72px);display:flex;align-items:center}',
    '.mh-pin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center}',
    '.mh-pose .mh-h2{font-size:clamp(44px,6cqi,104px)}',
    '.mh-steps{list-style:none;margin:44px 0 0;padding:0;max-width:460px}',
    '.mh-steps li{display:grid;grid-template-columns:44px minmax(0,1fr);padding:18px 0;border-top:1px solid var(--ln);opacity:.38;transition:opacity .45s var(--e)}',
    '.mh-steps li[data-on=true]{opacity:1}',
    '.mh-steps small{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;padding-top:6px}',
    '.mh-steps h3{font-size:clamp(22px,1.9cqi,28px);letter-spacing:-.025em;font-weight:500}',
    '.mh-steps p{grid-column:2;margin-top:8px;font-size:16px;line-height:1.55;color:var(--mut)}',
    '.mh-bar{margin-top:28px;max-width:460px;height:2px;background:var(--ln);overflow:hidden}',
    '.mh-bar i{display:block;height:100%;background:var(--sage);transform-origin:0 50%;transform:scaleX(var(--p,0))}',
    '.mh-fin{position:relative;display:flex;flex-direction:column;min-height:100svh;padding:120px 0 32px}',
    '.mh-fc{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}',
    '.mh-fc small{font-size:14px;font-weight:500;color:var(--mut)}',
    '.mh-fc h2{margin-top:18px;font-size:clamp(56px,10cqi,168px);line-height:.9;letter-spacing:-.06em;font-weight:500}',
    '.mh-fc h2 span{display:block}',
    '.mh-fc p{max-width:44ch;margin-top:28px;font-size:17px;line-height:1.55;color:var(--mut)}',
    '.mh-fc .mh-acts{justify-content:center;margin-top:32px}',
    '.mh-cg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:96px;padding-top:24px;border-top:1px solid var(--ln)}',
    '.mh-cg small{display:block;font-size:13px;font-weight:500;color:var(--mut)}',
    '.mh-cg a{display:inline-flex;align-items:center;min-height:44px;font-size:18px;font-weight:500}',
    '.mh-legal{display:flex;justify-content:space-between;gap:16px;margin-top:28px;font-size:13px;color:var(--mut)}',
    '.mh-legal a{display:inline-flex;align-items:center;min-height:44px}',
    '@container mh (max-width:1099px){.mh-wrap{padding-left:32px;padding-right:32px}.mh-nav{gap:20px}.mh-head .mh-btn{display:none}}',
    '@container mh (max-width:899px){.mh-nav,.mh-head .mh-lang{display:none}.mh-mb{display:inline-flex}.mh-shead{grid-template-columns:minmax(0,1fr);gap:18px}.mh-pr{grid-template-columns:minmax(0,1fr);gap:28px}.mh-wg{grid-template-columns:minmax(0,1fr);gap:44px}.mh-pin{grid-template-columns:minmax(0,1fr);align-self:flex-end;padding-bottom:28px}.mh-pst{align-items:flex-end}.mh-steps{margin-top:20px}.mh-steps li{padding:12px 0}.mh-steps p{font-size:15px}}',
    '@container mh (max-width:809px){.mh-wrap{padding-left:20px;padding-right:20px}.mh-head{height:64px}.mh-pst{top:64px;height:calc(100svh - 64px)}.mh-hero{min-height:calc(100svh - 64px);padding:16px 0 24px}.mh-htop{flex-direction:column;gap:12px}.mh-meta{text-align:left}.mh-giant{font-size:clamp(44px,13cqi,60px);margin-bottom:20px}.mh-hbot{flex-direction:column;align-items:stretch;gap:20px}.mh-acts .mh-btn{flex:1 1 100%}.mh-scroll{display:none}.mh-brk h2 span+span,.mh-brk p{padding-left:0;margin-left:0}.mh-pose .mh-h2{font-size:44px}.mh-steps li:not([data-on=true]) p{display:none}.mh-cg{grid-template-columns:minmax(0,1fr);gap:8px;margin-top:64px}.mh-load{padding:20px}}',
    '@media (prefers-reduced-motion:reduce){.mh-load{display:none}.mh *,.mh *::before,.mh *::after{animation:none !important;transition-duration:.01ms !important}.mh-btn,.mh-lang button,.mh-ca{transition:color .2s,background-color .2s,box-shadow .2s !important}}',
].join("")

const Arrow = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
)
const Out = () => (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17L17 7M9 7h8v8" />
    </svg>
)

/**
 * Mosa Cucina — Home (room). A white 3D kitchen, built in code, sits behind the whole page:
 * it breaks into pieces as you scroll, the pieces drift through the sections, rebuild the
 * kitchen on the dark "idea to fitting" section and circle the closing call to action.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaHomeRoom(props: { defaultLang?: Lang; whatsapp?: string; style?: React.CSSProperties }) {
    const { defaultLang = "fr", whatsapp = "212662585897", style } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLDivElement>(null)
    const cvs = React.useRef<HTMLCanvasElement>(null)
    const heroRef = React.useRef<HTMLElement>(null)
    const poseRef = React.useRef<HTMLElement>(null)
    const finRef = React.useRef<HTMLElement>(null)
    const countRef = React.useRef<HTMLElement>(null)
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [motion, setMotion] = React.useState<"off" | "on" | "still">("off")
    const [menu, setMenu] = React.useState(false)
    const [step, setStep] = React.useState(0)
    const t = T[lang]
    const num = whatsapp.replace(/\D/g, "") || "212662585897"
    const wa = "https://wa.me/" + num + "?text=" + encodeURIComponent(t.waText)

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
        setMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "on")
    }, [isCanvas])

    React.useEffect(() => {
        if (!menu) return
        const k = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenu(false)
        }
        window.addEventListener("keydown", k)
        return () => window.removeEventListener("keydown", k)
    }, [menu])

    // The 3D room. Three.js loads at run time; if it cannot load, the page stays as it is.
    React.useEffect(() => {
        if (motion === "off") return
        const el = root.current
        const canvas = cvs.current
        if (!el || !canvas) return
        let alive = true
        let raf = 0
        let renderer: any = null
        let cleanup = () => {}
        const markLoaded = () => el.setAttribute("data-loaded", "true")
        const failsafe = window.setTimeout(markLoaded, 3000)
        let shown = 0
        const counter = window.setInterval(() => {
            shown = Math.min(shown + 7, 92)
            if (countRef.current) countRef.current.textContent = ("00" + shown).slice(-3)
        }, 40)

        const url = THREE_URL
        import(/* @vite-ignore */ url)
            .then((THREE: any) => {
                if (!alive) return
                const still = motion === "still"
                const phoneQ = () => el.clientWidth < 810
                renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })
                renderer.setClearColor(0x000000, 0)
                const shadows = !phoneQ()
                renderer.shadowMap.enabled = shadows
                renderer.shadowMap.type = THREE.PCFSoftShadowMap
                const scene = new THREE.Scene()
                const cam = new THREE.PerspectiveCamera(22, 1, 1, 300)
                scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a2, 1.7))
                const sun = new THREE.DirectionalLight(0xfff4e4, 2.4)
                sun.position.set(-5, 10, 7)
                sun.castShadow = shadows
                sun.shadow.mapSize.set(1024, 1024)
                sun.shadow.camera.left = -7
                sun.shadow.camera.right = 7
                sun.shadow.camera.top = 7
                sun.shadow.camera.bottom = -7
                sun.shadow.bias = -0.0006
                scene.add(sun, sun.target)

                const mats: Record<string, any> = {}
                const mat = (c: string) => {
                    if (!mats[c]) {
                        const metal = c === BR
                        mats[c] = new THREE.MeshStandardMaterial({ color: c, roughness: metal ? 0.35 : 0.82, metalness: metal ? 0.55 : 0, transparent: c === GL, opacity: c === GL ? 0.45 : 1 })
                    }
                    return mats[c]
                }
                const N = ROOM.length
                const P = ROOM.map((q, i) => {
                    const g = q[0] === "c" ? new THREE.CylinderGeometry(q[1], q[3], q[2], 28) : new THREE.BoxGeometry(q[1], q[2], q[3])
                    const m = new THREE.Mesh(g, mat(q[7]))
                    m.castShadow = shadows && q[7] !== GL
                    m.receiveShadow = shadows
                    scene.add(m)
                    const ax = new THREE.Vector3(rnd(i * 3 + 1) - 0.5, rnd(i * 5 + 2) - 0.5, rnd(i * 7 + 3) - 0.5).normalize()
                    return {
                        m,
                        a: new THREE.Vector3(q[4], q[5] - 0.9, q[6]),
                        sx: rnd(i + 11) * 2 - 1,
                        sy: rnd(i * 2 + 13) * 1.6 - 0.8,
                        sz: (rnd(i * 3 + 17) - 0.72) * 12,
                        th: (i / N) * Math.PI * 2,
                        oz: (rnd(i * 9 + 5) - 0.5) * 9,
                        or: 0.85 + rnd(i * 4 + 7) * 0.3,
                        ph: rnd(i * 6 + 19) * Math.PI * 2,
                        ax,
                    }
                })
                const D = new THREE.Vector3(1, 0.82, 1).normalize()
                const Rv = new THREE.Vector3()
                const Uv = new THREE.Vector3()
                const Fv = new THREE.Vector3()
                const tmp = new THREE.Vector3()
                const pa = new THREE.Vector3()
                const ps = new THREE.Vector3()
                const po = new THREE.Vector3()
                let W = 1,
                    H = 1,
                    dist = 26,
                    phone = false
                const size = () => {
                    const box = canvas.parentElement as HTMLElement
                    W = box.clientWidth || 1
                    H = box.clientHeight || 1
                    phone = W < 810
                    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 1.75))
                    renderer.setSize(W, H, false)
                    cam.aspect = W / H
                    const tf = Math.tan((cam.fov * Math.PI) / 360)
                    dist = Math.max(26, 9.2 / (2 * tf * cam.aspect))
                    cam.updateProjectionMatrix()
                }
                size()
                let A = 1,
                    O = 0,
                    yaw = -0.15,
                    ox = 0,
                    oy = 0,
                    px = 0,
                    py = 0,
                    pxS = 0,
                    pyS = 0,
                    lastStep = -1,
                    zm = 1,
                    tone = ""
                const t0 = performance.now()
                const tones = Array.prototype.slice.call(el.querySelectorAll("[data-tone]")) as HTMLElement[]

                const frame = (now: number) => {
                    raf = 0
                    const time = (now - t0) / 1000
                    const vh = window.innerHeight
                    const hr = heroRef.current ? heroRef.current.getBoundingClientRect() : null
                    const pr = poseRef.current ? poseRef.current.getBoundingClientRect() : null
                    const fr = finRef.current ? finRef.current.getBoundingClientRect() : null
                    const brk = hr ? clamp(-hr.top / (vh * 0.75), 0, 1) : 0
                    let Ap = 0,
                        prog = 0,
                        inPose = false
                    if (pr) {
                        const qIn = clamp((vh * 0.95 - pr.top) / (vh * 1.1), 0, 1)
                        const qOut = clamp((vh * 0.75 - pr.bottom) / (vh * 0.6), 0, 1)
                        Ap = ease(qIn) * (1 - ease(qOut))
                        prog = clamp(-pr.top / Math.max(1, pr.height - vh), 0, 1)
                        inPose = pr.top < vh * 0.6 && pr.bottom > 0
                        poseRef.current!.style.setProperty("--p", prog.toFixed(3))
                        const sn = Math.min(2, Math.floor(prog * 3))
                        if (sn !== lastStep) {
                            lastStep = sn
                            setStep(sn)
                        }
                    }
                    const Ot = fr ? ease(clamp((vh * 0.9 - fr.top) / (vh * 0.7), 0, 1)) : 0
                    const At = still ? 1 : Math.max(1 - ease(brk), Ap)
                    const yawT = inPose ? -0.45 + prog * 0.95 : -0.15 + pxS * 0.18
                    const oxT = phone ? 0 : inPose ? 0.22 : 0.1
                    const oyT = phone ? (inPose ? -0.22 : 0.04) : inPose ? 0.02 : -0.03
                    const zT = phone ? 1 : inPose ? 0.86 : 1
                    const k = still ? 1 : 0.085
                    A += (At - A) * k
                    O += ((still ? 0 : Ot) - O) * k
                    yaw += (yawT - yaw) * k
                    ox += (oxT - ox) * k
                    oy += (oyT - oy) * k
                    zm += (zT - zm) * k
                    pxS += (px - pxS) * 0.06
                    pyS += (py - pyS) * 0.06

                    for (let n = 0; n < tones.length; n++) {
                        const r = tones[n].getBoundingClientRect()
                        if (r.top < vh * 0.5 && r.bottom > vh * 0.5) {
                            const tn = tones[n].getAttribute("data-tone") || "light"
                            if (tn !== tone) {
                                tone = tn
                                el.setAttribute("data-tone", tn)
                            }
                            break
                        }
                    }

                    cam.position.copy(D).multiplyScalar(dist)
                    cam.lookAt(0, 0, 0)
                    cam.updateMatrixWorld()
                    Rv.set(1, 0, 0).applyQuaternion(cam.quaternion)
                    Uv.set(0, 1, 0).applyQuaternion(cam.quaternion)
                    Fv.set(0, 0, -1).applyQuaternion(cam.quaternion)
                    cam.position.addScaledVector(Rv, pxS * 0.7).addScaledVector(Uv, -pyS * 0.4)
                    cam.lookAt(0, 0, 0)
                    const vH = 2 * dist * Math.tan((cam.fov * Math.PI) / 360)
                    const vW = vH * cam.aspect
                    const scrollN = (window.scrollY || 0) / vh
                    const cy = Math.cos(yaw)
                    const sy = Math.sin(yaw)
                    const scaleA = (phone ? 0.82 : 1) * zm
                    for (let i = 0; i < N; i++) {
                        const p = P[i]
                        pa.set(p.a.x * cy + p.a.z * sy, p.a.y, -p.a.x * sy + p.a.z * cy).multiplyScalar(scaleA)
                        pa.addScaledVector(Rv, ox * vW).addScaledVector(Uv, -oy * vH)
                        let yy = p.sy + scrollN * 0.55 + time * 0.012
                        yy = ((((yy + 0.8) % 1.6) + 1.6) % 1.6) - 0.8
                        ps.set(0, 0, 0).addScaledVector(Rv, p.sx * vW * 0.52).addScaledVector(Uv, yy * vH * 1.05).addScaledVector(Fv, p.sz)
                        const th = p.th + time * 0.1
                        po.set(0, 0, 0)
                            .addScaledVector(Rv, Math.cos(th) * vW * 0.43 * p.or)
                            .addScaledVector(Uv, Math.sin(th) * vH * 0.36 * p.or + vH * 0.06)
                            .addScaledVector(Fv, p.oz)
                        tmp.copy(ps).lerp(pa, A).lerp(po, O)
                        p.m.position.copy(tmp)
                        const spin = (p.ph + time * 0.35 + scrollN * 1.4) * (1 - A)
                        p.m.rotation.set(p.ax.x * spin, p.ax.y * spin + yaw * A, p.ax.z * spin)
                        let s = ((phone ? 0.46 : 0.46) + (phone ? 0.54 : 0.54) * A) * scaleA * (1 - O * 0.4)
                        if (phone && i % 2) s *= Math.min(1, A + O)
                        p.m.scale.setScalar(s)
                    }
                    sun.target.position.set(0, 0, 0)
                    renderer.render(scene, cam)
                    if (!still && alive && !document.hidden) raf = requestAnimationFrame(frame)
                }
                const onMove = (e: PointerEvent) => {
                    px = (e.clientX / window.innerWidth) * 2 - 1
                    py = (e.clientY / window.innerHeight) * 2 - 1
                }
                const onResize = () => {
                    size()
                    if (!raf) raf = requestAnimationFrame(frame)
                }
                const onVis = () => {
                    if (!document.hidden && !raf && !still) raf = requestAnimationFrame(frame)
                }
                window.addEventListener("resize", onResize)
                document.addEventListener("visibilitychange", onVis)
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) window.addEventListener("pointermove", onMove, { passive: true })
                if (still) window.addEventListener("scroll", onResize, { passive: true })
                raf = requestAnimationFrame((n) => {
                    frame(n)
                    window.clearInterval(counter)
                    if (countRef.current) countRef.current.textContent = "100"
                    window.setTimeout(markLoaded, 220)
                })
                cleanup = () => {
                    window.removeEventListener("resize", onResize)
                    document.removeEventListener("visibilitychange", onVis)
                    window.removeEventListener("pointermove", onMove)
                    window.removeEventListener("scroll", onResize)
                    P.forEach((p) => p.m.geometry.dispose())
                    Object.keys(mats).forEach((c) => mats[c].dispose())
                    renderer.dispose()
                }
            })
            .catch(() => {
                window.clearInterval(counter)
                markLoaded()
            })
        return () => {
            alive = false
            window.clearTimeout(failsafe)
            window.clearInterval(counter)
            if (raf) cancelAnimationFrame(raf)
            cleanup()
        }
    }, [motion])

    const navLinks = [URLS.services, URLS.realisations, URLS.about, URLS.contact]

    return (
        <div ref={root} className="mh" data-motion={motion} lang={lang} style={style} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mh-layer" aria-hidden="true">
                <div className="mh-sticky">
                    <canvas ref={cvs} />
                </div>
            </div>

            {!isCanvas ? (
                <div className="mh-load" aria-hidden="true">
                    <span className="mh-load-name">Mosa Cucina</span>
                    <div className="mh-load-row">
                        <span>{t.loading}</span>
                        <b ref={countRef as any}>000</b>
                    </div>
                </div>
            ) : null}

            <header className="mh-head">
                <div className="mh-wrap">
                    <a className="mh-logo" href={URLS.home}>Mosa Cucina</a>
                    <nav className="mh-nav" aria-label="Navigation">
                        {t.nav.map((l, i) => (
                            <a key={l} className="mh-u" href={navLinks[i]}>{l}</a>
                        ))}
                    </nav>
                    <div className="mh-hr">
                        <div className="mh-lang" role="group" aria-label={t.langLabel}>
                            {(["fr", "en"] as Lang[]).map((l) => (
                                <button key={l} type="button" aria-pressed={lang === l} onClick={() => chooseLang(l)}>{l.toUpperCase()}</button>
                            ))}
                        </div>
                        <a className="mh-btn" href={URLS.contact}>{t.start}</a>
                        <button type="button" className="mh-btn mh-btn--g mh-mb" aria-expanded={menu} onClick={() => setMenu(true)}>{t.menu}</button>
                    </div>
                </div>
            </header>

            <div className="mh-menu" data-open={menu} role="dialog" aria-modal="true" aria-label={t.menu} {...(menu ? {} : { inert: "" as any })}>
                <div className="mh-menu-top">
                    <span className="mh-logo">Mosa Cucina</span>
                    <button type="button" className="mh-x" onClick={() => setMenu(false)}>{t.close}</button>
                </div>
                <nav aria-label="Navigation">
                    {t.nav.map((l, i) => (
                        <a key={l} href={navLinks[i]} onClick={() => setMenu(false)}>{l}</a>
                    ))}
                </nav>
                <div className="mh-lang" role="group" aria-label={t.langLabel} style={{ alignSelf: "flex-start", marginTop: 28 }}>
                    {(["fr", "en"] as Lang[]).map((l) => (
                        <button key={l} type="button" aria-pressed={lang === l} onClick={() => chooseLang(l)} style={{ color: "inherit" }}>{l.toUpperCase()}</button>
                    ))}
                </div>
                <a className="mh-btn" href={URLS.contact}>{t.start}<Arrow /></a>
            </div>

            <main className="mh-main">
                <section ref={heroRef} className="mh-hero" data-tone="light">
                    <div className="mh-wrap mh-htop">
                        <h1 className="mh-h1 mh-in" style={{ ["--d" as any]: 0 }}>{t.h1}</h1>
                        <p className="mh-meta mh-in" style={{ ["--d" as any]: 1 }}>{t.meta[0]}<br />{t.meta[1]}</p>
                    </div>
                    <div />
                    <div className="mh-wrap">
                        <p className="mh-giant mh-in" style={{ ["--d" as any]: 2 }}>{t.giant}</p>
                    </div>
                    <div className="mh-wrap mh-hbot">
                        <div className="mh-in" style={{ ["--d" as any]: 3 }}>
                            <p className="mh-lead">{t.lead}</p>
                            <div className="mh-acts">
                                <a className="mh-btn" href={URLS.contact}>{t.start}<Arrow /></a>
                                <a className="mh-btn mh-btn--g" href={URLS.realisations}>{t.seeWork}</a>
                            </div>
                        </div>
                        <span className="mh-scroll mh-in" style={{ ["--d" as any]: 4 }}>{t.scroll}<i aria-hidden="true" /></span>
                    </div>
                </section>

                <section className="mh-brk" data-tone="light" aria-labelledby="mh-brk-t">
                    <div className="mh-wrap">
                        <h2 id="mh-brk-t"><span>{t.brk[0]}</span><span>{t.brk[1]}</span></h2>
                        <p>{t.brkP}</p>
                    </div>
                </section>

                <section className="mh-sec" data-tone="light" aria-labelledby="mh-ap-t">
                    <div className="mh-wrap">
                        <div className="mh-shead">
                            <h2 id="mh-ap-t" className="mh-h2">{t.apT}</h2>
                            <p>{t.apP}</p>
                        </div>
                        <div className="mh-pr">
                            {t.principles.map((p) => (
                                <article key={p[0]}>
                                    <h3>{p[0]}</h3>
                                    <p>{p[1]}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="mh-sec" data-tone="light" aria-labelledby="mh-w-t" style={{ paddingTop: 0 }}>
                    <div className="mh-wrap">
                        <div className="mh-shead">
                            <h2 id="mh-w-t" className="mh-h2"><span>{t.wT[0]}</span><span>{t.wT[1]}</span></h2>
                            <p>{t.wP}</p>
                        </div>
                        <div className="mh-wg">
                            {WORKS.map((w) => {
                                const x = w[lang]
                                return (
                                    <a key={x[0]} className="mh-card" href={URLS.realisations}>
                                        <div className="mh-ph"><img src={w.img} alt={x[0]} loading="lazy" decoding="async" /></div>
                                        <div className="mh-cm">
                                            <small>{x[1] + ", " + x[3]}</small>
                                            <h3>{x[0]}</h3>
                                            <p>{x[2]}</p>
                                            <span className="mh-ca" aria-hidden="true"><Out /></span>
                                        </div>
                                    </a>
                                )
                            })}
                        </div>
                        <div className="mh-all">
                            <a className="mh-btn mh-btn--g" href={URLS.realisations}>{t.wAll}<Arrow /></a>
                        </div>
                    </div>
                </section>

                <section className="mh-sec" data-tone="light" aria-labelledby="mh-tm-t" style={{ paddingTop: 0 }}>
                    <div className="mh-wrap">
                        <div className="mh-shead">
                            <h2 id="mh-tm-t" className="mh-h2"><span>{t.tmT[0]}</span><span>{t.tmT[1]}</span></h2>
                            <p>{t.tmP}</p>
                        </div>
                        <div className="mh-tg">
                            {TEAM.map((m) => {
                                const x = m[lang]
                                return (
                                    <article key={m.n} className="mh-tm">
                                        <div className="mh-tp">
                                            {m.photo ? <img src={m.photo} alt={m.n} loading="lazy" decoding="async" /> : <span className="mh-ti" aria-hidden="true">{initials(m.n)}</span>}
                                            {m.li ? (
                                                <a className="mh-tl" href={m.li} target="_blank" rel="noopener" aria-label={t.tmLi + m.n}>
                                                    <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z" /></svg>
                                                </a>
                                            ) : null}
                                        </div>
                                        <div>
                                            <small>{x[0]}</small>
                                            <h3>{m.n}</h3>
                                            <p className="mh-tr">{x[1]}</p>
                                        </div>
                                        <p className="mh-td">{x[2]}</p>
                                    </article>
                                )
                            })}
                        </div>
                    </div>
                </section>

                <section ref={poseRef} className="mh-pose mh-dark" data-tone="dark" aria-labelledby="mh-p-t">
                    <div className="mh-pst">
                        <div className="mh-wrap mh-pin">
                            <div>
                                <h2 id="mh-p-t" className="mh-h2"><span>{t.pT[0]}</span><span>{t.pT[1]}</span></h2>
                                <ol className="mh-steps">
                                    {t.steps.map((s, i) => (
                                        <li key={s[0]} data-on={motion !== "on" || i === step}>
                                            <small>{"0" + (i + 1)}</small>
                                            <h3>{s[0]}</h3>
                                            <p>{s[1]}</p>
                                        </li>
                                    ))}
                                </ol>
                                <div className="mh-bar" aria-hidden="true"><i /></div>
                            </div>
                            <div />
                        </div>
                    </div>
                </section>

                <section ref={finRef} className="mh-fin mh-dark" data-tone="dark" aria-labelledby="mh-f-t">
                    <div className="mh-wrap mh-fc">
                        <small>{t.fKick}</small>
                        <h2 id="mh-f-t"><span>{t.fT[0]}</span><span>{t.fT[1]}</span></h2>
                        <p>{t.fP}</p>
                        <div className="mh-acts">
                            <a className="mh-btn" href={URLS.contact}>{t.start}<Arrow /></a>
                            <a className="mh-btn mh-btn--g" href={wa} target="_blank" rel="noopener">{t.fWa}</a>
                        </div>
                    </div>
                    <div className="mh-wrap">
                        <div className="mh-cg">
                            <div><small>{t.cLabels[0]}</small><a className="mh-u" href="mailto:bonjour@mosacucina.ma">bonjour@mosacucina.ma</a></div>
                            <div><small>{t.cLabels[1]}</small><a className="mh-u" href={wa} target="_blank" rel="noopener">+212 662 585 897</a></div>
                            <div><small>{t.cLabels[2]}</small><a className="mh-u" href="https://instagram.com/mosacucina" target="_blank" rel="noopener">@mosacucina</a></div>
                        </div>
                        <div className="mh-legal">
                            <span>{t.legal}</span>
                            <a className="mh-u" href="#" onClick={(e) => {
                                e.preventDefault()
                                window.scrollTo({ top: 0, behavior: motion === "on" ? "smooth" : "auto" })
                            }}>{t.top}</a>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}

addPropertyControls(MosaHomeRoom, {
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr" },
    whatsapp: { type: ControlType.String, title: "WhatsApp", defaultValue: "212662585897" },
})
