import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Cat = "cuisine" | "dressing" | "mobilier"
type PText = { title: string; materials: string; desc: string; challenge?: string; answer?: string; specs: [string, string][]; surface: string; duration: string }
type Project = { id: string; cat: Cat; city: string; place: string; year: string; photos: string[]; fr: PText; en: PText }

const U = (id: string, w = 1600) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w

const PROJECTS: Project[] = [
    {
        id: "dar-bouazza", cat: "cuisine", city: "Casablanca", place: "Dar Bouazza", year: "2025",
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
        id: "villa-anfa", cat: "cuisine", city: "Casablanca", place: "Anfa Supérieur", year: "2025",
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
        id: "master-palm", cat: "dressing", city: "Marrakech", place: "La Palmeraie", year: "2025",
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
        id: "souissi", cat: "mobilier", city: "Rabat", place: "Souissi", year: "2024",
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
        id: "racine", cat: "cuisine", city: "Casablanca", place: "Racine", year: "2024",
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
        id: "cap-spartel", cat: "cuisine", city: "Tanger", place: "Cap Spartel", year: "2024",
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
        id: "gauthier", cat: "dressing", city: "Casablanca", place: "Gauthier", year: "2025",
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
const CITIES = ["Casablanca", "Rabat", "Marrakech", "Tanger"]
const SIZES = ["a", "b", "c", "d", "e"]
const pad = (n: number) => (n < 10 ? "0" : "") + n
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const cityName = (c: string, l: Lang) => (l === "en" && c === "Tanger" ? "Tangier" : c)

const T = {
    fr: {
        aria: "Réalisations Mosa Cucina",
        langLabel: "Langue",
        eye: "Réalisations",
        lead: "Cuisines, dressings et mobilier dessinés avec nos clients et leurs architectes, puis réalisés à la main chez eux, partout au Maroc.",
        sProjects: "projets",
        sCities: "villes",
        sCrafts: "métiers",
        open: (t: string) => "Ouvrir le projet " + t,
        featEye: "Projet signature",
        featTag: "L’art de l’invisible.",
        challenge: "Le défi",
        answer: "Notre réponse",
        brief: "En bref",
        surface: "Surface",
        duration: "Réalisation",
        place: "Lieu",
        openBtn: "Ouvrir le projet",
        idxEye: "Tous les projets",
        idxTitle: "Chaque projet raconte une pièce.",
        idxLead: "Filtrez par métier ou par ville, puis ouvrez un projet pour voir ses photos, ses matières et ses détails.",
        all: "Tous",
        cats: { cuisine: "Cuisines", dressing: "Dressings", mobilier: "Mobilier" } as Record<Cat, string>,
        cat1: { cuisine: "Cuisine", dressing: "Dressing", mobilier: "Mobilier" } as Record<Cat, string>,
        filterLabel: "Filtrer les projets",
        viewLabel: "Affichage",
        grid: "Grille",
        list: "Liste",
        clearCity: (c: string) => "Retirer le filtre " + c,
        count: (n: number) => pad(n) + (n > 1 ? " projets" : " projet"),
        see: "Voir le projet",
        empty: "Aucun projet pour ce filtre.",
        reset: "Voir tous les projets",
        cEye: "Par ville",
        cTitle: "Du nord au sud du Maroc.",
        cLead: "Choisissez une ville pour afficher ses projets.",
        ctaEye: "Votre projet",
        ctaTitle: "Votre projet pourrait être le prochain.",
        ctaLead: "Racontez-nous votre pièce : un conseiller vous répond en français ou en darija.",
        ctaWa: "Écrire sur WhatsApp",
        ctaStart: "Démarrer un projet",
        ctaSvc: "Voir nos services",
        close: "Fermer le projet",
        prevPhoto: "Photo précédente",
        nextPhoto: "Photo suivante",
        photoOf: (a: number, b: number) => "Photo " + a + " sur " + b,
        specs: "Détails d’exécution",
        similar: "Un projet similaire chez vous ?",
        fav: "Ajouter à mes favoris", faved: "Dans mes favoris", favSeeAll: "Voir mes favoris", similarBtn: "En parler sur WhatsApp",
        prevProj: "Projet précédent",
        nextProj: "Projet suivant",
        waProject: (t: string) => "Bonjour Mosa Cucina, j’ai vu le projet « " + t + " » et je souhaite un projet similaire.",
        waGeneral: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
    },
    en: {
        aria: "Mosa Cucina projects",
        langLabel: "Language",
        eye: "Our work",
        lead: "Kitchens, wardrobes and furniture designed with our clients and their architects, then made by hand in their homes across Morocco.",
        sProjects: "projects",
        sCities: "cities",
        sCrafts: "crafts",
        open: (t: string) => "Open project " + t,
        featEye: "Signature project",
        featTag: "The art of the invisible.",
        challenge: "The challenge",
        answer: "Our answer",
        brief: "At a glance",
        surface: "Area",
        duration: "Lead time",
        place: "Location",
        openBtn: "Open the project",
        idxEye: "All projects",
        idxTitle: "Every project tells the story of a room.",
        idxLead: "Filter by craft or by city, then open a project to see its photos, materials and details.",
        all: "All",
        cats: { cuisine: "Kitchens", dressing: "Wardrobes", mobilier: "Furniture" } as Record<Cat, string>,
        cat1: { cuisine: "Kitchen", dressing: "Wardrobe", mobilier: "Furniture" } as Record<Cat, string>,
        filterLabel: "Filter projects",
        viewLabel: "View",
        grid: "Grid",
        list: "List",
        clearCity: (c: string) => "Remove the " + c + " filter",
        count: (n: number) => pad(n) + (n > 1 ? " projects" : " project"),
        see: "View project",
        empty: "No project matches this filter.",
        reset: "Show all projects",
        cEye: "By city",
        cTitle: "From the north to the south of Morocco.",
        cLead: "Pick a city to show its projects.",
        ctaEye: "Your project",
        ctaTitle: "Your project could be the next one.",
        ctaLead: "Tell us about your room: an advisor replies in French or Darija.",
        ctaWa: "Message on WhatsApp",
        ctaStart: "Start a project",
        ctaSvc: "See our services",
        close: "Close the project",
        prevPhoto: "Previous photo",
        nextPhoto: "Next photo",
        photoOf: (a: number, b: number) => "Photo " + a + " of " + b,
        specs: "Build details",
        similar: "Something similar for your home?",
        fav: "Add to favourites", faved: "In my favourites", favSeeAll: "See my favourites", similarBtn: "Talk about it on WhatsApp",
        prevProj: "Previous project",
        nextProj: "Next project",
        waProject: (t: string) => "Hello Mosa Cucina, I saw the “" + t + "” project and I’d like something similar.",
        waGeneral: "Hello Mosa Cucina, I’d like to talk about a project.",
    },
}

const css = [
    '.mr,.mr-ov{--stone:#EFEDE6;--mist:#E6E2D6;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--pale:#D9DFC6;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--nav:76px;font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}',
    '.mr{position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);overflow-x:clip}',
    '.mr *,.mr-ov *{box-sizing:border-box}',
    '.mr img,.mr-ov img{display:block;width:100%;height:100%;object-fit:cover}',
    '.mr-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',
    '.mr-eye{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:12px}',
    '.mr-eye::before{content:"";width:28px;height:1px;background:currentColor}',
    '.mr h1,.mr h2,.mr h3{margin:0;font-weight:500;letter-spacing:-.035em;text-wrap:balance}',
    '.mr p{text-wrap:pretty}',
    '.mr h2{font-size:clamp(38px,4.2cqi,64px);line-height:1.02}',
    '.mr a:focus-visible,.mr button:focus-visible,.mr-ov a:focus-visible,.mr-ov button:focus-visible{outline:2px solid var(--olive);outline-offset:3px}',

    '.mr-b{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:56px;padding:0 26px;border-radius:3px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    '.mr-b:active{transform:scale(.97)}',
    '.mr-fav-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;margin-top:14px}',
    '.mr-fav{display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 18px;border:0;border-radius:3px;background:transparent;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:500 15px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    '.mr-fav:active{transform:scale(.97)}',
    '.mr-fav svg{fill:none;stroke:currentColor;stroke-width:1.7;transition:fill .25s var(--e),transform .45s cubic-bezier(.34,1.56,.64,1)}',
    '.mr-fav[aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--olive);color:var(--olive)}',
    '.mr-fav[aria-pressed=true] svg{fill:currentColor;transform:scale(1.12)}',
    '@media (hover:hover){.mr-fav:hover{background:rgba(28,36,23,.04)}}',
    '.mr-b i{font-style:normal;display:inline-block;transition:transform .22s var(--e)}',
    '.mr-b1{background:var(--olive);color:var(--stone)}',
    '.mr-b2{background:transparent;color:var(--olive);box-shadow:inset 0 0 0 1.5px var(--olive)}',
    '@media (hover:hover){.mr-b1:hover{background:var(--ink)}.mr-b2:hover{background:rgba(75,91,48,.08)}.mr-b1:hover i{transform:translateX(4px)}.mr-b2:hover i{transform:translate(3px,-3px)}}',
    '.mr-u{position:relative;color:inherit;text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:10px;padding:10px 0;min-height:44px}',
    '.mr-u::after,.mr-u::before{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:currentColor}',
    '.mr-u::before{opacity:.25}',
    '.mr-u::after{transform-origin:right;transform:scaleX(.0001);transition:transform .45s var(--e)}',
    '.mr-u i{font-style:normal;transition:transform .22s var(--e)}',
    '@media (hover:hover){.mr-u:hover::after{transform-origin:left;transform:none}.mr-u:hover i{transform:translateX(4px)}}',
    '.mr-lang,.mr-view{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);flex:0 0 auto}',
    '.mr-lang button,.mr-view button{min-width:44px;height:36px;padding:0 14px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:.06em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    '.mr-lang button[aria-pressed=true],.mr-view button[aria-pressed=true]{background:var(--ink);color:var(--stone)}',
    '.mr-lang button:active,.mr-view button:active{transform:scale(.96)}',
    '@media (hover:hover){.mr-lang button[aria-pressed=false]:hover,.mr-view button[aria-pressed=false]:hover{color:var(--ink)}}',

    '.mr-hero{padding-top:28px;overflow:hidden}',
    '.mr-hrow{display:flex;justify-content:space-between;align-items:center;gap:24px}',
    '.mr-top{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:56px;align-items:end;margin-top:28px}',
    '.mr .mr-h1{font-size:clamp(56px,7.6cqi,128px);line-height:.95;letter-spacing:-.05em}',
    '.mr-l{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}',
    '.mr-l>span{display:block}',
    '.mr-l+.mr-l{color:var(--olive);padding-left:7cqi}',
    '.mr-side{display:flex;flex-direction:column;gap:28px;padding-bottom:12px}',
    '.mr-lead{margin:0;font-size:18px;line-height:1.6;color:var(--muted);max-width:420px}',
    '.mr-stats{display:flex;gap:36px;padding-top:20px;border-top:1px solid var(--line);margin:0}',
    '.mr-stats div{display:flex;flex-direction:column-reverse;gap:6px}',
    '.mr-stats dd{margin:0;font-size:34px;font-weight:500;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1}',
    '.mr-stats dt{font-size:14px;color:var(--muted)}',
    '.mr-strip{display:flex;flex-direction:column;gap:16px;margin-top:72px;padding-bottom:8px}',
    '.mr-row{display:flex;gap:16px;width:max-content;padding-left:40px}',
    '.mr-row:first-child{translate:calc(var(--p,0) * -16%) 0}',
    '.mr-row+.mr-row{translate:calc(-16% + var(--p,0) * 16%) 0}',
    '.mr-shot{position:relative;flex:0 0 auto;display:block;width:clamp(180px,19cqi,300px);aspect-ratio:3/4;border:0;padding:0;margin:0;border-radius:4px;overflow:hidden;background:#E2DED3;cursor:pointer;transition:transform .14s var(--e)}',
    '.mr-row:first-child .mr-shot:nth-child(odd){border-radius:999px 999px 4px 4px}',
    '.mr-row+.mr-row .mr-shot{aspect-ratio:4/3;width:clamp(220px,23cqi,360px);cursor:default}',
    '.mr-shot img{transition:transform 1s var(--e)}',
    '.mr-shot::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,36,23,0) 50%,rgba(28,36,23,.62));opacity:0;transition:opacity .35s var(--e)}',
    '.mr-shot span{position:absolute;left:16px;right:16px;bottom:14px;z-index:1;color:var(--stone);font-size:15px;font-weight:500;text-align:left;opacity:0;translate:0 8px;transition:opacity .35s var(--e),translate .45s var(--e)}',
    '@media (hover:hover){.mr-row:first-child .mr-shot:hover img{transform:scale(1.04)}.mr-row:first-child .mr-shot:hover::after,.mr-row:first-child .mr-shot:hover span{opacity:1;translate:0 0}}',
    '.mr-shot:focus-visible::after,.mr-shot:focus-visible span{opacity:1;translate:0 0}',
    '.mr-row:first-child .mr-shot:active{transform:scale(.98)}',

    '.mr-feat{background:var(--ink);color:var(--stone);padding:140px 0 120px;margin-top:120px}',
    '.mr-feat .mr-eye{color:var(--sage)}',
    '.mr-feat-head{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;flex-wrap:wrap}',
    '.mr .mr-feat h2{margin-top:0}',
    '.mr-feat h2 span{display:block;color:var(--sage)}',
    '.mr-feat-fig{--k:calc(1 - clamp(0, (var(--p,1) - .1) * 2.6, 1));position:relative;margin:56px 0 0;aspect-ratio:21/9;overflow:hidden;background:#2A3324;clip-path:inset(calc(var(--k) * 7%) calc(var(--k) * 9%) calc(var(--k) * 7%) calc(var(--k) * 9%) round calc(4px + var(--k) * 24px))}',
    '.mr-feat-fig img{transform:scale(calc(1 + var(--k) * .18));object-position:62% 58%}',
    '.mr-feat-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:48px;margin-top:56px;padding-top:32px;border-top:1px solid rgba(239,237,230,.16)}',
    '.mr .mr-feat-grid h3{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);margin:0 0 14px}',
    '.mr-feat-grid p{margin:0;font-size:17px;line-height:1.65;color:rgba(239,237,230,.8)}',
    '.mr-facts{margin:0;display:grid;grid-template-columns:auto 1fr;gap:10px 24px;font-size:15px}',
    '.mr-facts dt{color:rgba(239,237,230,.55)}',
    '.mr-facts dd{margin:0;text-align:right;font-weight:500}',
    '.mr-feat .mr-b1{background:var(--stone);color:var(--ink);margin-top:28px;width:100%;justify-content:space-between}',
    '@media (hover:hover){.mr-feat .mr-b1:hover{background:#fff}}',

    '.mr-index{padding:140px 0 80px;scroll-margin-top:var(--nav)}',
    '.mr-ihead{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:end}',
    '.mr .mr-ihead h2{margin-top:0}',
    '.mr-ihead>p{margin:0;font-size:18px;line-height:1.6;color:var(--muted);max-width:420px}',
    '.mr-bar{position:sticky;top:var(--nav);z-index:5;margin-top:48px;background:var(--stone);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '.mr-bar-in{display:flex;align-items:center;gap:16px;padding-top:14px;padding-bottom:14px}',
    '.mr-chips{display:flex;gap:8px;flex:1;min-width:0;flex-wrap:wrap}',
    '.mr-chip{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:999px;border:0;background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    '.mr-chip small{font-size:11px;opacity:.6;font-variant-numeric:tabular-nums}',
    '.mr-chip[aria-pressed=true]{background:var(--ink);color:var(--stone);box-shadow:none}',
    '.mr-chip:active{transform:scale(.96)}',
    '@media (hover:hover){.mr-chip[aria-pressed=false]:hover{box-shadow:inset 0 0 0 1px rgba(28,36,23,.5)}}',
    '.mr-chip-city{background:var(--olive);color:var(--stone);box-shadow:none}',
    '.mr-count{font-size:14px;color:var(--muted);white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.mr-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:72px;margin-top:56px;align-items:start}',
    '.mr-card{position:relative;grid-column:span 4;display:flex;flex-direction:column;gap:18px;border:0;padding:0;background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit}',
    '.mr-card[data-s=a]{grid-column:span 7}',
    '.mr-card[data-s=b]{grid-column:span 5;margin-top:120px}',
    '.mr-card[data-s=d]{margin-top:72px}',
    '.mr-fig{position:relative;width:100%;aspect-ratio:4/5;overflow:hidden;border-radius:4px;background:#E2DED3}',
    '.mr-card[data-s=a] .mr-fig{aspect-ratio:4/3}',
    '.mr-card[data-arch=true] .mr-fig{border-radius:999px 999px 4px 4px}',
    '.mr-fig img{transition:transform 1.1s var(--e)}',
    '.mr-tag{position:absolute;top:16px;left:16px;z-index:1;padding:7px 12px;border-radius:999px;background:rgba(239,237,230,.92);color:var(--ink);font-size:12px;font-weight:500;letter-spacing:.04em}',
    '.mr-card[data-arch=true] .mr-tag{top:auto;bottom:16px}',
    '.mr-see{position:absolute;right:16px;bottom:16px;z-index:1;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border-radius:999px;background:var(--ink);color:var(--stone);font-size:14px;font-weight:500;opacity:0;translate:0 10px;transition:opacity .3s var(--e),translate .4s var(--e)}',
    '@media (hover:hover){.mr-card:hover .mr-fig img{transform:scale(1.03)}.mr-card:hover .mr-see{opacity:1;translate:0 0}}',
    '.mr-card:focus-visible .mr-see{opacity:1;translate:0 0}',
    '.mr .mr-card:focus-visible{outline-offset:8px}',
    '.mr-card:active .mr-fig{transform:scale(.99)}',
    '.mr-fig{transition:transform .2s var(--e)}',
    '.mr-meta{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:baseline}',
    '.mr-meta b{font-size:clamp(22px,1.9cqi,28px);font-weight:500;letter-spacing:-.02em;line-height:1.15}',
    '.mr-meta span{font-size:14px;color:var(--muted);text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.mr-meta small{grid-column:1/-1;font-size:15px;color:var(--muted);line-height:1.5}',
    '.mr-listwrap{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:56px;margin-top:40px;align-items:start}',
    '.mr-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}',
    '.mr-rowb{display:grid;grid-template-columns:40px 64px minmax(0,1fr) auto 24px;align-items:center;gap:18px;width:100%;padding:18px 0;border:0;border-bottom:1px solid var(--line);background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer;transition:padding .45s var(--e)}',
    '.mr-rowb .n{font-size:12px;color:var(--olive);letter-spacing:.08em;font-variant-numeric:tabular-nums}',
    '.mr-rowb .th{width:64px;height:48px;border-radius:3px;overflow:hidden;background:#E2DED3}',
    '.mr-rowb .t{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '.mr-rowb .t b{font-size:clamp(20px,1.8cqi,26px);font-weight:500;letter-spacing:-.02em;line-height:1.15}',
    '.mr-rowb .t small{font-size:14px;color:var(--muted)}',
    '.mr-rowb .y{font-size:14px;color:var(--muted);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.mr-rowb i{font-style:normal;transition:transform .25s var(--e)}',
    '.mr-rowb[data-on=true]{padding-left:12px}',
    '.mr-rowb[data-on=true] i{transform:translateX(4px)}',
    '.mr-prev{position:sticky;top:calc(var(--nav) + 96px);aspect-ratio:4/5;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3}',
    '.mr-prev img{position:absolute;inset:0;opacity:0;scale:1.06;transition:opacity .6s var(--e),scale 1s var(--e)}',
    '.mr-prev img[data-on=true]{opacity:1;scale:1}',
    '.mr-empty{margin-top:56px;padding:48px;border:1px dashed var(--line);border-radius:4px;display:flex;flex-direction:column;align-items:flex-start;gap:12px;color:var(--muted)}',

    '.mr-cities{padding:40px 0 140px}',
    '.mr-cities-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.62fr);gap:72px;align-items:center}',
    '.mr-cities-in>div>p{margin:20px 0 0;font-size:17px;color:var(--muted)}',
    '.mr-cl{list-style:none;margin:32px 0 0;padding:0;border-top:1px solid var(--line)}',
    '.mr-city{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;padding:10px 0;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--ink);font:500 clamp(44px,6.4cqi,104px)/1.05 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:-.05em;text-align:left;cursor:pointer;transition:color .35s var(--e),padding .45s var(--e)}',
    '.mr-city small{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--olive);font-weight:500;white-space:nowrap}',
    '.mr-cl:hover .mr-city,.mr-cl:focus-within .mr-city{color:rgba(28,36,23,.24)}',
    '.mr-cl:hover .mr-city[data-on=true],.mr-cl:focus-within .mr-city[data-on=true]{color:var(--ink);padding-left:16px}',
    '.mr-cprev{position:relative;aspect-ratio:4/5;border-radius:4px;overflow:hidden;background:#E2DED3}',
    '.mr-cprev img{position:absolute;inset:0;opacity:0;scale:1.08;transition:opacity .6s var(--e),scale 1.1s var(--e)}',
    '.mr-cprev img[data-on=true]{opacity:1;scale:1}',

    '.mr-cta{background:var(--olive);color:var(--stone);padding:130px 0}',
    '.mr-cta-in{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:56px;align-items:end}',
    '.mr-cta .mr-eye{color:var(--pale)}',
    '.mr .mr-cta h2{margin-top:0}',
    '.mr-cta-side>p{margin:0;font-size:18px;line-height:1.6;color:rgba(239,237,230,.82);max-width:440px}',
    '.mr-cta-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px;align-items:center}',
    '.mr-cta .mr-b1{background:var(--stone);color:var(--olive)}',
    '.mr-cta .mr-b2{color:var(--stone);box-shadow:inset 0 0 0 1.5px rgba(239,237,230,.6)}',
    '@media (hover:hover){.mr-cta .mr-b1:hover{background:#fff}.mr-cta .mr-b2:hover{background:rgba(239,237,230,.1)}}',
    '.mr-cta a:focus-visible,.mr-feat a:focus-visible,.mr-feat button:focus-visible{outline-color:var(--stone)}',

    '@keyframes mr-rise{from{transform:translateY(105%)}to{transform:none}}',
    '@keyframes mr-fade{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}',
    '@keyframes mr-open{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}',
    '@keyframes mr-in{from{opacity:0;translate:0 40px}to{opacity:1;translate:0 0}}',
    '@keyframes mr-ov-in{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}',
    '@keyframes mr-ov-out{from{clip-path:inset(0 0 0 0)}to{clip-path:inset(0 0 100% 0)}}',
    '@keyframes mr-zoom{from{scale:1.14}to{scale:1}}',
    '.mr[data-motion=on] .mr-l>span{animation:mr-rise 1s var(--e) backwards}',
    '.mr[data-motion=on] .mr-l+.mr-l>span{animation-delay:.09s}',
    '.mr[data-motion=on] .mr-hrow,.mr[data-motion=on] .mr-side{animation:mr-fade .9s var(--e) .3s backwards}',
    '.mr[data-motion=on] .mr-row .mr-shot{animation:mr-open 1.2s var(--e) backwards;animation-delay:calc(.35s + var(--i,0) * 70ms)}',
    '.mr[data-motion=on] .mr-row .mr-shot img{animation:mr-zoom 1.8s var(--e) backwards;animation-delay:calc(.35s + var(--i,0) * 70ms)}',
    '.mr[data-motion=on] [data-rv]>*{transition:opacity 1s var(--e),translate 1s var(--e)}',
    '.mr[data-motion=on] [data-rv]:not([data-in])>*{opacity:0;translate:0 28px}',
    '.mr[data-motion=on] [data-rv]>*:nth-child(2){transition-delay:.08s}',
    '.mr[data-motion=on] [data-rv]>*:nth-child(3){transition-delay:.16s}',
    '.mr[data-motion=on] .mr-grid:not([data-in]) .mr-card,.mr[data-motion=on] .mr-list:not([data-in]) li{opacity:0}',
    '.mr[data-motion=on] .mr-grid[data-in] .mr-card,.mr[data-motion=on] .mr-list[data-in] li{animation:mr-in .9s var(--e) backwards;animation-delay:calc(var(--i,0) * 70ms)}',

    '.mr-ov{position:fixed;inset:0;z-index:2147483000;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);background:var(--stone);color:var(--ink)}',
    '.mr-ov[data-anim=on]{animation:mr-ov-in .75s var(--e) both}',
    '.mr-ov[data-anim=on][data-closing]{animation:mr-ov-out .34s cubic-bezier(.4,0,1,1) both}',
    '.mr-ov-gal{position:relative;height:100vh;height:100dvh;padding:20px 0 20px 20px;display:flex;flex-direction:column;gap:14px;min-width:0}',
    '.mr-ov-stage{position:relative;flex:1;min-height:0;border-radius:4px;overflow:hidden;background:#E2DED3;touch-action:pan-y}',
    '.mr-ov-stage img{position:absolute;inset:0;opacity:0;scale:1.06;transition:opacity .7s var(--e),scale 1.3s var(--e)}',
    '.mr-ov-stage img[data-on=true]{opacity:1;scale:1}',
    '.mr-ov-nav{position:absolute;left:16px;right:16px;bottom:16px;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:12px}',
    '.mr-ov-arrows{display:flex;gap:8px}',
    '.mr-ov-btn{width:48px;height:48px;border-radius:999px;border:0;background:rgba(239,237,230,.94);color:var(--ink);font:500 18px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.mr-ov-btn:active{transform:scale(.94)}',
    '@media (hover:hover){.mr-ov-btn:hover{background:#fff}}',
    '.mr-ov-count{padding:9px 14px;border-radius:999px;background:rgba(28,36,23,.55);color:var(--stone);font-size:13px;font-variant-numeric:tabular-nums;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}',
    '.mr-ov-thumbs{display:flex;gap:10px}',
    '.mr-ov-thumbs button{width:92px;height:64px;padding:0;border:0;border-radius:3px;overflow:hidden;cursor:pointer;opacity:.45;background:#E2DED3;transition:opacity .25s var(--e),box-shadow .25s var(--e)}',
    '.mr-ov-thumbs button[aria-current=true]{opacity:1;box-shadow:0 0 0 2px var(--ink)}',
    '@media (hover:hover){.mr-ov-thumbs button:hover{opacity:.85}}',
    '.mr-ov-panel{position:relative;height:100vh;height:100dvh;overflow-y:auto;overscroll-behavior:contain;padding:96px 56px 40px 48px;display:flex;flex-direction:column;gap:24px}',
    '.mr-ov-x{position:absolute;top:20px;right:20px;z-index:3;background:var(--ink);color:var(--stone)}',
    '@media (hover:hover){.mr-ov-x:hover{background:var(--olive)}}',
    '.mr-ov-k{margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);font-weight:500}',
    '.mr-ov h2{margin:0;font-size:clamp(40px,4vw,64px);line-height:1;letter-spacing:-.04em;font-weight:500;text-wrap:balance}',
    '.mr-ov-loc{margin:-8px 0 0;font-size:16px;color:var(--muted)}',
    '.mr-ov-facts{margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '.mr-ov-facts div{padding:16px 0;display:flex;flex-direction:column-reverse;gap:6px}',
    '.mr-ov-facts div+div{padding-left:18px;border-left:1px solid var(--line)}',
    '.mr-ov-facts dt{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}',
    '.mr-ov-facts dd{margin:0;font-size:20px;font-weight:500;letter-spacing:-.02em}',
    '.mr-ov-desc{margin:0;font-size:17px;line-height:1.7;color:var(--muted)}',
    '.mr-ov-sk{margin:0 0 -12px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}',
    '.mr-ov-specs{margin:0;padding:20px 22px;background:var(--mist);border-radius:4px;display:grid;grid-template-columns:auto 1fr;gap:10px 24px;font-size:15px;line-height:1.45}',
    '.mr-ov-specs dt{color:var(--muted)}',
    '.mr-ov-specs dd{margin:0;text-align:right;font-weight:500}',
    '.mr-ov-sim{display:flex;flex-direction:column;gap:12px;padding:24px;border-radius:4px;background:var(--olive);color:var(--stone)}',
    '.mr-ov-sim p{margin:0;font-size:20px;font-weight:500;letter-spacing:-.02em}',
    '.mr-ov-sim .mr-b1{background:var(--stone);color:var(--olive);width:100%;justify-content:space-between}',
    '@media (hover:hover){.mr-ov-sim .mr-b1:hover{background:#fff}}',
    '.mr-ov-pn{margin-top:auto;padding-top:20px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:16px}',
    '.mr-ov-pn button{border:0;background:transparent;padding:10px 0;font:500 15px/1.3 "Hanken Grotesk",system-ui,sans-serif;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:10px;text-align:left;min-height:44px}',
    '.mr-ov-pn button:last-child{text-align:right}',
    '.mr-ov-pn i{font-style:normal;transition:transform .22s var(--e)}',
    '@media (hover:hover){.mr-ov-pn button:first-child:hover i{transform:translateX(-4px)}.mr-ov-pn button:last-child:hover i{transform:translateX(4px)}}',
    '.mr-ov[data-anim=on] .mr-ov-panel>*{animation:mr-fade .7s var(--e) backwards}',
    '.mr-ov[data-anim=on] .mr-ov-panel>*:nth-child(2){animation-delay:.28s}',
    '.mr-ov[data-anim=on] .mr-ov-panel>*:nth-child(3){animation-delay:.33s}',
    '.mr-ov[data-anim=on] .mr-ov-panel>*:nth-child(4){animation-delay:.38s}',
    '.mr-ov[data-anim=on] .mr-ov-panel>*:nth-child(5){animation-delay:.43s}',
    '.mr-ov[data-anim=on] .mr-ov-panel>*:nth-child(n+6){animation-delay:.48s}',
    '@media (max-width:900px){.mr-ov{display:block;overflow-y:auto;overscroll-behavior:contain}.mr-ov-gal{height:auto;padding:12px}.mr-ov-stage{flex:none;aspect-ratio:4/5}.mr-ov-thumbs{display:none}.mr-ov-panel{height:auto;overflow:visible;padding:28px 20px 40px}.mr-ov-x{position:fixed;top:16px;right:16px}.mr-ov-facts dd{font-size:17px}.mr-ov h2{font-size:38px}}',

    '@container (max-width:1000px){',
    '.mr-wrap{padding-left:32px;padding-right:32px}',
    '.mr-top,.mr-ihead,.mr-cta-in{grid-template-columns:minmax(0,1fr);gap:32px}',
    '.mr-l+.mr-l{padding-left:0}',
    '.mr-row{padding-left:32px}',
    '.mr-feat-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}',
    '.mr-feat-grid>div:last-child{grid-column:1/-1}',
    '.mr-feat-fig{aspect-ratio:16/10}',
    '.mr-grid{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:20px;row-gap:56px}',
    '.mr-card,.mr-card[data-s]{grid-column:span 1;margin-top:0}',
    '.mr-card[data-s=a]{grid-column:1/-1}',
    '.mr-listwrap{grid-template-columns:minmax(0,1fr)}',
    '.mr-prev,.mr-cprev{display:none}',
    '.mr-cities-in{grid-template-columns:minmax(0,1fr)}',
    '.mr-index{padding-top:110px}',
    '.mr-feat{padding:110px 0 96px}',
    '}',
    '@container (max-width:600px){',
    '.mr-wrap{padding-left:20px;padding-right:20px}',
    '.mr>*{--nav:64px}',
    '.mr .mr-h1{font-size:46px;letter-spacing:-.045em}',
    '.mr h2{font-size:34px}',
    '.mr-lead,.mr-ihead>p,.mr-cta-side>p{font-size:16px}',
    '.mr-stats{gap:24px}',
    '.mr-stats dd{font-size:28px}',
    '.mr-strip{margin-top:48px;gap:12px}',
    '.mr-row{gap:12px;padding-left:20px}',
    '.mr-shot{width:44cqi}',
    '.mr-row+.mr-row .mr-shot{width:58cqi}',
    '.mr-feat{padding:88px 0 80px;margin-top:88px}',
    '.mr-feat-fig{aspect-ratio:4/5;margin-top:40px}',
    '.mr-feat-grid{grid-template-columns:minmax(0,1fr);gap:32px;margin-top:40px}',
    '.mr-index{padding:88px 0 56px}',
    '.mr-bar-in{flex-wrap:wrap;gap:10px;padding-top:12px;padding-bottom:12px}',
    '.mr-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;flex-basis:100%;margin:0 -20px;padding:0 20px}',
    '.mr-chips::-webkit-scrollbar{display:none}',
    '.mr-count{flex:1}',
    '.mr-grid{grid-template-columns:minmax(0,1fr);row-gap:48px;margin-top:40px}',
    '.mr-card[data-s=a] .mr-fig{aspect-ratio:4/5}',
    '.mr-see{opacity:1;translate:0 0;height:36px;padding:0 14px;font-size:13px}',
    '.mr-rowb{grid-template-columns:56px minmax(0,1fr) 20px;gap:14px}',
    '.mr-rowb .n,.mr-rowb .y{display:none}',
    '.mr-rowb .th{width:56px;height:56px}',
    '.mr-cities{padding:16px 0 96px}',
    '.mr-city{font-size:42px}',
    '.mr-city small{font-size:11px}',
    '.mr-cta{padding:96px 0}',
    '.mr-cta-act .mr-b{flex:1 1 100%;justify-content:space-between}',
    '}',
    '@media (prefers-reduced-motion:reduce){.mr *,.mr-ov,.mr-ov *{animation:none!important;transition-duration:.01ms!important}}',
].join("\n")

function LangToggle(props: { lang: Lang; label: string; onChange: (l: Lang) => void }) {
    return (
        <div className="mr-lang" role="group" aria-label={props.label}>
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
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — Réalisations. A drifting film strip of projects, a signature project that
 * opens up on scroll, a filterable index in grid or list view, cities set large, and a
 * full-screen project viewer with gallery, details and a pre-written WhatsApp message.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaRealisationsLuxury(props: Props) {
    const {
        defaultLang = "fr",
        heroHeadline = "Des intérieurs",
        heroHeadline2 = "qui ont pris vie.",
        heroHeadlineEn = "Interiors",
        heroHeadline2En = "brought to life.",
        whatsappUrl = "https://wa.me/212662585897",
        contactUrl = "/mosa-website/contact",
        servicesUrl = "/mosa-website/services",
        style,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const ovRef = React.useRef<HTMLDivElement>(null)
    const lastFocus = React.useRef<HTMLElement | null>(null)
    const touchX = React.useRef<number | null>(null)
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [cat, setCat] = React.useState<Cat | "all">("all")
    const [city, setCity] = React.useState<string>("all")
    const [view, setView] = React.useState<"grid" | "list">("grid")
    const [hov, setHov] = React.useState(0)
    const [cityHov, setCityHov] = React.useState(0)
    const [open, setOpen] = React.useState<number | null>(null)
    const [favs, setFavs] = React.useState<string[]>([])
    React.useEffect(() => {
        try {
            const raw = JSON.parse(window.localStorage.getItem("mosa-favs") || "[]")
            if (Array.isArray(raw)) setFavs(raw.map((f: any) => f && f.id).filter(Boolean))
        } catch (e) {}
    }, [])
    const toggleFav = (p: Project) => {
        try {
            let list: any[] = JSON.parse(window.localStorage.getItem("mosa-favs") || "[]")
            if (!Array.isArray(list)) list = []
            if (list.some((f) => f && f.id === p.id)) list = list.filter((f) => f && f.id !== p.id)
            else list.unshift({ id: p.id, titleFr: p.fr.title, titleEn: p.en.title, place: p.place, city: p.city, cat: p.cat, year: p.year, img: p.photos[0].replace(/w=\d+/, "w=900"), at: Date.now() })
            window.localStorage.setItem("mosa-favs", JSON.stringify(list))
            setFavs(list.map((f) => f.id))
        } catch (e) {}
    }
    const [closing, setClosing] = React.useState(false)
    const [photo, setPhoto] = React.useState(0)

    const t = T[lang]
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = (text: string) => "https://wa.me/" + number + "?text=" + encodeURIComponent(text)

    const list = PROJECTS.map((p, i) => ({ p, i })).filter((x) => (cat === "all" || x.p.cat === cat) && (city === "all" || x.p.city === city))
    const filterKey = cat + "-" + city + "-" + view
    const catCount = (c: Cat) => PROJECTS.filter((p) => p.cat === c && (city === "all" || p.city === city)).length
    const cityList = CITIES.map((c) => ({ c, n: PROJECTS.filter((p) => p.city === c).length, first: PROJECTS.findIndex((p) => p.city === c) })).filter((x) => x.n > 0)
    const featured = PROJECTS[0]
    const fx = featured[lang]

    const chooseLang = (l: Lang) => {
        setLang(l)
        try {
            window.localStorage.setItem("mosa-lang", l)
        } catch (e) {}
    }

    const scrollToIndex = () => {
        const el = root.current ? root.current.querySelector<HTMLElement>("#projets") : null
        if (!el) return
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    }

    const openProject = (i: number) => (e: React.MouseEvent<HTMLElement>) => {
        lastFocus.current = e.currentTarget
        setPhoto(0)
        setClosing(false)
        setOpen(i)
    }

    const close = React.useCallback(() => {
        const done = () => {
            setOpen(null)
            setClosing(false)
            if (lastFocus.current) lastFocus.current.focus()
        }
        if (motion === "on") {
            setClosing(true)
            window.setTimeout(done, 320)
        } else done()
    }, [motion])

    const step = (d: number) => {
        if (open === null) return
        const n = PROJECTS[open].photos.length
        setPhoto((x) => (x + d + n) % n)
    }

    const goProject = (d: number) => {
        if (open === null) return
        setPhoto(0)
        setOpen((open + d + PROJECTS.length) % PROJECTS.length)
        const panel = ovRef.current ? ovRef.current.querySelector<HTMLElement>(".mr-ov-panel") : null
        if (panel) panel.scrollTop = 0
    }

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        setMotion("on")
    }, [isCanvas])

    // Scroll progress for the film strip and the signature project.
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
                const p = s.getAttribute("data-sc") === "top" ? clamp((nav - r.top) / Math.max(1, r.height)) : clamp((vh - r.top) / (vh + r.height))
                s.style.setProperty("--p", p.toFixed(4))
            })
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        update()
        const opts: AddEventListenerOptions = { passive: true, capture: true }
        window.addEventListener("scroll", onScroll, opts)
        window.addEventListener("resize", onScroll)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScroll, opts)
            window.removeEventListener("resize", onScroll)
        }
    }, [motion])

    // Reveal blocks and the project index the first time they enter the viewport.
    React.useEffect(() => {
        const el = root.current
        if (motion !== "on" || !el) return
        const targets = Array.from(el.querySelectorAll("[data-rv], .mr-grid, .mr-list"))
        if (!("IntersectionObserver" in window)) {
            targets.forEach((x) => x.setAttribute("data-in", ""))
            return
        }
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.setAttribute("data-in", "")
                    io.unobserve(e.target)
                }
            }),
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        )
        targets.forEach((x) => io.observe(x))
        return () => io.disconnect()
    }, [motion, view])

    // Viewer: scroll lock, keyboard, focus trap.
    React.useEffect(() => {
        if (open === null) return
        const html = document.documentElement
        const prev = html.style.overflow
        html.style.overflow = "hidden"
        const t0 = window.setTimeout(() => {
            const x = ovRef.current ? ovRef.current.querySelector<HTMLElement>(".mr-ov-x") : null
            if (x) x.focus()
        }, 30)
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault()
                close()
            } else if (e.key === "ArrowRight") step(1)
            else if (e.key === "ArrowLeft") step(-1)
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
        return () => {
            window.clearTimeout(t0)
            html.style.overflow = prev
            window.removeEventListener("keydown", onKey)
        }
    }, [open, close])

    const h1a = lang === "fr" ? heroHeadline : heroHeadlineEn
    const h1b = lang === "fr" ? heroHeadline2 : heroHeadline2En
    const row2 = PROJECTS.slice().reverse()

    const viewer =
        open !== null && typeof document !== "undefined"
            ? (() => {
                  const p = PROJECTS[open]
                  const x = p[lang]
                  return createPortal(
                      <div
                          ref={ovRef}
                          className="mr-ov"
                          role="dialog"
                          aria-modal="true"
                          aria-labelledby="mr-ov-title"
                          lang={lang}
                          data-anim={motion}
                          data-closing={closing ? "" : undefined}
                      >
                          <div className="mr-ov-gal">
                              <div
                                  className="mr-ov-stage"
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
                                      <img key={src} src={src} alt={k === photo ? x.title + " — " + t.photoOf(k + 1, p.photos.length) : ""} data-on={k === photo ? "true" : "false"} decoding="async" />
                                  ))}
                                  <div className="mr-ov-nav">
                                      <span className="mr-ov-count" aria-live="polite">{pad(photo + 1)} / {pad(p.photos.length)}</span>
                                      <div className="mr-ov-arrows">
                                          <button type="button" className="mr-ov-btn" aria-label={t.prevPhoto} onClick={() => step(-1)}>←</button>
                                          <button type="button" className="mr-ov-btn" aria-label={t.nextPhoto} onClick={() => step(1)}>→</button>
                                      </div>
                                  </div>
                              </div>
                              <div className="mr-ov-thumbs">
                                  {p.photos.map((src, k) => (
                                      <button key={src} type="button" aria-label={t.photoOf(k + 1, p.photos.length)} aria-current={k === photo} onClick={() => setPhoto(k)}>
                                          <img src={src.replace("w=1600", "w=240")} alt="" />
                                      </button>
                                  ))}
                              </div>
                          </div>
                          <div className="mr-ov-panel" key={p.id + lang}>
                              <p className="mr-ov-k">{pad(open + 1)} · {t.cat1[p.cat]}</p>
                              <h2 id="mr-ov-title">{x.title}</h2>
                              <p className="mr-ov-loc">{p.place}, {cityName(p.city, lang)} · {p.year}</p>
                              <dl className="mr-ov-facts">
                                  <div><dt>{t.surface}</dt><dd>{x.surface}</dd></div>
                                  <div><dt>{t.duration}</dt><dd>{x.duration}</dd></div>
                                  <div><dt>{t.place}</dt><dd>{cityName(p.city, lang)}</dd></div>
                              </dl>
                              <p className="mr-ov-desc">{x.desc}</p>
                              <p className="mr-ov-sk">{t.specs}</p>
                              <dl className="mr-ov-specs">
                                  {x.specs.map(([l, v]) => (
                                      <React.Fragment key={l}><dt>{l}</dt><dd>{v}</dd></React.Fragment>
                                  ))}
                              </dl>
                              <div className="mr-ov-sim">
                                  <p>{t.similar}</p>
                                  <a className="mr-b mr-b1" href={wa(t.waProject(x.title))} target="_blank" rel="noopener">{t.similarBtn} <i aria-hidden="true">→</i></a>
                                  <div className="mr-fav-row">
                                      <button type="button" className="mr-fav" aria-pressed={favs.indexOf(p.id) >= 0} onClick={() => toggleFav(p)}>
                                          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
                                          {favs.indexOf(p.id) >= 0 ? t.faved : t.fav}
                                      </button>
                                      {favs.length ? <a className="mr-u" href="/mosa-website/mon-espace/favoris">{t.favSeeAll + " · " + favs.length} <i aria-hidden="true">→</i></a> : null}
                                  </div>
                              </div>
                              <div className="mr-ov-pn">
                                  <button type="button" onClick={() => goProject(-1)}><i aria-hidden="true">←</i>{t.prevProj}</button>
                                  <button type="button" onClick={() => goProject(1)}>{t.nextProj}<i aria-hidden="true">→</i></button>
                              </div>
                          </div>
                          <button type="button" className="mr-ov-btn mr-ov-x" aria-label={t.close} onClick={close}>✕</button>
                      </div>,
                      document.body
                  )
              })()
            : null

    return (
        <section ref={root} className="mr" data-motion={motion} lang={lang} style={style} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <header className="mr-hero" data-sc="top">
                <div className="mr-wrap">
                    <div className="mr-hrow">
                        <span aria-hidden="true" />
                        <LangToggle lang={lang} label={t.langLabel} onChange={chooseLang} />
                    </div>
                    <div className="mr-top">
                        <h1 className="mr-h1">
                            <span className="mr-l"><span>{h1a}</span></span>{" "}
                            <span className="mr-l"><span>{h1b}</span></span>
                        </h1>
                        <div className="mr-side">
                            <p className="mr-lead">{t.lead}</p>
                            <dl className="mr-stats">
                                <div><dt>{t.sProjects}</dt><dd>{pad(PROJECTS.length)}</dd></div>
                                <div><dt>{t.sCities}</dt><dd>{pad(cityList.length)}</dd></div>
                                <div><dt>{t.sCrafts}</dt><dd>{pad(CATS.length)}</dd></div>
                            </dl>
                        </div>
                    </div>
                </div>
                <div className="mr-strip">
                    <div className="mr-row">
                        {PROJECTS.map((p, i) => (
                            <button key={p.id} type="button" className="mr-shot" style={{ ["--i" as any]: i }} aria-label={t.open(p[lang].title)} aria-haspopup="dialog" onClick={openProject(i)}>
                                <img src={p.photos[0].replace("w=1600", "w=700")} alt="" loading={i < 4 ? "eager" : "lazy"} decoding="async" />
                                <span aria-hidden="true">{p[lang].title}</span>
                            </button>
                        ))}
                    </div>
                    <div className="mr-row" aria-hidden="true">
                        {row2.map((p, i) => (
                            <div key={p.id} className="mr-shot" style={{ ["--i" as any]: i }}>
                                <img src={p.photos[1].replace("w=1600", "w=800")} alt="" loading="lazy" decoding="async" />
                            </div>
                        ))}
                    </div>
                </div>
            </header>

            <section className="mr-feat" aria-labelledby="mr-feat-t">
                <div className="mr-wrap">
                    <div className="mr-feat-head" data-rv="">
                        <div>
                            <h2 id="mr-feat-t">{fx.title}<span>{t.featTag}</span></h2>
                        </div>
                    </div>
                    <figure className="mr-feat-fig" data-sc="pass">
                        <img src={featured.photos[0]} alt={fx.title} loading="lazy" decoding="async" />
                    </figure>
                    <div className="mr-feat-grid" data-rv="">
                        <div><h3>{t.challenge}</h3><p>{fx.challenge}</p></div>
                        <div><h3>{t.answer}</h3><p>{fx.answer}</p></div>
                        <div>
                            <h3>{t.brief}</h3>
                            <dl className="mr-facts">
                                <dt>{t.surface}</dt><dd>{fx.surface}</dd>
                                <dt>{t.duration}</dt><dd>{fx.duration}</dd>
                                <dt>{t.place}</dt><dd>{featured.place}, {cityName(featured.city, lang)}</dd>
                            </dl>
                            <button type="button" className="mr-b mr-b1" aria-haspopup="dialog" onClick={openProject(0)}>{t.openBtn} <i aria-hidden="true">→</i></button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mr-index" id="projets" aria-labelledby="mr-idx-t">
                <div className="mr-wrap">
                    <div className="mr-ihead" data-rv="">
                        <div>
                            <h2 id="mr-idx-t">{t.idxTitle}</h2>
                        </div>
                        <p>{t.idxLead}</p>
                    </div>
                </div>
                <div className="mr-bar">
                    <div className="mr-wrap mr-bar-in">
                        <div className="mr-chips" role="group" aria-label={t.filterLabel}>
                            <button type="button" className="mr-chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
                                {t.all} <small>{pad(PROJECTS.filter((p) => city === "all" || p.city === city).length)}</small>
                            </button>
                            {CATS.map((c) => (
                                <button key={c} type="button" className="mr-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
                                    {t.cats[c]} <small>{pad(catCount(c))}</small>
                                </button>
                            ))}
                            {city !== "all" && (
                                <button type="button" className="mr-chip mr-chip-city" aria-label={t.clearCity(cityName(city, lang))} onClick={() => setCity("all")}>
                                    {cityName(city, lang)} <span aria-hidden="true">✕</span>
                                </button>
                            )}
                        </div>
                        <span className="mr-count" aria-live="polite">{t.count(list.length)}</span>
                        <div className="mr-view" role="group" aria-label={t.viewLabel}>
                            <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>{t.grid}</button>
                            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>{t.list}</button>
                        </div>
                    </div>
                </div>
                <div className="mr-wrap">
                    {list.length === 0 ? (
                        <div className="mr-empty">
                            <p style={{ margin: 0 }}>{t.empty}</p>
                            <button type="button" className="mr-u" style={{ border: 0, background: "transparent", font: "inherit", cursor: "pointer", color: "var(--ink)" }} onClick={() => { setCat("all"); setCity("all") }}>{t.reset} <i aria-hidden="true">→</i></button>
                        </div>
                    ) : view === "grid" ? (
                        <div className="mr-grid">
                            {list.map(({ p, i }, k) => {
                                const s = SIZES[k % SIZES.length]
                                return (
                                    <button key={filterKey + p.id} type="button" className="mr-card" data-s={s} data-arch={s === "b" || s === "d" ? "true" : "false"} style={{ ["--i" as any]: k }} aria-haspopup="dialog" onClick={openProject(i)}>
                                        <div className="mr-fig">
                                            <img src={p.photos[0]} alt={p[lang].title} loading="lazy" decoding="async" />
                                            <span className="mr-tag">{t.cat1[p.cat]}</span>
                                            <span className="mr-see" aria-hidden="true">{t.see} <span>↗</span></span>
                                        </div>
                                        <div className="mr-meta">
                                            <b>{p[lang].title}</b>
                                            <span>{cityName(p.city, lang)} · {p.year}</span>
                                            <small>{p[lang].materials}</small>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    ) : (
                        <div className="mr-listwrap">
                            <ul className="mr-list">
                                {list.map(({ p, i }, k) => (
                                    <li key={filterKey + p.id} style={{ ["--i" as any]: k }}>
                                        <button
                                            type="button"
                                            className="mr-rowb"
                                            data-on={hov === k ? "true" : "false"}
                                            aria-haspopup="dialog"
                                            onMouseEnter={() => setHov(k)}
                                            onFocus={() => setHov(k)}
                                            onClick={openProject(i)}
                                        >
                                            <span className="n">{pad(i + 1)}</span>
                                            <span className="th"><img src={p.photos[0].replace("w=1600", "w=200")} alt="" loading="lazy" /></span>
                                            <span className="t"><b>{p[lang].title}</b><small>{t.cat1[p.cat]} · {p[lang].materials}</small></span>
                                            <span className="y">{cityName(p.city, lang)} · {p.year}</span>
                                            <i aria-hidden="true">→</i>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            <div className="mr-prev" aria-hidden="true">
                                {list.map(({ p }, k) => (
                                    <img key={p.id} src={p.photos[0]} alt="" data-on={hov === k ? "true" : "false"} loading="lazy" />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section className="mr-cities" aria-labelledby="mr-cities-t">
                <div className="mr-wrap mr-cities-in">
                    <div>
                        <h2 id="mr-cities-t" style={{ marginTop: 24 }}>{t.cTitle}</h2>
                        <p>{t.cLead}</p>
                        <ul className="mr-cl">
                            {cityList.map((x, k) => (
                                <li key={x.c}>
                                    <button
                                        type="button"
                                        className="mr-city"
                                        data-on={cityHov === k ? "true" : "false"}
                                        onMouseEnter={() => setCityHov(k)}
                                        onFocus={() => setCityHov(k)}
                                        onClick={() => {
                                            setCity(x.c)
                                            setCat("all")
                                            scrollToIndex()
                                        }}
                                    >
                                        {cityName(x.c, lang)}
                                        <small>{t.count(x.n)}</small>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="mr-cprev" aria-hidden="true">
                        {cityList.map((x, k) => (
                            <img key={x.c} src={PROJECTS[x.first].photos[0]} alt="" data-on={cityHov === k ? "true" : "false"} loading="lazy" />
                        ))}
                    </div>
                </div>
            </section>

            <section className="mr-cta" aria-labelledby="mr-cta-t">
                <div className="mr-wrap mr-cta-in" data-rv="">
                    <div>
                        <h2 id="mr-cta-t">{t.ctaTitle}</h2>
                    </div>
                    <div className="mr-cta-side">
                        <p>{t.ctaLead}</p>
                        <div className="mr-cta-act">
                            <a className="mr-b mr-b1" href={wa(t.waGeneral)} target="_blank" rel="noopener">{t.ctaWa} <i aria-hidden="true">→</i></a>
                            <a className="mr-b mr-b2" href={contactUrl}>{t.ctaStart} <i aria-hidden="true">↗</i></a>
                        </div>
                        <a className="mr-u" href={servicesUrl} style={{ marginTop: 12 }}>{t.ctaSvc} <i aria-hidden="true">→</i></a>
                    </div>
                </div>
            </section>

            {viewer}
        </section>
    )
}

addPropertyControls(MosaRealisationsLuxury, {
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
    heroHeadline: { type: ControlType.String, title: "Titre ligne 1", defaultValue: "Des intérieurs" },
    heroHeadline2: { type: ControlType.String, title: "Titre ligne 2", defaultValue: "qui ont pris vie." },
    heroHeadlineEn: { type: ControlType.String, title: "Title line 1 (EN)", defaultValue: "Interiors" },
    heroHeadline2En: { type: ControlType.String, title: "Title line 2 (EN)", defaultValue: "brought to life." },
    whatsappUrl: { type: ControlType.String, title: "WhatsApp", defaultValue: "https://wa.me/212662585897" },
    contactUrl: { type: ControlType.String, title: "Contact", defaultValue: "/mosa-website/contact" },
    servicesUrl: { type: ControlType.String, title: "Services", defaultValue: "/mosa-website/services" },
})
