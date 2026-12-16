import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
const U = (id: string, w = 1200) =>
    "https://images.unsplash.com/photo-" +
    id +
    "?auto=format&fit=crop&q=80&w=" +
    w
const URLS = {
    services: "/mosa-website/services",
    cuisines: "/mosa-website/services#cuisines",
    dressings: "/mosa-website/services#dressings",
    ameublement: "/mosa-website/services#mobilier",
    realisations: "/mosa-website/realisations",
    studio: "/mosa-website/configurateur",
    about: "/mosa-website/a-propos",
    contact: "/mosa-website/contact",
}
const CRAFTS = [
    {
        href: URLS.cuisines,
        img: U("1609347744403-2306e8a9ae27", 1400),
        fr: {
            name: "Cuisines",
            text: "Ouverte, en L, en couloir ou avec îlot : la disposition suit votre pièce et votre façon de cuisiner.",
            list: [
                "Façades, poignées et plans de travail au choix",
                "Rangements pensés pour chaque jour",
                "Électroménager intégré selon vos besoins",
            ],
            more: "Découvrir nos cuisines",
        },
        en: {
            name: "Kitchens",
            text: "Open, L-shaped, galley or with an island: the layout follows your room and the way you cook.",
            list: [
                "Fronts, handles and worktops of your choice",
                "Storage designed for every day",
                "Built-in appliances to suit you",
            ],
            more: "Explore our kitchens",
        },
    },
    {
        href: URLS.dressings,
        img: U("1751806524616-47dd4fabd68d", 1400),
        fr: {
            name: "Dressings",
            text: "Le dressing devient une pièce à part entière, réalisé au millimètre dans votre chambre.",
            list: [
                "Portes en verre fumé ou pleines",
                "Penderies éclairées en blanc chaud",
                "Tiroirs gainés et rangements à vos mesures",
            ],
            more: "Découvrir nos dressings",
        },
        en: {
            name: "Wardrobes",
            text: "The wardrobe becomes a room of its own, built to the millimetre in your bedroom.",
            list: [
                "Smoked-glass or solid doors",
                "Hanging space lit in warm white",
                "Lined drawers and storage to your measurements",
            ],
            more: "Explore our wardrobes",
        },
    },
    {
        href: URLS.ameublement,
        img: U("1701422052139-e72ee5e67249", 1400),
        fr: {
            name: "Ameublement",
            text: "Bibliothèques, meubles TV et murs habillés de bois : le mobilier qui relie les pièces de la maison.",
            list: [
                "Bois continu sur des murs entiers",
                "Portes invisibles et rangements cachés",
                "Passage de câbles intégré",
            ],
            more: "Découvrir notre mobilier",
        },
        en: {
            name: "Furniture",
            text: "Bookcases, TV units and wood-clad walls: the furniture that ties the rooms of the house together.",
            list: [
                "Continuous wood across whole walls",
                "Hidden doors and concealed storage",
                "Built-in cable routing",
            ],
            more: "Explore our furniture",
        },
    },
]
const WORKS = [
    {
        img: U("1622372738946-62e02505feb3"),
        fr: ["Résidence Dar Bouazza", "Cuisine · Casablanca"],
        en: ["Dar Bouazza Residence", "Kitchen · Casablanca"],
    },
    {
        img: U("1560562125-ab512e4d9d29"),
        fr: ["Villa Anfa", "Cuisine · Casablanca"],
        en: ["Villa Anfa", "Kitchen · Casablanca"],
    },
    {
        img: U("1708397016786-8916880649b8"),
        fr: ["Dressing Master Palm", "Dressing · Marrakech"],
        en: ["Master Palm Wardrobe", "Wardrobe · Marrakech"],
    },
]
type Member = {
    n: string
    g: string
    photo?: string
    li?: string
    fr: string[]
    en: string[]
}
const TEAM: Member[] = [
    {
        n: "Youssef Mosa",
        g: "Direction",
        fr: [
            "Responsable de Mosa Cucina",
            "Suit chaque cuisine, chaque dressing, du premier croquis à la pose.",
        ],
        en: [
            "Head of Mosa Cucina",
            "Follows every kitchen and every wardrobe, from the first sketch to installation.",
        ],
    },
    {
        n: "Hamza",
        g: "Conseil",
        fr: [
            "Conseiller Mosa Cucina",
            "Vous aide à choisir la disposition, les façades et les finitions.",
        ],
        en: [
            "Mosa Cucina advisor",
            "Helps you choose the layout, the fronts and the finishes.",
        ],
    },
    {
        n: "Hichame",
        g: "Conseil",
        photo: "https://framerusercontent.com/images/5I8tSadu0sw1ftJAZtbw4glWJEw.png",
        fr: [
            "Directeur commercial",
            "Reçoit votre premier message et vous oriente vers le bon conseiller.",
        ],
        en: [
            "Sales director",
            "Receives your first message and points you to the right advisor.",
        ],
    },
    {
        n: "Mustapha Boualim",
        g: "Coulisses",
        photo: "https://framerusercontent.com/images/jHnp6USEGIe6YxWHZ8E2rC7YjyQ.jpg",
        fr: [
            "Commandes, projets et finances",
            "Coordonne les commandes avec nos fournisseurs et nos artisans.",
        ],
        en: [
            "Orders, projects and finance",
            "Coordinates orders with our suppliers and craftsmen.",
        ],
    },
    {
        n: "Mohamed El Asri",
        g: "Coulisses",
        fr: ["Finance et validation", "Valide les devis et suit les factures."],
        en: ["Finance and approval", "Approves quotes and follows invoices."],
    },
    {
        n: "Abdelhakim Baalla",
        g: "Digital",
        photo: "https://framerusercontent.com/images/DEdly7kaiXusS5ynSLvhQAZVzI.jpg",
        li: "https://www.linkedin.com/in/abdelhakimbaalla/",
        fr: [
            "Tech lead et architecte des systèmes IA",
            "Dirige la technique du groupe et conçoit le système TAM.",
        ],
        en: [
            "Tech lead and AI systems architect",
            "Leads the group’s technology and designs the TAM system.",
        ],
    },
    {
        n: "Ayman Elhamioui",
        g: "Digital",
        photo: "https://framerusercontent.com/images/58DBu8aiLZ2nPWNrMfewfdAcbB4.jpg",
        li: "https://www.linkedin.com/in/ayman-elhamioui/",
        fr: [
            "Développeur web et mobile",
            "Développe les applications web et mobiles du système TAM.",
        ],
        en: [
            "Web and mobile developer",
            "Builds the TAM system’s web and mobile apps.",
        ],
    },
    {
        n: "Abdellatif Taouil",
        g: "Digital",
        photo: "https://framerusercontent.com/images/yL43ENHREPi00SRvEST5W62j474.jpg",
        li: "https://www.linkedin.com/in/abdellatif-taouil/",
        fr: [
            "Développeur web et mobile",
            "Développe les sites et les outils en ligne du groupe.",
        ],
        en: [
            "Web and mobile developer",
            "Builds the group’s websites and online tools.",
        ],
    },
]
const GROUPS = ["Direction", "Conseil", "Coulisses", "Digital"]
const GROUP_EN: Record<string, string> = {
    Direction: "Leadership",
    Conseil: "Advice",
    Coulisses: "Behind the scenes",
    Digital: "Digital",
}
const initials = (n: string) =>
    n
        .split(" ")
        .map((x) => x[0])
        .join("")
        .slice(0, 2)

const T = {
    fr: {
        aria: "Accueil Mosa Cucina",
        langLabel: "Langue",
        eye: "Mosa Cucina · Fait main, chez vous",
        h1: ["Cuisines, dressings", "et mobilier pour", "votre maison."],
        lead: "Dessinés avec vous ou votre architecte, puis réalisés à la main, directement chez vous.",
        start: "Démarrer un projet",
        studio: "Essayer le studio 3D",
        trust: [
            "Fait main, chez vous",
            "10 ans de garantie",
            "Réponse en français ou en darija",
        ],
        heroAlt: "Cuisine en bois sombre sous une arche",
        studioCard: ["Studio 3D", "Dessinez votre cuisine en ligne"],
        exTitle: "Explorez votre espace.",
        exLead: "Découvrez nos cuisines, dressings et meubles, et voyez comment ils s’adaptent à votre maison ou à vos projets.",
        rows: [
            [
                "Pour la maison",
                "Une cuisine, un dressing ou un meuble pour la maison que vous construisez, achetez ou rénovez.",
                URLS.services,
            ],
            [
                "Pour les professionnels",
                "Architectes et décorateurs : nous réalisons chez vos clients, d’après vos plans.",
                URLS.contact,
            ],
        ],
        cEye: "Nos métiers",
        cTitle: "Trois métiers, une même équipe.",
        cLead: "Mosa Cucina dessine la cuisine, le dressing et le mobilier d’une même maison, pour que tout s’accorde : mêmes façades, mêmes poignées, mêmes finitions.",
        cAll: "Tous nos services",
        sEye: "Studio 3D",
        sTitle: "Une pièce, dessinée autour de votre vie.",
        sText: "Tout part des dimensions de votre pièce. Indiquez-les ici, puis essayez une disposition, des façades et des poignées dans le studio 3D. Vous arrivez au premier échange avec une idée précise.",
        sList: [
            "Pièce rectangulaire ou en L, fenêtres et portes",
            "Plus de 45 meubles, appareils et objets",
            "Façades, plans de travail et crédences à essayer",
        ],
        dTitle: "Aperçu indicatif",
        dSub: "Commencez par les dimensions de la pièce.",
        dW: "Largeur",
        dD: "Longueur",
        unit: "mm",
        dPhoto: "Photo",
        dPlan: "Plan",
        dCta: "Ouvrir le studio 3D",
        dGroup: "Vue",
        rEye: "Réalisations",
        rTitle: "Des maisons qui portent notre signature.",
        rAll: "Voir toutes les réalisations",
        mEye: "La méthode",
        mTitle: "Du premier croquis à la dernière porte.",
        mMore: "Notre méthode en détail",
        steps: [
            ["Écoute et esquisse", "Visite chez vous ou étude sur plan."],
            ["Conception 3D", "Vous touchez les vraies matières."],
            [
                "Réalisation chez vous",
                "Notre équipe réalise chaque meuble à la main, sur place.",
            ],
            [
                "Finitions et réception",
                "Chaque porte réglée, la pièce nettoyée, remise avec vous.",
            ],
        ],
        tEye: "L’équipe",
        tTitle: "Une équipe sur mesure.",
        tLead: "Ceux qui dessinent votre projet, ceux qui le réalisent chez vous, et ceux qui font tourner les coulisses. Choisissez un portrait.",
        tPrev: "Portrait précédent",
        tNext: "Portrait suivant",
        tGroups: "Filtrer par équipe",
        tMore: "Découvrir l’équipe",
        oEye: "Décrire mon projet",
        oTitle: "Votre projet, en quelques lignes.",
        oLead: "Quelques informations suffisent pour qu’un conseiller vous réponde avec les bonnes questions. Le message se prépare pour WhatsApp et vous le relisez avant de l’envoyer.",
        oCta: "Composer mon message",
        oWa: "Écrire sur WhatsApp",
        oCard: "Votre message",
        oMsg: [
            "Bonjour Mosa Cucina,",
            "Projet : Cuisine",
            "Ville du projet : Casablanca",
            "Quelques mots : une cuisine ouverte avec îlot, en noyer.",
        ],
    },
    en: {
        aria: "Mosa Cucina home",
        langLabel: "Language",
        eye: "Mosa Cucina · Handmade in your home",
        h1: ["Kitchens, wardrobes", "and furniture for", "your home."],
        lead: "Designed with you or your architect, then made by hand, right in your home.",
        start: "Start a project",
        studio: "Try the 3D studio",
        trust: [
            "Handmade in your home",
            "10-year guarantee",
            "Replies in French or Darija",
        ],
        heroAlt: "Dark wood kitchen under an arch",
        studioCard: ["3D Studio", "Design your kitchen online"],
        exTitle: "Explore your space.",
        exLead: "Discover our kitchens, wardrobes and furniture, and see how they fit your home or your projects.",
        rows: [
            [
                "For your home",
                "A kitchen, a wardrobe or a piece of furniture for the home you are building, buying or renovating.",
                URLS.services,
            ],
            [
                "For professionals",
                "Architects and interior designers: we build in your clients’ homes, from your plans.",
                URLS.contact,
            ],
        ],
        cEye: "Our crafts",
        cTitle: "Three crafts, one team.",
        cLead: "Mosa Cucina designs the kitchen, the wardrobe and the furniture of the same home so that everything matches: the same fronts, handles and finishes.",
        cAll: "All our services",
        sEye: "3D Studio",
        sTitle: "A room, designed around your life.",
        sText: "Everything starts from your room’s dimensions. Enter them here, then try a layout, fronts and handles in the 3D studio. You come to the first meeting with a clear idea.",
        sList: [
            "Rectangular or L-shaped room, windows and doors",
            "More than 45 units, appliances and objects",
            "Fronts, worktops and splashbacks to try",
        ],
        dTitle: "Quick preview",
        dSub: "Start with the room’s dimensions.",
        dW: "Width",
        dD: "Length",
        unit: "mm",
        dPhoto: "Photo",
        dPlan: "Plan",
        dCta: "Open the 3D studio",
        dGroup: "View",
        rEye: "Our work",
        rTitle: "Homes that carry our signature.",
        rAll: "See all our work",
        mEye: "The method",
        mTitle: "From the first sketch to the last door.",
        mMore: "Our method in detail",
        steps: [
            ["Listening and sketch", "A visit to your home or a plan study."],
            ["3D design", "You touch the real materials."],
            [
                "Made in your home",
                "Our team builds every piece by hand, on site.",
            ],
            [
                "Finishing and handover",
                "Every door adjusted, the room cleaned, handed over with you.",
            ],
        ],
        tEye: "The team",
        tTitle: "A made-to-measure team.",
        tLead: "The people who design your project, the people who build it in your home, and the people behind the scenes. Pick a portrait.",
        tPrev: "Previous portrait",
        tNext: "Next portrait",
        tGroups: "Filter by team",
        tMore: "Meet the team",
        oEye: "Describe my project",
        oTitle: "Your project, in a few lines.",
        oLead: "A few details are enough for an advisor to reply with the right questions. The message is prepared for WhatsApp and you read it before sending.",
        oCta: "Write my message",
        oWa: "Message on WhatsApp",
        oCard: "Your message",
        oMsg: [
            "Hello Mosa Cucina,",
            "Project: Kitchen",
            "Project city: Casablanca",
            "A few words: an open kitchen with an island, in walnut.",
        ],
    },
}

const css = [
    '.mh{--stone:#EFEDE6;--mist:#E6E2D6;--sand:#EAE5DA;--paper:#F7F5EF;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--pale:#D9DFC6;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    ".mh *{box-sizing:border-box}",
    ".mh img{display:block;width:100%;height:100%;object-fit:cover}",
    ".mh-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}",
    ".mh-eye{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:12px}",
    '.mh-eye::before{content:"";width:28px;height:1px;background:currentColor}',
    ".mh h1,.mh h2,.mh h3{margin:0;font-weight:500;letter-spacing:-.035em;text-wrap:balance}",
    ".mh p{text-wrap:pretty}",
    ".mh h2{font-size:clamp(36px,4cqi,60px);line-height:1.03;margin-top:0}",
    ".mh-lead{margin:0;font-size:18px;line-height:1.6;color:var(--muted);max-width:480px}",
    ".mh a:focus-visible,.mh button:focus-visible,.mh input:focus-visible{outline:2px solid var(--olive);outline-offset:3px}",
    '.mh-b{display:inline-flex;align-items:center;justify-content:space-between;gap:14px;height:56px;padding:0 26px;border-radius:3px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    ".mh-b:active{transform:scale(.97)}",
    ".mh-b i{font-style:normal;transition:transform .22s var(--e)}",
    ".mh-b1{background:var(--olive);color:var(--stone)}",
    ".mh-b2{color:var(--olive);box-shadow:inset 0 0 0 1.5px var(--olive)}",
    "@media (hover:hover){.mh-b1:hover{background:var(--ink)}.mh-b2:hover{background:rgba(75,91,48,.08)}.mh-b:hover i{transform:translateX(4px)}}",
    ".mh-u{position:relative;color:inherit;text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:10px;padding:10px 0;min-height:44px}",
    '.mh-u::after,.mh-u::before{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:currentColor}',
    ".mh-u::before{opacity:.25}",
    ".mh-u::after{transform-origin:right;transform:scaleX(.0001);transition:transform .45s var(--e)}",
    ".mh-u i{font-style:normal;transition:transform .22s var(--e)}",
    "@media (hover:hover){.mh-u:hover::after{transform-origin:left;transform:none}.mh-u:hover i{transform:translateX(4px)}}",
    ".mh-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);background:var(--stone)}",
    '.mh-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e)}',
    ".mh-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}",
    ".mh-head{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:end}",

    ".mh-hero{padding-top:24px}",
    ".mh-hrow{display:flex;justify-content:flex-end;align-items:center;gap:24px}",
    ".mh-stage{position:relative;margin-top:20px;min-height:clamp(640px,88vh,920px);overflow:hidden}",
    ".mh-bg{position:absolute;inset:0;background:#E2DED3}",
    ".mh-bg img{object-position:68% 42%;transform:scale(calc(1.04 + var(--p,0) * .08))}",
    '.mh-stage::after{content:"";position:absolute;left:0;right:0;bottom:0;height:20%;background:linear-gradient(180deg,rgba(239,237,230,0),var(--stone));pointer-events:none;z-index:1}',
    ".mh-stage>.mh-wrap{position:relative;z-index:2;padding-top:clamp(64px,11vh,130px);padding-bottom:120px}",
    ".mh-panel{max-width:600px;padding:44px 44px 34px;background:rgba(239,237,230,.84);-webkit-backdrop-filter:blur(16px) saturate(1.1);backdrop-filter:blur(16px) saturate(1.1);border-radius:4px;box-shadow:0 30px 80px -42px rgba(28,36,23,.5),0 0 0 1px rgba(255,255,255,.35)}",
    ".mh .mh-h1{font-size:clamp(42px,4.4cqi,72px);line-height:1;letter-spacing:-.045em}",
    ".mh-l{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}",
    ".mh-l>span{display:block}",
    ".mh-l:last-child{color:var(--olive)}",
    ".mh-panel>.mh-lead{margin-top:24px;color:#454B3D}",
    ".mh-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}",
    ".mh-trust{list-style:none;margin:30px 0 0;padding:18px 0 0;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px 24px;font-size:14px;color:var(--muted)}",
    ".mh-trust li{display:flex;align-items:center;gap:10px}",
    '.mh-trust li::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--olive)}',
    ".mh-scard{position:absolute;right:40px;bottom:64px;z-index:3;display:flex;align-items:center;gap:16px;padding:16px 20px 16px 16px;border-radius:6px;background:var(--paper);color:inherit;text-decoration:none;box-shadow:0 20px 50px -24px rgba(28,36,23,.55),0 0 0 1px var(--line);transition:transform .25s var(--e)}",
    ".mh-scard:active{transform:scale(.98)}",
    ".mh-scard span.ic{width:48px;height:48px;border-radius:6px;background:var(--olive);color:var(--stone);display:flex;align-items:center;justify-content:center;font-weight:500}",
    ".mh-scard b{display:block;font-size:16px;font-weight:500}",
    ".mh-scard small{display:block;font-size:13px;color:var(--muted);margin-top:2px}",
    ".mh-scard i{font-style:normal;margin-left:6px;transition:transform .25s var(--e)}",
    "@media (hover:hover){.mh-scard:hover{transform:translateY(-3px)}.mh-scard:hover i{transform:translateX(4px)}}",

    ".mh-ex{padding:130px 0 40px}",
    ".mh-exg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(40px,6cqi,96px);align-items:center}",
    ".mh .mh-ex h2{margin-top:0}",
    ".mh-ex .mh-lead{margin-top:20px}",
    ".mh-rows{list-style:none;margin:36px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}",
    ".mh-row{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:24px;padding:24px 28px;color:inherit;text-decoration:none;border-radius:2px;transition:background-color .25s var(--e)}",
    '.mh-row::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--olive);transform:scaleY(0);transform-origin:top;transition:transform .35s var(--e)}',
    ".mh-row[data-on=true]{background:var(--paper)}",
    ".mh-row[data-on=true]::before{transform:none}",
    ".mh-row b{display:block;font-size:clamp(24px,2.2cqi,32px);font-weight:500;letter-spacing:-.025em;line-height:1.1}",
    ".mh-row span{display:block;margin-top:8px;font-size:16px;line-height:1.5;color:var(--muted);max-width:430px}",
    ".mh-row i{font-style:normal;font-size:28px;line-height:1;transition:transform .25s var(--e)}",
    ".mh-row:active{transform:scale(.995)}",
    "@media (hover:hover){.mh-row:hover i{transform:translateX(6px)}}",
    ".mh-exfig{position:relative;aspect-ratio:5/4.6;border-radius:clamp(120px,20cqi,300px) clamp(120px,20cqi,300px) 6px 6px;overflow:hidden;background:#E2DED3}",
    ".mh-lay{position:absolute;inset:0;opacity:0;transition:opacity .6s var(--e)}",
    ".mh-lay img{transform:scale(1.06);transition:transform 1.4s var(--e)}",
    ".mh-lay[data-on=true]{opacity:1}",
    ".mh-lay[data-on=true] img{transform:none}",

    ".mh-crafts{padding:140px 0 40px}",
    ".mh-cg{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(32px,5cqi,80px);align-items:center;margin-top:56px}",
    ".mh-clist{list-style:none;margin:0;padding:0}",
    '.mh-cbtn{display:flex;align-items:center;gap:.22em;width:100%;padding:4px 0;border:0;background:none;font:500 clamp(46px,5.8cqi,92px)/1.1 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:-.045em;color:var(--olive);opacity:.3;text-align:left;cursor:pointer;transition:opacity .35s var(--e),transform .45s var(--e)}',
    '.mh-cbtn::before{content:"";flex:0 0 auto;width:.14em;height:.14em;background:var(--olive);transform:scale(0);transition:transform .35s var(--e)}',
    ".mh-cbtn[aria-pressed=true]{opacity:1}",
    ".mh-cbtn[aria-pressed=true]::before{transform:none}",
    "@media (hover:hover){.mh-cbtn:hover{opacity:.75;transform:translateX(6px)}.mh-cbtn[aria-pressed=true]:hover{opacity:1}}",
    ".mh-cfig{position:relative;aspect-ratio:4/4.2;border-radius:4px;overflow:hidden;background:#E2DED3}",
    ".mh-cstage{position:absolute;inset:0}",
    ".mh-cimg{position:absolute;inset:0;opacity:0;transform:scale(1.06);transition:opacity .7s var(--e),transform 1.3s var(--e)}",
    ".mh-cimg[data-on=true]{opacity:1;transform:none}",
    ".mh-ccard{position:absolute;left:0;bottom:0;z-index:2;width:min(76%,460px);padding:28px 30px 22px;background:var(--stone)}",
    ".mh-ccard p{margin:0;font-size:17px;line-height:1.55}",
    ".mh-ccard ul{list-style:none;margin:16px 0 8px;padding:0;display:flex;flex-direction:column;gap:8px}",
    ".mh-ccard li{font-size:15px;line-height:1.45;color:var(--olive);display:grid;grid-template-columns:14px 1fr;gap:8px}",
    '.mh-ccard li::before{content:"";width:6px;height:6px;margin-top:8px;border-radius:50%;background:var(--olive)}',
    ".mh-call{margin-top:28px}",

    ".mh-studio{margin-top:120px;background:var(--ink);color:var(--stone);padding:130px 0}",
    ".mh-studio .mh-eye{color:var(--sage)}",
    ".mh-sg{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:clamp(40px,5cqi,80px);align-items:center}",
    ".mh-dim{border-radius:4px;overflow:hidden;background:#2A3324}",
    ".mh-dview{position:relative;aspect-ratio:16/10;overflow:hidden}",
    ".mh-dview img{scale:1.08;translate:0 calc((var(--p,.5) - .5) * -6%)}",
    '.mh-dview::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,36,23,.18),rgba(28,36,23,0) 30%,rgba(28,36,23,0) 70%,rgba(28,36,23,.25));pointer-events:none}',
    ".mh-dw,.mh-dh{position:absolute;z-index:2;background:var(--pale);transition:transform 1.2s var(--e)}",
    ".mh-dw{left:14%;right:14%;top:8%;height:1px}",
    ".mh-dh{left:7%;top:18%;bottom:20%;width:1px;transition-delay:.15s}",
    '.mh-dw::before,.mh-dw::after{content:"";position:absolute;top:-7px;width:1px;height:15px;background:var(--pale)}',
    ".mh-dw::before{left:0}.mh-dw::after{right:0}",
    '.mh-dh::before,.mh-dh::after{content:"";position:absolute;left:-7px;width:15px;height:1px;background:var(--pale)}',
    ".mh-dh::before{top:0}.mh-dh::after{bottom:0}",
    ".mh-dlab{position:absolute;z-index:3;padding:6px 12px;border-radius:2px;background:var(--stone);color:var(--ink);font-size:13px;font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap;transition:opacity .5s var(--e) .6s}",
    ".mh-dlab.w{left:50%;top:8%;transform:translate(-50%,-50%)}",
    ".mh-dlab.h{left:7%;top:49%;transform:translate(-50%,-50%) rotate(-90deg)}",
    ".mh[data-motion=on] .mh-dim:not([data-in]) .mh-dw{transform:scaleX(0)}",
    ".mh[data-motion=on] .mh-dim:not([data-in]) .mh-dh{transform:scaleY(0)}",
    ".mh[data-motion=on] .mh-dim:not([data-in]) .mh-dlab{opacity:0}",
    ".mh-plan{position:absolute;inset:0;background:var(--paper);display:flex;align-items:center;justify-content:center}",
    ".mh-plan svg{width:86%;height:86%}",
    ".mh-plan rect{fill:rgba(75,91,48,.08);stroke:var(--olive);stroke-width:2}",
    '.mh-plan text{font:500 13px "Hanken Grotesk",system-ui,sans-serif;fill:var(--ink)}',
    ".mh-plan line{stroke:var(--olive);stroke-width:1}",
    ".mh-dbar{display:flex;flex-wrap:wrap;align-items:flex-end;gap:16px 18px;padding:20px 22px;background:var(--paper);color:var(--ink)}",
    ".mh-dbar>div:first-child{flex:1 1 150px;min-width:140px}",
    ".mh-dbar b{display:block;font-size:20px;font-weight:500;letter-spacing:-.02em;line-height:1.1}",
    ".mh-dbar small{display:block;margin-top:4px;font-size:13px;line-height:1.4;color:var(--olive)}",
    ".mh-dbar label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:500}",
    ".mh-dbar label em{font-style:normal;color:var(--olive)}",
    '.mh-dbar input{width:104px;height:44px;padding:0 12px;border:0;border-radius:2px;background:#fff;box-shadow:inset 0 0 0 1px var(--line);font:500 16px "Hanken Grotesk",system-ui,sans-serif;color:var(--ink);font-variant-numeric:tabular-nums}',
    ".mh-seg{display:inline-flex;gap:2px;padding:3px;border-radius:3px;box-shadow:inset 0 0 0 1px var(--line);height:44px}",
    '.mh-seg button{border:0;border-radius:2px;padding:0 14px;background:transparent;color:var(--ink);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e)}',
    ".mh-seg button[aria-pressed=true]{background:var(--olive);color:var(--stone)}",
    ".mh-dbar .mh-b{height:44px;padding:0 18px;font-size:15px}",
    ".mh-stext{margin:24px 0 0;font-size:17px;line-height:1.7;color:rgba(239,237,230,.78);max-width:460px}",
    ".mh-slist{list-style:none;margin:26px 0 0;padding:0;border-top:1px solid rgba(239,237,230,.16)}",
    ".mh-slist li{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid rgba(239,237,230,.16);font-size:15px}",
    '.mh-slist li::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--sage);flex:0 0 auto}',
    ".mh-studio .mh-u{margin-top:18px;color:var(--stone)}",
    ".mh-studio a:focus-visible,.mh-studio button:focus-visible{outline-color:var(--sage)}",

    ".mh-works{padding:140px 0 40px}",
    ".mh-rgrid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr);gap:20px;margin-top:56px;align-items:end}",
    ".mh-work{display:flex;flex-direction:column;gap:14px;color:inherit;text-decoration:none}",
    ".mh-rfig{aspect-ratio:4/5;border-radius:4px;overflow:hidden;background:#E2DED3}",
    ".mh-work:first-child .mh-rfig{aspect-ratio:4/4.4}",
    ".mh-work:nth-child(2) .mh-rfig{border-radius:999px 999px 4px 4px}",
    ".mh-rfig img{transition:transform 1.1s var(--e)}",
    "@media (hover:hover){.mh-work:hover .mh-rfig img{transform:scale(1.03)}}",
    ".mh-work b{font-size:22px;font-weight:500;letter-spacing:-.02em}",
    ".mh-work small{font-size:14px;color:var(--muted);margin-top:-8px}",

    ".mh-method{padding:120px 0 120px}",
    ".mh-steps{list-style:none;margin:48px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}",
    ".mh-step{padding:28px 24px;border-radius:6px;background:var(--paper);box-shadow:0 0 0 1px var(--line);display:flex;flex-direction:column;gap:12px;transition:transform .3s var(--e),box-shadow .3s var(--e)}",
    "@media (hover:hover){.mh-step:hover{transform:translateY(-2px);box-shadow:0 0 0 1px rgba(75,91,48,.4),0 18px 36px -26px rgba(28,36,23,.5)}}",
    ".mh-step b{font-size:44px;line-height:1;font-weight:400;letter-spacing:-.04em;color:var(--olive);font-variant-numeric:tabular-nums}",
    ".mh .mh-step h3{font-size:21px;letter-spacing:-.02em;margin-top:18px}",
    ".mh-step p{margin:0;font-size:15px;line-height:1.55;color:var(--muted)}",
    ".mh-mmore{margin-top:24px}",

    ".mh-team{background:var(--ink);color:var(--stone);padding:130px 0 110px}",
    ".mh-team h2{color:var(--stone)}",
    ".mh-team .mh-lead{color:rgba(239,237,230,.66)}",
    ".mt-top{display:flex;justify-content:space-between;align-items:center;gap:24px;margin:52px 0 16px;font-size:14px;color:rgba(239,237,230,.58)}",
    ".mt-count{font-variant-numeric:tabular-nums}.mt-count b{color:var(--stone);font-weight:500}",
    ".mt-nav{display:flex;gap:6px}",
    '.mt-arrow{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;border-radius:3px;background:rgba(239,237,230,.08);color:var(--stone);font:400 18px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),transform .14s var(--e)}',
    "@media (hover:hover){.mt-arrow:hover{background:rgba(239,237,230,.16)}}",
    ".mt-arrow:active{transform:scale(.94)}",
    ".mt-strips{position:relative;display:flex;gap:6px;height:clamp(480px,48cqi,600px)}",
    ".mt-strip{position:relative;flex:1 1 0;min-width:0;overflow:hidden;border-radius:3px;background:#262F20;transition:flex-grow .8s var(--e),opacity .45s var(--e),background-color .6s var(--e)}",
    ".mt-strip[data-on=true]{flex-grow:7.5}",
    ".mt-strips[data-filter] .mt-strip[data-in=false]{opacity:.26}",
    ".mt-strip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 14%;filter:grayscale(1) contrast(1.08) brightness(.8);transform:scale(1.05);transition:filter .7s var(--e),transform 1.4s var(--e)}",
    ".mt-strip[data-on=true] img{filter:none;transform:none}",
    ".mt-strip[data-on=true][data-photo=false]{background:#4B5B30}",
    ".mt-init{position:absolute;left:0;right:0;top:40%;text-align:center;font-size:clamp(40px,4cqi,60px);font-weight:500;letter-spacing:-.04em;color:rgba(239,237,230,.1);transition:color .5s var(--e),transform .8s var(--e)}",
    ".mt-strip[data-on=true] .mt-init{color:rgba(239,237,230,.92);transform:translateY(-42%) scale(2.6)}",
    ".mt-hit{position:absolute;inset:0;z-index:1;border:0;padding:0;background:transparent;cursor:pointer}",
    ".mt-hit:focus-visible{outline:2px solid var(--sage);outline-offset:-2px}",
    ".mt-name{position:absolute;left:14px;bottom:18px;z-index:2;display:flex;align-items:center;gap:10px;writing-mode:vertical-rl;transform:rotate(180deg);font-size:15px;font-weight:500;color:var(--stone);white-space:nowrap;pointer-events:none;transition:opacity .3s var(--e)}",
    ".mt-name small{font-size:12px;font-weight:400;color:rgba(239,237,230,.58)}",
    ".mt-strip[data-on=true] .mt-name{opacity:0}",
    ".mt-info{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:22px 26px 24px;background:var(--stone);color:var(--ink);opacity:0;transform:translateY(16px);pointer-events:none;transition:opacity .35s var(--e),transform .6s var(--e)}",
    ".mt-strip[data-on=true] .mt-info{opacity:1;transform:none;pointer-events:auto;transition-delay:.28s}",
    ".mt-info em{display:inline-block;font-style:normal;font-size:12px;font-weight:500;padding:5px 10px;border-radius:2px;background:var(--olive);color:var(--stone)}",
    ".mt-info b{display:block;margin-top:12px;font-size:clamp(24px,2.2cqi,30px);font-weight:500;letter-spacing:-.03em;line-height:1.1}",
    ".mt-info strong{display:block;margin-top:6px;font-size:15px;font-weight:500;color:var(--olive)}",
    ".mt-info p{margin:8px 0 0;font-size:15px;line-height:1.5;color:#5B6152;max-width:46ch}",
    ".mt-info a{display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:6px 10px;border-radius:2px;background:#E6E2D6;color:var(--ink);font-size:13px;font-weight:500;text-decoration:none;transition:background-color .2s var(--e)}",
    "@media (hover:hover){.mt-info a:hover{background:#D9DFC6}}",
    ".mt-legend{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;margin-top:20px}",
    ".mt-groups{display:flex;flex-wrap:wrap;gap:4px;margin-left:-14px}",
    '.mt-strip[data-photo=true]::after{content:"";position:absolute;left:0;right:0;bottom:0;height:55%;z-index:1;pointer-events:none;background:linear-gradient(to top,rgba(20,26,16,.82),rgba(20,26,16,0));transition:opacity .4s var(--e)}',
    ".mt-strip[data-on=true]::after{opacity:0}",
    '.mt-groups button{height:40px;padding:0 14px;border:0;border-radius:3px;background:transparent;color:rgba(239,237,230,.62);font:500 14px "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    ".mt-groups button span{margin-left:6px;font-weight:400;color:rgba(239,237,230,.4)}",
    "@media (hover:hover){.mt-groups button:hover{color:var(--stone)}}",
    ".mt-groups button:active{transform:scale(.97)}",
    ".mt-groups button[aria-pressed=true]{background:rgba(239,237,230,.1);color:var(--stone)}",
    ".mh-team .mt-legend .mh-u{color:var(--stone)}",

    ".mh-close{padding:130px 0 140px}",
    ".mh-og{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,6cqi,96px);align-items:center}",
    ".mh-close .mh-lead{margin-top:20px}",
    ".mh-close .mh-act{margin-top:32px}",
    ".mh-msg{border-radius:4px;background:var(--olive);color:var(--stone);padding:24px 28px 30px;box-shadow:0 30px 60px -40px rgba(28,36,23,.6)}",
    ".mh-msg header{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding-bottom:14px;border-bottom:1px solid rgba(239,237,230,.2);font-size:15px;font-weight:500}",
    ".mh-msg header span{font-size:13px;font-weight:400;opacity:.8}",
    ".mh-bub{margin-top:20px;padding:18px 20px;border-radius:4px 14px 14px 14px;background:rgba(28,36,23,.28);font-size:15px;line-height:1.75;max-width:440px}",
    ".mh-bub p{margin:0}",
    ".mh-bub p:first-child{margin-bottom:8px}",
    ".mh-caret{display:inline-block;width:1px;height:1em;margin-left:2px;vertical-align:-2px;background:currentColor;animation:mh-blink 1.1s steps(1) infinite}",
    "@keyframes mh-blink{50%{opacity:0}}",

    "@keyframes mh-rise{from{transform:translateY(105%)}to{transform:none}}",
    "@keyframes mh-fade{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}",
    "@keyframes mh-open{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}",
    ".mh[data-motion=on] .mh-l>span{animation:mh-rise 1s var(--e) .25s backwards}",
    ".mh[data-motion=on] .mh-l:nth-child(2)>span{animation-delay:.33s}",
    ".mh[data-motion=on] .mh-l:nth-child(3)>span{animation-delay:.41s}",
    ".mh[data-motion=on] .mh-bg{animation:mh-open 1.4s var(--e) backwards}",
    ".mh[data-motion=on] .mh-panel{animation:mh-fade 1s var(--e) .15s backwards}",
    ".mh[data-motion=on] .mh-panel>.mh-lead,.mh[data-motion=on] .mh-act,.mh[data-motion=on] .mh-trust,.mh[data-motion=on] .mh-hrow{animation:mh-fade .9s var(--e) .55s backwards}",
    ".mh[data-motion=on] .mh-scard{animation:mh-fade 1s var(--e) 1s backwards}",
    ".mh[data-motion=on] .mh-ccard>*{animation:mh-fade .6s var(--e) backwards}",
    ".mh[data-motion=on] [data-rv]>*{transition:opacity 1s var(--e),translate 1s var(--e)}",
    ".mh[data-motion=on] [data-rv]:not([data-in])>*{opacity:0;translate:0 28px}",
    ".mh[data-motion=on] [data-rv]>*:nth-child(2){transition-delay:.08s}",
    ".mh[data-motion=on] [data-rv]>*:nth-child(3){transition-delay:.16s}",
    ".mh[data-motion=on] [data-rv]>*:nth-child(4){transition-delay:.24s}",

    "@container (max-width:1000px){",
    ".mt-strips{height:500px;gap:5px}",
    ".mt-strip[data-on=true]{flex-grow:9}",
    ".mt-info{padding:18px 20px 20px}",
    ".mh-wrap{padding-left:32px;padding-right:32px}",
    ".mh-head,.mh-exg,.mh-cg,.mh-sg,.mh-og{grid-template-columns:minmax(0,1fr);gap:40px}",
    ".mh-stage{min-height:660px}",
    ".mh-panel{max-width:540px;padding:36px 34px 28px}",
    ".mh-scard{display:none}",
    ".mh-exfig{aspect-ratio:16/11}",
    ".mh-clist{display:flex;flex-wrap:wrap;gap:4px 28px}",
    ".mh-cbtn{width:auto;font-size:clamp(34px,6cqi,56px)}",
    ".mh-cfig{aspect-ratio:16/12}",
    ".mh-rgrid{grid-template-columns:repeat(2,minmax(0,1fr))}",
    ".mh-work:first-child{grid-column:1/-1}",
    ".mh-work:first-child .mh-rfig{aspect-ratio:16/10}",
    ".mh-steps{grid-template-columns:repeat(2,minmax(0,1fr))}",
    ".mh-ex,.mh-crafts,.mh-works{padding-top:110px}",
    ".mh-studio,.mh-team{padding:110px 0}",
    "}",
    "@container (max-width:600px){",
    ".mt-nav{display:none}",
    ".mt-strips{height:auto;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:2px}",
    ".mt-strips::-webkit-scrollbar{display:none}",
    ".mt-strip,.mt-strip[data-on=true]{flex:0 0 80%;height:470px;scroll-snap-align:start}",
    ".mt-strips[data-filter] .mt-strip[data-in=false]{opacity:.5}",
    ".mt-strip img{filter:none;transform:none}",
    ".mt-strip[data-photo=false]{background:#4B5B30}",
    ".mt-name{display:none}",
    ".mt-init{color:rgba(239,237,230,.9);transform:translateY(-60%) scale(2.2)}",
    ".mt-strip[data-on=true] .mt-init{transform:translateY(-60%) scale(2.2)}",
    ".mt-info{opacity:1;transform:none;pointer-events:auto;padding:18px 18px 20px}",
    ".mt-info b{font-size:22px}",
    ".mh-wrap{padding-left:20px;padding-right:20px}",
    ".mh .mh-h1{font-size:40px;letter-spacing:-.04em}",
    ".mh h2{font-size:32px}",
    ".mh-lead,.mh-stext,.mh-row span{font-size:16px}",
    ".mh-stage{min-height:0;overflow:visible}",
    ".mh-stage::after{display:none}",
    ".mh-bg{position:relative;inset:auto;height:56vh;min-height:340px;max-height:520px}",
    ".mh-stage>.mh-wrap{padding-top:0;padding-bottom:0;margin-top:-64px}",
    ".mh-panel{padding:28px 22px 22px;background:var(--stone);-webkit-backdrop-filter:none;backdrop-filter:none}",
    ".mh-act .mh-b{flex:1 1 100%}",
    ".mh-trust{flex-direction:column;gap:8px}",
    ".mh-scard{display:none}",
    ".mh-row{padding:20px 18px;gap:14px}",
    ".mh-row b{font-size:23px}",
    ".mh-exfig{aspect-ratio:4/4.2;border-radius:160px 160px 4px 4px}",
    ".mh-clist{flex-direction:column;gap:0}",
    ".mh-cbtn{font-size:44px}",
    ".mh-cfig{aspect-ratio:auto;display:flex;flex-direction:column;background:transparent;overflow:visible}",
    ".mh-cfig .mh-cstage{position:relative;aspect-ratio:4/3.6;border-radius:4px;overflow:hidden;background:#E2DED3}",
    ".mh-ccard{position:relative;width:100%;padding:20px 0 0;background:transparent}",
    ".mh-dbar{padding:16px}",
    ".mh-dbar input{width:100%}",
    ".mh-dbar label{flex:1 1 40%}",
    ".mh-dbar .mh-b{flex:1 1 100%}",
    ".mh-dlab{font-size:11px;padding:4px 8px}",
    ".mh-rgrid{grid-template-columns:minmax(0,1fr);gap:32px}",
    ".mh-work:first-child .mh-rfig{aspect-ratio:4/4.4}",
    ".mh-steps{grid-template-columns:minmax(0,1fr)}",
    ".mh-ex,.mh-crafts,.mh-works,.mh-method{padding-top:88px}",
    ".mh-method{padding-bottom:88px}",
    ".mh-studio,.mh-team{padding:88px 0}",
    ".mh-studio{margin-top:88px}",
    ".mh-close{padding:88px 0 96px}",
    "}",
    "@media (prefers-reduced-motion:reduce){.mh *{animation:none!important;transition-duration:.01ms!important}}",
].join("\n")

interface Props {
    defaultLang?: Lang
    heroImage?: string
    whatsapp?: string
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — Home. The old home's arch hero, explore band, craft list, room dimensions,
 * portrait team and message preview, joined with the new copy, studio card, work grid and method.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaHomeLuxury(props: Props) {
    const {
        defaultLang = "fr",
        heroImage = "https://framerusercontent.com/images/YkvqPrv043ny76MKJfsK0155WRo.png",
        whatsapp = "212662585897",
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(
        defaultLang === "en" ? "en" : "fr"
    )
    const [row, setRow] = React.useState(0)
    const [craft, setCraft] = React.useState(0)
    const [view, setView] = React.useState<"photo" | "plan">("photo")
    const [w, setW] = React.useState("4800")
    const [d, setD] = React.useState("3200")
    const [member, setMember] = React.useState(2)
    const [group, setGroup] = React.useState<string | null>(null)
    const stripsRef = React.useRef<HTMLDivElement>(null)
    const pad2 = (n: number) => (n < 10 ? "0" : "") + n
    const showMember = (i: number, focus?: boolean) => {
        const n = (i + TEAM.length) % TEAM.length
        setMember(n)
        const el = stripsRef.current
        if (!el) return
        const c = el.children[n] as HTMLElement | undefined
        if (c && el.scrollWidth > el.clientWidth + 4)
            el.scrollTo({ left: c.offsetLeft, behavior: "smooth" })
        if (focus && c) {
            const b = c.querySelector(".mt-hit") as HTMLElement | null
            if (b) b.focus({ preventScroll: true })
        }
    }
    const pickGroup = (g: string) => {
        if (group === g) {
            setGroup(null)
            return
        }
        setGroup(g)
        showMember(TEAM.findIndex((m) => m.g === g))
    }
    React.useEffect(() => {
        const el = stripsRef.current
        if (!el || el.scrollWidth <= el.clientWidth + 4) return
        const c = el.children[member] as HTMLElement | undefined
        if (c) el.scrollLeft = c.offsetLeft
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    const onStripScroll = () => {
        const el = stripsRef.current
        if (!el || el.scrollWidth <= el.clientWidth + 4) return
        const first = el.children[0] as HTMLElement | undefined
        if (!first) return
        const i = Math.max(
            0,
            Math.min(
                TEAM.length - 1,
                Math.round(el.scrollLeft / (first.offsetWidth + 10))
            )
        )
        if (i !== member) setMember(i)
    }
    const t = T[lang]
    const c = CRAFTS[craft][lang]
    const choose = (l: Lang) => {
        setLang(l)
        try {
            window.localStorage.setItem("mosa-lang", l)
        } catch (e) {}
    }
    const num = (v: string) => {
        const n = parseInt(v.replace(/[^0-9]/g, ""), 10)
        return isFinite(n) && n > 0 ? n : 0
    }
    const fmt = (v: string) => {
        const n = num(v)
        return n
            ? n.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB") + " mm"
            : "— mm"
    }
    const W = Math.min(15000, Math.max(1000, num(w) || 4800))
    const D = Math.min(15000, Math.max(1000, num(d) || 3200))
    const sc = Math.min(300 / W, 170 / D)
    const rw = W * sc
    const rd = D * sc
    const rx = (400 - rw) / 2
    const ry = (250 - rd) / 2 + 6
    const studioHref = URLS.studio + "?w=" + W + "&d=" + D
    const message = t.oMsg.join("\n")
    const waHref =
        "https://wa.me/" +
        whatsapp.replace(/[^0-9]/g, "") +
        "?text=" +
        encodeURIComponent(message)
    const counts = GROUPS.map(
        (g) => [g, TEAM.filter((m) => m.g === g).length] as [string, number]
    )

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            setMotion("on")
    }, [isCanvas])
    React.useEffect(() => {
        const el = root.current
        if (motion !== "on" || !el) return
        const scenes = Array.from(el.querySelectorAll<HTMLElement>("[data-sc]"))
        let raf = 0
        const update = () => {
            raf = 0
            const vh = window.innerHeight
            scenes.forEach((s) => {
                const r = s.getBoundingClientRect()
                if (r.bottom < -vh || r.top > vh * 2) return
                s.style.setProperty(
                    "--p",
                    Math.min(
                        1,
                        Math.max(0, (vh - r.top) / (vh + r.height))
                    ).toFixed(4)
                )
            })
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        update()
        const opts: AddEventListenerOptions = { passive: true, capture: true }
        window.addEventListener("scroll", onScroll, opts)
        const rv = Array.from(el.querySelectorAll("[data-rv]"))
        let io: IntersectionObserver | null = null
        if ("IntersectionObserver" in window) {
            io = new IntersectionObserver(
                (es) =>
                    es.forEach((e) => {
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
            if (io) io.disconnect()
        }
    }, [motion])

    return (
        <section
            ref={root}
            className="mh"
            data-motion={motion}
            lang={lang}
            style={style}
            aria-label={t.aria}
        >
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <header className="mh-hero">
                <div className="mh-wrap mh-hrow">
                    <div
                        className="mh-lang"
                        role="group"
                        aria-label={t.langLabel}
                    >
                        <button
                            type="button"
                            lang="fr"
                            aria-pressed={lang === "fr"}
                            onClick={() => choose("fr")}
                        >
                            FR
                        </button>
                        <button
                            type="button"
                            lang="en"
                            aria-pressed={lang === "en"}
                            onClick={() => choose("en")}
                        >
                            EN
                        </button>
                    </div>
                </div>
                <div className="mh-stage" data-sc="">
                    <div className="mh-bg">
                        <img
                            src={heroImage}
                            alt={t.heroAlt}
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                    <div className="mh-wrap">
                        <div className="mh-panel">
                            <h1 className="mh-h1">
                                {t.h1.map((l, i) => (
                                    <span key={i} className="mh-l">
                                        <span>{l}</span>
                                    </span>
                                ))}
                            </h1>
                            <p className="mh-lead">{t.lead}</p>
                            <div className="mh-act">
                                <a className="mh-b mh-b1" href={URLS.contact}>
                                    {t.start} <i aria-hidden="true">→</i>
                                </a>
                                <a className="mh-b mh-b2" href={URLS.studio}>
                                    {t.studio} <i aria-hidden="true">↗</i>
                                </a>
                            </div>
                            <ul className="mh-trust">
                                {t.trust.map((x) => (
                                    <li key={x}>{x}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <a className="mh-scard" href={URLS.studio}>
                        <span className="ic" aria-hidden="true">
                            3D
                        </span>
                        <span>
                            <b>{t.studioCard[0]}</b>
                            <small>{t.studioCard[1]}</small>
                        </span>
                        <i aria-hidden="true">→</i>
                    </a>
                </div>
            </header>

            <section className="mh-ex" aria-labelledby="mh-x">
                <div className="mh-wrap mh-exg">
                    <div data-rv="">
                        <h2 id="mh-x">{t.exTitle}</h2>
                        <p className="mh-lead">{t.exLead}</p>
                        <ul className="mh-rows">
                            {t.rows.map((r, i) => (
                                <li key={r[0]}>
                                    <a
                                        className="mh-row"
                                        href={r[2]}
                                        data-on={row === i}
                                        onPointerEnter={() => setRow(i)}
                                        onFocus={() => setRow(i)}
                                    >
                                        <div>
                                            <b>{r[0]}</b>
                                            <span>{r[1]}</span>
                                        </div>
                                        <i aria-hidden="true">→</i>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="mh-exfig" aria-hidden="true">
                        <div className="mh-lay" data-on={row === 0}>
                            <img
                                src="https://framerusercontent.com/images/bwDQkOJabfBvoyed55dF7qnv8yE.jpg"
                                alt=""
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                        <div className="mh-lay" data-on={row === 1}>
                            <img
                                src={U("1659930087003-2d64e33181f7", 1400)}
                                alt=""
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="mh-crafts" aria-labelledby="mh-c">
                <div className="mh-wrap">
                    <div className="mh-head" data-rv="">
                        <div>
                            <h2 id="mh-c">{t.cTitle}</h2>
                        </div>
                        <p className="mh-lead">{t.cLead}</p>
                    </div>
                    <div className="mh-cg">
                        <ul className="mh-clist" data-rv="">
                            {CRAFTS.map((x, i) => (
                                <li key={x.href}>
                                    <button
                                        type="button"
                                        className="mh-cbtn"
                                        aria-pressed={craft === i}
                                        onClick={() => setCraft(i)}
                                        onPointerEnter={(e) => {
                                            if (e.pointerType === "mouse")
                                                setCraft(i)
                                        }}
                                    >
                                        {x[lang].name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="mh-cfig">
                            <div className="mh-cstage">
                                {CRAFTS.map((x, i) => (
                                    <div
                                        key={x.href}
                                        className="mh-cimg"
                                        data-on={craft === i}
                                    >
                                        <img
                                            src={x.img}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                ))}
                            </div>
                            <div
                                className="mh-ccard"
                                key={craft + lang}
                                aria-live="polite"
                            >
                                <p>{c.text}</p>
                                <ul>
                                    {c.list.map((l) => (
                                        <li key={l}>{l}</li>
                                    ))}
                                </ul>
                                <a className="mh-u" href={CRAFTS[craft].href}>
                                    {c.more} <i aria-hidden="true">→</i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="mh-call">
                        <a className="mh-u" href={URLS.services}>
                            {t.cAll} <i aria-hidden="true">→</i>
                        </a>
                    </div>
                </div>
            </section>

            <section className="mh-studio" aria-labelledby="mh-s">
                <div className="mh-wrap mh-sg">
                    <div className="mh-dim" data-rv="">
                        <div className="mh-dview" data-sc="">
                            {view === "photo" ? (
                                <>
                                    <img
                                        src={U(
                                            "1628797285815-453c1d0d21e3",
                                            1600
                                        )}
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <span
                                        className="mh-dw"
                                        aria-hidden="true"
                                    />
                                    <span
                                        className="mh-dh"
                                        aria-hidden="true"
                                    />
                                    <span className="mh-dlab w">{fmt(w)}</span>
                                    <span className="mh-dlab h">{fmt(d)}</span>
                                </>
                            ) : (
                                <div className="mh-plan">
                                    <svg
                                        viewBox="0 0 400 250"
                                        role="img"
                                        aria-label={
                                            t.dW +
                                            " " +
                                            fmt(w) +
                                            ", " +
                                            t.dD +
                                            " " +
                                            fmt(d)
                                        }
                                    >
                                        <line
                                            x1={rx}
                                            y1={ry - 14}
                                            x2={rx + rw}
                                            y2={ry - 14}
                                        />
                                        <text
                                            x={200}
                                            y={ry - 20}
                                            textAnchor="middle"
                                        >
                                            {fmt(w)}
                                        </text>
                                        <rect
                                            x={rx}
                                            y={ry}
                                            width={rw}
                                            height={rd}
                                            rx="2"
                                        />
                                        <line
                                            x1={rx - 14}
                                            y1={ry}
                                            x2={rx - 14}
                                            y2={ry + rd}
                                        />
                                        <text
                                            x={rx - 20}
                                            y={ry + rd / 2}
                                            textAnchor="middle"
                                            transform={
                                                "rotate(-90 " +
                                                (rx - 20) +
                                                " " +
                                                (ry + rd / 2) +
                                                ")"
                                            }
                                        >
                                            {fmt(d)}
                                        </text>
                                    </svg>
                                </div>
                            )}
                        </div>
                        <div className="mh-dbar">
                            <div>
                                <b>{t.dTitle}</b>
                                <small>{t.dSub}</small>
                            </div>
                            <label>
                                <span>
                                    {t.dW} <em>({t.unit})</em>
                                </span>
                                <input
                                    inputMode="numeric"
                                    value={w}
                                    onChange={(e) =>
                                        setW(e.target.value.slice(0, 5))
                                    }
                                    aria-label={t.dW + " (" + t.unit + ")"}
                                />
                            </label>
                            <label>
                                <span>
                                    {t.dD} <em>({t.unit})</em>
                                </span>
                                <input
                                    inputMode="numeric"
                                    value={d}
                                    onChange={(e) =>
                                        setD(e.target.value.slice(0, 5))
                                    }
                                    aria-label={t.dD + " (" + t.unit + ")"}
                                />
                            </label>
                            <div
                                className="mh-seg"
                                role="group"
                                aria-label={t.dGroup}
                            >
                                <button
                                    type="button"
                                    aria-pressed={view === "photo"}
                                    onClick={() => setView("photo")}
                                >
                                    {t.dPhoto}
                                </button>
                                <button
                                    type="button"
                                    aria-pressed={view === "plan"}
                                    onClick={() => setView("plan")}
                                >
                                    {t.dPlan}
                                </button>
                            </div>
                            <a className="mh-b mh-b1" href={studioHref}>
                                {t.dCta} <i aria-hidden="true">→</i>
                            </a>
                        </div>
                    </div>
                    <div data-rv="">
                        <h2 id="mh-s">{t.sTitle}</h2>
                        <p className="mh-stext">{t.sText}</p>
                        <ul className="mh-slist">
                            {t.sList.map((x) => (
                                <li key={x}>{x}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="mh-works" aria-labelledby="mh-r">
                <div className="mh-wrap">
                    <div className="mh-head" data-rv="">
                        <div>
                            <h2 id="mh-r">{t.rTitle}</h2>
                        </div>
                        <div>
                            <a className="mh-u" href={URLS.realisations}>
                                {t.rAll} <i aria-hidden="true">→</i>
                            </a>
                        </div>
                    </div>
                    <div className="mh-rgrid" data-rv="">
                        {WORKS.map((x) => (
                            <a
                                key={x.img}
                                className="mh-work"
                                href={URLS.realisations}
                            >
                                <span className="mh-rfig">
                                    <img
                                        src={x.img}
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </span>
                                <b>{x[lang][0]}</b>
                                <small>{x[lang][1]}</small>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mh-method" aria-labelledby="mh-m">
                <div className="mh-wrap">
                    <div data-rv="">
                        <h2 id="mh-m">{t.mTitle}</h2>
                    </div>
                    <ol className="mh-steps" data-rv="">
                        {t.steps.map((s, i) => (
                            <li key={i} className="mh-step">
                                <b aria-hidden="true">{"0" + (i + 1)}</b>
                                <h3>{s[0]}</h3>
                                <p>{s[1]}</p>
                            </li>
                        ))}
                    </ol>
                    <div className="mh-mmore">
                        <a className="mh-u" href={URLS.services}>
                            {t.mMore} <i aria-hidden="true">→</i>
                        </a>
                    </div>
                </div>
            </section>

            <section className="mh-close" aria-labelledby="mh-o">
                <div className="mh-wrap mh-og">
                    <div data-rv="">
                        <h2 id="mh-o">{t.oTitle}</h2>
                        <p className="mh-lead">{t.oLead}</p>
                        <div className="mh-act">
                            <a className="mh-b mh-b1" href={URLS.contact}>
                                {t.oCta} <i aria-hidden="true">→</i>
                            </a>
                            <a
                                className="mh-b mh-b2"
                                href={waHref}
                                target="_blank"
                                rel="noopener"
                            >
                                {t.oWa} <i aria-hidden="true">↗</i>
                            </a>
                        </div>
                    </div>
                    <div data-rv="">
                        <div className="mh-msg" aria-hidden="true">
                            <header>
                                {t.oCard}
                                <span>WhatsApp</span>
                            </header>
                            <div className="mh-bub">
                                {t.oMsg.map((l, i) => (
                                    <p key={i}>
                                        {l}
                                        {i === t.oMsg.length - 1 ? (
                                            <span className="mh-caret" />
                                        ) : null}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </section>
    )
}

addPropertyControls(MosaHomeLuxury, {
    defaultLang: {
        type: ControlType.Enum,
        title: "Langue",
        options: ["fr", "en"],
        optionTitles: ["Français", "English"],
        defaultValue: "fr",
        displaySegmentedControl: true,
    },
    heroImage: { type: ControlType.Image, title: "Photo d’accueil" },
    whatsapp: {
        type: ControlType.String,
        title: "WhatsApp",
        defaultValue: "212662585897",
    },
})
