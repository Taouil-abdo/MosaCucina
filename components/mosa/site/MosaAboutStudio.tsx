import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Group = "Direction" | "Conseil" | "Coulisses" | "Digital"
type Member = { n: string; g: Group; photo?: string; li?: string; fr: [string, string]; en: [string, string] }

const U = (id: string, w = 1600) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w
const IMG = {
    hero: U("1772567732969-c1506edf80a0", 2400),
    chapters: [U("1659930087003-2d64e33181f7", 1400), U("1547609434-b732edfee020", 1400), U("1617873228868-f64a54e91a01", 1400), U("1701421052582-9f6935aff566", 1400)],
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

const EASE = "cubic-bezier(.23,1,.32,1)"
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("")

const T = {
    fr: {
        aria: "À propos de Mosa Cucina",
        langLabel: "Langue",
        h1a: "Nous dessinons des intérieurs",
        h1b: "qui vous ressemblent.",
        lead: "Mosa Cucina dessine des cuisines, des dressings et du mobilier sur mesure, puis les réalise à la main, chez vous. Une société du groupe TAM, Ton Avenir au Maroc.",
        fact: (c: string) => "Showroom à " + c + ". Garantie 10 ans sur la structure et les mécanismes.",
        heroAlt: "Cuisine en bois clair avec un îlot en marbre",
        start: "Démarrer un projet",
        work: "Voir les réalisations",
        cTitle: "Fait main, chez vous.",
        cLead: "De la prise de mesures à la remise de la pièce, tout se passe chez vous. Voici ce que vous verrez.",
        stepOf: (a: number, b: number) => "Étape " + a + " sur " + b,
        chapters: [
            ["On mesure votre pièce.", "Relevé des cotes, lumière réelle, gestes du quotidien : le projet part de votre pièce, pas d’un catalogue. Le plan est ensuite dessiné avec vous ou avec votre architecte.", "Main traçant une cote au crayon sur une planche"],
            ["On réalise chez vous, à la main.", "Notre équipe s’installe chez vous et réalise chaque meuble sur place, d’après le plan validé. La maison reste protégée pendant tout le travail.", "Mains travaillant une pièce de bois"],
            ["Chaque élément suit vos murs.", "Vos murs, vos angles et votre lumière guident chaque élément. Chaque porte est ajustée au millimètre, même quand les murs ne sont pas droits.", "Gorge de préhension creusée dans une façade en bois"],
            ["On vous remet une pièce propre.", "Réglage des portes et des coulisses, nettoyage, dernière visite ensemble. On ne part pas avant que tout ferme sans un bruit.", "Mur en bois cannelé derrière un lit, pièce terminée"],
        ] as [string, string, string][],
        cList: ["Matières choisies avec vous au showroom", "Réalisé sur place, d’après le plan validé", "10 ans de garantie sur la structure et les mécanismes"],
        cLink: "Voir le déroulé semaine par semaine",
        vTitle: "Quatre engagements, sur chaque projet.",
        vLead: "Ce que vous pouvez attendre de nous, quel que soit le projet.",
        values: [
            ["Le vrai sur-mesure", "Chaque meuble est dessiné pour votre pièce, ses dimensions et vos usages.", "Salon habillé d’un mur en bois cannelé"],
            ["Des matières qu’on touche", "Noyer, marbre, laiton : vous voyez et touchez chaque matière au showroom avant de décider.", "Marbre blanc veiné"],
            ["Un seul interlocuteur", "Votre conseiller dédié suit le projet du relevé des cotes jusqu’à la réception.", "Cuisine en chêne et travertin"],
            ["Le geste juste", "Notre équipe travaille à la main, dans votre pièce, et ajuste chaque porte au millimètre sur vos murs.", "Tiroir en bois ouvert sur ses coulisses"],
        ] as [string, string, string][],
        tTitle: "Les personnes derrière votre projet.",
        tLead: "Du premier message à la pose, voici qui vous accompagne.",
        tFilter: "Filtrer l’équipe",
        all: "Tous",
        groups: { Direction: "Direction", Conseil: "Conseil", Coulisses: "Coulisses", Digital: "Digital" } as Record<Group, string>,
        li: "LinkedIn",
        liLabel: (n: string) => "Profil LinkedIn de " + n,
        ctaTitle: "Parlons de votre pièce.",
        ctaLead: "Au showroom, chez vous pour la prise de mesures, ou directement sur WhatsApp. Un conseiller vous répond en français ou en darija.",
        ctaWa: "Écrire sur WhatsApp",
        ctaStart: "Démarrer un projet",
        ctaWork: "Voir les réalisations",
        waMsg: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
        factsAria: "Mosa Cucina en bref",
        fShowroom: "Notre showroom",
        fDelay: (d: string) => d + " semaines",
        fDelayL: "du devis signé à la pose",
        fYears: (y: string) => y + " ans",
        fProjects: (p: string) => "d’expérience, " + p + " projets réalisés",
        fGuarantee: "10 ans",
        fGuaranteeL: "de garantie sur la structure et les mécanismes",
        brandsL: "Mécanismes et équipements",
        group: "Mosa Cucina est une société du groupe TAM, Ton Avenir au Maroc.",
    },
    en: {
        aria: "About Mosa Cucina",
        langLabel: "Language",
        h1a: "We design interiors",
        h1b: "that feel like you.",
        lead: "Mosa Cucina designs bespoke kitchens, wardrobes and furniture, then makes them by hand, in your home. A company of the TAM group, Ton Avenir au Maroc.",
        fact: (c: string) => "Showroom in " + c + ". 10-year guarantee on structure and mechanisms.",
        heroAlt: "Light wood kitchen with a marble island",
        start: "Start a project",
        work: "See our work",
        cTitle: "Handmade, in your home.",
        cLead: "From the first measurements to handing the room over, everything happens in your home. Here is what you will see.",
        stepOf: (a: number, b: number) => "Step " + a + " of " + b,
        chapters: [
            ["We measure your room.", "Measurements, real light, daily habits: the project starts in your room, not in a catalogue. The plan is then drawn with you or with your architect.", "Hand marking a measurement in pencil on a board"],
            ["We build it in your home, by hand.", "Our team sets up in your home and makes each piece on site, following the agreed plan. Your home stays protected throughout.", "Hands working a piece of wood"],
            ["Every piece follows your walls.", "Your walls, your corners and your light guide every element. Each door is fitted to the millimetre, even when the walls are not straight.", "Finger-pull groove carved into a wooden front"],
            ["We hand back a clean room.", "Doors and runners adjusted, the room cleaned, a last walk-through together. We don’t leave until everything closes without a sound.", "Fluted wood wall behind a bed, finished room"],
        ] as [string, string, string][],
        cList: ["Materials chosen with you at the showroom", "Made on site, from the agreed plan", "10-year guarantee on structure and mechanisms"],
        cLink: "See the week-by-week process",
        vTitle: "Four commitments, on every project.",
        vLead: "What you can expect from us, whatever the project.",
        values: [
            ["Truly bespoke", "Every piece is drawn for your room, its dimensions and the way you use it.", "Living room with a fluted wood wall"],
            ["Materials you can touch", "Walnut, marble, brass: you see and touch every material in the showroom before you decide.", "Veined white marble"],
            ["One point of contact", "Your dedicated advisor follows the project from the first measurements to the handover.", "Oak and travertine kitchen"],
            ["The right gesture", "Our team works by hand, in your room, and fits every door to the millimetre against your walls.", "Open wooden drawer on its runners"],
        ] as [string, string, string][],
        tTitle: "The people behind your project.",
        tLead: "From the first message to installation, here is who works with you.",
        tFilter: "Filter the team",
        all: "All",
        groups: { Direction: "Management", Conseil: "Advice", Coulisses: "Behind the scenes", Digital: "Digital" } as Record<Group, string>,
        li: "LinkedIn",
        liLabel: (n: string) => "LinkedIn profile of " + n,
        ctaTitle: "Let’s talk about your room.",
        ctaLead: "At the showroom, at your home for the measurements, or straight on WhatsApp. An advisor replies in French or Darija.",
        ctaWa: "Message on WhatsApp",
        ctaStart: "Start a project",
        ctaWork: "See our work",
        waMsg: "Hello Mosa Cucina, I’d like to talk about a project.",
        factsAria: "Mosa Cucina at a glance",
        fShowroom: "Our showroom",
        fDelay: (d: string) => d + " weeks",
        fDelayL: "from signed quote to installation",
        fYears: (y: string) => y + " years",
        fProjects: (p: string) => "of experience, " + p + " homes completed",
        fGuarantee: "10 years",
        fGuaranteeL: "guarantee on structure and mechanisms",
        brandsL: "Mechanisms and appliances",
        group: "Mosa Cucina is a company of the TAM group, Ton Avenir au Maroc.",
    },
}

const ICON = {
    arrow: "M5 12h14M13 6l6 6-6 6",
    check: "M5 12.5l4.5 4.5L19 7.5",
    out: "M7 17L17 7M9 7h8v8",
}

const css = [
    '.ma2{--stone:#EFEDE6;--mist:#E3DFD4;--pale:#D9DFC6;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--line:rgba(28,36,23,.14);--lineL:rgba(239,237,230,.18);--e:cubic-bezier(.23,1,.32,1);--io:cubic-bezier(.32,.72,0,1);--nav:76px;position:relative;width:100%;container:ma2/inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    '.ma2 *{box-sizing:border-box}',
    '.ma2 ::selection{background:var(--sage);color:var(--ink)}',
    '.ma2 img{display:block;width:100%;height:100%;object-fit:cover}',
    ':where(.ma2) :where(h1,h2,h3){margin:0;font-weight:500;letter-spacing:-.03em;text-wrap:balance}',
    ':where(.ma2) p{margin:0;text-wrap:pretty}',
    ':where(.ma2) ul,:where(.ma2) dl,:where(.ma2) dd{list-style:none;margin:0;padding:0}',
    '.ma2 :focus-visible{outline:2px solid var(--olive);outline-offset:3px}',
    '.ma2-ch :focus-visible,.ma2-close :focus-visible{outline-color:var(--stone)}',
    '.ma2-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',
    '.ma2-h2{font-size:clamp(36px,4cqi,60px);line-height:1.02}',
    '.ma2-lead2{max-width:46ch;font-size:16.5px;line-height:1.6;color:var(--muted)}',
    '.ma2-head{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;align-items:end}',
    '.ma2-head .ma2-lead2{justify-self:end}',

    '.ma2-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border:0;border-radius:4px;font:500 15.5px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap;transition:background-color .18s var(--e),color .18s var(--e),box-shadow .18s var(--e),transform .14s var(--e)}',
    '.ma2-b:active{transform:scale(.97)}',
    '.ma2-b svg{flex:0 0 auto;transition:transform .22s var(--e)}',
    '.ma2-b1{background:var(--olive);color:var(--stone)}',
    '.ma2-b2{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(28,36,23,.28)}',
    '.ma2-bl{background:var(--stone);color:var(--ink)}',
    '.ma2-bg{background:transparent;color:var(--stone);box-shadow:inset 0 0 0 1px rgba(239,237,230,.5)}',
    '@media (hover:hover){.ma2-b1:hover{background:var(--ink)}.ma2-b2:hover{box-shadow:inset 0 0 0 1px var(--ink)}.ma2-bl:hover{background:#fff}.ma2-bg:hover{background:rgba(239,237,230,.12);box-shadow:inset 0 0 0 1px var(--stone)}.ma2-b:hover .ma2-mv{transform:translateX(3px)}}',
    '.ma2-u{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:inherit;font-size:15px;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px;transition:text-underline-offset .2s var(--e)}',
    '@media (hover:hover){.ma2-u:hover{text-underline-offset:9px}}',

    '.ma2-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}',
    '.ma2-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .18s var(--e),color .18s var(--e),transform .14s var(--e)}',
    '.ma2-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}',
    '.ma2-lang button:active{transform:scale(.95)}',

    '.ma2-hero{display:flex;flex-direction:column;min-height:max(640px,calc(100svh - var(--nav)));padding:24px 0 40px}',
    '.ma2-hero>.ma2-wrap{display:flex;flex-direction:column;flex:1}',
    '.ma2-htop{display:flex;justify-content:flex-end}',
    '.ma2-hrow{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:56px;align-items:end;margin-top:12px}',
    '.ma2-h1{font-size:clamp(46px,6.2cqi,96px);line-height:.98;letter-spacing:-.04em}',
    '.ma2-h1 .l{display:block;overflow:hidden;padding-bottom:.07em;margin-bottom:-.07em}',
    '.ma2-h1 .l>span{display:block}',
    '.ma2-lead{font-size:17px;line-height:1.55;color:var(--muted)}',
    '.ma2-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}',
    '.ma2-fact{margin-top:14px;font-size:14px;color:var(--muted)}',
    '.ma2-hp{position:relative;flex:1;min-height:380px;margin-top:40px;border-radius:4px;overflow:hidden;background:var(--mist)}',
    '.ma2-hp img{position:absolute;inset:0;object-position:center 60%}',

    '@keyframes ma2-curtain{from{clip-path:inset(0 46% 0 46% round 4px)}to{clip-path:inset(0 0 0 0 round 4px)}}',
    '@keyframes ma2-settle{from{transform:scale(1.12)}to{transform:none}}',
    '@keyframes ma2-rise{from{transform:translateY(106%)}to{transform:none}}',
    '@keyframes ma2-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
    '.ma2[data-motion=on] .ma2-hp{animation:ma2-curtain 1.4s cubic-bezier(.16,1,.3,1) .1s both}',
    '.ma2[data-motion=on] .ma2-hp img{animation:ma2-settle 1.8s cubic-bezier(.16,1,.3,1) .1s both}',
    '.ma2[data-motion=on] .ma2-h1 .l>span{animation:ma2-rise 1s cubic-bezier(.16,1,.3,1) both}',
    '.ma2[data-motion=on] .ma2-h1 .l+.l>span{animation-delay:.08s}',
    '.ma2[data-motion=on] .ma2-hside,.ma2[data-motion=on] .ma2-htop{animation:ma2-in .8s var(--e) .4s both}',

    '.ma2-ch{background:var(--ink);color:var(--stone);padding:128px 0}',
    '.ma2-ch .ma2-lead2{color:rgba(239,237,230,.72)}',
    '.ma2-chg{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:72px;margin-top:56px}',
    '.ma2-stick{position:sticky;top:calc(var(--nav) + 32px);height:min(760px,calc(100svh - var(--nav) - 64px));border-radius:4px;overflow:hidden;background:#29321F}',
    '.ma2-stick img{position:absolute;inset:0;clip-path:inset(100% 0 0 0);transition:clip-path 1s var(--io)}',
    '.ma2-stick img[data-on=true]{clip-path:inset(0 0 0 0)}',
    '.ma2-stick img:first-child{clip-path:inset(0 0 0 0)}',
    '.ma2-prog{position:absolute;left:20px;right:20px;bottom:20px;z-index:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}',
    '.ma2-prog span{height:3px;border-radius:2px;background:rgba(239,237,230,.35);transition:background-color .4s var(--e)}',
    '.ma2-prog span[data-on=true]{background:var(--stone)}',
    '.ma2-c{display:flex;flex-direction:column;justify-content:center;min-height:72svh;padding:48px 0;transition:opacity .5s var(--e)}',
    '.ma2[data-motion=on] .ma2-c[data-on=false]{opacity:.38}',
    '.ma2-c small{font-size:14px;color:var(--sage)}',
    '.ma2-c h3{margin-top:12px;font-size:clamp(30px,3.2cqi,46px);line-height:1.06}',
    '.ma2-c p{margin-top:18px;max-width:46ch;font-size:17px;line-height:1.62;color:rgba(239,237,230,.82)}',
    '.ma2-cimg{display:none;aspect-ratio:4/3;margin-bottom:24px;border-radius:4px;overflow:hidden}',
    '.ma2-clist{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:72px;padding-top:28px;border-top:1px solid var(--lineL)}',
    '.ma2-clist li{display:flex;gap:12px;font-size:16.5px;line-height:1.45}',
    '.ma2-clist svg{flex:0 0 auto;margin-top:2px;color:var(--sage)}',
    '.ma2-ch .ma2-u{margin-top:20px}',

    '.ma2-v{padding:128px 0}',
    '.ma2-vg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-top:56px}',
    '.ma2-vc .ph{aspect-ratio:3/4;border-radius:4px;overflow:hidden;background:var(--mist)}',
    '.ma2-vc h3{margin-top:22px;font-size:22px;line-height:1.15;letter-spacing:-.02em}',
    '.ma2-vc p{margin-top:10px;font-size:15.5px;line-height:1.55;color:var(--muted)}',

    '.ma2-t{padding:0 0 128px}',
    '.ma2-t-in{padding-top:96px;border-top:1px solid var(--line)}',
    '.ma2-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:40px}',
    '.ma2-chip{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:0;border-radius:999px;background:transparent;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;white-space:nowrap;transition:background-color .18s var(--e),color .18s var(--e),box-shadow .18s var(--e),transform .14s var(--e)}',
    '.ma2-chip small{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}',
    '.ma2-chip[aria-pressed=true]{background:var(--ink);color:var(--stone);box-shadow:inset 0 0 0 1px var(--ink)}',
    '.ma2-chip[aria-pressed=true] small{color:rgba(239,237,230,.72)}',
    '.ma2-chip:active{transform:scale(.96)}',
    '@media (hover:hover){.ma2-chip[aria-pressed=false]:hover{box-shadow:inset 0 0 0 1px rgba(28,36,23,.5)}}',
    '.ma2-tg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:48px 24px;margin-top:40px}',
    '.ma2-m .ph{position:relative;aspect-ratio:4/5;border-radius:4px;overflow:hidden;background:var(--pale)}',
    '.ma2-m .ph img{object-position:center 22%}',
    '.ma2-mono{position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(44px,5cqi,72px);font-weight:500;letter-spacing:-.03em;color:var(--olive)}',
    '.ma2-m h3{margin-top:18px;font-size:19px;letter-spacing:-.015em}',
    '.ma2-role{margin-top:4px;font-size:14px;color:var(--olive)}',
    '.ma2-desc{margin-top:10px;font-size:15px;line-height:1.55;color:#343A2D}',
    '.ma2-m .ma2-u{margin-top:6px;font-size:14px}',

    '.ma2-close{background:var(--olive);color:var(--stone);padding:120px 0 96px}',
    '.ma2-close-in{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:64px;align-items:end}',
    '.ma2-close h2{font-size:clamp(38px,4.6cqi,68px);line-height:1}',
    '.ma2-close p{max-width:44ch;font-size:17px;line-height:1.55;color:rgba(239,237,230,.88)}',
    '.ma2-close .ma2-u{margin-top:12px}',
    '.ma2-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:88px;border-top:1px solid rgba(239,237,230,.26)}',
    '.ma2-facts div{padding:24px 24px 0 0}',
    '.ma2-facts div+div{padding-left:24px;border-left:1px solid rgba(239,237,230,.26)}',
    '.ma2-facts dd{font-size:clamp(26px,2.4cqi,34px);letter-spacing:-.02em;font-variant-numeric:tabular-nums}',
    '.ma2-facts dt{margin-top:6px;font-size:14px;line-height:1.45;color:rgba(239,237,230,.78)}',
    '.ma2-facts div{display:flex;flex-direction:column-reverse;justify-content:flex-end}',
    '.ma2-meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 32px;margin-top:48px;padding-top:24px;border-top:1px solid rgba(239,237,230,.26);font-size:14px;color:rgba(239,237,230,.8)}',
    '.ma2-meta b{font-weight:500;color:var(--stone)}',

    '@container ma2 (max-width:1199px){.ma2-wrap{padding-left:32px;padding-right:32px}.ma2-vg{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:48px}.ma2-tg{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@container ma2 (max-width:1023px){.ma2-hrow,.ma2-head,.ma2-close-in{grid-template-columns:minmax(0,1fr);gap:24px}.ma2-head .ma2-lead2{justify-self:start}.ma2-chg{grid-template-columns:minmax(0,1fr);gap:0;margin-top:40px}.ma2-stick{display:none}.ma2-cimg{display:block}.ma2-c{min-height:0;padding:40px 0;border-top:1px solid var(--lineL)}.ma2[data-motion=on] .ma2-c[data-on=false]{opacity:1}.ma2-clist{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:40px}.ma2-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.ma2-facts div:nth-child(3){padding-left:0;border-left:0}.ma2-facts div:nth-child(n+3){padding-top:24px}.ma2-tg{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '@container ma2 (max-width:809px){.ma2-wrap{padding-left:20px;padding-right:20px}.ma2-hero{padding-top:16px}.ma2-hp{flex:none;aspect-ratio:4/3;margin-top:28px}.ma2-acts .ma2-b{flex:1 1 100%}.ma2-ch,.ma2-v{padding:80px 0}.ma2-t{padding-bottom:80px}.ma2-t-in{padding-top:64px}.ma2-vg{grid-template-columns:minmax(0,1fr)}.ma2-vc .ph{aspect-ratio:4/3}.ma2-tg{gap:36px 16px}.ma2-m h3{font-size:17px}.ma2-desc{font-size:14px}.ma2-close{padding:80px 0 64px}.ma2-facts{margin-top:56px}.ma2-facts div,.ma2-facts div+div{padding:20px 12px 0 0;border-left:0}}',
    '@media (prefers-reduced-motion:reduce){.ma2 *{transition-duration:.01ms !important;animation:none !important}}',
].join("")

function Icon(props: { d: string; size?: number; className?: string }) {
    const s = props.size || 18
    return (
        <svg className={props.className} width={s} height={s} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d={props.d} />
        </svg>
    )
}

function LangToggle(props: { lang: Lang; label: string; onChange: (l: Lang) => void }) {
    return (
        <div className="ma2-lang" role="group" aria-label={props.label}>
            <button type="button" lang="fr" aria-pressed={props.lang === "fr"} onClick={() => props.onChange("fr")}>FR</button>
            <button type="button" lang="en" aria-pressed={props.lang === "en"} onClick={() => props.onChange("en")}>EN</button>
        </div>
    )
}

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
 * Mosa Cucina — À propos (studio). A type-led hero that opens on a wide photo, the work in your
 * home told in four chapters beside a photo that changes as you read, four commitments, the team
 * with filters that rearrange in place, and the facts and group line once, at the close.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaAboutStudio(props: Props) {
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
    const cards = React.useRef<Record<string, HTMLElement | null>>({})
    const before = React.useRef<Record<string, DOMRect> | null>(null)
    const uid = "ma2" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [chap, setChap] = React.useState(0)
    const [grp, setGrp] = React.useState<Group | "all">("all")

    const t = T[lang]
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = (text: string) => "https://wa.me/" + number + "?text=" + encodeURIComponent(text)
    const members = TEAM.filter((m) => grp === "all" || m.g === grp)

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

    // The page's moment: the photo beside the chapters changes as each chapter reaches the middle of the screen.
    React.useEffect(() => {
        const el = root.current
        if (!el || isCanvas || typeof IntersectionObserver === "undefined") return
        const items = Array.from(el.querySelectorAll<HTMLElement>(".ma2-c"))
        const io = new IntersectionObserver((es) => {
            es.forEach((e) => {
                if (e.isIntersecting) setChap(Number(e.target.getAttribute("data-i")) || 0)
            })
        }, { rootMargin: "-45% 0px -45% 0px" })
        items.forEach((x) => io.observe(x))
        return () => io.disconnect()
    }, [isCanvas])

    const pickGroup = (g: Group | "all") => {
        if (g === grp) return
        if (motion === "on") {
            const r: Record<string, DOMRect> = {}
            Object.keys(cards.current).forEach((id) => {
                const c = cards.current[id]
                if (c) r[id] = c.getBoundingClientRect()
            })
            before.current = r
        }
        setGrp(g)
    }

    React.useLayoutEffect(() => {
        const prev = before.current
        before.current = null
        if (!prev || motion !== "on") return
        let fresh = 0
        Object.keys(cards.current).forEach((id) => {
            const el = cards.current[id]
            if (!el || typeof el.animate !== "function") return
            const a = el.getBoundingClientRect()
            const b = prev[id]
            if (b) {
                const dx = b.left - a.left
                const dy = b.top - a.top
                if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return
                el.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 560, easing: EASE })
            } else {
                el.animate([{ transform: "translateY(16px) scale(.98)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 460, delay: 60 + fresh * 40, easing: EASE, fill: "backwards" })
                fresh++
            }
        })
    }, [grp])

    const goServicesMethod = servicesUrl + "#methode"

    return (
        <section ref={root} className="ma2" data-motion={motion} lang={lang} style={style} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <header className="ma2-hero">
                <div className="ma2-wrap">
                    <div className="ma2-htop">
                        <LangToggle lang={lang} label={t.langLabel} onChange={chooseLang} />
                    </div>
                    <div className="ma2-hrow">
                        <h1 className="ma2-h1">
                            <span className="l"><span>{t.h1a}</span></span>{" "}
                            <span className="l"><span>{t.h1b}</span></span>
                        </h1>
                        <div className="ma2-hside">
                            <p className="ma2-lead">{t.lead}</p>
                            <div className="ma2-acts">
                                <a className="ma2-b ma2-b1" href={contactUrl}>{t.start}<Icon className="ma2-mv" d={ICON.arrow} /></a>
                                <a className="ma2-b ma2-b2" href={realisationsUrl}>{t.work}</a>
                            </div>
                            <p className="ma2-fact">{t.fact(showroomCity)}</p>
                        </div>
                    </div>
                    <div className="ma2-hp">
                        <img src={IMG.hero} alt={t.heroAlt} loading="eager" decoding="async" />
                    </div>
                </div>
            </header>

            <section className="ma2-ch" aria-labelledby={uid + "-ch"}>
                <div className="ma2-wrap">
                    <div className="ma2-head">
                        <h2 id={uid + "-ch"} className="ma2-h2">{t.cTitle}</h2>
                        <p className="ma2-lead2">{t.cLead}</p>
                    </div>
                    <div className="ma2-chg">
                        <div className="ma2-stick" aria-hidden="true">
                            {IMG.chapters.map((src, i) => (
                                <img key={src} src={src} alt="" data-on={i <= chap} loading="lazy" decoding="async" />
                            ))}
                            <div className="ma2-prog">
                                {IMG.chapters.map((src, i) => (
                                    <span key={src} data-on={i <= chap} />
                                ))}
                            </div>
                        </div>
                        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
                            {t.chapters.map(([title, text, alt], i) => (
                                <li key={i} className="ma2-c" data-i={i} data-on={i === chap}>
                                    <div className="ma2-cimg"><img src={IMG.chapters[i]} alt={alt} loading="lazy" decoding="async" /></div>
                                    <small>{t.stepOf(i + 1, t.chapters.length)}</small>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <ul className="ma2-clist">
                        {t.cList.map((x) => (
                            <li key={x}><Icon d={ICON.check} />{x}</li>
                        ))}
                    </ul>
                    <a className="ma2-u" href={goServicesMethod}>{t.cLink}<Icon d={ICON.arrow} size={16} /></a>
                </div>
            </section>

            <section className="ma2-v" aria-labelledby={uid + "-v"}>
                <div className="ma2-wrap">
                    <div className="ma2-head">
                        <h2 id={uid + "-v"} className="ma2-h2">{t.vTitle}</h2>
                        <p className="ma2-lead2">{t.vLead}</p>
                    </div>
                    <ul className="ma2-vg">
                        {t.values.map(([title, text, alt], i) => (
                            <li key={i} className="ma2-vc">
                                <div className="ph"><img src={IMG.values[i]} alt={alt} loading="lazy" decoding="async" /></div>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="ma2-t" aria-labelledby={uid + "-t"}>
                <div className="ma2-wrap">
                    <div className="ma2-t-in">
                        <div className="ma2-head">
                            <h2 id={uid + "-t"} className="ma2-h2">{t.tTitle}</h2>
                            <p className="ma2-lead2">{t.tLead}</p>
                        </div>
                        <div className="ma2-chips" role="group" aria-label={t.tFilter}>
                            {(["all"] as (Group | "all")[]).concat(GROUPS).map((g) => (
                                <button key={g} type="button" className="ma2-chip" aria-pressed={grp === g} onClick={() => pickGroup(g)}>
                                    {g === "all" ? t.all : t.groups[g]}
                                    <small>{g === "all" ? TEAM.length : TEAM.filter((m) => m.g === g).length}</small>
                                </button>
                            ))}
                        </div>
                        <ul className="ma2-tg" aria-live="polite">
                            {members.map((m) => (
                                <li
                                    key={m.n}
                                    className="ma2-m"
                                    ref={(el) => {
                                        cards.current[m.n] = el
                                    }}
                                >
                                    <div className="ph">
                                        {m.photo ? <img src={m.photo} alt={m.n} loading="lazy" decoding="async" /> : <span className="ma2-mono" aria-hidden="true">{initials(m.n)}</span>}
                                    </div>
                                    <h3>{m.n}</h3>
                                    <p className="ma2-role">{m[lang][0]}</p>
                                    <p className="ma2-desc">{m[lang][1]}</p>
                                    {m.li ? (
                                        <a className="ma2-u" href={m.li} target="_blank" rel="noopener" aria-label={t.liLabel(m.n)}>{t.li}<Icon d={ICON.out} size={14} /></a>
                                    ) : null}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="ma2-close" aria-labelledby={uid + "-c"}>
                <div className="ma2-wrap">
                    <div className="ma2-close-in">
                        <h2 id={uid + "-c"}>{t.ctaTitle}</h2>
                        <div>
                            <p>{t.ctaLead}</p>
                            <div className="ma2-acts">
                                <a className="ma2-b ma2-bl" href={wa(t.waMsg)} target="_blank" rel="noopener">{t.ctaWa}</a>
                                <a className="ma2-b ma2-bg" href={contactUrl}>{t.ctaStart}</a>
                            </div>
                            <a className="ma2-u" href={realisationsUrl}>{t.ctaWork}</a>
                        </div>
                    </div>
                    <dl className="ma2-facts" aria-label={t.factsAria}>
                        <div><dt>{t.fShowroom}</dt><dd>{showroomCity}</dd></div>
                        <div><dt>{t.fDelayL}</dt><dd>{t.fDelay(delayWeeks)}</dd></div>
                        <div><dt>{t.fProjects(projects)}</dt><dd>{t.fYears(years)}</dd></div>
                        <div><dt>{t.fGuaranteeL}</dt><dd>{t.fGuarantee}</dd></div>
                    </dl>
                    <div className="ma2-meta">
                        <p>{t.brandsL} : <b>{brands}</b></p>
                        <p>{t.group}</p>
                    </div>
                </div>
            </section>
        </section>
    )
}

addPropertyControls(MosaAboutStudio, {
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
