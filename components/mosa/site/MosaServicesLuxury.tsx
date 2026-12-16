import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type KindId = "cuisine" | "dressing" | "mobilier" | "global"
type WayId = "wa" | "devis" | "visite" | "mesure"

const U = (id: string, w: number) =>
    "https://images.unsplash.com/photo-" +
    id +
    "?auto=format&fit=crop&q=80&w=" +
    w

const IMG = {
    hero: U("1772567732969-c1506edf80a0", 2400),
    cuisine: U("1765766601532-90e9b96320c8", 1400),
    cuisineDetail: U("1617873228868-f64a54e91a01", 700),
    dressing: U("1751806524616-47dd4fabd68d", 1400),
    dressingDetail: U("1738229115082-b5647ffb3503", 800),
    mobilier: U("1701422052139-e72ee5e67249", 1400),
    mobilierDetail: U("1701421052582-9f6935aff566", 700),
    atelier: U("1547609434-b732edfee020", 1600),
    noyer: U("1736506159893-22cca29b8018", 900),
    marbre: U("1762304817469-1d6c808324ee", 900),
    laiton: U("1641985959834-424a4cdd4d49", 900),
    verre: U("1714386450251-54d9276d10dd", 900),
    coulisses: U("1772475385442-9e2c59cab288", 900),
}

const KINDS: KindId[] = ["cuisine", "dressing", "mobilier", "global"]
const KIND_LABEL: Record<Lang, Record<KindId, string>> = {
    fr: {
        cuisine: "Cuisine",
        dressing: "Dressing",
        mobilier: "Mobilier",
        global: "Projet global",
    },
    en: {
        cuisine: "Kitchen",
        dressing: "Wardrobe",
        mobilier: "Furniture",
        global: "Whole home",
    },
}
const KIND_PHRASE: Record<Lang, Record<KindId, string>> = {
    fr: {
        cuisine: "de cuisine",
        dressing: "de dressing",
        mobilier: "de mobilier sur mesure",
        global: "global (plusieurs pièces)",
    },
    en: {
        cuisine: "kitchen project",
        dressing: "wardrobe project",
        mobilier: "bespoke furniture project",
        global: "whole-home project",
    },
}
const CITIES = ["Casablanca", "Rabat", "Marrakech", "Tanger"]
const OTHER = "other"
const cityLabel = (c: string, l: Lang) =>
    c === OTHER
        ? l === "fr"
            ? "Autre ville"
            : "Other city"
        : l === "en" && c === "Tanger"
          ? "Tangier"
          : c
const cityIn = (c: string, l: Lang) =>
    c === OTHER
        ? l === "fr"
            ? "dans une autre ville"
            : "in another city"
        : (l === "fr" ? "à " : "in ") + cityLabel(c, l)
const METIER_URL: Record<string, string> = { cuisines: "/mosa-website/services#cuisines", dressings: "/mosa-website/services#dressings", mobilier: "/mosa-website/services#mobilier" }
const WAYS: WayId[] = ["wa", "devis", "visite", "mesure"]
const pad = (n: number) => (n < 10 ? "0" : "") + n

type ChText = {
    name: string
    title: string
    text: string
    alt: string
    detailAlt: string
    points: string[]
    specs: [string, string][]
    cta: string
}
type Chapter = {
    id: string
    kind: KindId
    img: string
    detail: string
    fr: ChText
    en: ChText
}

const CHAPTERS: Chapter[] = [
    {
        id: "cuisines",
        kind: "cuisine",
        img: IMG.cuisine,
        detail: IMG.cuisineDetail,
        fr: {
            name: "Cuisines",
            title: "L’îlot sculptural, la précision invisible.",
            text: "Une cuisine pensée pour recevoir. Les volumes cachent les zones de préparation, les portes escamotables et des coulisses à fermeture amortie.",
            alt: "Cuisine aux façades sombres et sol en marbre veiné",
            detailAlt: "Gorge de préhension creusée dans une façade en bois",
            points: [
                "Onglets à 45° et veinage continu sur les angles",
                "Îlots en marbre Calacatta, quartzite ou granit flammé",
                "Portes rentrantes sans emprise au sol",
                "Électroménager Gaggenau et Bora encastré à fleur",
            ],
            specs: [
                ["Structure", "Panneaux hydrofuges haute densité 19 mm"],
                ["Coulisses", "Blum Legrabox, acier brossé"],
                ["Plans", "Marbre de Carrare, Taj Mahal ou Dekton 20 mm"],
            ],
            cta: "Démarrer mon projet de cuisine",
        },
        en: {
            name: "Kitchens",
            title: "The sculptural island, invisible precision.",
            text: "A kitchen designed for entertaining. The volumes hide the prep areas, the pocket doors and the soft-close runners.",
            alt: "Dark-fronted kitchen with a veined marble floor",
            detailAlt: "Finger-pull groove carved into a wooden front",
            points: [
                "45° mitred corners with continuous grain",
                "Islands in Calacatta marble, quartzite or flamed granite",
                "Pocket doors with no floor footprint",
                "Gaggenau and Bora appliances fitted flush",
            ],
            specs: [
                ["Structure", "High-density moisture-resistant 19 mm panels"],
                ["Runners", "Blum Legrabox, brushed steel"],
                ["Worktops", "Carrara or Taj Mahal marble, or 20 mm Dekton"],
            ],
            cta: "Start my kitchen project",
        },
    },
    {
        id: "dressings",
        kind: "dressing",
        img: IMG.dressing,
        detail: IMG.dressingDetail,
        fr: {
            name: "Dressings",
            title: "Un dressing conçu comme un écrin.",
            text: "Le dressing devient une pièce à part entière : portes en verre fumé, penderies éclairées en blanc chaud, tiroirs gainés de cuir et rangements à vos mesures.",
            alt: "Dressing éclairé aux portes vitrées et lames de bois",
            detailAlt: "Penderies derrière des portes en verre fumé",
            points: [
                "Profilés en aluminium champagne et laiton brossé",
                "Verre trempé fumé, réfléchissant ou translucide",
                "Tiroirs tapissés de suédine, compartimentés",
                "Éclairage à détection d’ouverture et variateur",
            ],
            specs: [
                ["Verre", "Trempé feuilleté 8 mm teinté bronze"],
                ["Structure", "Montants en aluminium anodisé"],
                ["Maroquinerie", "Cuir pleine fleur à tannage végétal"],
            ],
            cta: "Démarrer mon projet de dressing",
        },
        en: {
            name: "Wardrobes",
            title: "A wardrobe designed like a jewel box.",
            text: "The dressing room becomes a room of its own: smoked-glass doors, warm-white lit hanging rails, leather-lined drawers and storage made to your measurements.",
            alt: "Lit walk-in wardrobe with glass doors and wood slats",
            detailAlt: "Hanging rails behind smoked-glass doors",
            points: [
                "Champagne aluminium and brushed brass profiles",
                "Tempered glass: smoked, reflective or translucent",
                "Suede-lined, compartmented drawers",
                "Door-activated lighting with dimmer",
            ],
            specs: [
                ["Glass", "8 mm laminated tempered, bronze tint"],
                ["Frame", "Anodised aluminium uprights"],
                ["Leather", "Full-grain, vegetable-tanned"],
            ],
            cta: "Start my wardrobe project",
        },
    },
    {
        id: "mobilier",
        kind: "mobilier",
        img: IMG.mobilier,
        detail: IMG.mobilierDetail,
        fr: {
            name: "Mobilier",
            title: "Habiller les murs, orchestrer la lumière.",
            text: "Bibliothèques toute hauteur, panneaux cannelés, portes affleurantes et claustras qui structurent les pièces de réception.",
            alt: "Salon avec un mur entier habillé de bois cannelé",
            detailAlt: "Mur de tête de lit en lames de bois cannelé",
            points: [
                "Fil du bois continu sur des murs entiers",
                "Portes invisibles, charnières réglables en trois dimensions",
                "Passage de câbles et intégration acoustique cachés",
                "Vernis mats effet bois brut, sans jaunissement",
            ],
            specs: [
                ["Essences", "Chêne européen, noyer Canaletto, frêne olivier"],
                ["Hauteur", "Jusqu’à 3,60 m sans traverse"],
                ["Fixations", "Supports muraux invisibles, charges lourdes"],
            ],
            cta: "Démarrer mon projet de mobilier",
        },
        en: {
            name: "Furniture",
            title: "Dressing the walls, orchestrating the light.",
            text: "Floor-to-ceiling bookcases, fluted panels, flush doors and screens that give shape to your living spaces.",
            alt: "Living room with a full wall of fluted wood",
            detailAlt: "Headboard wall in fluted wood slats",
            points: [
                "Continuous wood grain across entire walls",
                "Hidden doors with 3D-adjustable hinges",
                "Concealed cable routing and acoustic integration",
                "Matt raw-wood varnishes that never yellow",
            ],
            specs: [
                ["Species", "European oak, Canaletto walnut, olive ash"],
                ["Height", "Up to 3.60 m without a rail"],
                ["Fixings", "Invisible wall brackets, heavy loads"],
            ],
            cta: "Start my furniture project",
        },
    },
]

const MATERIALS = [
    {
        img: IMG.noyer,
        fr: {
            name: "Noyer",
            note: "Veinage continu d’une porte à l’autre",
            alt: "Bois de noyer, fil apparent",
        },
        en: {
            name: "Walnut",
            note: "Continuous grain from one door to the next",
            alt: "Walnut wood grain",
        },
    },
    {
        img: IMG.marbre,
        fr: {
            name: "Marbre",
            note: "Adouci, traité contre l’eau et les graisses",
            alt: "Marbre blanc veiné",
        },
        en: {
            name: "Marble",
            note: "Honed and sealed against water and grease",
            alt: "Veined white marble",
        },
    },
    {
        img: IMG.laiton,
        fr: {
            name: "Laiton",
            note: "Brossé à la main, sans effet miroir",
            alt: "Poignée en laiton brossé posée sur du marbre",
        },
        en: {
            name: "Brass",
            note: "Hand-brushed, never mirror-bright",
            alt: "Brushed brass handle resting on marble",
        },
    },
    {
        img: IMG.verre,
        fr: {
            name: "Verre fumé",
            note: "Trempé feuilleté 8 mm, teinte bronze",
            alt: "Dressing sombre aux portes en verre fumé",
        },
        en: {
            name: "Smoked glass",
            note: "8 mm laminated tempered glass, bronze tint",
            alt: "Dark wardrobe with smoked-glass doors",
        },
    },
    {
        img: IMG.coulisses,
        fr: {
            name: "Coulisses",
            note: "Fermeture amortie et silencieuse",
            alt: "Tiroir en bois ouvert sur ses coulisses",
        },
        en: {
            name: "Runners",
            note: "Soft, silent closing",
            alt: "Open wooden drawer on its runners",
        },
    },
]

const STEPS = [
    {
        fr: {
            when: "Semaine 1",
            title: "On dessine chez vous.",
            why: "Parce qu’un plan qu’on ne peut pas traverser reste un pari.",
            text: "Relevé des cotes, lumière réelle, gestes du quotidien : le projet part de votre pièce, pas d’un catalogue.",
            out: "Plan à l’échelle + rendu 3D",
        },
        en: {
            when: "Week 1",
            title: "We draw in your home.",
            why: "Because a plan you cannot walk through is still a gamble.",
            text: "Measurements, real light, daily habits: the project starts in your room, not in a catalogue.",
            out: "Scaled plan + 3D render",
        },
    },
    {
        fr: {
            when: "Semaines 2–3",
            title: "On met la matière sur la table.",
            why: "Parce qu’une couleur à l’écran n’a jamais remplacé un bois sous la main.",
            text: "Vous touchez les chants, les poignées, les pierres. On arrête la finition ensemble, échantillon en main.",
            out: "Palette validée + devis ferme",
        },
        en: {
            when: "Weeks 2–3",
            title: "We put the material on the table.",
            why: "Because a colour on screen has never replaced wood under the hand.",
            text: "You touch the edges, the handles, the stone. We settle the finish together, sample in hand.",
            out: "Signed palette + fixed quote",
        },
    },
    {
        fr: {
            when: "Semaines 4–9",
            title: "On réalise chez vous, à la main.",
            why: "Parce qu’un meuble fait sur place épouse vos murs, même quand ils ne sont pas droits.",
            text: "Notre équipe s’installe chez vous et réalise chaque meuble à la main, d’après le plan validé avec vous ou votre architecte. La maison est protégée pendant tout le travail.",
            out: "Des meubles ajustés à vos murs",
        },
        en: {
            when: "Weeks 4–9",
            title: "We build it in your home, by hand.",
            why: "Because furniture made on site follows your walls, even when they are not straight.",
            text: "Our team sets up in your home and builds each piece by hand, following the plan agreed with you or your architect. Your home stays protected throughout.",
            out: "Furniture fitted to your walls",
        },
    },
    {
        fr: {
            when: "Jour J",
            title: "On règle, on nettoie, on vous remet la pièce.",
            why: "Parce que les deux derniers centimètres sont ceux que vous vivez vingt ans.",
            text: "Réglage des portes et des coulisses, nettoyage, dernière visite ensemble. On ne part pas avant que tout ferme sans un bruit.",
            out: "Pièce prête + garantie 10 ans",
        },
        en: {
            when: "Day one",
            title: "We adjust, clean and hand the room over.",
            why: "Because the last two centimetres are the ones you live with for twenty years.",
            text: "Doors and runners adjusted, the room cleaned, a last walk-through together. We don’t leave until everything closes without a sound.",
            out: "Room ready + 10-year warranty",
        },
    },
]

const T = {
    fr: {
        aria: "Services Mosa Cucina",
        langLabel: "Langue",
        eye: "Services",
        lead: "Un conseiller vous suit de la première esquisse à la pose, et notre équipe réalise chaque pièce à la main, directement chez vous.",
        start: "Démarrer un projet",
        work: "Voir les réalisations",
        workShort: "Réalisations",
        heroAlt: "Cuisine en bois clair avec îlot en marbre et suspension",
        capEye: "Fait main, chez vous",
        cap: "Dessiné pour votre pièce, réalisé chez vous.",
        factsAria: "Mosa Cucina en bref",
        fShowroom: "Notre showroom",
        fDelay: (d: string) => d + " sem.",
        fDelayLabel: "du devis signé à la pose",
        fYears: (y: string) => y + " ans",
        fProjects: (p: string) => "d’expérience, " + p + " projets réalisés",
        fGuarantee: "10 ans",
        fGuaranteeLabel: "de garantie sur la structure et les mécanismes",
        brandsLabel: "Mécanismes et équipements",
        svcEye: "Trois métiers",
        svcTitle: "Une seule équipe, de la cuisine au dressing.",
        svcLead:
            "Chaque projet est dessiné puis réalisé chez vous par la même équipe, pour que la cuisine, le dressing et le salon parlent la même langue.",
        matEye: "Matières",
        matTitle: "Les détails qu’on touche chaque jour.",
        matLead:
            "Vous voyez et touchez chaque matière au showroom avant de décider.",
        matHint: "Faites défiler",
        mEye: "La méthode",
        mTitle: "Quatre étapes, un seul interlocuteur.",
        mLead: "Votre architecte d’intérieur dédié suit le projet du relevé des cotes jusqu’à la réception.",
        mAlt: "Cuisine en bois clair avec îlot en marbre et suspension",
        sEye: "Votre projet",
        sTitle: "Par où voulez-vous commencer ?",
        sLead: "Quatre façons de nous rencontrer. Chacune prépare votre message WhatsApp : il ne reste qu’à l’envoyer.",
        ways: {
            wa: ["Écrire sur WhatsApp", "Une question, une première idée"],
            devis: ["Demander un devis", "Votre projet décrit en une minute"],
            visite: [
                "Visiter le showroom",
                "Touchez les matières et les finitions",
            ],
            mesure: [
                "Mesures à domicile",
                "Gratuit : un technicien vient chez vous",
            ],
        } as Record<WayId, string[]>,
        lKind: "Type de projet",
        lCity: "Ville",
        lName: "Nom",
        lPhone: "Téléphone",
        lMsg: "Votre projet (facultatif)",
        phMsg: "Dimensions, style, délai souhaité…",
        lDay: "Jour",
        lTime: "Moment",
        lDistrict: "Quartier (facultatif)",
        phDistrict: "Ex. Anfa, Agdal, Guéliz",
        days: { week: "En semaine", sat: "Samedi" } as Record<string, string>,
        times: { am: "Matin", pm: "Après-midi" } as Record<string, string>,
        preview: "Votre message",
        send: {
            wa: "Envoyer sur WhatsApp",
            devis: "Préparer ma demande",
            visite: "Réserver ma visite",
            mesure: "Demander la prise de mesures",
        } as Record<WayId, string>,
        note: "Le message s’ouvre dans WhatsApp, prêt à envoyer.",
        err: "Indiquez votre nom et votre téléphone pour que l’on puisse vous rappeler.",
        place: "Showroom",
        full: "Vous préférez un formulaire classique ?",
        fullLink: "Formulaire complet",
    },
    en: {
        aria: "Mosa Cucina services",
        langLabel: "Language",
        eye: "Services",
        lead: "One advisor follows your project from the first sketch to installation. Our team then makes every piece by hand, right in your home.",
        start: "Start a project",
        work: "See our work",
        workShort: "Our work",
        heroAlt: "Light wood kitchen with a marble island and a pendant light",
        capEye: "Handmade in your home",
        cap: "Drawn for your room, made in your home.",
        factsAria: "Mosa Cucina at a glance",
        fShowroom: "Our showroom",
        fDelay: (d: string) => d + " weeks",
        fDelayLabel: "from signed quote to installation",
        fYears: (y: string) => y + " years",
        fProjects: (p: string) => "of experience, " + p + " homes completed",
        fGuarantee: "10 years",
        fGuaranteeLabel: "guarantee on structure and mechanisms",
        brandsLabel: "Mechanisms and appliances",
        svcEye: "Three crafts",
        svcTitle: "One team, from kitchen to wardrobe.",
        svcLead:
            "Every project is drawn, then made in your home by the same team, so the kitchen, the wardrobe and the living room speak the same language.",
        matEye: "Materials",
        matTitle: "The details you touch every day.",
        matLead:
            "You see and touch every material in the showroom before you decide.",
        matHint: "Keep scrolling",
        mEye: "The method",
        mTitle: "Four steps, one point of contact.",
        mLead: "Your dedicated interior designer follows the project from the first measurements to the handover.",
        mAlt: "Light wood kitchen with a marble island and pendant light",
        sEye: "Your project",
        sTitle: "How would you like to start?",
        sLead: "Four ways to meet us. Each one prepares your WhatsApp message, so all you do is press send.",
        ways: {
            wa: ["Message on WhatsApp", "A question, a first idea"],
            devis: ["Request a quote", "Describe your project in a minute"],
            visite: ["Visit the showroom", "Touch the materials and finishes"],
            mesure: ["Home measurement", "Free: a technician comes to you"],
        } as Record<WayId, string[]>,
        lKind: "Project type",
        lCity: "City",
        lName: "Name",
        lPhone: "Phone",
        lMsg: "Your project (optional)",
        phMsg: "Dimensions, style, ideal timing…",
        lDay: "Day",
        lTime: "Time",
        lDistrict: "Neighbourhood (optional)",
        phDistrict: "E.g. Anfa, Agdal, Guéliz",
        days: { week: "Weekday", sat: "Saturday" } as Record<string, string>,
        times: { am: "Morning", pm: "Afternoon" } as Record<string, string>,
        preview: "Your message",
        send: {
            wa: "Send on WhatsApp",
            devis: "Prepare my request",
            visite: "Book my visit",
            mesure: "Request a measurement",
        } as Record<WayId, string>,
        note: "The message opens in WhatsApp, ready to send.",
        err: "Add your name and phone number so we can call you back.",
        place: "Showroom",
        full: "Prefer a classic form?",
        fullLink: "Full contact form",
    },
}

const V2 = {
    fr: {
        heroEye: "Services · Casablanca",
        heroLead:
            "Trois savoir-faire, une seule maison. Nous dessinons chaque pièce, puis la réalisons à la main chez vous — de la cuisine ouverte au dressing qui se referme comme un écrin.",
        scroll: "Faites défiler",
        tiles: [
            { k: "01", t: "Cuisines", s: "L’îlot, la matière, la lumière" },
            { k: "02", t: "Dressings", s: "Verre fumé, cuir, lumière" },
            { k: "03", t: "Mobilier", s: "Le bois dessine l’espace" },
        ],
        band: [
            "Noyer",
            "Marbre",
            "Laiton brossé",
            "Verre fumé",
            "Coulisses Blum",
            "Fait main, chez vous",
        ],
        factsEye: "En bref",
        svcEye: "Trois métiers",
        svcTitle: "Une maison, trois gestes.",
        svcLead:
            "La même équipe dessine la cuisine, ferme le dressing et habille les murs. Chaque métier prend la lumière à son tour.",
        matEye: "Matières",
        matTitle: "Ce que la main reconnaît.",
        matLead:
            "Cinq matières que vous touchez au showroom avant de choisir. Pas d’échantillon plastique, pas de rendu approximatif.",
        matHint: "Glissez pour parcourir",
        mTitle: "Du premier trait à la dernière clé.",
        mLead:
            "Quatre moments, une même exigence : que ce qui a été dessiné soit exactement ce que vous ouvrez, fermez et vivez chaque jour.",
        mWhyLabel: "Pourquoi",
        mOutLabel: "Ce que vous recevez",
        mPromise: [
            "Un interlocuteur, du début à la fin.",
            "Un devis ferme, sans supplément surprise.",
            "Un délai écrit noir sur blanc.",
        ],
        mAfter: "Et si quelque chose grince dans deux ans, on revient.",
        mAfterCta: "Poser une question",
        mAlt: "Cuisine en bois clair avec îlot en marbre et suspension",
    },
    en: {
        heroEye: "Services · Casablanca",
        heroLead:
            "Three crafts, one house. We design every piece, then make it by hand in your home — from the open kitchen to the wardrobe that closes like a jewel box.",
        scroll: "Scroll",
        tiles: [
            { k: "01", t: "Kitchens", s: "The island, the material, the light" },
            { k: "02", t: "Wardrobes", s: "Smoked glass, leather, light" },
            { k: "03", t: "Furniture", s: "Wood draws the space" },
        ],
        band: [
            "Walnut",
            "Marble",
            "Brushed brass",
            "Smoked glass",
            "Blum runners",
            "Handmade in your home",
        ],
        factsEye: "At a glance",
        svcEye: "Three crafts",
        svcTitle: "One house, three gestures.",
        svcLead:
            "The same team designs the kitchen, closes the wardrobe and dresses the walls. Each craft takes the light in turn.",
        matEye: "Materials",
        matTitle: "What the hand recognises.",
        matLead:
            "Five materials you touch in the showroom before deciding. No plastic samples, no rough renders.",
        matHint: "Drag to browse",
        mTitle: "From the first line to the last key.",
        mLead:
            "Four moments, one standard: what was drawn must be exactly what you open, close and live with every day.",
        mWhyLabel: "Why",
        mOutLabel: "What you receive",
        mPromise: [
            "One contact, from start to finish.",
            "A fixed quote, no surprise extras.",
            "A deadline in writing.",
        ],
        mAfter: "And if something creaks in two years, we come back.",
        mAfterCta: "Ask a question",
        mAlt: "Light wood kitchen with a marble island and pendant light",
    },
}

const css = [
    '.ms{--stone:#EFEDE6;--mist:#E6E2D6;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--pale:#D9DFC6;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--nav:76px;--pad:max(40px,calc((100% - 1360px) / 2));position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}',
    ".ms *{box-sizing:border-box}",
    ".ms img{display:block;width:100%;height:100%;object-fit:cover}",
    ".ms-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}",
    ".ms-eye{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:12px}",
    '.ms-eye::before{content:"";width:28px;height:1px;background:currentColor}',
    ".ms h1,.ms h2,.ms h3{margin:0;font-weight:500;letter-spacing:-.035em;text-wrap:balance}",
    ".ms p{text-wrap:pretty}",
    ".ms h2{font-size:clamp(38px,4.2cqi,64px);line-height:1.02;margin-top:0}",
    ".ms-sm{display:none}",

    '.ms-b{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:56px;padding:0 26px;border-radius:3px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    ".ms-b:active{transform:scale(.97)}",
    ".ms-b i{font-style:normal;display:inline-block;transition:transform .22s var(--e)}",
    ".ms-b1{background:var(--olive);color:var(--stone)}",
    ".ms-b2{background:transparent;color:var(--olive);box-shadow:inset 0 0 0 1.5px var(--olive)}",
    ".ms a:focus-visible,.ms button:focus-visible{outline:2px solid var(--olive);outline-offset:3px}",
    "@media (hover:hover){.ms-b1:hover{background:var(--ink)}.ms-b2:hover{background:rgba(75,91,48,.08)}.ms-b1:hover i{transform:translateX(4px)}.ms-b2:hover i{transform:translate(3px,-3px)}}",
    ".ms-u{position:relative;color:inherit;text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:10px;padding:10px 0;min-height:44px}",
    '.ms-u::after,.ms-u::before{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:currentColor}',
    ".ms-u::before{opacity:.25}",
    ".ms-u::after{transform-origin:right;transform:scaleX(.0001);transition:transform .45s var(--e)}",
    ".ms-u i{font-style:normal;transition:transform .22s var(--e)}",
    "@media (hover:hover){.ms-u:hover::after{transform-origin:left;transform:none}.ms-u:hover i{transform:translateX(4px)}}",

    ".ms-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);transition:background-color .3s var(--e),box-shadow .3s var(--e)}",
    '.ms-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    ".ms-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}",
    ".ms-lang button:active{transform:scale(.96)}",
    "@media (hover:hover){.ms-lang button[aria-pressed=false]:hover{color:var(--ink)}}",

    ".ms-hero{position:relative}",
    '.ms-stage{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,26%) minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr);grid-template-areas:"eye eye eye" "h h h" "lead slot act";column-gap:48px;row-gap:24px;padding:28px var(--pad) 40px;min-height:880px;overflow:hidden}',
    ".ms-hrow{grid-area:eye;display:flex;justify-content:space-between;align-items:center;gap:24px;position:relative;z-index:2}",
    ".ms .ms-h1{grid-area:h;position:relative;z-index:2;font-size:clamp(56px,7.4cqi,124px);line-height:.96;letter-spacing:-.048em}",
    ".ms-l{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}",
    ".ms-l>span{display:block}",
    ".ms-l+.ms-l{text-align:right}",
    ".ms-hlead{grid-area:lead;align-self:end;display:flex;flex-direction:column;gap:28px;position:relative;z-index:2;max-width:400px}",
    ".ms-hlead>p{margin:0;font-size:17px;line-height:1.6;color:var(--muted)}",
    ".ms-index{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}",
    ".ms-index a{display:grid;grid-template-columns:36px 1fr auto;align-items:center;padding:12px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none;font-size:16px;font-weight:500;transition:padding .35s var(--e)}",
    ".ms-index span{font-size:12px;color:var(--olive);letter-spacing:.08em;font-variant-numeric:tabular-nums}",
    ".ms-index i{font-style:normal;transition:transform .25s var(--e)}",
    "@media (hover:hover){.ms-index a:hover{padding-left:8px}.ms-index a:hover i{transform:translateY(3px)}}",
    ".ms-hact{grid-area:act;align-self:end;justify-self:end;display:flex;flex-direction:column;align-items:stretch;gap:12px;position:relative;z-index:2;min-width:250px}",
    ".ms-hact .ms-b{justify-content:space-between}",
    ".ms-slot{grid-area:slot;position:relative;min-height:300px}",
    ".ms-slot-img{position:absolute;inset:0;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3}",
    ".ms-hm,.ms-hcap{display:none}",
    ".ms[data-motion=on] .ms-hero{height:calc(100vh - var(--nav) + 140vh)}",
    ".ms[data-motion=on] .ms-stage{position:sticky;top:var(--nav);height:calc(100vh - var(--nav));min-height:0}",
    ".ms[data-motion=on] .ms-slot-img{visibility:hidden}",
    ".ms[data-motion=on] .ms-hm{display:block;position:absolute;inset:0;z-index:1;--k:calc(1 - var(--q,0));clip-path:inset(calc(var(--t,40%) * var(--k)) calc(var(--r,37%) * var(--k)) calc(var(--b,5%) * var(--k)) calc(var(--l,37%) * var(--k)) round calc(var(--rad,180px) * var(--k)) calc(var(--rad,180px) * var(--k)) calc(4px * var(--k)) calc(4px * var(--k)))}",
    ".ms-hm-in{position:absolute;inset:0;background:#E2DED3}",
    ".ms-hm img{transform:scale(calc(1.16 - .16 * var(--q,0)));transform-origin:50% 60%}",
    '.ms-hm::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,36,23,0) 30%,rgba(28,36,23,.72) 100%);opacity:var(--o,0);pointer-events:none}',
    ".ms[data-motion=on] .ms-hcap{display:flex;flex-direction:column;gap:20px;position:absolute;left:var(--pad);right:var(--pad);bottom:clamp(40px,7vh,80px);z-index:3;color:var(--stone);opacity:var(--o,0);transform:translateY(calc((1 - var(--o,0)) * 40px));pointer-events:none}",
    ".ms-hcap .ms-eye{color:var(--pale)}",
    ".ms .ms-hcap-t{margin:0;font-size:clamp(40px,5.4cqi,88px);line-height:1;letter-spacing:-.04em;font-weight:500;max-width:15ch}",
    ".ms[data-motion=on] .ms-h1 .ms-l:first-child{transform:translateX(calc(var(--q,0) * -22%));opacity:calc(1 - var(--q,0) * 1.7)}",
    ".ms[data-motion=on] .ms-h1 .ms-l+.ms-l{transform:translateX(calc(var(--q,0) * 22%));opacity:calc(1 - var(--q,0) * 1.7)}",
    ".ms[data-motion=on] .ms-hrow .ms-eye,.ms[data-motion=on] .ms-hlead,.ms[data-motion=on] .ms-hact{opacity:calc(1 - var(--q,0) * 2.4);translate:0 calc(var(--q,0) * 40px)}",
    ".ms-stage[data-x] .ms-hrow .ms-eye,.ms-stage[data-x] .ms-hlead,.ms-stage[data-x] .ms-hact,.ms-stage[data-x] .ms-h1{visibility:hidden}",
    ".ms-stage[data-x] .ms-lang{background:rgba(28,36,23,.4);box-shadow:inset 0 0 0 1px rgba(239,237,230,.35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}",
    ".ms-stage[data-x] .ms-lang button[aria-pressed=false]{color:var(--stone)}",
    ".ms-stage[data-x] .ms-lang button[aria-pressed=true]{background:var(--stone);color:var(--ink)}",

    ".ms-facts-sec{padding-top:72px}",
    ".ms-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--line);border-bottom:1px solid var(--line)}",
    ".ms-fact{padding:32px 28px 32px 0;display:flex;flex-direction:column;gap:8px}",
    ".ms-fact+.ms-fact{padding-left:28px;border-left:1px solid var(--line)}",
    ".ms-fact b{font-weight:500;font-size:clamp(28px,2.8cqi,44px);letter-spacing:-.03em;line-height:1.05;font-variant-numeric:tabular-nums}",
    ".ms-fact span{font-size:15px;color:var(--muted);line-height:1.5}",
    ".ms-brands{margin:0;padding:20px 0;display:flex;flex-wrap:wrap;gap:8px 24px;align-items:baseline;justify-content:space-between;border-bottom:1px solid var(--line);font-size:15px;color:var(--muted)}",
    ".ms-brands b{font-weight:500;color:var(--ink);letter-spacing:.02em}",

    ".ms-svc{padding:150px 0 60px}",
    ".ms-svc-head{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:56px;align-items:end;margin-bottom:64px}",
    ".ms-svc-lead,.ms-method-lead,.ms-start-lead{margin:0;font-size:18px;line-height:1.6;color:var(--muted);max-width:440px}",
    ".ms-svc-grid{display:grid;grid-template-columns:minmax(0,1fr)}",
    ".ms-svc-stick{display:none}",
    ".ms-ch{padding:64px 0;border-top:1px solid var(--line);scroll-margin-top:calc(var(--nav) + 16px)}",
    ".ms-ch-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(48px,7cqi,112px);align-items:center;width:100%}",
    ".ms-ch[data-flip=true] .ms-ch-pic{order:2}",
    ".ms-ch-pic{position:relative;padding-bottom:48px}",
    ".ms-ch-fig{aspect-ratio:4/5;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3}",
    ".ms-ch-fig img{transition:transform 1s var(--e)}",
    "@media (hover:hover){.ms-ch-pic:hover .ms-ch-fig img{transform:scale(1.03)}}",
    ".ms-ch-det{position:absolute;right:-24px;bottom:0;width:36%;aspect-ratio:1;border:10px solid var(--stone);border-radius:4px;overflow:hidden;background:#E2DED3}",
    ".ms-ch[data-flip=true] .ms-ch-det{right:auto;left:-24px}",
    ".ms-ch-body{display:flex;flex-direction:column;gap:22px;max-width:540px}",
    ".ms .ms-ch-body h3{font-size:clamp(34px,3.5cqi,54px);line-height:1.04;letter-spacing:-.035em}",
    ".ms-ch-text{margin:0;font-size:18px;line-height:1.65;color:var(--muted)}",
    ".ms-list{list-style:none;margin:4px 0 0;padding:0;border-top:1px solid var(--line)}",
    ".ms-list li{display:grid;grid-template-columns:28px 1fr;gap:12px;padding:13px 0;border-bottom:1px solid var(--line);font-size:16px;line-height:1.5}",
    ".ms-list li span{font-size:12px;color:var(--olive);padding-top:4px;font-variant-numeric:tabular-nums}",
    ".ms-spec{margin:0;display:grid;grid-template-columns:auto 1fr;column-gap:24px;row-gap:10px;padding:20px 24px;background:var(--mist);border-radius:4px;font-size:15px;line-height:1.45}",
    ".ms-spec dt{color:var(--muted)}",
    ".ms-spec dd{margin:0;text-align:right;font-weight:500}",
    ".ms-stack-wrap{position:relative;flex:1;min-height:0}",
    ".ms-stack{position:absolute;inset:0;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3;isolation:isolate}",
    ".ms-layer{position:absolute;inset:0;clip-path:inset(100% 0 0 0);transition:clip-path 1.2s var(--e)}",
    ".ms-layer[data-on=true]{clip-path:inset(0 0 0 0)}",
    ".ms-layer img{scale:1.18;transition:scale 1.8s var(--e)}",
    ".ms-layer[data-on=true] img{scale:1}",
    ".ms-stack-det{position:absolute;right:-32px;bottom:40px;width:34%;aspect-ratio:1;border:10px solid var(--stone);border-radius:4px;overflow:hidden;background:#E2DED3;z-index:2}",
    ".ms-stack-det img{position:absolute;inset:0;opacity:0;scale:1.08;transition:opacity .9s var(--e),scale 1.4s var(--e)}",
    ".ms-stack-det img[data-on=true]{opacity:1;scale:1}",
    ".ms-stack-meta{display:flex;align-items:baseline;gap:10px;padding-top:16px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}",
    ".ms-roll{display:inline-flex;flex-direction:column;height:1.1em;overflow:hidden;line-height:1.1;font-size:28px;color:var(--ink);font-weight:500;font-variant-numeric:tabular-nums;letter-spacing:-.02em}",
    ".ms-roll span{transform:translateY(calc(var(--a,0) * -100%));transition:transform .8s var(--e)}",
    ".ms-stack-name{margin-left:auto;font-weight:500;font-size:18px;color:var(--ink)}",
    "@container (min-width:1001px){",
    ".ms[data-motion=on] .ms-svc-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:clamp(64px,7cqi,120px)}",
    ".ms[data-motion=on] .ms-svc-stick{display:flex;flex-direction:column;gap:18px;position:sticky;top:calc(var(--nav) + 4vh);height:calc(100vh - var(--nav) - 8vh);align-self:start}",
    ".ms[data-motion=on] .ms-ch-pic{display:none}",
    ".ms[data-motion=on] .ms-ch-in{grid-template-columns:minmax(0,1fr)}",
    ".ms[data-motion=on] .ms-ch{min-height:calc(100vh - var(--nav));display:flex;align-items:center;padding:6vh 0}",
    ".ms[data-motion=on] .ms-ch-body{opacity:.18;translate:0 28px;transition:opacity .8s var(--e),translate 1s var(--e)}",
    ".ms[data-motion=on] .ms-ch[data-active] .ms-ch-body{opacity:1;translate:0 0}",
    ".ms[data-motion=on] .ms-stack-name{animation:ms-fade .6s var(--e) backwards}",
    "}",

    ".ms-hz{position:relative;background:var(--mist)}",
    ".ms-hz-stage{position:relative;padding:120px 0;overflow:hidden}",
    ".ms-hz-track{position:relative;display:flex;align-items:flex-end;gap:20px;padding:0 var(--pad);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:var(--pad);scrollbar-width:none}",
    ".ms-hz-track::-webkit-scrollbar{display:none}",
    ".ms-hz-intro{flex:0 0 min(440px,82%);display:flex;flex-direction:column;gap:24px;padding-right:48px;align-self:center;scroll-snap-align:start}",
    ".ms .ms-hz-intro h2{margin-top:0}",
    ".ms-hz-intro>p:not(.ms-eye){margin:0;font-size:18px;line-height:1.6;color:var(--muted)}",
    ".ms-hz-hint{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:var(--olive)}",
    ".ms-hz-hint i{font-style:normal}",
    ".ms-hz-tile{position:relative;flex:0 0 auto;width:clamp(240px,24cqi,360px);aspect-ratio:3/4;margin:0;border-radius:4px;overflow:hidden;background:#D8D3C6;scroll-snap-align:start}",
    ".ms-hz-tile:nth-of-type(even){margin-bottom:72px}",
    ".ms-hz-tile img{scale:1.12;translate:calc((.5 - var(--p,.5)) * 6%) 0;transition:scale 1s var(--e)}",
    "@media (hover:hover){.ms-hz-tile:hover img{scale:1.15}}",
    '.ms-hz-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,36,23,0) 48%,rgba(28,36,23,.74));pointer-events:none}',
    ".ms-hz-tile figcaption{position:absolute;left:22px;right:22px;bottom:20px;z-index:1;color:var(--stone);display:flex;flex-direction:column;gap:6px}",
    ".ms-hz-tile figcaption span{font-size:12px;letter-spacing:.1em;color:var(--pale);font-variant-numeric:tabular-nums}",
    ".ms-hz-tile figcaption b{font-weight:500;font-size:26px;letter-spacing:-.02em;line-height:1.1}",
    ".ms-hz-tile figcaption small{font-size:14px;line-height:1.45;color:rgba(239,237,230,.82)}",
    ".ms-hz-bar{display:none}",
    '.ms-hz[data-pin="1"] .ms-hz-stage{position:sticky;top:var(--nav);height:calc(100vh - var(--nav));padding:0;display:flex;flex-direction:column;justify-content:center}',
    '.ms-hz[data-pin="1"] .ms-hz-track{overflow:visible;scroll-snap-type:none;transform:translate3d(calc(var(--p,0) * var(--dist,0px) * -1),0,0);will-change:transform}',
    '.ms-hz[data-pin="1"] .ms-hz-tile{width:auto;height:min(60vh,560px)}',
    '.ms-hz[data-pin="1"] .ms-hz-hint{display:inline-flex}',
    '.ms-hz[data-pin="1"] .ms-hz-bar{display:block;position:absolute;left:var(--pad);right:var(--pad);bottom:clamp(24px,5vh,48px);height:1px;background:var(--line)}',
    ".ms-hz-bar i{position:absolute;inset:0;background:var(--olive);transform-origin:left;transform:scaleX(var(--p,0))}",

    ".ms-method{background:var(--ink);color:var(--stone);padding:150px 0}",
    ".ms-method .ms-eye{color:var(--sage)}",
    ".ms-method-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(56px,7cqi,120px);align-items:start}",
    ".ms-method-side{position:sticky;top:calc(var(--nav) + 5vh);display:flex;flex-direction:column;gap:24px}",
    ".ms .ms-method-side h2{margin-top:0}",
    ".ms-method .ms-method-lead{color:rgba(239,237,230,.72)}",
    ".ms-par{margin:16px 0 0;aspect-ratio:16/10;border-radius:4px;overflow:hidden;background:#2A3324}",
    ".ms-par img{scale:1.2;translate:0 calc((var(--p,.5) - .5) * -12%);filter:saturate(.85)}",
    ".ms-steps-wrap{position:relative;padding-left:56px}",
    ".ms-steps-line{position:absolute;left:4px;top:10px;bottom:10px;width:1px;background:rgba(239,237,230,.16)}",
    ".ms-steps-line i{position:absolute;inset:0;background:var(--sage);transform-origin:top;transform:scaleY(var(--p,1))}",
    ".ms-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}",
    ".ms-step{position:relative;display:flex;flex-direction:column;gap:14px;padding:0 0 80px}",
    ".ms-step:last-child{padding-bottom:0}",
    '.ms-step::before{content:"";position:absolute;left:-56px;top:6px;width:9px;height:9px;border-radius:50%;background:var(--ink);box-shadow:inset 0 0 0 1.5px var(--sage);transition:background-color .4s var(--e),box-shadow .4s var(--e)}',
    ".ms-step[data-lit]::before{background:var(--sage);box-shadow:0 0 0 6px rgba(185,196,154,.18)}",
    ".ms-step-n{font-size:clamp(44px,4cqi,64px);line-height:1;font-weight:400;letter-spacing:-.04em;color:var(--sage);font-variant-numeric:tabular-nums}",
    ".ms .ms-step h3{font-size:clamp(24px,2cqi,30px);line-height:1.15;letter-spacing:-.02em}",
    ".ms-step p{margin:0;font-size:17px;line-height:1.65;color:rgba(239,237,230,.72);max-width:460px}",
    ".ms-step small{font-size:13px;line-height:1.5;color:rgba(239,237,230,.55);padding-top:12px;border-top:1px solid rgba(239,237,230,.12);max-width:460px}",
    ".ms[data-motion=on] .ms-step{opacity:.3;transition:opacity .7s var(--e)}",
    ".ms[data-motion=on] .ms-step[data-lit]{opacity:1}",

    ".ms-start{background:var(--olive);color:var(--stone);padding:150px 0;scroll-margin-top:var(--nav)}",
    ".ms-start .ms-eye{color:var(--pale)}",
    ".ms-start-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(48px,6cqi,96px);align-items:start}",
    ".ms-start-top{display:flex;justify-content:flex-end;align-items:center;gap:16px}",
    ".ms .ms-start-side h2{margin-top:0}",
    ".ms-start .ms-start-lead{margin-top:24px;color:rgba(239,237,230,.8)}",
    ".ms-start .ms-lang{box-shadow:inset 0 0 0 1px rgba(239,237,230,.3)}",
    ".ms-start .ms-lang button[aria-pressed=false]{color:var(--pale)}",
    ".ms-start .ms-lang button[aria-pressed=true]{background:var(--stone);color:var(--olive)}",
    ".ms-ways{margin-top:48px;display:flex;flex-direction:column;border-top:1px solid rgba(239,237,230,.24)}",
    ".ms-way{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;padding:22px 0;border:0;border-bottom:1px solid rgba(239,237,230,.24);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;isolation:isolate;transition:padding .45s var(--e),color .25s var(--e),transform .14s var(--e)}",
    '.ms-way::before{content:"";position:absolute;inset:-1px 0;border-radius:4px;background:var(--stone);transform:scaleY(0);transform-origin:bottom;transition:transform .5s var(--e);z-index:-1}',
    ".ms-way[aria-selected=true]{color:var(--ink);padding-left:18px;padding-right:18px}",
    ".ms-way[aria-selected=true]::before{transform:scaleY(1)}",
    ".ms-way-n{font-size:12px;letter-spacing:.1em;opacity:.7;font-variant-numeric:tabular-nums}",
    ".ms-way-t{display:flex;flex-direction:column;gap:4px}",
    ".ms-way-t b{font-weight:500;font-size:clamp(20px,1.8cqi,26px);letter-spacing:-.02em;line-height:1.15}",
    ".ms-way-t small{font-size:14px;opacity:.72;line-height:1.4}",
    ".ms-way i{font-style:normal;font-size:20px;transition:transform .25s var(--e)}",
    ".ms-way[aria-selected=true] i{transform:translateX(4px);color:var(--olive)}",
    "@media (hover:hover){.ms-way[aria-selected=false]:hover{padding-left:8px}.ms-way[aria-selected=false]:hover i{transform:translateX(4px)}}",
    ".ms-way:active{transform:scale(.99)}",
    ".ms-start a:focus-visible,.ms-start button:focus-visible,.ms-start input:focus-visible,.ms-start textarea:focus-visible{outline:2px solid var(--stone);outline-offset:3px}",
    ".ms-full{margin:32px 0 0;display:flex;flex-wrap:wrap;gap:4px 16px;align-items:center;font-size:15px;color:rgba(239,237,230,.75)}",
    ".ms-full .ms-u{color:var(--stone)}",
    ".ms-panel{position:sticky;top:calc(var(--nav) + 24px);background:var(--ink);border-radius:6px;padding:40px;display:flex;flex-direction:column;gap:28px}",
    ".ms[data-motion=on] .ms-panel{animation:ms-fade .55s var(--e) backwards}",
    ".ms-form{display:flex;flex-direction:column;gap:28px}",
    ".ms-group{border:0;margin:0;padding:0;min-width:0}",
    ".ms-group legend,.ms-field label,.ms-k{display:block;padding:0;margin:0 0 12px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--pale)}",
    ".ms-chips{display:flex;flex-wrap:wrap;gap:8px}",
    '.ms-chip{height:44px;padding:0 18px;border-radius:999px;border:0;background:transparent;color:var(--stone);box-shadow:inset 0 0 0 1px rgba(239,237,230,.3);font:500 15px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .18s var(--e),color .18s var(--e),box-shadow .18s var(--e),transform .14s var(--e)}',
    ".ms-chip:active{transform:scale(.96)}",
    ".ms-chip[aria-pressed=true]{background:var(--stone);color:var(--ink);box-shadow:inset 0 0 0 1px var(--stone)}",
    "@media (hover:hover){.ms-chip[aria-pressed=false]:hover{box-shadow:inset 0 0 0 1px rgba(239,237,230,.8)}}",
    ".ms-fgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}",
    ".ms-field{display:flex;flex-direction:column;min-width:0}",
    '.ms-input{width:100%;height:52px;padding:0 16px;border:0;border-radius:4px;background:rgba(239,237,230,.07);box-shadow:inset 0 0 0 1px rgba(239,237,230,.2);color:var(--stone);font:400 16px/1.4 "Hanken Grotesk",system-ui,sans-serif;transition:box-shadow .2s var(--e),background-color .2s var(--e)}',
    ".ms-input::placeholder{color:rgba(239,237,230,.42)}",
    ".ms-input:focus{outline:none;background:rgba(239,237,230,.11);box-shadow:inset 0 0 0 1.5px var(--sage)}",
    "textarea.ms-input{height:112px;padding:14px 16px;resize:vertical}",
    ".ms-input[aria-invalid=true]{box-shadow:inset 0 0 0 1.5px #E7A98F}",
    ".ms-err{margin:0;font-size:14px;line-height:1.5;color:#F0C1AD}",
    ".ms-preview{margin:0;padding:16px 18px;border-left:2px solid var(--sage);background:rgba(239,237,230,.05);border-radius:0 4px 4px 0;font-size:15px;line-height:1.55;color:rgba(239,237,230,.86);white-space:pre-line}",
    ".ms-place{margin:0;display:flex;align-items:center;gap:12px;font-size:17px;font-weight:500}",
    '.ms-place::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--sage);box-shadow:0 0 0 5px rgba(185,196,154,.18)}',
    ".ms-panel .ms-b1{background:var(--stone);color:var(--ink);width:100%;justify-content:space-between}",
    "@media (hover:hover){.ms-panel .ms-b1:hover{background:#fff}}",
    ".ms-note{margin:-14px 0 0;font-size:13px;color:rgba(239,237,230,.55)}",

    "@keyframes ms-rise{from{transform:translateY(105%)}to{transform:none}}",
    "@keyframes ms-fade{from{opacity:0;translate:0 14px}to{opacity:1;translate:0 0}}",
    "@keyframes ms-open{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}",
    "@keyframes ms-zoom{from{scale:1.2}to{scale:1}}",
    ".ms[data-motion=on] .ms-l>span{animation:ms-rise 1s var(--e) backwards}",
    ".ms[data-motion=on] .ms-l+.ms-l>span{animation-delay:.09s}",
    ".ms[data-motion=on] .ms-hrow{animation:ms-fade .8s var(--e) backwards}",
    ".ms[data-motion=on] .ms-hlead,.ms[data-motion=on] .ms-hact{animation:ms-fade .9s var(--e) .45s backwards}",
    ".ms[data-motion=on] .ms-hm-in{animation:ms-open 1.4s var(--e) .2s backwards}",
    ".ms[data-motion=on] .ms-hm-in img{animation:ms-zoom 2s var(--e) .2s backwards}",
    ".ms[data-motion=on] [data-rv]>*{transition:opacity 1s var(--e),translate 1s var(--e)}",
    ".ms[data-motion=on] [data-rv]:not([data-in])>*{opacity:0;translate:0 28px}",
    ".ms[data-motion=on] [data-rv]>*:nth-child(2){transition-delay:.08s}",
    ".ms[data-motion=on] [data-rv]>*:nth-child(3){transition-delay:.16s}",
    ".ms[data-motion=on] [data-rv]>*:nth-child(4){transition-delay:.24s}",

    "@container (max-width:1000px){",
    ".ms-wrap{padding-left:32px;padding-right:32px}",
    ".ms>*{--pad:32px}",
    '.ms-stage{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-areas:"eye eye" "h h" "slot slot" "lead act";min-height:940px;row-gap:28px;column-gap:32px}',
    ".ms-slot{justify-self:center;width:min(48%,420px)}",
    ".ms-index{display:none}",
    ".ms-hlead{max-width:none}",
    ".ms-hact{min-width:0}",
    ".ms-svc-head,.ms-start-in,.ms-method-in{grid-template-columns:minmax(0,1fr);gap:32px}",
    ".ms-method-side{position:relative;top:auto}",
    ".ms-ch-in{grid-template-columns:minmax(0,1fr);gap:48px}",
    ".ms-ch[data-flip=true] .ms-ch-pic{order:0}",
    ".ms-ch-pic{max-width:560px;width:100%;margin:0 auto}",
    ".ms-ch-det,.ms-ch[data-flip=true] .ms-ch-det{left:auto;right:-16px}",
    ".ms-ch-body{max-width:none}",
    ".ms-facts{grid-template-columns:repeat(2,minmax(0,1fr))}",
    ".ms-fact:nth-child(3){padding-left:0;border-left:0}",
    ".ms-fact:nth-child(n+3){border-top:1px solid var(--line)}",
    ".ms-panel{position:relative;top:auto}",
    ".ms-svc,.ms-method,.ms-start{padding-top:110px;padding-bottom:110px}",
    ".ms-svc{padding-bottom:40px}",
    ".ms-steps-wrap{margin-top:24px}",
    "}",
    "@container (max-width:600px){",
    ".ms-wrap{padding-left:20px;padding-right:20px}",
    ".ms>*{--pad:20px;--nav:64px}",
    '.ms-stage{grid-template-columns:minmax(0,1fr);grid-template-areas:"eye" "h" "slot" "lead" "act";grid-template-rows:auto auto minmax(0,1fr) auto auto;row-gap:18px;padding-top:20px;padding-bottom:24px;min-height:780px}',
    ".ms .ms-h1{font-size:42px;line-height:1;letter-spacing:-.04em}",
    ".ms-l+.ms-l{text-align:left}",
    ".ms-slot{width:74%;min-height:180px}",
    ".ms-hlead>p{font-size:15px}",
    ".ms-hact{flex-direction:row;justify-self:stretch}",
    ".ms-hact .ms-b{flex:1;height:52px;padding:0 16px;font-size:15px}",
    ".ms-lg{display:none}",
    ".ms-sm{display:inline}",
    ".ms h2{font-size:34px}",
    ".ms .ms-hcap-t{font-size:36px}",
    ".ms-fact{padding:22px 14px 22px 0}",
    ".ms-fact+.ms-fact{padding-left:14px}",
    ".ms-fact:nth-child(3){padding-left:0}",
    ".ms-fact b{font-size:24px}",
    ".ms-fact span{font-size:13px}",
    ".ms-svc,.ms-method,.ms-start{padding-top:88px;padding-bottom:88px}",
    ".ms-svc{padding-bottom:24px}",
    ".ms-svc-head{margin-bottom:40px}",
    ".ms-ch{padding:48px 0}",
    ".ms-ch-det,.ms-ch[data-flip=true] .ms-ch-det{width:40%;right:-8px;border-width:6px}",
    ".ms-ch-pic{padding-bottom:36px}",
    ".ms-spec{grid-template-columns:1fr;row-gap:2px;padding:18px 20px}",
    ".ms-spec dd{text-align:left;margin-bottom:10px}",
    ".ms-ch-text,.ms-svc-lead,.ms-method-lead,.ms-start-lead,.ms-hz-intro>p:not(.ms-eye){font-size:16px}",
    ".ms-hz-stage{padding:88px 0}",
    ".ms-hz-tile{width:72cqi}",
    ".ms-hz-tile:nth-of-type(even){margin-bottom:0}",
    ".ms-hz-intro{flex-basis:86%;padding-right:24px}",
    ".ms-steps-wrap{padding-left:36px}",
    ".ms-step::before{left:-36px}",
    ".ms-step{padding-bottom:56px}",
    ".ms-panel{padding:28px 20px}",
    ".ms-fgrid{grid-template-columns:minmax(0,1fr)}",
    ".ms-way{padding:18px 0}",
    "@media (max-height:720px){.ms[data-motion=on] .ms-hlead>p{display:none}}",
    "}",
    "@media (prefers-reduced-motion:reduce){.ms *{animation:none!important;transition-duration:.01ms!important}}",
    "/* Atelier layer — hero */\n.ms-vhero{position:relative;background:var(--stone)}\n.ms-vstage{position:relative;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;gap:clamp(14px,2.1vh,28px);padding:22px var(--pad) 26px;min-height:min(100svh,920px);overflow:clip}\n.ms-vtop{display:flex;justify-content:space-between;align-items:center;gap:20px}\n.ms-vh1{font-size:clamp(46px,7.2cqi,124px);line-height:.95;letter-spacing:-.05em}\n.ms-vh1 .ms-l+.ms-l{text-align:right}\n.ms-vrow{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(20px - var(--q,0) * 20px);min-height:0;margin-left:calc(var(--pad) * var(--q,0) * -1);margin-right:calc(var(--pad) * var(--q,0) * -1)}\n.ms-vtile{position:relative;display:block;min-height:clamp(260px,46vh,560px);overflow:hidden;background:#DED9CC;color:var(--stone);text-decoration:none;border-radius:calc(170px * (1 - var(--q,0))) calc(170px * (1 - var(--q,0))) 3px 3px;isolation:isolate}\n.ms-vtile:nth-child(2){margin-top:calc(34px * (1 - var(--q,0)))}\n.ms-vtile-fig{position:absolute;inset:0;display:block;transition:scale 1.1s var(--e)}\n.ms-vtile-fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;scale:calc(1.14 - .14 * var(--q,0));filter:saturate(.92);transition:filter .6s var(--e)}\n.ms-vtile::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,26,15,0) 42%,rgba(20,26,15,.74));pointer-events:none}\n.ms-vtile-in{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;flex-direction:column;gap:3px;padding:18px 20px 20px;transition:transform .5s var(--e)}\n.ms-vtile-n{font-size:10.5px;letter-spacing:.16em;color:var(--pale);font-variant-numeric:tabular-nums}\n.ms-vtile-in b{font-size:clamp(17px,1.5cqi,23px);font-weight:500;letter-spacing:-.02em;line-height:1.1}\n.ms-vtile-in small{font-size:12.5px;line-height:1.4;color:rgba(239,237,230,.8)}\n@media (hover:hover){.ms-vtile:hover .ms-vtile-fig{scale:1.045}.ms-vtile:hover .ms-vtile-fig img{filter:saturate(1.02)}.ms-vtile:hover .ms-vtile-in{transform:translateY(-3px)}}\n.ms-vfoot{display:grid;grid-template-columns:minmax(0,1.2fr) auto auto;gap:clamp(16px,3cqi,40px);align-items:end;border-top:1px solid var(--line);padding-top:16px}\n.ms-vlead{margin:0;font-size:16px;line-height:1.55;color:var(--muted);max-width:54ch}\n.ms-vacts{display:flex;gap:10px}\n.ms-vacts .ms-b{height:52px;padding:0 22px;font-size:15px}\n.ms-vscroll{display:inline-flex;align-items:center;gap:8px;padding-bottom:6px;font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;color:var(--olive);white-space:nowrap}\n.ms-vscroll i{font-style:normal;animation:ms-bob 2.6s var(--e) infinite}\n@keyframes ms-bob{0%,100%{transform:none}50%{transform:translateY(4px)}}\n.ms[data-motion=on] .ms-vhero{height:calc(100vh - var(--nav) + 95vh)}\n.ms[data-motion=on] .ms-vstage{position:sticky;top:var(--nav);height:calc(100vh - var(--nav));min-height:0;padding-top:20px;padding-bottom:20px}\n.ms[data-motion=on] .ms-vh1{opacity:calc(1 - var(--q,0) * 1.4);translate:0 calc(var(--q,0) * -5vh)}\n.ms[data-motion=on] .ms-vtop,.ms[data-motion=on] .ms-vfoot{opacity:calc(1 - var(--q,0) * 2.1)}\n.ms[data-motion=on] .ms-vtile{animation:ms-vtile-in 1.1s var(--e) backwards}\n.ms[data-motion=on] .ms-vtile:nth-child(2){animation-delay:.07s}\n.ms[data-motion=on] .ms-vtile:nth-child(3){animation-delay:.14s}\n.ms[data-motion=on] .ms-vfoot{animation:ms-fade .9s var(--e) .42s backwards}\n@keyframes ms-vtile-in{from{opacity:0;translate:0 26px}to{opacity:1;translate:0 0}}\n/* Atelier layer — band */\n.ms-band{position:relative;overflow:hidden;padding:12px 0;background:var(--stone);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n.ms-band-track{display:flex;width:max-content;animation:ms-band 46s linear infinite}\n.ms-band-track:hover{animation-play-state:paused}\n.ms-band-set{display:flex;align-items:center}\n.ms-band-set span{display:inline-flex;align-items:center;gap:40px;padding-right:40px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--olive);white-space:nowrap}\n.ms-band-set span::after{content:\"◆\";font-size:6px;color:var(--sage)}\n@keyframes ms-band{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}\n/* Atelier layer — facts */\n.ms-vfacts{padding-top:56px}\n.ms-vfacts-rail{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n\n.ms-vfact{display:flex;flex-direction:column;gap:5px;padding:22px 20px;border-left:1px solid var(--line)}\n.ms-vfact b{font-size:clamp(23px,2.2cqi,34px);font-weight:500;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}\n.ms-vfact span{font-size:13px;line-height:1.45;color:var(--muted)}.ms-vfact:first-child{padding-left:0;border-left:0}\n/* Atelier layer — services */\n.ms-vsvc{padding:118px 0 40px}\n.ms-vsvc-head{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:clamp(28px,5cqi,80px);align-items:end;margin-bottom:50px}\n.ms .ms-vsvc-head h2{font-size:clamp(34px,4.4cqi,66px);line-height:1.01;margin-top:0;letter-spacing:-.045em}\n.ms-vsvc-lead{margin:0;font-size:16.5px;line-height:1.6;color:var(--muted);max-width:40ch}\n.ms-ch-head{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:start}\n.ms-ch-num{font-size:clamp(28px,3.1cqi,44px);line-height:.92;font-weight:400;letter-spacing:-.04em;color:var(--olive);opacity:.45;font-variant-numeric:tabular-nums;padding-top:2px}\n.ms .ms-ch-head h3{font-size:clamp(29px,3.3cqi,50px);line-height:1.04}\n\n.ms-ch-text{font-size:17px;line-height:1.62}\n.ms-list li{padding:14px 0;transition:padding-left .4s var(--e)}\n@media (hover:hover){.ms-list li:hover{padding-left:7px}}\n.ms-spec{background:transparent;border:1px solid var(--line);border-radius:2px;padding:16px 20px;font-size:13.5px;row-gap:8px}\n.ms-spec dt{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.ms-spec dd{font-size:13.5px}\n/* Atelier layer — materials */\n.ms-hz-tile{border-radius:2px}\n.ms-hz-tile img{scale:1.08;filter:saturate(.9);transition:scale 1.2s var(--e),filter .7s var(--e)}\n@media (hover:hover){.ms-hz-tile:hover img{scale:1.13;filter:saturate(1.04)}}\n.ms-hz-tile figcaption b{font-size:clamp(20px,1.9cqi,27px)}\n.ms-hz-tile::after{background:linear-gradient(180deg,rgba(20,26,15,0) 44%,rgba(20,26,15,.8))}\n/* Atelier layer — method */\n.ms-method{background:var(--ink);color:var(--stone);padding:132px 0 116px;overflow:clip}\n.ms-method-in{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(48px,7cqi,116px);align-items:start}\n.ms-method-side{position:sticky;top:calc(var(--nav) + 6vh);display:flex;flex-direction:column;gap:26px}\n.ms .ms-method-side h2{margin-top:0;font-size:clamp(40px,4.6cqi,68px);line-height:1;letter-spacing:-.045em;max-width:11ch}\n.ms-method .ms-method-lead{color:rgba(239,237,230,.7);max-width:42ch;font-size:17px}\n.ms-promise{list-style:none;margin:2px 0 0;padding:0;border-top:1px solid rgba(239,237,230,.14)}\n.ms-promise li{display:grid;grid-template-columns:20px 1fr;gap:10px;padding:13px 0;border-bottom:1px solid rgba(239,237,230,.14);font-size:15px;line-height:1.45;color:rgba(239,237,230,.84)}\n.ms-promise li span{color:var(--sage);font-size:12px;line-height:1.7}\n.ms-par{margin:6px 0 0;position:relative;aspect-ratio:16/10;border-radius:3px;overflow:hidden;background:#2A3324}\n.ms-par img{scale:1.2;translate:0 calc((var(--p,.5) - .5) * -12%);filter:saturate(.82)}\n.ms-par::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,36,23,0) 58%,rgba(28,36,23,.5));pointer-events:none}\n.ms-steps-wrap{position:relative;padding-left:62px}\n.ms-steps-line{position:absolute;left:5px;top:12px;bottom:104px;width:1px;background:rgba(239,237,230,.14)}\n.ms-steps-line i{position:absolute;inset:0;background:var(--sage);transform-origin:top;transform:scaleY(var(--p,0))}\n.ms-steps-line b{position:absolute;left:50%;bottom:calc(var(--p,0) * 100%);width:9px;height:9px;border-radius:50%;background:var(--sage);translate:-50% 50%;box-shadow:0 0 0 6px rgba(185,196,154,.12),0 0 22px rgba(185,196,154,.55);opacity:calc(var(--p,0) * 14)}\n.ms-steps-line b::after{content:\"\";position:absolute;inset:-9px;border-radius:50%;border:1px solid rgba(185,196,154,.55);animation:ms-ping 2.6s var(--e) infinite}\n@keyframes ms-ping{0%{scale:.4;opacity:.9}70%,100%{scale:1.9;opacity:0}}\n.ms-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}\n.ms-step{position:relative;display:flex;flex-direction:column;gap:12px;padding:0 0 60px}\n.ms-step:last-child{padding-bottom:0}\n.ms-step::before{content:\"\";position:absolute;left:-62px;top:13px;width:11px;height:11px;border-radius:50%;background:var(--ink);box-shadow:inset 0 0 0 1.5px rgba(185,196,154,.55);transition:background-color .5s var(--e),box-shadow .5s var(--e),scale .5s var(--e)}\n.ms-step[data-lit]::before{background:var(--sage);box-shadow:0 0 0 7px rgba(185,196,154,.14);scale:1.18}\n.ms-step-top{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding-bottom:12px;border-bottom:1px solid rgba(239,237,230,.14)}\n.ms-step-n{font-size:clamp(30px,2.6cqi,40px);line-height:1;font-weight:400;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1px rgba(185,196,154,.5);font-variant-numeric:tabular-nums;transition:color .6s var(--e),-webkit-text-stroke-color .6s var(--e)}\n.ms-step[data-lit] .ms-step-n{color:var(--sage);-webkit-text-stroke-color:transparent}\n.ms-step-when{font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:rgba(239,237,230,.46);white-space:nowrap;transition:color .5s var(--e)}\n.ms-step[data-lit] .ms-step-when{color:var(--pale)}\n.ms .ms-step h3{font-size:clamp(25px,2.4cqi,36px);line-height:1.1;letter-spacing:-.03em;max-width:20ch}\n.ms-step-why{margin:0;display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:baseline;font-size:clamp(16px,1.4cqi,19px);line-height:1.45;color:var(--pale);max-width:52ch}\n.ms-step-why span{font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);border:1px solid rgba(185,196,154,.35);border-radius:999px;padding:4px 8px;white-space:nowrap}\n.ms-step-text{margin:0;font-size:15.5px;line-height:1.65;color:rgba(239,237,230,.62);max-width:48ch}\n.ms-step-out{margin:2px 0 0;display:flex;flex-wrap:wrap;align-items:baseline;gap:10px;font-size:13px;color:rgba(239,237,230,.5)}\n.ms-step-out span{font-size:9.5px;letter-spacing:.13em;text-transform:uppercase;color:rgba(239,237,230,.38)}\n.ms-step-out b{font-weight:500;color:var(--stone);border-bottom:1px solid rgba(185,196,154,.4);padding-bottom:2px}\n.ms[data-motion=on] .ms-step{opacity:.32;translate:0 24px;transition:opacity .8s var(--e),translate .8s var(--e)}\n.ms[data-motion=on] .ms-step[data-lit]{opacity:1;translate:0 0}\n.ms:not([data-motion=on]) .ms-step-n{color:var(--sage);-webkit-text-stroke-color:transparent}\n.ms:not([data-motion=on]) .ms-steps-line i{transform:scaleY(1)}\n.ms:not([data-motion=on]) .ms-steps-line b{opacity:0}\n@container (max-width:1000px){\n.ms-method-side{position:relative;top:auto}\n.ms-method-in{grid-template-columns:minmax(0,1fr);gap:48px}\n.ms .ms-method-side h2{max-width:16ch}\n}\n.ms-after{margin:44px 0 0;padding-top:24px;border-top:1px solid rgba(239,237,230,.14);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;font-size:16px;line-height:1.45;color:rgba(239,237,230,.68);max-width:580px}\n.ms-after .ms-u{color:var(--stone);font-size:15px}\n.ms-vsvc-head h2::after,.ms-method-side h2::after{content:\"\";display:block;width:54px;height:1px;margin-top:20px;background:currentColor;opacity:.45;transform-origin:left;transition:transform 1s var(--e) .15s}\n.ms[data-motion=on] .ms-vsvc-head h2::after,.ms[data-motion=on] .ms-method-side h2::after{transform:scaleX(0)}\n.ms[data-motion=on] .ms-vsvc-head[data-in] h2::after,.ms[data-motion=on] .ms-method-side[data-in] h2::after{transform:scaleX(1)}\n@media (hover:hover){\n.ms[data-motion=on] .ms-step[data-lit]:hover{translate:6px 0}\n.ms-step:hover .ms-step-n{color:var(--pale);-webkit-text-stroke-color:transparent}\n.ms-par:hover img{scale:1.24}\n}\n@container (max-width:700px){\n.ms-method{padding:88px 0}\n.ms .ms-method-side h2{font-size:clamp(32px,9.4cqi,44px);max-width:14ch}\n.ms-steps-wrap{padding-left:44px}\n.ms-step::before{left:-44px;top:11px}\n.ms-steps-line{left:5px;bottom:132px}\n.ms-step-top{flex-direction:column;align-items:flex-start;gap:6px}\n.ms-step-when{font-size:10px}\n.ms .ms-step h3{font-size:24px;max-width:none}\n.ms-step-why{grid-template-columns:1fr;gap:6px}\n.ms-step-why span{justify-self:start}\n.ms-step{padding-bottom:48px}\n.ms-after{font-size:15px}\n}\n/* Atelier layer — responsive */\n@container (max-width:1000px){\n.ms-vfacts-rail{grid-template-columns:repeat(2,minmax(0,1fr))}\n\n.ms-vfact{border-left:0;border-top:1px solid var(--line);padding:18px 0}\n.ms-vfact:nth-child(even){padding-left:16px;border-left:1px solid var(--line)}\n.ms-vfact:nth-child(odd){padding-right:16px;padding-left:0}\n.ms-vsvc-head{grid-template-columns:minmax(0,1fr);gap:18px}\n.ms-vsvc-lead{max-width:52ch}\n.ms-vsvc{padding-top:96px}\n.ms-vstage{min-height:auto}\n.ms-vfoot{grid-template-columns:minmax(0,1fr) auto;row-gap:18px}\n.ms-vlead{grid-column:1/-1;max-width:60ch}\n}\n@container (max-width:900px){\n.ms[data-motion=on] .ms-vhero{height:auto}\n.ms[data-motion=on] .ms-vstage{position:relative;top:auto;height:auto;min-height:auto}\n.ms[data-motion=on] .ms-vh1{opacity:1;translate:none}\n.ms[data-motion=on] .ms-vtop,.ms[data-motion=on] .ms-vfoot{opacity:1}\n.ms-vrow{margin-left:0;margin-right:0}\n.ms-vtile{border-radius:110px 110px 3px 3px}\n.ms-vtile:nth-child(2){margin-top:0}\n}\n@container (max-width:700px){\n.ms-vstage{gap:14px;padding-bottom:22px}\n.ms-vh1{font-size:clamp(36px,11cqi,50px);line-height:.98}\n.ms-vh1 .ms-l+.ms-l{text-align:left}\n.ms-vrow{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;margin:0 calc(var(--pad) * -1);padding:0 var(--pad);scrollbar-width:none}\n.ms-vrow::-webkit-scrollbar{display:none}\n.ms-vtile{flex:0 0 76%;min-height:min(42vh,340px);scroll-snap-align:center}\n.ms-vfoot{grid-template-columns:minmax(0,1fr);gap:14px;align-items:start}\n.ms-vacts{width:100%}\n.ms-vacts .ms-b{flex:1;padding:0 14px;font-size:14.5px}\n.ms-vscroll{display:none}\n.ms .ms-vsvc-head h2{font-size:clamp(30px,9cqi,42px)}\n.ms-ch-head{gap:12px}\n.ms-ch-num{font-size:28px}\n.ms .ms-ch-head h3{font-size:27px}\n.ms-band{padding:10px 0}\n.ms-band-set span{font-size:9.5px;letter-spacing:.14em;gap:26px;padding-right:26px}\n},",
].join("\n")

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const ease = (x: number) =>
    x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2

function LangToggle(props: {
    lang: Lang
    label: string
    onChange: (l: Lang) => void
}) {
    return (
        <div className="ms-lang" role="group" aria-label={props.label}>
            <button
                type="button"
                lang="fr"
                aria-pressed={props.lang === "fr"}
                onClick={() => props.onChange("fr")}
            >
                FR
            </button>
            <button
                type="button"
                lang="en"
                aria-pressed={props.lang === "en"}
                onClick={() => props.onChange("en")}
            >
                EN
            </button>
        </div>
    )
}

function Chips(props: {
    legend: string
    options: { id: string; label: string }[]
    value: string
    onChange: (v: string) => void
}) {
    return (
        <fieldset className="ms-group">
            <legend>{props.legend}</legend>
            <div className="ms-chips">
                {props.options.map((o) => (
                    <button
                        key={o.id}
                        type="button"
                        className="ms-chip"
                        aria-pressed={props.value === o.id}
                        onClick={() => props.onChange(o.id)}
                    >
                        {o.label}
                    </button>
                ))}
            </div>
        </fieldset>
    )
}

interface Props {
    defaultLang?: Lang
    heroHeadline?: string
    heroHeadline2?: string
    heroHeadlineEn?: string
    heroHeadline2En?: string
    showroomCity?: string
    delayWeeks?: string
    years?: string
    projects?: string
    brands?: string
    whatsappUrl?: string
    contactUrl?: string
    realisationsUrl?: string
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — Services. A cinematic, scroll-driven page in French and English:
 * an arch that opens to full bleed, the three crafts in a pinned gallery, materials
 * that travel sideways, the method drawn as a line, then four ways to start.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaServicesLuxury(props: Props) {
    const {
        defaultLang = "fr",
        heroHeadline = "Cuisines, dressings",
        heroHeadline2 = "et mobilier sur mesure.",
        heroHeadlineEn = "Kitchens, wardrobes",
        heroHeadline2En = "and bespoke furniture.",
        showroomCity = "Casablanca",
        delayWeeks = "6–8",
        years = "12",
        projects = "300+",
        brands = "Blum · Gaggenau · Bora",
        whatsappUrl = "https://wa.me/212662585897",
        contactUrl = "/mosa-website/contact",
        realisationsUrl = "/mosa-website/realisations",
        style,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const uid = "ms" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const measureRef = React.useRef<(() => void) | null>(null)
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(
        defaultLang === "en" ? "en" : "fr"
    )
    const [active, setActive] = React.useState(0)
    const [way, setWay] = React.useState<WayId>("wa")
    const [kind, setKind] = React.useState<KindId>("cuisine")
    const [city, setCity] = React.useState(CITIES[0])
    const [name, setName] = React.useState("")
    const [phone, setPhone] = React.useState("")
    const [details, setDetails] = React.useState("")
    const [district, setDistrict] = React.useState("")
    const [day, setDay] = React.useState("week")
    const [time, setTime] = React.useState("am")
    const [tried, setTried] = React.useState(false)

    const t = T[lang]
    const v = V2[lang]
    const fr = lang === "fr"
    const number =
        (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = (text: string) =>
        "https://wa.me/" + number + "?text=" + encodeURIComponent(text)

    const msg = (w: WayId): string => {
        if (w === "wa") {
            return fr
                ? "Bonjour Mosa Cucina, je souhaite échanger sur un projet " +
                      KIND_PHRASE.fr[kind] +
                      " " +
                      cityIn(city, "fr") +
                      "."
                : "Hello Mosa Cucina, I’d like to talk about a " +
                      KIND_PHRASE.en[kind] +
                      " " +
                      cityIn(city, "en") +
                      "."
        }
        if (w === "devis") {
            const lines = fr
                ? [
                      "Bonjour Mosa Cucina, je souhaite recevoir un devis.",
                      "Nom : " + name.trim(),
                      "Téléphone : " + phone.trim(),
                      "Ville : " + cityLabel(city, "fr"),
                      "Projet : " + KIND_LABEL.fr[kind],
                  ]
                : [
                      "Hello Mosa Cucina, I’d like a quote.",
                      "Name: " + name.trim(),
                      "Phone: " + phone.trim(),
                      "City: " + cityLabel(city, "en"),
                      "Project: " + KIND_LABEL.en[kind],
                  ]
            if (details.trim())
                lines.push((fr ? "Détails : " : "Details: ") + details.trim())
            return lines.join("\n")
        }
        if (w === "visite") {
            const d = fr
                ? day === "sat"
                    ? "un samedi"
                    : "en semaine"
                : day === "sat"
                  ? "on a Saturday"
                  : "on a weekday"
            const h = fr
                ? time === "pm"
                    ? "plutôt l’après-midi"
                    : "plutôt le matin"
                : time === "pm"
                  ? "ideally in the afternoon"
                  : "ideally in the morning"
            return fr
                ? "Bonjour Mosa Cucina, je souhaite visiter votre showroom de " +
                      showroomCity +
                      " " +
                      d +
                      ", " +
                      h +
                      "."
                : "Hello Mosa Cucina, I’d like to visit your " +
                      showroomCity +
                      " showroom " +
                      d +
                      ", " +
                      h +
                      "."
        }
        const q = district.trim()
        return fr
            ? "Bonjour Mosa Cucina, je souhaite une prise de mesures à domicile pour un projet " +
                  KIND_PHRASE.fr[kind] +
                  ", " +
                  cityIn(city, "fr") +
                  (q ? " (quartier " + q + ")" : "") +
                  "."
            : "Hello Mosa Cucina, I’d like a home measurement for a " +
                  KIND_PHRASE.en[kind] +
                  " " +
                  cityIn(city, "en") +
                  (q ? " (" + q + " area)" : "") +
                  "."
    }

    const chooseLang = (l: Lang) => {
        setLang(l)
        try {
            window.localStorage.setItem("mosa-lang", l)
        } catch (e) {}
    }

    const goTo = (id: string) => (e: React.MouseEvent) => {
        const el = root.current
            ? root.current.querySelector<HTMLElement>("#" + id)
            : null
        if (!el) return
        e.preventDefault()
        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
        el.scrollIntoView({
            behavior: reduce ? "auto" : "smooth",
            block: "start",
        })
    }

    const startWith = (k: KindId) => (e: React.MouseEvent) => {
        setKind(k)
        setWay("devis")
        goTo("commencer")(e)
    }

    const onWayKey = (e: React.KeyboardEvent, i: number) => {
        let n = -1
        if (e.key === "ArrowDown" || e.key === "ArrowRight")
            n = (i + 1) % WAYS.length
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
            n = (i + WAYS.length - 1) % WAYS.length
        else if (e.key === "Home") n = 0
        else if (e.key === "End") n = WAYS.length - 1
        if (n < 0) return
        e.preventDefault()
        setWay(WAYS[n])
        const b = root.current
            ? root.current.querySelector<HTMLElement>(
                  '[data-way="' + WAYS[n] + '"]'
              )
            : null
        if (b) b.focus()
    }

    const onDevis = (e: React.FormEvent) => {
        e.preventDefault()
        setTried(true)
        if (!name.trim() || !phone.trim()) {
            const first = root.current
                ? root.current.querySelector<HTMLElement>(
                      "#" + uid + (!name.trim() ? "-name" : "-phone")
                  )
                : null
            if (first) first.focus()
            return
        }
        window.open(wa(msg("devis")), "_blank", "noopener")
    }

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return
        setMotion("on")
    }, [isCanvas])

    // Scroll engine: one rAF-throttled listener writes progress values as CSS variables.
    React.useLayoutEffect(() => {
        const el = root.current
        if (motion !== "on" || !el) return
        const scenes = Array.from(el.querySelectorAll<HTMLElement>("[data-sc]"))
        const heroStage = el.querySelector<HTMLElement>(".ms-hero [data-stage]")
        const slot = el.querySelector<HTMLElement>(".ms-slot")
        const hz = el.querySelector<HTMLElement>(".ms-hz")
        const hzStage = hz
            ? hz.querySelector<HTMLElement>("[data-stage]")
            : null
        const hzTrack = hz
            ? hz.querySelector<HTMLElement>(".ms-hz-track")
            : null
        const steps = Array.from(el.querySelectorAll<HTMLElement>(".ms-step"))
        const tops = new Map<HTMLElement, number>()
        const heights = new Map<HTMLElement, number>()
        let raf = 0
        let mraf = 0

        const measure = () => {
            if (heroStage && slot) {
                const a = heroStage.getBoundingClientRect()
                const b = slot.getBoundingClientRect()
                const s = heroStage.style
                s.setProperty("--t", Math.round(b.top - a.top) + "px")
                s.setProperty("--b", Math.round(a.bottom - b.bottom) + "px")
                s.setProperty("--l", Math.round(b.left - a.left) + "px")
                s.setProperty("--r", Math.round(a.right - b.right) + "px")
                s.setProperty("--rad", Math.round(b.width / 2) + "px")
            }
            if (hz && hzStage && hzTrack) {
                const pin = el.clientWidth > 760
                hz.setAttribute("data-pin", pin ? "1" : "0")
                if (pin) {
                    const last = hzTrack.lastElementChild as HTMLElement | null
                    const padL =
                        parseFloat(getComputedStyle(hzTrack).paddingLeft) || 0
                    const dist = last
                        ? Math.max(
                              0,
                              last.offsetLeft +
                                  last.offsetWidth +
                                  padL -
                                  hzStage.clientWidth
                          )
                        : 0
                    hz.style.setProperty("--dist", Math.round(dist) + "px")
                    const h = Math.round(hzStage.offsetHeight + dist)
                    if (Math.abs(hz.offsetHeight - h) > 1)
                        hz.style.height = h + "px"
                } else {
                    hz.style.height = ""
                    hz.style.removeProperty("--dist")
                }
            }
            scenes.forEach((s) => {
                const st = s.querySelector<HTMLElement>("[data-stage]")
                if (st) {
                    tops.set(s, parseFloat(getComputedStyle(st).top) || 0)
                    heights.set(s, st.offsetHeight)
                }
            })
        }

        const update = () => {
            raf = 0
            const vh = window.innerHeight
            const line = vh * 0.62
            const rects = scenes.map((s) => s.getBoundingClientRect())
            const stepTops = steps.map((x) => x.getBoundingClientRect().top)
            scenes.forEach((s, i) => {
                const r = rects[i]
                if (r.bottom < -vh || r.top > vh * 2) return
                const mode = s.getAttribute("data-sc")
                if (mode === "hero" || mode === "pin") {
                    const span = r.height - (heights.get(s) || 0)
                    const p =
                        span > 1
                            ? clamp(((tops.get(s) || 0) - r.top) / span)
                            : 0
                    s.style.setProperty("--p", p.toFixed(4))
                    if (mode === "hero") {
                        const q = ease(clamp(p / 0.7))
                        const o = clamp((p - 0.62) / 0.3)
                        s.style.setProperty("--q", q.toFixed(4))
                        s.style.setProperty("--o", o.toFixed(4))
                        if (heroStage) {
                            if (q > 0.45) heroStage.setAttribute("data-x", "")
                            else heroStage.removeAttribute("data-x")
                        }
                    }
                } else if (mode === "line") {
                    s.style.setProperty(
                        "--p",
                        clamp((line - r.top) / Math.max(1, r.height)).toFixed(4)
                    )
                    steps.forEach((x, k) => {
                        if (stepTops[k] < line) x.setAttribute("data-lit", "")
                        else x.removeAttribute("data-lit")
                    })
                } else {
                    s.style.setProperty(
                        "--p",
                        clamp((vh - r.top) / (vh + r.height)).toFixed(4)
                    )
                }
            })
        }

        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        const onResize = () => {
            if (mraf) return
            mraf = requestAnimationFrame(() => {
                mraf = 0
                measure()
                update()
            })
        }
        measure()
        update()
        measureRef.current = () => {
            measure()
            update()
        }
        const opts: AddEventListenerOptions = { passive: true, capture: true }
        window.addEventListener("scroll", onScroll, opts)
        window.addEventListener("resize", onResize)
        const ro =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(onResize)
                : null
        if (ro) ro.observe(el)
        const fonts = (document as any).fonts
        if (fonts && fonts.ready) fonts.ready.then(onResize).catch(() => {})
        return () => {
            cancelAnimationFrame(raf)
            cancelAnimationFrame(mraf)
            window.removeEventListener("scroll", onScroll, opts)
            window.removeEventListener("resize", onResize)
            if (ro) ro.disconnect()
            measureRef.current = null
            if (hz) {
                hz.style.height = ""
                hz.removeAttribute("data-pin")
            }
        }
    }, [motion])

    React.useLayoutEffect(() => {
        if (measureRef.current) measureRef.current()
    }, [lang])

    // Reveals and the active craft in the pinned gallery.
    React.useEffect(() => {
        const el = root.current
        if (motion !== "on" || !el) return
        const rvEls = Array.from(el.querySelectorAll("[data-rv]"))
        if (!("IntersectionObserver" in window)) {
            rvEls.forEach((x) => x.setAttribute("data-in", ""))
            return
        }
        const rv = new IntersectionObserver(
            (es) =>
                es.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.setAttribute("data-in", "")
                        rv.unobserve(e.target)
                    }
                }),
            { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
        )
        rvEls.forEach((x) => rv.observe(x))
        const ch = new IntersectionObserver(
            (es) =>
                es.forEach((e) => {
                    if (e.isIntersecting)
                        setActive(Number(e.target.getAttribute("data-ch")) || 0)
                }),
            { rootMargin: "-50% 0px -50% 0px" }
        )
        el.querySelectorAll("[data-ch]").forEach((x) => ch.observe(x))
        return () => {
            rv.disconnect()
            ch.disconnect()
        }
    }, [motion])

    const kindOpts = KINDS.map((k) => ({ id: k, label: KIND_LABEL[lang][k] }))
    const cityOpts = CITIES.concat([OTHER]).map((c) => ({
        id: c,
        label: cityLabel(c, lang),
    }))
    const wayIdx = WAYS.indexOf(way)
    const nameBad = tried && !name.trim()
    const phoneBad = tried && !phone.trim()
    const h1a = fr ? heroHeadline : heroHeadlineEn
    const h1b = fr ? heroHeadline2 : heroHeadline2En

    return (
        <section
            ref={root}
            className="ms"
            data-motion={motion}
            lang={lang}
            style={style}
            aria-label={t.aria}
        >
            <style dangerouslySetInnerHTML={{ __html: css }} />

                        <header className="ms-vhero" data-sc="hero">
                <div className="ms-vstage" data-stage="">
                    <div className="ms-vtop">
                        <span aria-hidden="true" />
                        <LangToggle
                            lang={lang}
                            label={t.langLabel}
                            onChange={chooseLang}
                        />
                    </div>
                    <h1 className="ms-vh1">
                        <span className="ms-l">
                            <span>{h1a}</span>
                        </span>{" "}
                        <span className="ms-l">
                            <span>{h1b}</span>
                        </span>
                    </h1>
                    <div className="ms-vrow">
                        {CHAPTERS.map((c, i) => (
                            <a
                                key={c.id}
                                className="ms-vtile"
                                href={"#" + c.id}
                                onClick={goTo(c.id)}
                                aria-label={v.tiles[i].t}
                            >
                                <span className="ms-vtile-fig">
                                    <img
                                        src={c.img}
                                        alt={c[lang].alt}
                                        loading={i === 0 ? "eager" : "lazy"}
                                        decoding="async"
                                    />
                                </span>
                                <span className="ms-vtile-in">
                                    <span className="ms-vtile-n">
                                        {v.tiles[i].k}
                                    </span>
                                    <b>{v.tiles[i].t}</b>
                                    <small>{v.tiles[i].s}</small>
                                </span>
                            </a>
                        ))}
                    </div>
                    <div className="ms-vfoot">
                        <p className="ms-vlead">{v.heroLead}</p>
                        <div className="ms-vacts">
                            <a
                                className="ms-b ms-b1"
                                href="#commencer"
                                onClick={goTo("commencer")}
                            >
                                {t.start} <i aria-hidden="true">→</i>
                            </a>
                            <a className="ms-b ms-b2" href={realisationsUrl}>
                                <span className="ms-lg">{t.work}</span>
                                <span className="ms-sm">{t.workShort}</span>
                                <i aria-hidden="true">↗</i>
                            </a>
                        </div>
                        <span className="ms-vscroll" aria-hidden="true">
                            {v.scroll} <i>↓</i>
                        </span>
                    </div>
                </div>
            </header>

            <div className="ms-band" aria-hidden="true">
                <div className="ms-band-track">
                    {[0, 1].map((k) => (
                        <div className="ms-band-set" key={k}>
                            {v.band.map((b) => (
                                <span key={b}>{b}</span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <section className="ms-vfacts" aria-label={t.factsAria}>
                <div className="ms-wrap">
                    <div className="ms-vfacts-rail" data-rv="">
                        <div className="ms-vfact">
                            <b>{showroomCity}</b>
                            <span>{t.fShowroom}</span>
                        </div>
                        <div className="ms-vfact">
                            <b>{t.fDelay(delayWeeks)}</b>
                            <span>{t.fDelayLabel}</span>
                        </div>
                        <div className="ms-vfact">
                            <b>{t.fYears(years)}</b>
                            <span>{t.fProjects(projects)}</span>
                        </div>
                        <div className="ms-vfact">
                            <b>{t.fGuarantee}</b>
                            <span>{t.fGuaranteeLabel}</span>
                        </div>
                    </div>
                    <p className="ms-brands">
                        <span>{t.brandsLabel}</span>
                        <b>{brands}</b>
                    </p>
                </div>
            </section>

            <section className="ms-svc ms-vsvc" aria-labelledby={uid + "-svc"}>
                <div className="ms-wrap">
                    <div className="ms-vsvc-head" data-rv="">
                        <div>
                            <h2 id={uid + "-svc"}>{v.svcTitle}</h2>
                        </div>
                        <p className="ms-vsvc-lead">{v.svcLead}</p>
                    </div>
                    <div className="ms-svc-grid">
                        <div className="ms-svc-stick">
                            <div className="ms-stack-wrap">
                                <div className="ms-stack">
                                    {CHAPTERS.map((c, i) => (
                                        <div
                                            key={c.id}
                                            className="ms-layer"
                                            data-on={
                                                i <= active ? "true" : "false"
                                            }
                                        >
                                            <img
                                                src={c.img}
                                                alt={c[lang].alt}
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div className="ms-stack-det">
                                    {CHAPTERS.map((c, i) => (
                                        <img
                                            key={c.id}
                                            src={c.detail}
                                            alt=""
                                            data-on={
                                                i === active ? "true" : "false"
                                            }
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="ms-stack-meta">
                                <span
                                    className="ms-roll"
                                    style={{ ["--a" as any]: active }}
                                    aria-hidden="true"
                                >
                                    {CHAPTERS.map((c, i) => (
                                        <span key={c.id}>{pad(i + 1)}</span>
                                    ))}
                                </span>
                                <span aria-hidden="true">
                                    / {pad(CHAPTERS.length)}
                                </span>
                                <b
                                    key={lang + active}
                                    className="ms-stack-name"
                                >
                                    {CHAPTERS[active][lang].name}
                                </b>
                            </div>
                        </div>
                        <div className="ms-chs">
                            {CHAPTERS.map((c, i) => {
                                const x = c[lang]
                                return (
                                    <article
                                        key={c.id}
                                        id={c.id}
                                        className="ms-ch"
                                        data-ch={i}
                                        data-flip={
                                            i % 2 === 1 ? "true" : "false"
                                        }
                                        data-active={
                                            i === active ? "" : undefined
                                        }
                                        aria-labelledby={uid + "-" + c.id}
                                    >
                                        <div className="ms-ch-in">
                                            <div className="ms-ch-pic">
                                                <div className="ms-ch-fig">
                                                    <img
                                                        src={c.img}
                                                        alt={x.alt}
                                                        loading="lazy"
                                                        decoding="async"
                                                    />
                                                </div>
                                                <div className="ms-ch-det">
                                                    <img
                                                        src={c.detail}
                                                        alt={x.detailAlt}
                                                        loading="lazy"
                                                        decoding="async"
                                                    />
                                                </div>
                                            </div>
                                            <div className="ms-ch-body">
                                                <div className="ms-ch-head">
                                                    <span
                                                        className="ms-ch-num"
                                                        aria-hidden="true"
                                                    >
                                                        {pad(i + 1)}
                                                    </span>
                                                    <div>
                                                        <h3
                                                            id={
                                                                uid +
                                                                "-" +
                                                                c.id
                                                            }
                                                        >
                                                            {x.title}
                                                        </h3>
                                                    </div>
                                                </div>
                                                <p className="ms-ch-text">
                                                    {x.text}
                                                </p>
                                                <ul className="ms-list">
                                                    {x.points.map((p, k) => (
                                                        <li key={k}>
                                                            <span>
                                                                {pad(k + 1)}
                                                            </span>
                                                            {p}
                                                        </li>
                                                    ))}
                                                </ul>
                                                <dl className="ms-spec">
                                                    {x.specs.map(([l, val]) => (
                                                        <React.Fragment
                                                            key={l}
                                                        >
                                                            <dt>{l}</dt>
                                                            <dd>{val}</dd>
                                                        </React.Fragment>
                                                    ))}
                                                </dl>
                                                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 28px" }}>
                                                    <a
                                                        className="ms-u"
                                                        href="#commencer"
                                                        onClick={startWith(
                                                            c.kind
                                                        )}
                                                    >
                                                        {x.cta}{" "}
                                                        <i aria-hidden="true">
                                                            →
                                                        </i>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <section
                className="ms-hz"
                data-sc="pin"
                aria-labelledby={uid + "-mat"}
            >
                <div className="ms-hz-stage" data-stage="">
                    <div className="ms-hz-track">
                        <div className="ms-hz-intro">
                            <h2 id={uid + "-mat"}>{v.matTitle}</h2>
                            <p>{v.matLead}</p>
                            <span className="ms-hz-hint" aria-hidden="true">
                                {v.matHint} <i>→</i>
                            </span>
                        </div>
                        {MATERIALS.map((m, i) => (
                            <figure key={m.img} className="ms-hz-tile">
                                <img
                                    src={m.img}
                                    alt={m[lang].alt}
                                    loading="lazy"
                                    decoding="async"
                                />
                                <figcaption>
                                    <span>{pad(i + 1)}</span>
                                    <b>{m[lang].name}</b>
                                    <small>{m[lang].note}</small>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                    <div className="ms-hz-bar" aria-hidden="true">
                        <i />
                    </div>
                </div>
            </section>

                        <section className="ms-method" aria-labelledby={uid + "-method"}>
                <div className="ms-wrap ms-method-in">
                    <div className="ms-method-side" data-rv="">
                        <h2 id={uid + "-method"}>{v.mTitle}</h2>
                        <p className="ms-method-lead">{v.mLead}</p>
                        <ul className="ms-promise">
                            {v.mPromise.map((p, i) => (
                                <li key={i}>
                                    <span aria-hidden="true">✓</span>
                                    {p}
                                </li>
                            ))}
                        </ul>
                        <figure className="ms-par" data-sc="pass">
                            <img
                                src={IMG.hero}
                                alt={v.mAlt}
                                loading="lazy"
                                decoding="async"
                            />
                        </figure>
                    </div>
                    <div className="ms-steps-wrap" data-sc="line">
                        <span className="ms-steps-line" aria-hidden="true">
                            <i />
                            <b />
                        </span>
                        <ol className="ms-steps">
                            {STEPS.map((s, i) => {
                                const a = s[lang]
                                return (
                                    <li key={i} className="ms-step">
                                        <div className="ms-step-top">
                                            <span
                                                className="ms-step-n"
                                                aria-hidden="true"
                                            >
                                                {pad(i + 1)}
                                            </span>
                                            <span className="ms-step-when">
                                                {a.when}
                                            </span>
                                        </div>
                                        <h3>{a.title}</h3>
                                        <p className="ms-step-why">
                                            <span>{v.mWhyLabel}</span>
                                            {a.why}
                                        </p>
                                        <p className="ms-step-text">{a.text}</p>
                                        <p className="ms-step-out">
                                            <span>{v.mOutLabel}</span>
                                            <b>{a.out}</b>
                                        </p>
                                    </li>
                                )
                            })}
                        </ol>
                        <p className="ms-after">
                            <span>{v.mAfter}</span>
                            <a
                                className="ms-u"
                                href="#commencer"
                                onClick={goTo("commencer")}
                            >
                                {v.mAfterCta} <i aria-hidden="true">→</i>
                            </a>
                        </p>
                    </div>
                </div>
            </section>

<section
                className="ms-start"
                id="commencer"
                aria-labelledby={uid + "-start"}
            >
                <div className="ms-wrap ms-start-in">
                    <div className="ms-start-side">
                        <div className="ms-start-top">
                            <LangToggle
                                lang={lang}
                                label={t.langLabel}
                                onChange={chooseLang}
                            />
                        </div>
                        <h2 id={uid + "-start"}>{t.sTitle}</h2>
                        <p className="ms-start-lead">{t.sLead}</p>
                        <div
                            className="ms-ways"
                            role="tablist"
                            aria-orientation="vertical"
                            aria-label={t.sTitle}
                        >
                            {WAYS.map((w, i) => (
                                <button
                                    key={w}
                                    type="button"
                                    role="tab"
                                    className="ms-way"
                                    data-way={w}
                                    id={uid + "-tab-" + w}
                                    aria-selected={way === w}
                                    aria-controls={uid + "-panel"}
                                    tabIndex={way === w ? 0 : -1}
                                    onClick={() => setWay(w)}
                                    onKeyDown={(e) => onWayKey(e, i)}
                                >
                                    <span className="ms-way-n">
                                        {pad(i + 1)}
                                    </span>
                                    <span className="ms-way-t">
                                        <b>{t.ways[w][0]}</b>
                                        <small>{t.ways[w][1]}</small>
                                    </span>
                                    <i aria-hidden="true">→</i>
                                </button>
                            ))}
                        </div>
                        <p className="ms-full">
                            <span>{t.full}</span>
                            <a className="ms-u" href={contactUrl}>
                                {t.fullLink} <i aria-hidden="true">→</i>
                            </a>
                        </p>
                    </div>

                    <div
                        className="ms-panel"
                        key={way}
                        id={uid + "-panel"}
                        role="tabpanel"
                        aria-labelledby={uid + "-tab-" + way}
                    >
                        <p className="ms-k">
                            {pad(wayIdx + 1)} · {t.ways[way][0]}
                        </p>

                        {way === "wa" && (
                            <>
                                <Chips
                                    legend={t.lKind}
                                    options={kindOpts}
                                    value={kind}
                                    onChange={(v) => setKind(v as KindId)}
                                />
                                <Chips
                                    legend={t.lCity}
                                    options={cityOpts}
                                    value={city}
                                    onChange={setCity}
                                />
                                <div>
                                    <p className="ms-k">{t.preview}</p>
                                    <p className="ms-preview">{msg("wa")}</p>
                                </div>
                                <a
                                    className="ms-b ms-b1"
                                    href={wa(msg("wa"))}
                                    target="_blank"
                                    rel="noopener"
                                >
                                    {t.send.wa} <i aria-hidden="true">→</i>
                                </a>
                                <p className="ms-note">{t.note}</p>
                            </>
                        )}

                        {way === "devis" && (
                            <form
                                className="ms-form"
                                onSubmit={onDevis}
                                noValidate
                            >
                                <div className="ms-fgrid">
                                    <div className="ms-field">
                                        <label htmlFor={uid + "-name"}>
                                            {t.lName}
                                        </label>
                                        <input
                                            id={uid + "-name"}
                                            className="ms-input"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            autoComplete="name"
                                            required
                                            aria-invalid={nameBad}
                                            aria-describedby={
                                                nameBad || phoneBad
                                                    ? uid + "-err"
                                                    : undefined
                                            }
                                        />
                                    </div>
                                    <div className="ms-field">
                                        <label htmlFor={uid + "-phone"}>
                                            {t.lPhone}
                                        </label>
                                        <input
                                            id={uid + "-phone"}
                                            className="ms-input"
                                            type="tel"
                                            inputMode="tel"
                                            value={phone}
                                            onChange={(e) =>
                                                setPhone(e.target.value)
                                            }
                                            autoComplete="tel"
                                            required
                                            aria-invalid={phoneBad}
                                            aria-describedby={
                                                nameBad || phoneBad
                                                    ? uid + "-err"
                                                    : undefined
                                            }
                                        />
                                    </div>
                                </div>
                                <Chips
                                    legend={t.lKind}
                                    options={kindOpts}
                                    value={kind}
                                    onChange={(v) => setKind(v as KindId)}
                                />
                                <Chips
                                    legend={t.lCity}
                                    options={cityOpts}
                                    value={city}
                                    onChange={setCity}
                                />
                                <div className="ms-field">
                                    <label htmlFor={uid + "-msg"}>
                                        {t.lMsg}
                                    </label>
                                    <textarea
                                        id={uid + "-msg"}
                                        className="ms-input"
                                        value={details}
                                        onChange={(e) =>
                                            setDetails(e.target.value)
                                        }
                                        placeholder={t.phMsg}
                                    />
                                </div>
                                {(nameBad || phoneBad) && (
                                    <p
                                        className="ms-err"
                                        id={uid + "-err"}
                                        role="alert"
                                    >
                                        {t.err}
                                    </p>
                                )}
                                <button type="submit" className="ms-b ms-b1">
                                    {t.send.devis} <i aria-hidden="true">→</i>
                                </button>
                                <p className="ms-note">{t.note}</p>
                            </form>
                        )}

                        {way === "visite" && (
                            <>
                                <p className="ms-place">
                                    {t.place} · {showroomCity}
                                </p>
                                <Chips
                                    legend={t.lDay}
                                    options={[
                                        { id: "week", label: t.days.week },
                                        { id: "sat", label: t.days.sat },
                                    ]}
                                    value={day}
                                    onChange={setDay}
                                />
                                <Chips
                                    legend={t.lTime}
                                    options={[
                                        { id: "am", label: t.times.am },
                                        { id: "pm", label: t.times.pm },
                                    ]}
                                    value={time}
                                    onChange={setTime}
                                />
                                <div>
                                    <p className="ms-k">{t.preview}</p>
                                    <p className="ms-preview">
                                        {msg("visite")}
                                    </p>
                                </div>
                                <a
                                    className="ms-b ms-b1"
                                    href={wa(msg("visite"))}
                                    target="_blank"
                                    rel="noopener"
                                >
                                    {t.send.visite} <i aria-hidden="true">→</i>
                                </a>
                                <p className="ms-note">{t.note}</p>
                            </>
                        )}

                        {way === "mesure" && (
                            <>
                                <Chips
                                    legend={t.lKind}
                                    options={kindOpts}
                                    value={kind}
                                    onChange={(v) => setKind(v as KindId)}
                                />
                                <Chips
                                    legend={t.lCity}
                                    options={cityOpts}
                                    value={city}
                                    onChange={setCity}
                                />
                                <div className="ms-field">
                                    <label htmlFor={uid + "-district"}>
                                        {t.lDistrict}
                                    </label>
                                    <input
                                        id={uid + "-district"}
                                        className="ms-input"
                                        value={district}
                                        onChange={(e) =>
                                            setDistrict(e.target.value)
                                        }
                                        placeholder={t.phDistrict}
                                        autoComplete="address-level3"
                                    />
                                </div>
                                <div>
                                    <p className="ms-k">{t.preview}</p>
                                    <p className="ms-preview">
                                        {msg("mesure")}
                                    </p>
                                </div>
                                <a
                                    className="ms-b ms-b1"
                                    href={wa(msg("mesure"))}
                                    target="_blank"
                                    rel="noopener"
                                >
                                    {t.send.mesure} <i aria-hidden="true">→</i>
                                </a>
                                <p className="ms-note">{t.note}</p>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </section>
    )
}

addPropertyControls(MosaServicesLuxury, {
    defaultLang: {
        type: ControlType.Enum,
        title: "Langue",
        options: ["fr", "en"],
        optionTitles: ["Français", "English"],
        defaultValue: "fr",
        displaySegmentedControl: true,
    },
    heroHeadline: {
        type: ControlType.String,
        title: "Titre ligne 1",
        defaultValue: "Cuisines, dressings",
    },
    heroHeadline2: {
        type: ControlType.String,
        title: "Titre ligne 2",
        defaultValue: "et mobilier sur mesure.",
    },
    heroHeadlineEn: {
        type: ControlType.String,
        title: "Title line 1 (EN)",
        defaultValue: "Kitchens, wardrobes",
    },
    heroHeadline2En: {
        type: ControlType.String,
        title: "Title line 2 (EN)",
        defaultValue: "and bespoke furniture.",
    },
    showroomCity: {
        type: ControlType.String,
        title: "Showroom",
        defaultValue: "Casablanca",
    },
    delayWeeks: {
        type: ControlType.String,
        title: "Délai (sem.)",
        defaultValue: "6–8",
    },
    years: { type: ControlType.String, title: "Années", defaultValue: "12" },
    projects: {
        type: ControlType.String,
        title: "Projets",
        defaultValue: "300+",
    },
    brands: {
        type: ControlType.String,
        title: "Marques",
        defaultValue: "Blum · Gaggenau · Bora",
    },
    whatsappUrl: {
        type: ControlType.String,
        title: "WhatsApp",
        defaultValue: "https://wa.me/212662585897",
    },
    contactUrl: {
        type: ControlType.String,
        title: "Contact",
        defaultValue: "/mosa-website/contact",
    },
    realisationsUrl: {
        type: ControlType.String,
        title: "Réalisations",
        defaultValue: "/mosa-website/realisations",
    },
})
