import * as React from "react"
import { createPortal, flushSync } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Cat = "cuisine" | "dressing" | "mobilier"
type Mat = "bois" | "pierre" | "metal" | "laque"
type PText = { title: string; materials: string; desc: string; challenge?: string; answer?: string; specs: [string, string][]; surface: string; duration: string }
type Project = { id: string; cat: Cat; mats: Mat[]; city: string; place: string; year: string; photos: string[]; fr: PText; en: PText }

const U = (id: string, w = 1600) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w

const PROJECTS: Project[] = [
    {
        id: "dar-bouazza", mats: ["bois", "pierre"], cat: "cuisine", city: "Casablanca", place: "Dar Bouazza", year: "2025",
        photos: [U("1622372738946-62e02505feb3"), U("1663811397261-916af74a9363"), U("1720694035658-220bc2d2a3d1")],
        fr: {
            title: "Résidence Dar Bouazza", materials: "Noyer d’Amérique rainuré & quartzite Taj Mahal", surface: "54 m²", duration: "6 semaines",
            challenge: "Ouvrir une cuisine de réception sur un salon face à l’océan, tout en cachant complètement la zone technique et l’arrière-cuisine.",
            answer: "Façades continues en noyer d’Amérique rainuré, portes escamotables grand format et îlot monolithique en quartzite Taj Mahal.",
            desc: "Une cuisine de réception ouverte sur un salon face à l’océan. La zone technique et l’arrière-cuisine disparaissent derrière des façades continues en noyer rainuré.",
            specs: [["Façades", "Noyer d’Amérique rainuré"], ["Îlot", "Quartzite Taj Mahal monolithique"], ["Portes", "Escamotables grand format"]],
        },
        en: {
            title: "Dar Bouazza Residence", materials: "Fluted American walnut & Taj Mahal quartzite", surface: "54 m²", duration: "6 weeks",
            challenge: "Open a reception kitchen onto an ocean-facing living room while fully hiding the technical area and the back kitchen.",
            answer: "Continuous fluted American walnut fronts, large pocket doors and a monolithic Taj Mahal quartzite island.",
            desc: "A reception kitchen opening onto an ocean-facing living room. The technical area and back kitchen disappear behind continuous fluted walnut fronts.",
            specs: [["Fronts", "Fluted American walnut"], ["Island", "Monolithic Taj Mahal quartzite"], ["Doors", "Large-format pocket doors"]],
        },
    },
    {
        id: "villa-anfa", mats: ["bois", "pierre"], cat: "cuisine", city: "Casablanca", place: "Anfa Supérieur", year: "2025",
        photos: [U("1560562125-ab512e4d9d29"), U("1772567732969-c1506edf80a0"), U("1617873228868-f64a54e91a01")],
        fr: {
            title: "Villa Anfa", materials: "Noyer Canaletto & marbre Calacatta Gold", surface: "48 m²", duration: "7 semaines",
            desc: "Une cuisine de réception ouverte sur le jardin. L’îlot monolithique en Calacatta Gold répond aux armoires en noyer d’Amérique, veinées à l’horizontale.",
            specs: [["Plan de travail", "Calacatta Gold 20 mm, veinage miroir"], ["Façades", "Placage noyer Canaletto, fil horizontal"], ["Mécanismes", "Blum Legrabox, ouverture Tip-On"], ["Électroménager", "Gaggenau série 400 intégré"]],
        },
        en: {
            title: "Villa Anfa", materials: "Canaletto walnut & Calacatta Gold marble", surface: "48 m²", duration: "7 weeks",
            desc: "A reception kitchen opening onto the garden. The monolithic Calacatta Gold island answers the American walnut cabinetry and its horizontal grain.",
            specs: [["Worktop", "20 mm book-matched Calacatta Gold"], ["Fronts", "Canaletto walnut veneer, horizontal grain"], ["Mechanisms", "Blum Legrabox with Tip-On"], ["Appliances", "Fully integrated Gaggenau 400 series"]],
        },
    },
    {
        id: "master-palm", mats: ["metal"], cat: "dressing", city: "Marrakech", place: "La Palmeraie", year: "2025",
        photos: [U("1708397016786-8916880649b8"), U("1738229115082-b5647ffb3503"), U("1714386450251-54d9276d10dd")],
        fr: {
            title: "Dressing Master Palm", materials: "Verre fumé, laiton brossé & cuir surpiqué", surface: "36 m²", duration: "5 semaines",
            desc: "Un dressing pensé comme une suite d’hôtel : penderies rétroéclairées sous verre teinté, îlot central pour la maroquinerie et tiroirs gainés de cuir pleine fleur.",
            specs: [["Structures", "Aluminium anodisé champagne & laiton"], ["Portes", "Verre trempé fumé 8 mm"], ["Éclairage", "LED 2700 K encastrées"], ["Garnissage", "Cuir pleine fleur, tannage végétal"]],
        },
        en: {
            title: "Master Palm Wardrobe", materials: "Smoked glass, brushed brass & stitched leather", surface: "36 m²", duration: "5 weeks",
            desc: "A wardrobe designed like a hotel suite: backlit hanging rails behind tinted glass, a central island for leather goods and full-grain leather-lined drawers.",
            specs: [["Frame", "Champagne anodised aluminium & brass"], ["Doors", "8 mm smoked tempered glass"], ["Lighting", "Recessed 2700 K LED"], ["Lining", "Full-grain vegetable-tanned leather"]],
        },
    },
    {
        id: "souissi", mats: ["bois"], cat: "mobilier", city: "Rabat", place: "Souissi", year: "2024",
        photos: [U("1701422052139-e72ee5e67249"), U("1738168259543-d0c58e2b91ed"), U("1781032392300-ed3bdf78ef4c")],
        fr: {
            title: "Bibliothèque & salon Souissi", materials: "Chêne teinté olive & cannelures", surface: "28 m linéaires", duration: "4 semaines",
            desc: "L’agencement d’une pièce de réception : niches rythmées par un éclairage indirect, portes secrètes affleurantes et traitement acoustique soigné.",
            specs: [["Matière", "Chêne européen teinté olive, brossé"], ["Portes", "Charnières invisibles, ouverture 180°"], ["Acoustique", "Panneaux arrière perforés absorbants"]],
        },
        en: {
            title: "Souissi library & lounge", materials: "Olive-stained oak & fluting", surface: "28 linear m", duration: "4 weeks",
            desc: "A reception room fitted out: niches paced by indirect lighting, flush hidden doors and careful acoustic treatment.",
            specs: [["Material", "Brushed olive-stained European oak"], ["Doors", "Invisible 180° hinges"], ["Acoustics", "Perforated absorbent back panels"]],
        },
    },
    {
        id: "racine", mats: ["laque", "pierre"], cat: "cuisine", city: "Casablanca", place: "Racine", year: "2024",
        photos: [U("1600684388091-627109f3cd60"), U("1720694025145-6f05b62fa334"), U("1781249144237-1946dd3e0389")],
        fr: {
            title: "Penthouse Racine", materials: "Laque mate terre cuite & granit noir", surface: "32 m²", duration: "6 semaines",
            desc: "Une palette ton sur ton inspirée de l’architecture marocaine : façades sans poignées à gorges biseautées, électroménager encastré et plan en granit brossé.",
            specs: [["Façades", "Laque extra-mate anti-traces"], ["Plan", "Granit noir Zimbabwe, fini cuir"], ["Poignées", "Gorges biseautées dans la masse"]],
        },
        en: {
            title: "Racine Penthouse", materials: "Terracotta matt lacquer & black granite", surface: "32 m²", duration: "6 weeks",
            desc: "A tone-on-tone palette inspired by Moroccan architecture: handleless fronts with bevelled grooves, built-in appliances and a brushed granite worktop.",
            specs: [["Fronts", "Fingerprint-resistant extra-matt lacquer"], ["Worktop", "Leather-finish Zimbabwe black granite"], ["Handles", "Bevelled grooves cut into the front"]],
        },
    },
    {
        id: "cap-spartel", mats: ["bois", "pierre"], cat: "cuisine", city: "Tanger", place: "Cap Spartel", year: "2024",
        photos: [U("1628797285815-453c1d0d21e3"), U("1609347744403-2306e8a9ae27"), U("1628797279405-8cd6ffdbeb6c")],
        fr: {
            title: "Villa Cap Spartel", materials: "Chêne massif & travertin Navona", surface: "55 m²", duration: "8 semaines",
            desc: "Une cuisine de bord de mer aux tonalités douces et organiques, conçue pour résister aux embruns tout en gardant le toucher soyeux du bois naturel.",
            specs: [["Essence", "Chêne massif naturel huilé à la main"], ["Pierre", "Travertin Navona d’Italie, bouché résine mate"], ["Protection", "Vernis hydrofuge marin respirant"]],
        },
        en: {
            title: "Villa Cap Spartel", materials: "Solid oak & Navona travertine", surface: "55 m²", duration: "8 weeks",
            desc: "A seaside kitchen in soft, organic tones, built to withstand sea spray while keeping the silky feel of natural wood.",
            specs: [["Wood", "Hand-oiled natural solid oak"], ["Stone", "Italian Navona travertine, matt resin-filled"], ["Finish", "Breathable marine water-repellent varnish"]],
        },
    },
    {
        id: "gauthier", mats: ["bois", "metal"], cat: "dressing", city: "Casablanca", place: "Gauthier", year: "2025",
        photos: [U("1751806524616-47dd4fabd68d"), U("1649361811423-a55616f7ab11"), U("1672137233327-37b0c1049e77")],
        fr: {
            title: "Dressing Signature Gauthier", materials: "Chêne cendré & éclairage intégré", surface: "40 m²", duration: "6 semaines",
            desc: "Un agencement linéaire toute hauteur avec étagères biseautées, profilés laiton et îlot à bijoux en cuir surpiqué.",
            specs: [["Bois", "Placage chêne de fil teinté cendré"], ["Tiroirs", "Fonds garnis de suédine beige"], ["Hauteur", "Sur mesure, 3,20 m sous plafond"]],
        },
        en: {
            title: "Gauthier Signature Wardrobe", materials: "Ash-stained oak & integrated lighting", surface: "40 m²", duration: "6 weeks",
            desc: "A full-height linear layout with bevelled shelves, brass profiles and a stitched-leather jewellery island.",
            specs: [["Wood", "Ash-stained quarter-cut oak veneer"], ["Drawers", "Beige suede-lined bases"], ["Height", "Made to measure, 3.20 m to ceiling"]],
        },
    },
]

const CATS: Cat[] = ["cuisine", "dressing", "mobilier"]
const MATS: Mat[] = ["bois", "pierre", "metal", "laque"]
const MAT_COLOR: Record<Mat, string> = { bois: "#8A6240", pierre: "#DCD6CA", metal: "#B39060", laque: "#A65A3E" }
const CITIES = ["Casablanca", "Rabat", "Marrakech", "Tanger"]
const PATTERN = [7, 5, 5, 7]
const EASE = "cubic-bezier(.23,1,.32,1)"
const cityName = (c: string, l: Lang) => (l === "en" && c === "Tanger" ? "Tangier" : c)
const sized = (u: string, w: number) => u.replace(/w=\d+/, "w=" + w)
const joinList = (xs: string[], l: Lang) => (xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + (l === "fr" ? " et " : " and ") + xs[xs.length - 1])

const T = {
    fr: {
        aria: "Réalisations Mosa Cucina",
        langLabel: "Langue",
        lead: (n: number, c: string) => "Cuisines, dressings et mobilier dessinés avec nos clients, puis réalisés à la main chez eux. " + n + " projets à " + c + ".",
        seeAll: "Voir les projets",
        start: "Démarrer un projet",
        heroList: "Projets",
        idxTitle: "Chaque projet raconte une pièce.",
        idxLead: "Filtrez par type, matière ou ville, puis ouvrez un projet pour voir ses photos, ses matières et ses détails d’exécution.",
        typeL: "Type",
        matL: "Matière",
        cityL: "Ville",
        all: "Tous",
        allCities: "Toutes les villes",
        cats: { cuisine: "Cuisines", dressing: "Dressings", mobilier: "Mobilier" } as Record<Cat, string>,
        cat1: { cuisine: "Cuisine", dressing: "Dressing", mobilier: "Mobilier" } as Record<Cat, string>,
        mats: { bois: "Bois", pierre: "Pierre", metal: "Laiton & verre", laque: "Laque" } as Record<Mat, string>,
        count: (n: number) => n + (n > 1 ? " projets" : " projet"),
        clear: "Effacer les filtres",
        empty: "Aucun projet ne réunit ces critères.",
        see: "Voir le projet",
        fav: "Ajouter à mes favoris",
        faved: "Dans mes favoris",
        favSeeAll: (n: number) => "Voir mes favoris (" + n + ")",
        where: (c: string, place: string, city: string) => c + " à " + place + ", " + city,
        surface: "Surface",
        duration: "Réalisation",
        year: "Année",
        challenge: "Le défi",
        answer: "Notre réponse",
        materials: "Matières",
        specs: "Détails d’exécution",
        studio: "Dessiner ma cuisine en 3D",
        waBtn: "En parler sur WhatsApp",
        close: "Fermer le projet",
        prevPhoto: "Photo précédente",
        nextPhoto: "Photo suivante",
        photoOf: (a: number, b: number) => "photo " + a + " sur " + b,
        prevProj: "Projet précédent",
        nextProj: "Projet suivant",
        waProject: (s: string) => "Bonjour Mosa Cucina, j’ai vu le projet « " + s + " » et je souhaite un projet similaire.",
        waGeneral: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
        ctaTitle: "Votre projet pourrait être le prochain.",
        ctaLead: "Racontez-nous votre pièce : un conseiller vous répond en français ou en darija.",
        ctaWa: "Écrire sur WhatsApp",
        ctaStart: "Démarrer un projet",
        ctaSvc: "Voir nos services",
    },
    en: {
        aria: "Mosa Cucina projects",
        langLabel: "Language",
        lead: (n: number, c: string) => "Kitchens, wardrobes and furniture designed with our clients, then made by hand in their homes. " + n + " projects in " + c + ".",
        seeAll: "See the projects",
        start: "Start a project",
        heroList: "Projects",
        idxTitle: "Every project tells the story of a room.",
        idxLead: "Filter by type, material or city, then open a project to see its photos, materials and build details.",
        typeL: "Type",
        matL: "Material",
        cityL: "City",
        all: "All",
        allCities: "All cities",
        cats: { cuisine: "Kitchens", dressing: "Wardrobes", mobilier: "Furniture" } as Record<Cat, string>,
        cat1: { cuisine: "Kitchen", dressing: "Wardrobe", mobilier: "Furniture" } as Record<Cat, string>,
        mats: { bois: "Wood", pierre: "Stone", metal: "Brass & glass", laque: "Lacquer" } as Record<Mat, string>,
        count: (n: number) => n + (n > 1 ? " projects" : " project"),
        clear: "Clear filters",
        empty: "No project matches these filters.",
        see: "View project",
        fav: "Add to favourites",
        faved: "In my favourites",
        favSeeAll: (n: number) => "See my favourites (" + n + ")",
        where: (c: string, place: string, city: string) => c + " in " + place + ", " + city,
        surface: "Area",
        duration: "Lead time",
        year: "Year",
        challenge: "The challenge",
        answer: "Our answer",
        materials: "Materials",
        specs: "Build details",
        studio: "Design my kitchen in 3D",
        waBtn: "Talk about it on WhatsApp",
        close: "Close the project",
        prevPhoto: "Previous photo",
        nextPhoto: "Next photo",
        photoOf: (a: number, b: number) => "photo " + a + " of " + b,
        prevProj: "Previous project",
        nextProj: "Next project",
        waProject: (s: string) => "Hello Mosa Cucina, I saw the “" + s + "” project and I’d like something similar.",
        waGeneral: "Hello Mosa Cucina, I’d like to talk about a project.",
        ctaTitle: "Your project could be the next one.",
        ctaLead: "Tell us about your room: an advisor replies in French or Darija.",
        ctaWa: "Message on WhatsApp",
        ctaStart: "Start a project",
        ctaSvc: "See our services",
    },
}

const ICON = {
    arrow: "M5 12h14M13 6l6 6-6 6",
    down: "M12 5v14M6 13l6 6 6-6",
    chev: "M6 9l6 6 6-6",
    out: "M7 17L17 7M9 7h8v8",
    close: "M6 6l12 12M18 6L6 18",
    left: "M15 6l-6 6 6 6",
    right: "M9 6l6 6-6 6",
    heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
}

type Item = { k: "cat" | "mat"; v: string; lay: string; seed: number }
const ITEMS: Item[] = [
    { k: "cat", v: "cuisine", lay: "ring", seed: 0 },
    { k: "cat", v: "dressing", lay: "roll", seed: 0 },
    { k: "cat", v: "mobilier", lay: "grid", seed: 0 },
    { k: "mat", v: "bois", lay: "field", seed: 11 },
    { k: "mat", v: "pierre", lay: "field", seed: 37 },
    { k: "mat", v: "metal", lay: "fan", seed: 0 },
    { k: "mat", v: "laque", lay: "field", seed: 73 },
]
const CARDS: { p: Project; i: number; src: string }[] = []
PROJECTS.forEach((p, i) => p.photos.forEach((src) => CARDS.push({ p, i, src })))
const P1 = 1
const P2 = 1.8
const P3 = 2.7
const P4 = 3.3
const CS = 0.65
const U_STAGE = P4 + CS * ITEMS.length
const rnd = (n: number) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
    return x - Math.floor(x)
}
const FI = Math.max(0, PROJECTS.findIndex((p) => !!(p.fr.challenge && p.fr.answer)))
const ZI = (() => {
    const k = PROJECTS.findIndex((p, i) => i !== FI && p.mats.indexOf("pierre") >= 0)
    return k < 0 ? (FI === 0 ? 1 : 0) : k
})()
const ZOOMS = [
    { s: 1, o: "50% 50%" },
    { s: 1.9, o: "64% 60%" },
    { s: 3.1, o: "38% 72%" },
]
const FAN = [1, 4, 7, 10, 13]
const FLOATS = [
    { c: 2, l: "4%", t: "9%", d: 220, r: -5 },
    { c: 8, l: "13%", t: "63%", d: 140, r: 4 },
    { c: 14, l: "81%", t: "7%", d: 180, r: 6 },
    { c: 17, l: "73%", t: "60%", d: 260, r: -3 },
]
const YEARS = PROJECTS.map((p) => parseInt(p.year, 10)).filter((y) => y > 0)
const Y0 = Math.min.apply(null, YEARS)
const Y1 = Math.max.apply(null, YEARS)
const paren = (s: string): React.ReactNode => {
    const m = s.trim().match(/^(.*?)(\S+?)([.!?]?)$/)
    if (!m) return s
    return (
        <>
            {m[1]}
            <span className="mr3-par">{"(" + m[2] + ")"}</span>
            {m[3]}
        </>
    )
}

const M = {
    fr: {
        since: "Réalisations ",
        facts: (a: number, b: number) => a + " photos, " + b + " projets",
        loading: "Chargement des photos",
        wallT: "Commencez par le résultat.",
        wallP: "Cuisines, dressings et bibliothèques réalisés à la main chez nos clients, de Tanger à Marrakech.",
        browse: "Parcourir par pièce ou par matière",
        catHint: "Choisissez un mot pour filtrer les projets.",
        ban1: "Pas de catalogue.",
        ban2: "Chaque pièce est",
        ban3: "sur mesure",
        caseT: "Un projet, de près",
        steps: ["Le défi", "Notre réponse", "Matières et exécution"],
        zoomT: "Zoom sur le détail",
        zoomP: "Les joints, les veines de la pierre, le fil du bois : regardez de près.",
        zoomPills: ["Vue d’ensemble", "Détail", "Matière"],
        zoomL: "Niveau de zoom",
        startT: "Trois façons de commencer",
        start: [
            { h: "Écrivez-nous", p: "Une photo de votre pièce suffit pour commencer. Réponse en français ou en darija.", b: "Écrire sur WhatsApp" },
            { h: "Demandez un devis", p: "Un conseiller prend les mesures chez vous, puis vous envoie un devis détaillé.", b: "Démarrer un projet" },
            { h: "Composez en 3D", p: "Dessinez votre cuisine dans le Studio 3D, puis envoyez-nous le plan.", b: "Ouvrir le Studio 3D" },
        ],
        finA: "Votre intérieur sera",
        finB: "le prochain",
        finStudio: "Ouvrir le Studio 3D",
    },
    en: {
        since: "Projects ",
        facts: (a: number, b: number) => a + " photos, " + b + " projects",
        loading: "Loading the photos",
        wallT: "Start with the finished room.",
        wallP: "Kitchens, wardrobes and libraries made by hand in our clients’ homes, from Tangier to Marrakech.",
        browse: "Browse by room or material",
        catHint: "Pick a word to filter the projects.",
        ban1: "No catalogue.",
        ban2: "Every piece is",
        ban3: "made to measure",
        caseT: "One project, up close",
        steps: ["The challenge", "Our answer", "Materials and build"],
        zoomT: "Zoom into the detail",
        zoomP: "The joints, the veins of the stone, the grain of the wood: look closely.",
        zoomPills: ["Overview", "Detail", "Material"],
        zoomL: "Zoom level",
        startT: "Three ways to start",
        start: [
            { h: "Write to us", p: "A photo of your room is enough to begin. We reply in French or Darija.", b: "Message on WhatsApp" },
            { h: "Ask for a quote", p: "An advisor takes the measurements in your home, then sends you a detailed quote.", b: "Start a project" },
            { h: "Plan it in 3D", p: "Draw your kitchen in the 3D Studio, then send us the plan.", b: "Open the 3D Studio" },
        ],
        finA: "Your interior will be",
        finB: "the next one",
        finStudio: "Open the 3D Studio",
    },
}

const css = [
    '.mr2,.mr2-ov{--stone:#EFEDE6;--mist:#E3DFD4;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--io:cubic-bezier(.32,.72,0,1);--nav:76px;font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;color:var(--ink)}',
    '.mr2{position:relative;width:100%;container:mr2/inline-size;background:var(--stone);overflow-x:clip}',
    '.mr2 *,.mr2-ov *{box-sizing:border-box}',
    '.mr2 ::selection,.mr2-ov ::selection{background:var(--sage);color:var(--ink)}',
    '.mr2 img,.mr2-ov img{display:block;width:100%;height:100%;object-fit:cover}',
    ':where(.mr2,.mr2-ov) :where(h1,h2,h3){margin:0;font-weight:500;letter-spacing:-.03em;text-wrap:balance}',
    ':where(.mr2,.mr2-ov) p{margin:0;text-wrap:pretty}',
    ':where(.mr2,.mr2-ov) ul{list-style:none;margin:0;padding:0}',
    '.mr2 :focus-visible,.mr2-ov :focus-visible{outline:2px solid var(--olive);outline-offset:3px}',
    '.mr2-hero :focus-visible,.mr2-cta :focus-visible{outline-color:var(--stone)}',
    '.mr2-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',

    '.mr2-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border:0;border-radius:4px;font:500 15.5px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap;transition:background-color .18s var(--e),color .18s var(--e),box-shadow .18s var(--e),transform .14s var(--e)}',
    '.mr2-b:active{transform:scale(.97)}',
    '.mr2-b svg{flex:0 0 auto;transition:transform .22s var(--e)}',
    '.mr2-b1{background:var(--olive);color:var(--stone)}',
    '.mr2-b2{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(28,36,23,.28)}',
    '.mr2-bl{background:var(--stone);color:var(--ink)}',
    '.mr2-bg{background:transparent;color:var(--stone);box-shadow:inset 0 0 0 1px rgba(239,237,230,.5)}',
    '.mr2-b2[aria-pressed=true]{color:var(--olive);box-shadow:inset 0 0 0 1px var(--olive)}',
    '.mr2-b2 svg{transition:fill .2s var(--e),transform .4s cubic-bezier(.34,1.56,.64,1)}',
    '.mr2-b2[aria-pressed=true] svg{transform:scale(1.12)}',
    '@media (hover:hover){.mr2-b1:hover{background:var(--ink)}.mr2-b2:hover{box-shadow:inset 0 0 0 1px var(--ink)}.mr2-bl:hover{background:#fff}.mr2-bg:hover{background:rgba(239,237,230,.12);box-shadow:inset 0 0 0 1px var(--stone)}.mr2-b:hover .mr2-mv{transform:translateX(3px)}.mr2-bl:hover .mr2-dn{transform:translateY(2px)}}',
    '.mr2-u{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:inherit;font-size:15px;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px;text-decoration-color:currentColor;transition:text-underline-offset .2s var(--e)}',
    '@media (hover:hover){.mr2-u:hover{text-underline-offset:9px}}',

    '.mr2-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:rgba(20,26,16,.38);box-shadow:inset 0 0 0 1px rgba(239,237,230,.22)}',
    '.mr2-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:rgba(239,237,230,.82);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .18s var(--e),color .18s var(--e),transform .14s var(--e)}',
    '.mr2-lang button[aria-pressed=true]{background:var(--stone);color:var(--ink)}',
    '.mr2-lang button:active{transform:scale(.95)}',

    '.mr2-hero{position:relative;display:flex;min-height:max(620px,calc(100svh - var(--nav)));color:var(--stone);background:#1F2719;overflow:hidden;isolation:isolate}',
    '.mr2-media{position:absolute;inset:0;z-index:-2}',
    '.mr2-media img{position:absolute;inset:0;opacity:0;transform:scale(1.04);transition:opacity .8s var(--e),transform 1.6s var(--e)}',
    '.mr2-media img[data-on=true]{opacity:1;transform:none}',
    '.mr2-shade{position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(20,26,16,.45) 0%,rgba(20,26,16,0) 18%),linear-gradient(0deg,rgba(20,26,16,.9) 0%,rgba(20,26,16,.62) 30%,rgba(20,26,16,.18) 62%,rgba(20,26,16,0) 80%),linear-gradient(90deg,rgba(20,26,16,.4) 0%,rgba(20,26,16,0) 55%)}',
    '.mr2-hero-in{display:flex;flex-direction:column;justify-content:space-between;gap:48px;padding-top:24px;padding-bottom:48px}',
    '.mr2-hero-top{display:flex;justify-content:flex-end}',
    '.mr2-hero-bot{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:64px;align-items:end}',
    '.mr2-h1{font-size:clamp(46px,6.4cqi,96px);line-height:.98;letter-spacing:-.04em}',
    '.mr2-h1 .l{display:block;overflow:hidden;padding-bottom:.07em;margin-bottom:-.07em}',
    '.mr2-h1 .l>span{display:block}',
    '.mr2-lead{max-width:48ch;margin-top:30px;font-size:17px;line-height:1.55;color:rgba(239,237,230,.88)}',
    '.mr2-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}',
    '.mr2-list{border-bottom:1px solid rgba(239,237,230,.2)}',
    '.mr2-list button{display:flex;align-items:center;gap:16px;width:100%;min-height:48px;padding:10px 0;border:0;border-top:1px solid rgba(239,237,230,.2);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;opacity:.58;transition:opacity .2s var(--e)}',
    '.mr2-list button[data-on=true]{opacity:1}',
    '.mr2-list b{flex:1;min-width:0;font-weight:500;font-size:16px;letter-spacing:-.01em}',
    '.mr2-list span{font-size:13.5px;color:rgba(239,237,230,.78)}',
    '.mr2-list svg{opacity:0;transform:translateX(-6px);transition:opacity .2s var(--e),transform .2s var(--e)}',
    '.mr2-list button[data-on=true] svg{opacity:1;transform:none}',

    '@keyframes mr2-reveal{from{clip-path:inset(8% 6% 14% 6% round 10px)}to{clip-path:inset(0 round 0)}}',
    '@keyframes mr2-rise{from{transform:translateY(106%)}to{transform:none}}',
    '@keyframes mr2-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
    '@keyframes mr2-fade{from{opacity:0}}',
    '@keyframes mr2-out{to{opacity:0}}',
    '.mr2[data-motion=on] .mr2-media{animation:mr2-reveal 1.35s cubic-bezier(.16,1,.3,1) both}',
    '.mr2[data-motion=on] .mr2-h1 .l>span{animation:mr2-rise 1s cubic-bezier(.16,1,.3,1) .15s both}',
    '.mr2[data-motion=on] .mr2-h1 .l+.l>span{animation-delay:.24s}',
    '.mr2[data-motion=on] .mr2-lead,.mr2[data-motion=on] .mr2-acts,.mr2[data-motion=on] .mr2-hero-top{animation:mr2-in .8s var(--e) .5s both}',
    '.mr2[data-motion=on] .mr2-list li{animation:mr2-in .6s var(--e) both;animation-delay:calc(.6s + var(--i) * 45ms)}',

    '.mr2-idx{padding:120px 0 128px;scroll-margin-top:var(--nav)}',
    '.mr2-ihead{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;align-items:end;margin-bottom:48px}',
    '.mr2-h2{font-size:clamp(36px,4cqi,60px);line-height:1.02}',
    '.mr2-ilead{max-width:46ch;justify-self:end;font-size:16.5px;line-height:1.6;color:var(--muted)}',
    '.mr2-bar{position:sticky;top:var(--nav);z-index:6;background:var(--stone);border-top:1px solid var(--line);border-bottom:1px solid var(--line);transition:box-shadow .25s var(--e)}',
    '.mr2-bar[data-stuck=true]{box-shadow:0 12px 24px -20px rgba(28,36,23,.4)}',
    '.mr2-bar-in{display:flex;align-items:center;gap:28px;min-height:68px;padding-top:12px;padding-bottom:12px}',
    '.mr2-fg{display:flex;align-items:center;gap:4px;flex:0 0 auto}',
    '.mr2-fl{margin-right:8px;font-size:13.5px;color:var(--muted);white-space:nowrap}',
    '.mr2-chip{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 13px;border:0;border-radius:999px;background:transparent;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;white-space:nowrap;transition:background-color .18s var(--e),color .18s var(--e),box-shadow .18s var(--e),opacity .18s var(--e),transform .14s var(--e)}',
    '.mr2-chip small{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums;transition:color .18s var(--e)}',
    '.mr2-chip[aria-pressed=true]{background:var(--ink);color:var(--stone);box-shadow:inset 0 0 0 1px var(--ink)}',
    '.mr2-chip[aria-pressed=true] small{color:rgba(239,237,230,.72)}',
    '.mr2-chip:disabled{opacity:.38;cursor:default}',
    '.mr2-chip:active:not(:disabled){transform:scale(.96)}',
    '@media (hover:hover){.mr2-chip[aria-pressed=false]:not(:disabled):hover{box-shadow:inset 0 0 0 1px rgba(28,36,23,.5)}}',
    '.mr2-dot{display:inline-block;flex:0 0 auto;width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(28,36,23,.2)}',
    '.mr2-chip[aria-pressed=true] .mr2-dot{box-shadow:0 0 0 1.5px rgba(239,237,230,.85)}',
    '.mr2-city{display:inline-flex;align-items:center;flex:0 0 auto}',
    '.mr2-sel{position:relative;display:inline-flex;align-items:center}',
    '.mr2-sel select{appearance:none;-webkit-appearance:none;height:40px;padding:0 38px 0 14px;border:0;border-radius:999px;background:transparent;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:box-shadow .18s var(--e)}',
    '.mr2-sel select[data-on=true]{box-shadow:inset 0 0 0 1.5px var(--ink)}',
    '@media (hover:hover){.mr2-sel select:hover{box-shadow:inset 0 0 0 1px rgba(28,36,23,.5)}}',
    '.mr2-sel svg{position:absolute;right:13px;pointer-events:none}',
    '.mr2-count{margin-left:auto;font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.mr2-clear{flex:0 0 auto;min-height:40px;padding:0;border:0;background:none;color:var(--ink);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:underline;text-underline-offset:5px;cursor:pointer;white-space:nowrap}',

    '.mr2-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:56px;padding-top:40px}',
    '.mr2-card{position:relative;grid-column:span 6;display:flex;flex-direction:column;gap:18px;min-width:0}',
    '.mr2-card[data-span="7"]{grid-column:span 7}',
    '.mr2-card[data-span="5"]{grid-column:span 5}',
    '.mr2-card[data-span="12"]{grid-column:1/-1}',
    '.mr2-fig{position:relative;height:clamp(300px,40cqi,600px);border-radius:4px;overflow:hidden;background:var(--mist)}',
    '.mr2-card[data-span="12"] .mr2-fig{height:clamp(320px,46cqi,680px)}',
    '.mr2-fig img{transition:transform .8s var(--e)}',
    '.mr2-see{position:absolute;left:16px;bottom:16px;display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:999px;background:var(--stone);color:var(--ink);font-size:14px;font-weight:500;opacity:0;transform:translateY(6px);transition:opacity .22s var(--e),transform .22s var(--e);pointer-events:none}',
    '@media (hover:hover){.mr2-card:hover .mr2-fig img{transform:scale(1.03)}.mr2-card:hover .mr2-see{opacity:1;transform:none}}',
    '.mr2-card:focus-within .mr2-see{opacity:1;transform:none}',
    '.mr2-meta{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;align-items:baseline}',
    '.mr2-meta h3{font-size:21px;line-height:1.2;letter-spacing:-.015em}',
    '.mr2-open{padding:0;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer}',
    '.mr2-open::after{content:"";position:absolute;inset:0;z-index:1;border-radius:6px}',
    '.mr2-open:focus-visible{outline:none}',
    '.mr2-open:focus-visible::after{outline:2px solid var(--olive);outline-offset:6px}',
    '.mr2-year{font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums}',
    '.mr2-where{grid-column:1/-1;font-size:15px;color:var(--muted)}',
    '.mr2-sw{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:6px}',
    '.mr2-sw li{display:inline-flex;align-items:center;gap:8px;font-size:13.5px}',
    '.mr2-heart{position:absolute;top:14px;right:14px;z-index:2;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:rgba(239,237,230,.94);color:var(--ink);cursor:pointer;transition:transform .14s var(--e),background-color .18s var(--e),color .18s var(--e)}',
    '.mr2-heart svg{transition:fill .2s var(--e),transform .4s cubic-bezier(.34,1.56,.64,1)}',
    '.mr2-heart[aria-pressed=true]{color:var(--olive)}',
    '.mr2-heart[aria-pressed=true] svg{transform:scale(1.12)}',
    '.mr2-heart:active{transform:scale(.9)}',
    '@media (hover:hover){.mr2-heart:hover{background:#fff}}',
    '.mr2-empty{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:72px 0 32px;font-size:19px}',

    '.mr2-cta{background:var(--olive);color:var(--stone)}',
    '.mr2-cta-in{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:64px;align-items:end;padding-top:128px;padding-bottom:128px}',
    '.mr2-cta h2{font-size:clamp(38px,4.6cqi,68px);line-height:1}',
    '.mr2-cta p{max-width:42ch;font-size:17px;line-height:1.55;color:rgba(239,237,230,.88)}',
    '.mr2-cta .mr2-acts{margin-top:28px}',
    '.mr2-cta .mr2-u{margin-top:16px}',

    '.mr2-ov{position:fixed;inset:0;z-index:1000;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(400px,1fr);background:var(--stone);overscroll-behavior:contain}',
    '.mr2-ov[data-enter=fade]{animation:mr2-fade .3s var(--e) both}',
    '.mr2-ov[data-closing=true]{animation:mr2-out .24s var(--e) both}',
    '.mr2-gal{position:relative;display:flex;flex-direction:column;gap:12px;height:100dvh;padding:16px 0 16px 16px}',
    '.mr2-stage{position:relative;flex:1;min-height:0;border-radius:6px;overflow:hidden;background:#1F2719;touch-action:pan-y}',
    '.mr2-stage img{position:absolute;inset:0;opacity:0;transition:opacity .45s var(--e)}',
    '.mr2-stage img[data-on=true]{opacity:1}',
    '.mr2-snav{position:absolute;left:16px;right:16px;bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;pointer-events:none}',
    '.mr2-snav>*{pointer-events:auto}',
    '.mr2-pill{display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:999px;background:rgba(239,237,230,.94);font-size:13.5px;font-variant-numeric:tabular-nums}',
    '.mr2-arrows{display:flex;gap:8px}',
    '.mr2-ib{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgba(239,237,230,.94);color:var(--ink);cursor:pointer;transition:background-color .18s var(--e),transform .14s var(--e)}',
    '.mr2-ib:active{transform:scale(.92)}',
    '@media (hover:hover){.mr2-ib:hover{background:#fff}}',
    '.mr2-thumbs{display:flex;gap:8px}',
    '.mr2-thumbs button{width:92px;height:64px;padding:0;border:0;border-radius:4px;overflow:hidden;cursor:pointer;opacity:.5;outline:2px solid transparent;outline-offset:2px;transition:opacity .2s var(--e),outline-color .2s var(--e)}',
    '.mr2-thumbs button[aria-current=true]{opacity:1;outline-color:var(--ink)}',
    '@media (hover:hover){.mr2-thumbs button:hover{opacity:.85}}',
    '.mr2-panel{display:flex;flex-direction:column;height:100dvh;overflow-y:auto;overscroll-behavior:contain;padding:76px 48px 36px}',
    '.mr2-ov[data-anim=on] .mr2-panel>*{animation:mr2-in .5s var(--e) .14s both}',
    '.mr2-ov h2{font-size:clamp(34px,3.2vw,50px);line-height:1.02}',
    '.mr2-loc{margin-top:12px;font-size:16px;color:var(--muted)}',
    '.mr2-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:28px 0 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '.mr2-facts div{padding:16px 0}',
    '.mr2-facts div+div{padding-left:16px;border-left:1px solid var(--line)}',
    '.mr2-facts dt{font-size:13px;color:var(--muted)}',
    '.mr2-facts dd{margin:6px 0 0;font-size:19px;font-variant-numeric:tabular-nums}',
    '.mr2-text{display:grid;gap:20px;margin-top:28px}',
    '.mr2-text h3,.mr2-sub{font-size:15px;font-weight:600;letter-spacing:0}',
    '.mr2-text p{margin-top:6px;font-size:16px;line-height:1.62;color:#343A2D}',
    '.mr2-sub{margin-top:32px}',
    '.mr2-mtxt{margin-top:10px;font-size:15px;line-height:1.55;color:var(--muted)}',
    '.mr2-ov .mr2-sw{margin-top:12px}',
    '.mr2-specs{display:grid;grid-template-columns:auto minmax(0,1fr);margin:12px 0 0}',
    '.mr2-specs dt,.mr2-specs dd{padding:12px 0;border-top:1px solid var(--line);font-size:14.5px;line-height:1.45}',
    '.mr2-specs dt{padding-right:24px;color:var(--muted)}',
    '.mr2-specs dd{margin:0}',
    '.mr2-do{display:flex;flex-wrap:wrap;gap:10px;margin-top:32px}',
    '.mr2-pn{display:flex;justify-content:space-between;gap:16px;margin-top:auto;padding-top:40px}',
    '.mr2-pn button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0;border:0;background:none;color:var(--ink);font:500 15px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer}',
    '.mr2-pn svg{transition:transform .2s var(--e)}',
    '@media (hover:hover){.mr2-pn button:first-child:hover svg{transform:translateX(-3px)}.mr2-pn button:last-child:hover svg{transform:translateX(3px)}}',
    '.mr2-x{position:fixed;top:16px;right:16px;z-index:3;box-shadow:inset 0 0 0 1px var(--line)}',

    'html.mr2-vt::view-transition-old(root){animation:none}',
    'html.mr2-vt::view-transition-new(root){animation:mr2-fade .34s cubic-bezier(.23,1,.32,1) both}',
    'html.mr2-vt::view-transition-group(mr2-photo){animation-duration:.6s;animation-timing-function:cubic-bezier(.32,.72,0,1)}',
    'html.mr2-vt::view-transition-old(mr2-photo),html.mr2-vt::view-transition-new(mr2-photo){height:100%;object-fit:cover;overflow:clip;animation-duration:.6s;animation-timing-function:cubic-bezier(.32,.72,0,1)}',

    '@container mr2 (max-width:1339px){.mr2-bar-in{gap:22px;overflow-x:auto;scrollbar-width:none}.mr2-bar-in::-webkit-scrollbar{display:none}.mr2-bar-in::after{content:"";flex:0 0 1px}.mr2-count{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}',
    '@container mr2 (max-width:1099px){.mr2-hero-bot{grid-template-columns:minmax(0,1fr)}.mr2-list{display:none}.mr2-wrap{padding-left:32px;padding-right:32px}}',
    '@container mr2 (max-width:899px){.mr2-card[data-span]{grid-column:span 6}.mr2-card[data-span="12"]{grid-column:1/-1}.mr2-fig{height:clamp(280px,52cqi,480px)}.mr2-ihead{grid-template-columns:minmax(0,1fr);gap:16px}.mr2-ilead{justify-self:start}.mr2-cta-in{grid-template-columns:minmax(0,1fr);gap:28px}}',
    '@container mr2 (max-width:809px){.mr2-wrap{padding-left:20px;padding-right:20px}.mr2-hero{min-height:max(560px,calc(100svh - 64px))}.mr2-hero-in{padding-top:16px;padding-bottom:28px}.mr2-acts .mr2-b{flex:1 1 100%}.mr2-idx{padding:72px 0 80px;scroll-margin-top:64px}.mr2-ihead{margin-bottom:28px}.mr2-bar{top:64px}.mr2-bar-in{gap:18px;min-height:60px;padding-top:10px;padding-bottom:10px}.mr2-grid{row-gap:44px;padding-top:28px}.mr2-card[data-span]{grid-column:1/-1}.mr2-fig,.mr2-card[data-span="12"] .mr2-fig{height:auto;aspect-ratio:4/5}.mr2-meta h3{font-size:20px}.mr2-cta-in{padding-top:80px;padding-bottom:88px}}',
    '@media (max-width:999px){.mr2-ov{display:block;overflow-y:auto}.mr2-gal{height:auto;padding:12px}.mr2-stage{flex:none;width:100%;aspect-ratio:4/5;max-height:72svh}.mr2-thumbs{display:none}.mr2-panel{height:auto;overflow:visible;padding:28px 20px 40px}.mr2-ov h2{font-size:36px}.mr2-x{top:20px;right:20px}.mr2-do .mr2-b{flex:1 1 100%}}',
    '@media (prefers-reduced-motion:reduce){.mr2 *,.mr2-ov,.mr2-ov *{transition-duration:.01ms !important;animation:none !important}}',
    '.mr3-par{font-weight:300;color:var(--olive)}',
    '.mr3-note{margin:0;font-size:14px;font-weight:500;line-height:1.4;color:var(--muted)}',
    '.mr3-h2{margin:0;font-size:clamp(38px,4.4cqi,72px);line-height:.98;letter-spacing:-.045em;font-weight:500}',
    '.mr3-st{--nv:var(--nav);position:relative;height:calc((var(--U) + 1) * (100svh - var(--nv)))}',
    '.mr3-stick{position:sticky;top:var(--nv);height:calc(100svh - var(--nv));overflow:hidden;perspective:1500px;perspective-origin:50% 45%}',
    '.mr3-cards{position:absolute;inset:0;transform-style:preserve-3d;pointer-events:none}',
    '.mr3-c{position:absolute;left:50%;top:50%;width:var(--cw,160px);height:var(--ch,200px);margin:calc(var(--ch,200px) / -2) 0 0 calc(var(--cw,160px) / -2);border-radius:10px;overflow:hidden;background:var(--mist);box-shadow:0 18px 40px -26px rgba(28,36,23,.5);will-change:transform,opacity}',
    '.mr2[data-motion=on] .mr3-c{opacity:0}',
    '.mr3-ov{position:absolute;inset:0;display:flex;pointer-events:none}',
    '.mr3-ov a,.mr3-ov button{pointer-events:auto}',
    '.mr2[data-motion=on] .mr3-wall,.mr2[data-motion=on] .mr3-cat{opacity:0;visibility:hidden}',
    '.mr3-hin{display:grid;grid-template-rows:auto minmax(0,1fr) auto;row-gap:16px;height:100%;padding-top:24px;padding-bottom:32px}',
    '.mr3-htop{display:flex;justify-content:space-between;align-items:center;gap:16px}',
    '.mr3-h1{display:flex;flex-direction:column;justify-content:space-between;margin:0;padding:2svh 0;font-size:clamp(48px,7.6cqi,132px);line-height:.92;letter-spacing:-.055em;font-weight:500;color:var(--ink)}',
    '.mr3-h1 .mr3-r{text-align:right}',
    '.mr3-hbot{display:flex;justify-content:space-between;align-items:flex-end;gap:32px}',
    '.mr3-lead{margin:0;max-width:38ch;font-size:16px;line-height:1.55;color:var(--muted)}',
    '.mr3-hbot .mr2-acts{margin-top:20px}',
    '.mr3-load{margin:0;text-align:right;font-size:14px;font-weight:500;line-height:1.4;color:var(--muted);font-variant-numeric:tabular-nums}',
    '.mr3-load b{display:inline-block;font-size:clamp(40px,4cqi,64px);font-weight:500;letter-spacing:-.04em;line-height:1;color:var(--ink)}',
    '.mr3-load[data-done=true] .mr3-pct,.mr2[data-motion=off] .mr3-pct{display:none}',
    '.mr2[data-motion=on] .mr3-load:not([data-done=true]) .mr3-facts{display:none}',
    '.mr3-facts{font-size:clamp(18px,1.5cqi,22px);color:var(--ink);letter-spacing:-.01em}',
    '.mr3-win{display:flex;align-items:center;justify-content:flex-end;height:100%}',
    '.mr3-wtx{width:min(440px,36%)}',
    '.mr3-wtx p{margin:18px 0 28px;font-size:17px;line-height:1.55;color:var(--muted)}',
    '.mr3-catin{display:flex;flex-direction:column;justify-content:center;height:100%}',
    '.mr3-lw{position:relative;padding-left:clamp(44px,4.2cqi,68px)}',
    '.mr3-arr{position:absolute;left:0;top:0;display:flex;color:var(--olive);transition:transform .45s var(--io)}',
    '.mr3-arr svg{width:clamp(28px,3cqi,46px);height:auto}',
    '.mr3-cl{list-style:none;margin:14px 0 18px;padding:0;transition:transform .45s var(--io)}',
    '.mr3-cl button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:flex-start;gap:6px;font-size:clamp(34px,4.3cqi,70px);line-height:1.04;letter-spacing:-.045em;font-weight:500;color:rgba(28,36,23,.2);transition:color .35s var(--e)}',
    '.mr3-cl li[data-on=true] button{color:var(--ink)}',
    '@media (hover:hover){.mr3-cl button:hover{color:rgba(28,36,23,.55)}.mr3-cl li[data-on=true] button:hover{color:var(--olive)}}',
    '.mr3-cl sup{font-size:14px;letter-spacing:0;font-weight:500;margin-top:.45em;color:var(--olive);font-variant-numeric:tabular-nums}',
    '.mr3-cl button:focus-visible,.mr3-steps button:focus-visible,.mr3-pills button:focus-visible{outline:2px solid var(--olive);outline-offset:4px;border-radius:6px}',
    '.mr3-chint{margin:0;font-size:14px;color:var(--muted)}',
    '.mr3-ban{--q:.5;position:relative;overflow:hidden;padding:clamp(120px,15cqi,210px) 0}',
    '.mr3-bt{margin:0;font-size:clamp(44px,7cqi,116px);line-height:.95;letter-spacing:-.05em;font-weight:500;white-space:nowrap}',
    '.mr3-bt>span{display:block;will-change:transform;transition:transform .7s cubic-bezier(.23,1,.32,1)}',
    '.mr3-bt .a{padding-left:40px;transform:translateX(calc((.5 - var(--q)) * 36cqi + 3cqi))}',
    '.mr3-bt .b{padding-right:40px;text-align:right;transform:translateX(calc((var(--q) - .5) * 36cqi - 3cqi))}',
    '.mr3-fan{--sp:clamp(0,calc((var(--q) - .25) * 2.4),1);position:absolute;left:50%;top:50%;width:0;height:0;z-index:1;pointer-events:none}',
    '.mr3-fan img{position:absolute;left:0;top:0;width:clamp(120px,13cqi,210px);height:auto;aspect-ratio:4/5;border-radius:12px;box-shadow:0 24px 50px -28px rgba(28,36,23,.6);transform:translate(-50%,-50%) translateX(calc(var(--k) * var(--sp) * 8.5cqi)) translateY(calc(var(--k) * var(--k) * var(--sp) * 1.1cqi)) rotate(calc(var(--k) * var(--sp) * 8deg));transition:transform .7s cubic-bezier(.23,1,.32,1)}',
    '.mr3-case{--nv:var(--nav);position:relative;height:calc(4 * (100svh - var(--nv)))}',
    '.mr3-cstick{position:sticky;top:var(--nv);height:calc(100svh - var(--nv));display:flex;align-items:center}',
    '.mr3-cin{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:56px;align-items:center}',
    '.mr3-cimg{position:relative;height:min(72svh,660px);border-radius:16px;overflow:hidden;background:var(--mist)}',
    '.mr3-cimg img{position:absolute;inset:0;opacity:0;transform:scale(1.06);transition:opacity .6s var(--e),transform 1.2s var(--e)}',
    '.mr3-cimg img[data-on=true]{opacity:1;transform:none}',
    '.mr3-case .mr3-h2{margin-top:10px}',
    '.mr3-where{margin:12px 0 0;font-size:15px;color:var(--muted)}',
    '.mr3-steps{list-style:none;margin:28px 0 0;padding:0;border-top:1px solid var(--line)}',
    '.mr3-steps>li{position:relative;border-bottom:1px solid var(--line)}',
    '.mr3-steps button{all:unset;box-sizing:border-box;display:flex;align-items:baseline;gap:16px;width:100%;min-height:44px;padding:18px 0;cursor:pointer;font-size:clamp(20px,1.7cqi,26px);font-weight:500;letter-spacing:-.02em;color:rgba(28,36,23,.38);transition:color .3s var(--e)}',
    '.mr3-steps>li[data-on=true] button{color:var(--ink)}',
    '.mr3-steps button small{font-size:13px;font-weight:500;letter-spacing:0;font-variant-numeric:tabular-nums;color:var(--olive)}',
    '.mr3-sb{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s var(--io)}',
    '.mr3-steps>li[data-on=true] .mr3-sb{grid-template-rows:1fr}',
    '.mr3-sb>div{overflow:hidden;padding-left:36px}',
    '.mr3-sb p{margin:0 0 18px;max-width:46ch;font-size:16px;line-height:1.6;color:var(--muted)}',
    '.mr3-specs{margin:0 0 20px;display:grid;gap:6px;font-size:14.5px}',
    '.mr3-specs div{display:flex;gap:12px}',
    '.mr3-specs dt{min-width:84px;color:var(--olive);font-weight:500}',
    '.mr3-specs dd{margin:0;color:var(--muted)}',
    '.mr3-bar{position:absolute;left:0;bottom:-1px;width:100%;height:2px;background:var(--olive);transform-origin:0 50%;transform:scaleX(var(--f,0))}',
    '.mr3-cbtn{margin-top:28px}',
    '.mr3-zoom{--nv:var(--nav);position:relative;height:calc(2.4 * (100svh - var(--nv)))}',
    '.mr3-zstick{position:sticky;top:var(--nv);height:calc(100svh - var(--nv));overflow:hidden}',
    '.mr3-zframe{position:absolute;inset:0;overflow:hidden;background:var(--ink);clip-path:inset(10% 16% round 20px)}',
    '.mr3-zframe img{transition:transform 1.2s var(--io),transform-origin 1.2s var(--io)}',
    '.mr3-zframe::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,36,23,0) 40%,rgba(28,36,23,.72));pointer-events:none}',
    '.mr3-zui{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;gap:32px;padding-bottom:40px;color:var(--stone);opacity:var(--zo,1);transition:opacity .3s var(--e)}',
    '.mr3-zui p{margin:14px 0 0;max-width:44ch;font-size:16px;line-height:1.55;color:rgba(239,237,230,.86)}',
    '.mr3-pills{display:flex;gap:6px;padding:6px;border-radius:999px;background:rgba(239,237,230,.16);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}',
    '.mr3-pills button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;height:44px;padding:0 20px;border-radius:999px;font-size:15px;font-weight:500;white-space:nowrap;color:var(--stone);transition:background-color .25s var(--e),color .25s var(--e)}',
    '.mr3-pills button[aria-pressed=true]{background:var(--stone);color:var(--ink)}',
    '@media (hover:hover){.mr3-pills button[aria-pressed=false]:hover{background:rgba(239,237,230,.14)}}',
    '.mr2-fig{border-radius:14px}',
    '.mr3-start{padding:clamp(96px,10cqi,150px) 0}',
    '.mr3-sg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:48px}',
    '.mr3-sc{display:flex;flex-direction:column;justify-content:space-between;gap:48px;min-height:clamp(320px,26cqi,400px);padding:32px;border-radius:16px;background:var(--mist);transition:transform .3s var(--e),box-shadow .3s var(--e)}',
    '.mr3-sc[data-k=wa]{background:var(--olive);color:var(--stone)}',
    '.mr3-sc[data-k=studio]{background:transparent;box-shadow:inset 0 0 0 1px rgba(28,36,23,.3)}',
    '.mr3-sc h3{margin:0;font-size:clamp(28px,2.6cqi,40px);line-height:1.02;letter-spacing:-.03em;font-weight:500}',
    '.mr3-sc p{margin:14px 0 0;max-width:34ch;font-size:16px;line-height:1.55;color:var(--muted)}',
    '.mr3-sc[data-k=wa] p{color:rgba(239,237,230,.84)}',
    '.mr3-sc .mr2-b{align-self:flex-start}',
    '@media (hover:hover){.mr3-sc:hover{transform:translateY(-2px)}.mr3-sc[data-k=studio]:hover{box-shadow:inset 0 0 0 1px var(--ink)}}',
    '.mr3-fin{--q:.5;position:relative;overflow:hidden;display:flex;align-items:center;min-height:calc(100svh - var(--nav));padding:120px 0;background:var(--mist)}',
    '.mr3-fin-in{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center}',
    '.mr3-fin h2{margin:0;font-size:clamp(46px,7.2cqi,120px);line-height:.95;letter-spacing:-.05em;font-weight:500}',
    '.mr3-fin h2>span{display:block}',
    '.mr3-fin .mr2-acts{margin-top:40px;justify-content:center}',
    '.mr3-fin .mr3-fl{position:absolute;width:clamp(110px,12cqi,200px);height:auto;aspect-ratio:4/5;border-radius:12px;box-shadow:0 24px 50px -28px rgba(28,36,23,.55);transform:translateY(calc((var(--q) - .5) * var(--d) * -1px)) rotate(var(--r));transition:transform .7s cubic-bezier(.23,1,.32,1)}',
    '.mr2[data-motion=off] .mr3-st{height:auto}',
    '.mr2[data-motion=off] .mr3-stick{position:relative;top:0;height:auto;overflow:visible;display:flex;flex-direction:column}',
    '.mr2[data-motion=off] .mr3-ov{position:relative;inset:auto}',
    '.mr2[data-motion=off] .mr3-hero{height:calc(100svh - var(--nav));min-height:560px}',
    '.mr2[data-motion=off] .mr3-wall{display:none}',
    '.mr2[data-motion=off] .mr3-cards{position:relative;inset:auto;order:1;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:12px;width:100%;max-width:1440px;margin:0 auto;padding:0 40px}',
    '.mr2[data-motion=off] .mr3-c{position:relative;left:auto;top:auto;width:auto;height:auto;margin:0;aspect-ratio:4/5}',
    '.mr2[data-motion=off] .mr3-cat{order:2;padding:96px 0}',
    '.mr2[data-motion=off] .mr3-cl button{color:var(--ink)}',
    '.mr2[data-motion=off] .mr3-arr{display:none}',
    '.mr2[data-motion=off] .mr3-lw{padding-left:0}',
    '.mr2[data-motion=off] .mr3-case,.mr2[data-motion=off] .mr3-zoom{height:auto}',
    '.mr2[data-motion=off] .mr3-cstick{position:relative;top:0;height:auto;padding:96px 0}',
    '.mr2[data-motion=off] .mr3-zstick{position:relative;top:0}',
    '.mr2[data-motion=off] .mr3-sb{grid-template-rows:1fr}',
    '.mr2[data-motion=off] .mr3-steps button{color:var(--ink)}',
    '.mr2[data-motion=off] .mr3-zframe{clip-path:none}',
    '@container mr2 (max-width:1099px){.mr3-cin{gap:36px}.mr3-wtx{width:min(400px,42%)}.mr3-sc{padding:26px}}',
    '@container mr2 (max-width:809px){.mr3-st,.mr3-case,.mr3-zoom{--nv:64px}.mr3-hin{padding-top:16px;padding-bottom:24px}.mr3-h1{font-size:clamp(44px,13cqi,64px)}.mr3-hbot{flex-direction:column;align-items:stretch;gap:20px}.mr3-load{text-align:left}.mr3-lead{font-size:15.5px}.mr3-win{align-items:flex-end;justify-content:flex-start;padding-bottom:28px}.mr3-wtx{width:100%}.mr3-wtx p{margin:12px 0 18px;font-size:15.5px}.mr3-catin{justify-content:flex-start;padding-top:18px;overflow:hidden}.mr3-lw{padding-left:0}.mr3-arr{display:none}.mr3-cl{display:flex;gap:24px;white-space:nowrap;margin:10px 0 8px}.mr3-cl button{font-size:36px}.mr3-cin{grid-template-columns:minmax(0,1fr);gap:16px}.mr3-cimg{height:30svh}.mr3-case .mr3-h2{font-size:32px}.mr3-steps{margin-top:14px}.mr3-steps button{padding:11px 0;font-size:18px}.mr3-sb>div{padding-left:0}.mr3-sb p{font-size:15px;margin-bottom:12px}.mr3-specs{display:none}.mr3-cbtn{margin-top:14px;width:100%}.mr3-zframe{clip-path:inset(6% 5% round 16px)}.mr3-zui{flex-direction:column;align-items:stretch;gap:18px;padding-bottom:24px}.mr3-pills{justify-content:space-between}.mr3-pills button{flex:1;justify-content:center;padding:0 10px;font-size:14px}.mr3-bt{white-space:normal;font-size:44px}.mr3-bt .a,.mr3-bt .b{padding-left:20px;padding-right:20px;text-align:left;transform:translateX(calc((var(--q) - .5) * 14cqi))}.mr3-bt .b{transform:translateX(calc((.5 - var(--q)) * 14cqi))}.mr3-fan{top:auto;bottom:90px}.mr3-fan img{width:96px}.mr3-ban{padding:80px 0 230px}.mr3-sg{grid-template-columns:minmax(0,1fr);margin-top:32px}.mr3-sc{min-height:0;gap:28px;padding:24px}.mr3-fin .mr3-fl{width:86px}.mr3-fin .mr3-fl:nth-of-type(2),.mr3-fin .mr3-fl:nth-of-type(4){display:none}.mr3-fin h2{font-size:44px}.mr2[data-motion=off] .mr3-cards{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:0 20px}.mr2[data-motion=off] .mr3-c:nth-child(n+10){display:none}.mr2[data-motion=off] .mr3-cl{flex-wrap:wrap;white-space:normal;gap:4px 20px}}',
].join("")

function Icon(props: { d: string; size?: number; fill?: boolean; className?: string }) {
    const s = props.size || 18
    return (
        <svg className={props.className} width={s} height={s} viewBox="0 0 24 24" aria-hidden="true" fill={props.fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d={props.d} />
        </svg>
    )
}

function LangToggle(props: { lang: Lang; label: string; onChange: (l: Lang) => void }) {
    return (
        <div className="mr2-lang" role="group" aria-label={props.label}>
            <button type="button" lang="fr" aria-pressed={props.lang === "fr"} onClick={() => props.onChange("fr")}>FR</button>
            <button type="button" lang="en" aria-pressed={props.lang === "en"} onClick={() => props.onChange("en")}>EN</button>
        </div>
    )
}

interface Props {
    defaultLang?: Lang
    heroHeadline?: string
    heroHeadline2?: string
    heroHeadlineEn?: string
    heroHeadline2En?: string
    whatsappUrl?: string
    contactUrl?: string
    servicesUrl?: string
    studioUrl?: string
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — Réalisations (motion). A scroll story: a ring of project photos opens into a
 * wall, then rearranges for each room and material; a pinned case study, a zoom on the detail,
 * the full project index with its filters, and three ways to start a project.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaRealisationsMotion(props: Props) {
    const {
        defaultLang = "fr",
        heroHeadline = "Des intérieurs",
        heroHeadline2 = "qui ont pris vie.",
        heroHeadlineEn = "Interiors",
        heroHeadline2En = "brought to life.",
        whatsappUrl = "https://wa.me/212662585897",
        contactUrl = "/mosa-website/contact",
        servicesUrl = "/mosa-website/services",
        studioUrl = "/mosa-website/configurateur",
        style,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const ovRef = React.useRef<HTMLDivElement>(null)
    const sentinel = React.useRef<HTMLDivElement>(null)
    const lastFocus = React.useRef<HTMLElement | null>(null)
    const cards = React.useRef<Record<string, HTMLElement | null>>({})
    const before = React.useRef<Record<string, DOMRect> | null>(null)
    const touchX = React.useRef<number | null>(null)
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [cat, setCat] = React.useState<Cat | "all">("all")
    const [mat, setMat] = React.useState<Mat | "all">("all")
    const [city, setCity] = React.useState<string>("all")
    const [hero, setHero] = React.useState(0)
    const [open, setOpen] = React.useState<number | null>(null)
    const [enter, setEnter] = React.useState<"vt" | "fade">("fade")
    const [closing, setClosing] = React.useState(false)
    const [photo, setPhoto] = React.useState(0)
    const [stuck, setStuck] = React.useState(false)
    const [favs, setFavs] = React.useState<string[]>([])
    const stRef = React.useRef<HTMLDivElement>(null)
    const stickRef = React.useRef<HTMLDivElement>(null)
    const cardEls = React.useRef<(HTMLDivElement | null)[]>([])
    const heroOv = React.useRef<HTMLElement>(null)
    const wallOv = React.useRef<HTMLElement>(null)
    const catOv = React.useRef<HTMLElement>(null)
    const catList = React.useRef<HTMLUListElement>(null)
    const catArrow = React.useRef<HTMLSpanElement>(null)
    const loadRef = React.useRef<HTMLParagraphElement>(null)
    const counterRef = React.useRef<HTMLElement>(null)
    const caseRef = React.useRef<HTMLElement>(null)
    const caseBars = React.useRef<(HTMLElement | null)[]>([])
    const zoomRef = React.useRef<HTMLElement>(null)
    const zFrame = React.useRef<HTMLDivElement>(null)
    const banRef = React.useRef<HTMLElement>(null)
    const finRef = React.useRef<HTMLElement>(null)
    const [cStep, setCStep] = React.useState(0)
    const [zoom, setZoom] = React.useState(0)
    const m = M[lang]

    const inItem = (p: Project, n: number) => {
        const it = ITEMS[n]
        return it.k === "cat" ? p.cat === it.v : p.mats.indexOf(it.v as Mat) >= 0
    }
    const countItem = (n: number) => PROJECTS.filter((p) => inItem(p, n)).length

    const goFilter = (n: number) => {
        const it = ITEMS[n]
        setCat(it.k === "cat" ? (it.v as Cat) : "all")
        setMat(it.k === "mat" ? (it.v as Mat) : "all")
        setCity("all")
        const el = root.current ? root.current.querySelector<HTMLElement>("#projets") : null
        if (el) el.scrollIntoView({ behavior: motion === "on" ? "smooth" : "auto", block: "start" })
    }

    const goStep = (n: number) => {
        const cs = caseRef.current
        const sk = cs ? (cs.firstElementChild as HTMLElement | null) : null
        if (!cs || !sk || motion !== "on") {
            setCStep(n)
            return
        }
        const nav = parseFloat(getComputedStyle(sk).top) || 0
        const y = window.scrollY + cs.getBoundingClientRect().top - nav + (n + 0.25) * sk.clientHeight
        window.scrollTo({ top: y, behavior: "smooth" })
    }

    // Scroll scenes: one loop measures the pinned scenes and moves the photo cards between layouts.
    // No scroll-jacking: the page scrolls natively, the cards only ease toward the scroll position.
    React.useEffect(() => {
        if (motion !== "on") return
        const st = stRef.current
        const stick = stickRef.current
        if (!st || !stick) return
        const N = CARDS.length
        const TAU = Math.PI * 2
        const DEG = 180 / Math.PI
        const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
        const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
        const mix = (A: number[], B: number[], k: number) => A.map((v, n) => v + (B[n] - v) * k)
        const fade = (u: number, a: number, b: number, c: number, d: number) => (u <= a || u >= d ? 0 : u < b ? (u - a) / (b - a) : u <= c ? 1 : 1 - (u - c) / (d - c))
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
        let raf = 0
        let W = 1, H = 1, nav = 76, phone = false, cw = 140, ch = 178
        let uS = -1, px = 0, pxS = 0, disp = 0, last = -1, lastStep = -1, done = false
        const t0 = performance.now()

        const size = () => {
            W = stick.clientWidth || 1
            H = stick.clientHeight || 1
            nav = parseFloat(getComputedStyle(stick).top) || 0
            phone = W < 810
            cw = phone ? Math.max(76, W * 0.22) : clamp(W * 0.115, 118, 200)
            ch = cw * 1.27
            stick.style.setProperty("--cw", cw.toFixed(1) + "px")
            stick.style.setProperty("--ch", ch.toFixed(1) + "px")
        }
        const ring = (j: number, rot: number, cx: number, cy: number, R: number, tilt: number) => {
            let a = rot + (j / N) * TAU
            a = Math.atan2(Math.sin(a), Math.cos(a))
            const c = Math.cos(a)
            return [cx + R * Math.sin(a), cy + c * tilt, R * c - R, 0, a * DEG, 0, 1, 0.22 + 0.78 * Math.pow((c + 1) / 2, 1.6)]
        }
        const wall = (j: number, drift: number) => {
            const cols = phone ? 4 : 6
            const rows = Math.ceil(N / cols)
            const c = j % cols
            const r = Math.floor(j / cols)
            const gx = (c - (cols - 1) / 2) * cw * 1.1
            const gy = (r - (rows - 1) / 2) * ch * 1.08
            const th = (phone ? 16 : 30) / DEG
            const cx = phone ? 0 : -W * 0.2
            const cy = (phone ? -H * 0.16 : 0) - drift
            return [cx + gx * Math.cos(th), cy + gy, -gx * Math.sin(th) - (phone ? 260 : 120), 6, th * DEG, -3, 1, 1]
        }
        const lay = (k: number, j: number, u: number) => {
            const cx = phone ? 0 : W * 0.19
            const cy = phone ? H * 0.1 : 0
            const it = ITEMS[k]
            let L: number[]
            if (it.lay === "ring") L = ring(j, u * 1.1, cx, cy, phone ? W * 0.34 : W * 0.19, ch * 0.3)
            else if (it.lay === "roll") {
                let b = (j / N) * TAU + u * 1.3
                b = Math.atan2(Math.sin(b), Math.cos(b))
                const R = phone ? H * 0.28 : H * 0.4
                const c = Math.cos(b)
                L = [cx + (j % 2 ? 0.56 : -0.56) * cw, cy + R * Math.sin(b), R * c - R, -b * DEG, 0, 0, 1, 0.2 + 0.8 * Math.pow((c + 1) / 2, 1.6)]
            } else if (it.lay === "grid") {
                const cols = phone ? 5 : 7
                const rows = Math.ceil(N / cols)
                const s = phone ? 0.66 : 0.74
                const c = j % cols
                const r = Math.floor(j / cols)
                L = [cx + (c - (cols - 1) / 2) * cw * 1.08 * s, cy + (r - (rows - 1) / 2) * ch * 1.08 * s, 0, 0, 0, 0, s, 1]
            } else if (it.lay === "fan") {
                const g = (j / (N - 1) - 0.5) * (phone ? 1.3 : 1.6)
                const R = phone ? H * 0.5 : H * 0.62
                L = [cx + Math.sin(g) * R, cy - H * 0.06 + R - Math.cos(g) * R, -Math.abs(g) * 60, 0, 0, g * DEG, 0.95, 1]
            } else {
                const sd = it.seed
                const sx = phone ? W * 0.95 : W * 0.5
                L = [cx + (rnd(j + sd) - 0.5) * sx, cy + (rnd(j * 3 + sd + 1) - 0.5) * H * 0.78, -rnd(j * 5 + sd + 2) * 520, 0, (rnd(j * 11 + sd) - 0.5) * 34, (rnd(j * 7 + sd) - 0.5) * 16, 0.9, 1]
            }
            if (inItem(CARDS[j].p, k)) L[6] *= 1.06
            else {
                L[2] -= 280
                L[6] *= 0.9
                L[7] *= 0.14
            }
            return L
        }
        const ov = (el: HTMLElement | null, o: number, dy: number) => {
            if (!el) return
            el.style.opacity = o.toFixed(3)
            el.style.transform = dy ? "translate3d(0," + dy.toFixed(1) + "px,0)" : ""
            el.style.visibility = o < 0.02 ? "hidden" : "visible"
        }

        const tick = (now: number) => {
            raf = 0
            let more = false
            const vh = window.innerHeight
            const r = st.getBoundingClientRect()
            if (r.bottom > -50 && r.top < vh + 50) {
                const u = clamp((nav - r.top) / H, 0, U_STAGE)
                if (uS < 0) uS = u
                uS += (u - uS) * 0.16
                if (Math.abs(u - uS) < 0.0005) uS = u
                else more = true
                pxS += (px - pxS) * 0.08
                if (Math.abs(px - pxS) > 0.001) more = true
                const el0 = now - t0
                if (el0 < 1200 + N * 35) more = true
                const v = uS
                const rot = -0.4 + v * 1.5 + pxS * 0.3 - (1 - ease(clamp(el0 / 1800, 0, 1))) * 1.2
                const hr = (j: number) => {
                    const L = ring(j, rot, 0, phone ? H * 0.02 : H * 0.04, phone ? W * 0.6 : Math.min(W * 0.38, 600), ch * (phone ? 0.28 : 0.4))
                    const k = ease(clamp((el0 - j * 35) / 1100, 0, 1))
                    if (k >= 1) return L
                    return mix([0, H * 0.04, -520, 0, 0, (rnd(j) - 0.5) * 24, 0.6, 0], L, k)
                }
                for (let j = 0; j < N; j++) {
                    const el = cardEls.current[j]
                    if (!el) continue
                    let T: number[]
                    if (v < P1) T = hr(j)
                    else if (v < P2) T = mix(hr(j), wall(j, 0), ease((v - P1) / (P2 - P1)))
                    else if (v < P3) T = wall(j, (v - P2) * H * 0.1)
                    else if (v < P4) T = mix(wall(j, (P3 - P2) * H * 0.1), lay(0, j, v), ease((v - P3) / (P4 - P3)))
                    else {
                        const k = (v - P4) / CS
                        const i0 = clamp(Math.floor(k), 0, ITEMS.length - 1)
                        const f = k - i0
                        T = i0 < ITEMS.length - 1 && f > 0.55 ? mix(lay(i0, j, v), lay(i0 + 1, j, v), ease((f - 0.55) / 0.45)) : lay(i0, j, v)
                    }
                    el.style.transform = "translate3d(" + T[0].toFixed(1) + "px," + T[1].toFixed(1) + "px," + T[2].toFixed(1) + "px) rotateX(" + T[3].toFixed(2) + "deg) rotateY(" + T[4].toFixed(2) + "deg) rotateZ(" + T[5].toFixed(2) + "deg) scale(" + T[6].toFixed(3) + ")"
                    el.style.opacity = T[7].toFixed(3)
                }
                ov(heroOv.current, v < 0.5 ? 1 : clamp(1 - (v - 0.5) / 0.45, 0, 1), -v * 50)
                const wo = fade(v, 1.45, 1.85, 2.6, 2.95)
                ov(wallOv.current, wo, (1 - wo) * (v < 2.2 ? 24 : -24))
                ov(catOv.current, clamp((v - 3.0) / 0.3, 0, 1), 0)
                const ak = v < P4 ? 0 : clamp(Math.floor((v - P4) / CS + 0.45), 0, ITEMS.length - 1)
                if (ak !== last) {
                    last = ak
                    const list = catList.current
                    if (list) {
                        const lis = list.children
                        for (let n = 0; n < lis.length; n++) lis[n].setAttribute("data-on", String(n === ak))
                        const li = lis[ak] as HTMLElement | undefined
                        if (li && phone) list.style.transform = "translate3d(" + -li.offsetLeft + "px,0,0)"
                        else if (li) {
                            list.style.transform = ""
                            const a = catArrow.current
                            if (a) a.style.transform = "translate3d(0," + (li.offsetTop + li.offsetHeight / 2 - a.offsetHeight / 2).toFixed(1) + "px,0)"
                        }
                    }
                }
                if (!done) {
                    let n = 0
                    for (let j = 0; j < N; j++) {
                        const c = cardEls.current[j]
                        const im = c ? (c.firstElementChild as HTMLImageElement | null) : null
                        if (im && im.complete) n++
                    }
                    const target = el0 > 4500 ? 100 : (n / N) * 100
                    disp += (target - disp) * 0.1
                    if (target >= 100 && target - disp < 0.5) {
                        disp = 100
                        done = true
                        if (loadRef.current) loadRef.current.setAttribute("data-done", "true")
                    }
                    if (counterRef.current) counterRef.current.textContent = ("00" + Math.round(disp)).slice(-3)
                    if (!done) more = true
                }
            }
            const cs = caseRef.current
            if (cs) {
                const rc = cs.getBoundingClientRect()
                if (rc.bottom > 0 && rc.top < vh) {
                    const uc = clamp((nav - rc.top) / H, 0, 3)
                    const sn = Math.min(2, Math.floor(uc))
                    if (sn !== lastStep) {
                        lastStep = sn
                        setCStep(sn)
                    }
                    caseBars.current.forEach((b, n) => {
                        if (b) b.style.setProperty("--f", clamp(uc - n, 0, 1).toFixed(3))
                    })
                }
            }
            const zs = zoomRef.current
            const zf = zFrame.current
            if (zs && zf) {
                const rz = zs.getBoundingClientRect()
                if (rz.bottom > 0 && rz.top < vh) {
                    const e = ease(clamp((nav + H * 0.6 - rz.top) / H, 0, 1))
                    const ins = 1 - e
                    zf.style.clipPath = "inset(" + (ins * (phone ? 6 : 10)).toFixed(2) + "% " + (ins * (phone ? 5 : 16)).toFixed(2) + "% round " + (ins * 20).toFixed(1) + "px)"
                    zs.style.setProperty("--zo", clamp((e - 0.6) / 0.4, 0, 1).toFixed(3))
                }
            }
            const qs = [banRef.current, finRef.current]
            for (let n = 0; n < qs.length; n++) {
                const el = qs[n]
                if (!el) continue
                const rb = el.getBoundingClientRect()
                if (rb.bottom < -50 || rb.top > vh + 50) continue
                el.style.setProperty("--q", clamp((vh - rb.top) / (vh + rb.height), 0, 1).toFixed(4))
            }
            if (more) raf = requestAnimationFrame(tick)
        }
        const kick = () => {
            if (!raf) raf = requestAnimationFrame(tick)
        }
        const onMove = (e: PointerEvent) => {
            px = (e.clientX / window.innerWidth) * 2 - 1
            kick()
        }
        const onResize = () => {
            size()
            last = -1
            kick()
        }
        size()
        window.addEventListener("scroll", kick, { passive: true })
        window.addEventListener("resize", onResize)
        if (fine) window.addEventListener("pointermove", onMove, { passive: true })
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null
        if (ro) ro.observe(stick)
        kick()
        return () => {
            if (raf) cancelAnimationFrame(raf)
            window.removeEventListener("scroll", kick)
            window.removeEventListener("resize", onResize)
            window.removeEventListener("pointermove", onMove)
            if (ro) ro.disconnect()
        }
    }, [motion])

    const t = T[lang]
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = (text: string) => "https://wa.me/" + number + "?text=" + encodeURIComponent(text)

    const match = (p: Project, c: Cat | "all", m: Mat | "all", ci: string) => (c === "all" || p.cat === c) && (m === "all" || p.mats.indexOf(m) >= 0) && (ci === "all" || p.city === ci)
    const list = PROJECTS.map((p, i) => ({ p, i })).filter((x) => match(x.p, cat, mat, city))
    const spans = list.map((_, k) => (list.length % 2 === 1 && k === list.length - 1 ? 12 : PATTERN[k % 4]))
    const nCat = (c: Cat | "all") => PROJECTS.filter((p) => match(p, c, mat, city)).length
    const nMat = (m: Mat) => PROJECTS.filter((p) => match(p, cat, m, city)).length
    const nCity = (c: string) => PROJECTS.filter((p) => match(p, cat, mat, c)).length
    const cityList = CITIES.filter((c) => PROJECTS.some((p) => p.city === c))
    const filtered = cat !== "all" || mat !== "all" || city !== "all"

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
        try {
            const raw = JSON.parse(window.localStorage.getItem("mosa-favs") || "[]")
            if (Array.isArray(raw)) setFavs(raw.map((f: any) => f && f.id).filter(Boolean))
        } catch (e) {}
        if (isCanvas) return
        const m = window.location.hash.match(/^#p-([\w-]+)$/)
        const i = m ? PROJECTS.findIndex((p) => p.id === m[1]) : -1
        if (i >= 0) {
            setEnter("fade")
            setOpen(i)
        }
    }, [isCanvas])

    const toggleFav = (p: Project) => {
        try {
            let saved: any[] = JSON.parse(window.localStorage.getItem("mosa-favs") || "[]")
            if (!Array.isArray(saved)) saved = []
            if (saved.some((f) => f && f.id === p.id)) saved = saved.filter((f) => f && f.id !== p.id)
            else saved.unshift({ id: p.id, titleFr: p.fr.title, titleEn: p.en.title, place: p.place, city: p.city, cat: p.cat, year: p.year, img: sized(p.photos[0], 900), at: Date.now() })
            window.localStorage.setItem("mosa-favs", JSON.stringify(saved))
            setFavs(saved.map((f) => f.id))
        } catch (e) {}
    }

    // Sticky filter bar: a hairline shadow once it is pinned under the menu.
    React.useEffect(() => {
        const s = sentinel.current
        if (!s || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver((es) => {
            const e = es[0]
            setStuck(!e.isIntersecting && e.boundingClientRect.top < 140)
        }, { rootMargin: "-80px 0px 0px 0px" })
        io.observe(s)
        return () => io.disconnect()
    }, [])

    // Filters: remember where every card was, change the filter, then slide cards to their new place.
    const snap = () => {
        if (motion !== "on") return
        const r: Record<string, DOMRect> = {}
        Object.keys(cards.current).forEach((id) => {
            const el = cards.current[id]
            if (el) r[id] = el.getBoundingClientRect()
        })
        before.current = r
    }
    const pick = (fn: () => void) => {
        snap()
        fn()
    }
    const clearAll = () => {
        snap()
        setCat("all")
        setMat("all")
        setCity("all")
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
                const resized = Math.abs(b.width - a.width) > 2 || Math.abs(b.height - a.height) > 2
                if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && !resized) return
                el.animate([{ transform: "translate(" + dx + "px," + dy + "px)", opacity: resized ? 0.55 : 1 }, { transform: "none", opacity: 1 }], { duration: 560, easing: EASE })
            } else {
                el.animate([{ transform: "translateY(18px) scale(.98)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, delay: 80 + fresh * 40, easing: EASE, fill: "backwards" })
                fresh++
            }
        })
    }, [cat, mat, city])

    const toIndex = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const el = root.current ? root.current.querySelector<HTMLElement>("#projets") : null
        if (!el) return
        e.preventDefault()
        el.scrollIntoView({ behavior: motion === "on" ? "smooth" : "auto", block: "start" })
    }

    // Project sheet. With view transitions, the clicked photo grows into the sheet and shrinks back.
    const canVT = () => motion === "on" && typeof document !== "undefined" && typeof (document as any).startViewTransition === "function"
    const inView = (el: Element | null) => {
        if (!el) return false
        const r = el.getBoundingClientRect()
        return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight
    }

    const openProject = (i: number) => (e: React.MouseEvent<HTMLElement>) => {
        lastFocus.current = e.currentTarget
        const card = e.currentTarget.closest("[data-card]")
        const src = card ? card.querySelector<HTMLElement>(".mr2-fig img") : root.current ? root.current.querySelector<HTMLElement>('.mr2-media img[data-on="true"]') : null
        const go = (mode: "vt" | "fade") => {
            setEnter(mode)
            setPhoto(0)
            setClosing(false)
            setOpen(i)
        }
        if (!canVT() || !src || !inView(src)) {
            go("fade")
            return
        }
        const html = document.documentElement
        html.classList.add("mr2-vt")
        src.style.setProperty("view-transition-name", "mr2-photo")
        const vt = (document as any).startViewTransition(() => {
            src.style.removeProperty("view-transition-name")
            flushSync(() => go("vt"))
        })
        const end = () => html.classList.remove("mr2-vt")
        vt.finished.then(end, end)
    }

    const close = React.useCallback(() => {
        if (open === null) return
        const p = PROJECTS[open]
        const done = () => {
            setOpen(null)
            setClosing(false)
        }
        const refocus = () => {
            const f = lastFocus.current
            if (f && document.contains(f)) f.focus({ preventScroll: true })
        }
        const card = cards.current[p.id]
        const target = card ? card.querySelector<HTMLElement>(".mr2-fig img") : null
        if (canVT() && target && inView(target)) {
            const html = document.documentElement
            html.classList.add("mr2-vt")
            const vt = (document as any).startViewTransition(() => {
                flushSync(done)
                target.style.setProperty("view-transition-name", "mr2-photo")
            })
            const end = () => {
                target.style.removeProperty("view-transition-name")
                html.classList.remove("mr2-vt")
                refocus()
            }
            vt.finished.then(end, end)
            return
        }
        if (motion === "on") {
            setClosing(true)
            window.setTimeout(() => {
                done()
                refocus()
            }, 230)
        } else {
            done()
            refocus()
        }
    }, [open, motion])

    const step = (d: number) => {
        if (open === null) return
        const n = PROJECTS[open].photos.length
        setPhoto((x) => (x + d + n) % n)
    }

    const goProject = (d: number) => {
        if (open === null) return
        setPhoto(0)
        // Step through the projects the visitor is looking at: the filtered grid when the open project is in it.
        const order = list.some((x) => x.i === open) ? list.map((x) => x.i) : PROJECTS.map((_, i) => i)
        const k = order.indexOf(open)
        setOpen(order[(k + d + order.length) % order.length])
        const ov = ovRef.current
        if (ov) {
            ov.scrollTop = 0
            const panel = ov.querySelector<HTMLElement>(".mr2-panel")
            if (panel) panel.scrollTop = 0
        }
    }

    const isOpen = open !== null
    React.useLayoutEffect(() => {
        if (!isOpen) return
        const html = document.documentElement
        const gap = window.innerWidth - html.clientWidth
        const prevO = html.style.overflow
        const prevP = html.style.paddingRight
        html.style.overflow = "hidden"
        if (gap > 0) html.style.paddingRight = gap + "px"
        const t0 = window.setTimeout(() => {
            const x = ovRef.current ? ovRef.current.querySelector<HTMLElement>(".mr2-x") : null
            if (x) x.focus({ preventScroll: true })
        }, 60)
        return () => {
            window.clearTimeout(t0)
            html.style.overflow = prevO
            html.style.paddingRight = prevP
            try {
                if (/^#p-/.test(window.location.hash)) window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search)
            } catch (e) {}
        }
    }, [isOpen])

    React.useEffect(() => {
        if (open === null || isCanvas) return
        try {
            window.history.replaceState(window.history.state, "", "#p-" + PROJECTS[open].id)
        } catch (e) {}
    }, [open, isCanvas])

    React.useEffect(() => {
        if (open === null) return
        const n = PROJECTS[open].photos.length
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault()
                close()
            } else if (e.key === "ArrowRight") setPhoto((x) => (x + 1) % n)
            else if (e.key === "ArrowLeft") setPhoto((x) => (x - 1 + n) % n)
            else if (e.key === "Tab" && ovRef.current) {
                const f = Array.from(ovRef.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])"))
                if (!f.length) return
                const first = f[0]
                const last = f[f.length - 1]
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault()
                    last.focus()
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault()
                    first.focus()
                }
            }
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open, close])

    const renderSheet = (i: number) => {
        const p = PROJECTS[i]
        const x = p[lang]
        const n = p.photos.length
        const fav = favs.indexOf(p.id) >= 0
        return (
            <div
                ref={ovRef}
                className="mr2-ov"
                role="dialog"
                aria-modal="true"
                aria-labelledby="mr2-ov-t"
                lang={lang}
                data-anim={motion}
                data-enter={motion === "on" ? enter : "none"}
                data-closing={closing ? "true" : undefined}
            >
                <div className="mr2-gal">
                    <div
                        className="mr2-stage"
                        onPointerDown={(e) => {
                            touchX.current = e.clientX
                        }}
                        onPointerUp={(e) => {
                            if (touchX.current === null) return
                            const dx = e.clientX - touchX.current
                            touchX.current = null
                            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
                        }}
                    >
                        {p.photos.map((src, k) => (
                            <img
                                key={src}
                                src={sized(src, 2000)}
                                alt={k === photo ? x.title + ", " + t.photoOf(k + 1, n) : ""}
                                data-on={k === photo}
                                decoding="async"
                                style={k === photo ? ({ viewTransitionName: "mr2-photo" } as any) : undefined}
                            />
                        ))}
                        <div className="mr2-snav">
                            <span className="mr2-pill" aria-live="polite">{photo + 1 + " / " + n}</span>
                            <div className="mr2-arrows">
                                <button type="button" className="mr2-ib" aria-label={t.prevPhoto} onClick={() => step(-1)}><Icon d={ICON.left} /></button>
                                <button type="button" className="mr2-ib" aria-label={t.nextPhoto} onClick={() => step(1)}><Icon d={ICON.right} /></button>
                            </div>
                        </div>
                    </div>
                    <div className="mr2-thumbs">
                        {p.photos.map((src, k) => (
                            <button key={src} type="button" aria-label={t.photoOf(k + 1, n)} aria-current={k === photo} onClick={() => setPhoto(k)}>
                                <img src={sized(src, 240)} alt="" />
                            </button>
                        ))}
                    </div>
                </div>
                <div className="mr2-panel" key={p.id + lang}>
                    <h2 id="mr2-ov-t">{x.title}</h2>
                    <p className="mr2-loc">{t.where(t.cat1[p.cat], p.place, cityName(p.city, lang))}</p>
                    <dl className="mr2-facts">
                        <div><dt>{t.surface}</dt><dd>{x.surface}</dd></div>
                        <div><dt>{t.duration}</dt><dd>{x.duration}</dd></div>
                        <div><dt>{t.year}</dt><dd>{p.year}</dd></div>
                    </dl>
                    <div className="mr2-text">
                        {x.challenge && x.answer ? (
                            <React.Fragment>
                                <div><h3>{t.challenge}</h3><p>{x.challenge}</p></div>
                                <div><h3>{t.answer}</h3><p>{x.answer}</p></div>
                            </React.Fragment>
                        ) : (
                            <p>{x.desc}</p>
                        )}
                    </div>
                    <h3 className="mr2-sub">{t.materials}</h3>
                    <ul className="mr2-sw">
                        {p.mats.map((m) => (
                            <li key={m}><i className="mr2-dot" style={{ background: MAT_COLOR[m] }} aria-hidden="true" />{t.mats[m]}</li>
                        ))}
                    </ul>
                    <p className="mr2-mtxt">{x.materials}</p>
                    <h3 className="mr2-sub">{t.specs}</h3>
                    <dl className="mr2-specs">
                        {x.specs.map(([l, v]) => (
                            <React.Fragment key={l}><dt>{l}</dt><dd>{v}</dd></React.Fragment>
                        ))}
                    </dl>
                    <div className="mr2-do">
                        {p.cat === "cuisine" ? (
                            <a className="mr2-b mr2-b1" href={studioUrl}>{t.studio}<Icon className="mr2-mv" d={ICON.arrow} /></a>
                        ) : null}
                        <a className={"mr2-b " + (p.cat === "cuisine" ? "mr2-b2" : "mr2-b1")} href={wa(t.waProject(x.title))} target="_blank" rel="noopener">{t.waBtn}</a>
                        <button type="button" className="mr2-b mr2-b2" aria-pressed={fav} onClick={() => toggleFav(p)}>
                            <Icon d={ICON.heart} fill={fav} />
                            {fav ? t.faved : t.fav}
                        </button>
                    </div>
                    {favs.length ? (
                        <a className="mr2-u" href="/mosa-website/mon-espace/favoris" style={{ marginTop: 12, alignSelf: "flex-start" }}>{t.favSeeAll(favs.length)}</a>
                    ) : null}
                    {(list.some((x) => x.i === open) ? list.length : PROJECTS.length) > 1 ? (<div className="mr2-pn">
                        <button type="button" onClick={() => goProject(-1)}><Icon d={ICON.left} />{t.prevProj}</button>
                        <button type="button" onClick={() => goProject(1)}>{t.nextProj}<Icon d={ICON.right} /></button>
                    </div>) : null}
                </div>
                <button type="button" className="mr2-ib mr2-x" aria-label={t.close} onClick={close}><Icon d={ICON.close} /></button>
            </div>
        )
    }

    const h1a = lang === "fr" ? heroHeadline : heroHeadlineEn
    const h1b = lang === "fr" ? heroHeadline2 : heroHeadline2En
    const typeOpts: (Cat | "all")[] = ["all", "cuisine", "dressing", "mobilier"]

    return (
        <section ref={root} className="mr2" data-motion={motion} lang={lang} style={style} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <div ref={stRef} className="mr3-st" style={{ ["--U" as any]: U_STAGE }}>
                <div ref={stickRef} className="mr3-stick">
                    <div className="mr3-cards" aria-hidden="true">
                        {CARDS.map((c, j) => (
                            <div
                                key={j}
                                className="mr3-c"
                                ref={(el) => {
                                    cardEls.current[j] = el
                                }}
                            >
                                <img src={sized(c.src, 480)} alt="" decoding="async" />
                            </div>
                        ))}
                    </div>
                    <header className="mr3-ov mr3-hero" ref={heroOv as any}>
                        <div className="mr2-wrap mr3-hin">
                            <div className="mr3-htop">
                                <p className="mr3-note">{m.since + Y0 + "–" + Y1}</p>
                                <LangToggle lang={lang} label={t.langLabel} onChange={chooseLang} />
                            </div>
                            <h1 className="mr2-h1 mr3-h1">
                                <span className="l"><span>{h1a}</span></span>{" "}
                                <span className="l mr3-r"><span>{paren(h1b)}</span></span>
                            </h1>
                            <div className="mr3-hbot">
                                <div>
                                    <p className="mr3-lead">{t.lead(PROJECTS.length, joinList(cityList.map((c) => cityName(c, lang)), lang))}</p>
                                    <div className="mr2-acts">
                                        <a className="mr2-b mr2-b1" href="#projets" onClick={toIndex}>{t.seeAll}<Icon className="mr2-dn" d={ICON.down} /></a>
                                        <a className="mr2-b mr2-b2" href={contactUrl}>{t.start}</a>
                                    </div>
                                </div>
                                <p className="mr3-load" ref={loadRef}>
                                    <span className="mr3-pct" aria-hidden="true"><b ref={counterRef as any}>000</b> %<br />{m.loading}</span>
                                    <span className="mr3-facts">{m.facts(CARDS.length, PROJECTS.length)}</span>
                                </p>
                            </div>
                        </div>
                    </header>
                    <section className="mr3-ov mr3-wall" ref={wallOv as any} aria-labelledby="mr3-wall-t">
                        <div className="mr2-wrap mr3-win">
                            <div className="mr3-wtx">
                                <h2 id="mr3-wall-t" className="mr3-h2">{m.wallT}</h2>
                                <p>{m.wallP}</p>
                                <a className="mr2-b mr2-b1" href="#projets" onClick={toIndex}>{t.seeAll}</a>
                            </div>
                        </div>
                    </section>
                    <nav className="mr3-ov mr3-cat" ref={catOv as any} aria-label={m.browse}>
                        <div className="mr2-wrap mr3-catin">
                            <p className="mr3-note">{m.browse}</p>
                            <div className="mr3-lw">
                                <span className="mr3-arr" ref={catArrow} aria-hidden="true"><Icon d={ICON.arrow} size={40} /></span>
                                <ul className="mr3-cl" ref={catList}>
                                    {ITEMS.map((it, n) => (
                                        <li key={it.v}>
                                            <button type="button" onClick={() => goFilter(n)}>
                                                {it.k === "cat" ? t.cats[it.v as Cat] : t.mats[it.v as Mat]}
                                                <sup>{countItem(n)}</sup>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p className="mr3-chint">{m.catHint}</p>
                        </div>
                    </nav>
                </div>
            </div>

            <section ref={banRef} className="mr3-ban" aria-labelledby="mr3-ban-t">
                <h2 id="mr3-ban-t" className="mr3-bt">
                    <span className="a">{m.ban1}</span>{" "}
                    <span className="b">{m.ban2 + " "}<span className="mr3-par">{"(" + m.ban3 + ")"}</span>.</span>
                </h2>
                <div className="mr3-fan" aria-hidden="true">
                    {FAN.map((c, n) => (
                        <img key={c} src={sized(CARDS[c].src, 640)} alt="" loading="lazy" decoding="async" style={{ ["--k" as any]: n - 2 }} />
                    ))}
                </div>
            </section>

            <section ref={caseRef} className="mr3-case" aria-labelledby="mr3-case-t">
                <div className="mr3-cstick">
                    <div className="mr2-wrap mr3-cin">
                        <div className="mr3-cimg">
                            {PROJECTS[FI].photos.map((src, n) => (
                                <img key={n} src={sized(src, 1600)} alt={n === cStep ? PROJECTS[FI][lang].title : ""} data-on={n === cStep} loading="lazy" decoding="async" />
                            ))}
                        </div>
                        <div>
                            <p className="mr3-note">{m.caseT}</p>
                            <h2 id="mr3-case-t" className="mr3-h2">{PROJECTS[FI][lang].title}</h2>
                            <p className="mr3-where">{t.where(t.cat1[PROJECTS[FI].cat], PROJECTS[FI].place, cityName(PROJECTS[FI].city, lang)) + ", " + PROJECTS[FI].year}</p>
                            <ol className="mr3-steps">
                                {[0, 1, 2].map((n) => {
                                    const x = PROJECTS[FI][lang]
                                    return (
                                        <li key={n} data-on={n === cStep}>
                                            <button type="button" aria-expanded={n === cStep} onClick={() => goStep(n)}>
                                                <small>{"0" + (n + 1)}</small>
                                                {m.steps[n]}
                                            </button>
                                            <div className="mr3-sb">
                                                <div>
                                                    {n === 0 ? <p>{x.challenge || x.desc}</p> : null}
                                                    {n === 1 ? <p>{x.answer || x.desc}</p> : null}
                                                    {n === 2 ? (
                                                        <>
                                                            <p>{x.materials}</p>
                                                            <dl className="mr3-specs">
                                                                {x.specs.slice(0, 3).map((sp) => (
                                                                    <div key={sp[0]}>
                                                                        <dt>{sp[0]}</dt>
                                                                        <dd>{sp[1]}</dd>
                                                                    </div>
                                                                ))}
                                                            </dl>
                                                        </>
                                                    ) : null}
                                                </div>
                                            </div>
                                            <i
                                                className="mr3-bar"
                                                aria-hidden="true"
                                                ref={(el) => {
                                                    caseBars.current[n] = el
                                                }}
                                            />
                                        </li>
                                    )
                                })}
                            </ol>
                            <button type="button" className="mr2-b mr2-b2 mr3-cbtn" aria-haspopup="dialog" onClick={openProject(FI)}>
                                {t.see}
                                <Icon d={ICON.out} size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <section ref={zoomRef} className="mr3-zoom" aria-labelledby="mr3-zoom-t">
                <div className="mr3-zstick">
                    <div className="mr3-zframe" ref={zFrame}>
                        <img
                            src={sized(PROJECTS[ZI].photos[0], 2200)}
                            alt={PROJECTS[ZI][lang].title}
                            loading="lazy"
                            decoding="async"
                            style={{ transform: "scale(" + ZOOMS[zoom].s + ")", transformOrigin: ZOOMS[zoom].o }}
                        />
                    </div>
                    <div className="mr2-wrap mr3-zui">
                        <div>
                            <h2 id="mr3-zoom-t" className="mr3-h2">{m.zoomT}</h2>
                            <p>{m.zoomP}</p>
                        </div>
                        <div className="mr3-pills" role="group" aria-label={m.zoomL}>
                            {m.zoomPills.map((l, n) => (
                                <button key={l} type="button" aria-pressed={zoom === n} onClick={() => setZoom(n)}>{l}</button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="mr2-idx" id="projets" aria-labelledby="mr2-idx-t">
                <div className="mr2-wrap mr2-ihead">
                    <h2 id="mr2-idx-t" className="mr2-h2">{t.idxTitle}</h2>
                    <p className="mr2-ilead">{t.idxLead}</p>
                </div>
                <div ref={sentinel} aria-hidden="true" />
                <div className="mr2-bar" data-stuck={stuck}>
                    <div className="mr2-wrap mr2-bar-in">
                        <div className="mr2-fg" role="group" aria-label={t.typeL}>
                            <span className="mr2-fl" aria-hidden="true">{t.typeL}</span>
                            {typeOpts.map((c) => {
                                const n = nCat(c)
                                return (
                                    <button key={c} type="button" className="mr2-chip" aria-pressed={cat === c} disabled={cat !== c && n === 0} onClick={() => pick(() => setCat(c))}>
                                        {c === "all" ? t.all : t.cats[c]}<small>{n}</small>
                                    </button>
                                )
                            })}
                        </div>
                        <div className="mr2-fg" role="group" aria-label={t.matL}>
                            <span className="mr2-fl" aria-hidden="true">{t.matL}</span>
                            {MATS.map((m) => {
                                const n = nMat(m)
                                return (
                                    <button key={m} type="button" className="mr2-chip" aria-pressed={mat === m} disabled={mat !== m && n === 0} onClick={() => pick(() => setMat(mat === m ? "all" : m))}>
                                        <i className="mr2-dot" style={{ background: MAT_COLOR[m] }} aria-hidden="true" />
                                        {t.mats[m]}<small>{n}</small>
                                    </button>
                                )
                            })}
                        </div>
                        <label className="mr2-city">
                            <span className="mr2-fl">{t.cityL}</span>
                            <span className="mr2-sel">
                                <select value={city} data-on={city !== "all"} onChange={(e) => {
                                    const v = e.target.value
                                    pick(() => setCity(v))
                                }}>
                                    <option value="all">{t.allCities}</option>
                                    {cityList.map((c) => (
                                        <option key={c} value={c} disabled={city !== c && nCity(c) === 0}>{cityName(c, lang) + " (" + nCity(c) + ")"}</option>
                                    ))}
                                </select>
                                <Icon d={ICON.chev} size={16} />
                            </span>
                        </label>
                        <span className="mr2-count" aria-live="polite">{t.count(list.length)}</span>
                        {filtered ? <button type="button" className="mr2-clear" onClick={clearAll}>{t.clear}</button> : null}
                    </div>
                </div>
                <div className="mr2-wrap">
                    {list.length === 0 ? (
                        <div className="mr2-empty">
                            <p>{t.empty}</p>
                            <button type="button" className="mr2-b mr2-b2" onClick={clearAll}>{t.clear}</button>
                        </div>
                    ) : (
                        <div className="mr2-grid">
                            {list.map(({ p, i }, k) => {
                                const x = p[lang]
                                const fav = favs.indexOf(p.id) >= 0
                                return (
                                    <article
                                        key={p.id}
                                        ref={(el) => {
                                            cards.current[p.id] = el
                                        }}
                                        className="mr2-card"
                                        data-card={p.id}
                                        data-span={spans[k]}
                                    >
                                        <div className="mr2-fig">
                                            <img src={sized(p.photos[0], spans[k] === 12 ? 2000 : 1400)} alt={x.title} loading="lazy" decoding="async" />
                                            <span className="mr2-see" aria-hidden="true">{t.see}<Icon d={ICON.out} size={16} /></span>
                                        </div>
                                        <div className="mr2-meta">
                                            <h3><button type="button" className="mr2-open" aria-haspopup="dialog" onClick={openProject(i)}>{x.title}</button></h3>
                                            <span className="mr2-year">{p.year}</span>
                                            <p className="mr2-where">{p.place + ", " + cityName(p.city, lang)}</p>
                                            <ul className="mr2-sw" aria-label={t.materials}>
                                                {p.mats.map((m) => (
                                                    <li key={m}><i className="mr2-dot" style={{ background: MAT_COLOR[m] }} aria-hidden="true" />{t.mats[m]}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <button type="button" className="mr2-heart" aria-pressed={fav} aria-label={(fav ? t.faved : t.fav) + " : " + x.title} onClick={() => toggleFav(p)}>
                                            <Icon d={ICON.heart} fill={fav} size={20} />
                                        </button>
                                    </article>
                                )
                            })}
                        </div>
                    )}
                </div>
            </section>

            <section className="mr3-start" aria-labelledby="mr3-start-t">
                <div className="mr2-wrap">
                    <h2 id="mr3-start-t" className="mr3-h2">{m.startT}</h2>
                    <div className="mr3-sg">
                        {m.start.map((c, n) => {
                            const k = ["wa", "quote", "studio"][n]
                            const href = n === 0 ? wa(t.waGeneral) : n === 1 ? contactUrl : studioUrl
                            return (
                                <article key={k} className="mr3-sc" data-k={k}>
                                    <div>
                                        <h3>{c.h}</h3>
                                        <p>{c.p}</p>
                                    </div>
                                    <a
                                        className={"mr2-b " + (n === 0 ? "mr2-bl" : n === 1 ? "mr2-b1" : "mr2-b2")}
                                        href={href}
                                        target={n === 0 ? "_blank" : undefined}
                                        rel={n === 0 ? "noopener" : undefined}
                                    >
                                        {c.b}
                                        <Icon d={ICON.arrow} size={16} />
                                    </a>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section ref={finRef} className="mr3-fin" aria-labelledby="mr3-fin-t">
                {FLOATS.map((f) => (
                    <img
                        key={f.c}
                        className="mr3-fl"
                        src={sized(CARDS[f.c].src, 520)}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        style={{ left: f.l, top: f.t, ["--d" as any]: f.d, ["--r" as any]: f.r + "deg" }}
                    />
                ))}
                <div className="mr2-wrap mr3-fin-in">
                    <h2 id="mr3-fin-t">
                        <span>{m.finA}</span>
                        <span><span className="mr3-par">{"(" + m.finB + ")"}</span>.</span>
                    </h2>
                    <div className="mr2-acts">
                        <a className="mr2-b mr2-b1" href={contactUrl}>{t.ctaStart}</a>
                        <a className="mr2-b mr2-b2" href={studioUrl}>{m.finStudio}</a>
                    </div>
                </div>
            </section>

            {open !== null && typeof document !== "undefined" ? createPortal(renderSheet(open), document.body) : null}
        </section>
    )
}

addPropertyControls(MosaRealisationsMotion, {
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["FR", "EN"], defaultValue: "fr" },
    heroHeadline: { type: ControlType.String, title: "Titre FR 1", defaultValue: "Des intérieurs" },
    heroHeadline2: { type: ControlType.String, title: "Titre FR 2", defaultValue: "qui ont pris vie." },
    heroHeadlineEn: { type: ControlType.String, title: "Titre EN 1", defaultValue: "Interiors" },
    heroHeadline2En: { type: ControlType.String, title: "Titre EN 2", defaultValue: "brought to life." },
    whatsappUrl: { type: ControlType.String, title: "WhatsApp", defaultValue: "https://wa.me/212662585897" },
    contactUrl: { type: ControlType.String, title: "Contact", defaultValue: "/mosa-website/contact" },
    servicesUrl: { type: ControlType.String, title: "Services", defaultValue: "/mosa-website/services" },
    studioUrl: { type: ControlType.String, title: "Studio 3D", defaultValue: "/mosa-website/configurateur" },
})
