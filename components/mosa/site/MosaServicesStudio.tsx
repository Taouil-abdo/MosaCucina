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

// One photograph per step. Unsplash stand-ins: replace with Mosa's own site photos when available.
const STEP_IMG = [
    { src: U("1503387762-592deb58ef4e", 1400), fr: "Plan dessiné à la main au crayon et à la règle", en: "A plan drawn by hand with pencil and ruler" },
    { src: U("1763076470404-23554ef26747", 1400), fr: "Échantillons de façade mate et de marbre côte à côte", en: "Matte front and marble samples side by side" },
    { src: U("1615974680408-a20e4a345341", 1400), fr: "Montage d’un caisson en bois à la visseuse", en: "A wooden cabinet being fixed with a drill" },
    { src: U("1785535573585-8f962fa3cda5", 1400), fr: "Cuisine terminée avec îlot en marbre", en: "A finished kitchen with a marble island" },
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

const MAT_USE: string[][] = [["cuisines", "mobilier"], ["cuisines"], ["dressings"], ["dressings"], ["cuisines"]]
const SPANS = [1, 2, 6, 1]
const STARTS = SPANS.map((_, i) => SPANS.slice(0, i).reduce((x, y) => x + y, 0))

const T = {
    fr: {
        aria: "Services Mosa Cucina",
        langLabel: "Langue",
        lead: "Un conseiller vous suit de la première esquisse à la pose, et notre équipe réalise chaque pièce à la main, directement chez vous.",
        tabsLabel: "Nos métiers",
        subs: ["L’îlot, la matière, la lumière", "Verre fumé, cuir, lumière", "Le bois dessine l’espace"],
        hwMethod: "Méthode",
        hwQuote: "Devis",
        heroNav: "Explorer nos services",
        hand: ["Fait main,", "chez vous."],
        s3: "Composez votre projet en 3D",
        seeIncluded: "Voir ce qui est inclus",
        start: "Démarrer un projet",
        work: "Voir les réalisations",
        fact: (d: string) => "Délai de " + d + " semaines du devis signé à la pose. Garantie 10 ans.",
        incTitle: "Ce que comprend chaque métier.",
        incLead: "La même équipe dessine, puis réalise chez vous. Comparez les trois métiers et lancez votre demande depuis la colonne qui vous correspond.",
        pickCraft: "Choisir un métier",
        rowProject: "Le projet",
        rowDetails: "Détails signature",
        rowSpecs: "Matières et structure",
        allIn: "Inclus dans chaque projet",
        included: ["Prise de mesures gratuite chez vous", "Plan à l’échelle et rendu 3D", "Matières à toucher au showroom", "Réalisation à la main, chez vous", "Garantie 10 ans, structure et mécanismes"],
        brandsLabel: "Mécanismes et équipements",
        mTitle: "Quatre étapes, un seul interlocuteur.",
        mLead: (d: string) => "Du devis signé à la pose : " + d + " semaines, écrites noir sur blanc. Votre architecte d’intérieur suit le projet du relevé des cotes jusqu’à la remise des clés.",
        stepsLabel: "Étapes du projet",
        short: ["Dessin", "Matières", "Réalisation", "Remise"],
        tick: (n: number) => "S" + n,
        tickEnd: "J",
        who: "Votre architecte d’intérieur, du relevé à la remise des clés.",
        place: ["Chez vous", "Au showroom", "Chez vous", "Chez vous"],
        why: "Pourquoi",
        out: "Ce que vous recevez",
        promise: ["Un interlocuteur, du début à la fin.", "Un devis ferme, sans supplément surprise.", "Un délai écrit noir sur blanc."],
        after: "Et si quelque chose grince dans deux ans, on revient.",
        matTitle: "Ce que la main reconnaît.",
        matLead: "Cinq matières que vous touchez au showroom avant de choisir.",
        matLabel: "Matières",
        usedIn: "Utilisé pour",
        crafts: { cuisines: "Cuisines", dressings: "Dressings", mobilier: "Mobilier" } as Record<string, string>,
        faqTitle: "Vos questions, nos réponses.",
        faqLead: "Une autre question ? Un conseiller vous répond sur WhatsApp, en français ou en darija.",
        faqAsk: "Poser une question",
        faqMsg: "Bonjour Mosa Cucina, j’ai une question sur vos services.",
        faq: (d: string, sh: string): [string, string][] => [
            ["Combien coûte un projet sur mesure ?", "Le prix dépend des dimensions, des matières et des équipements choisis. Après la prise de mesures, gratuite et chez vous, puis le choix des finitions, vous recevez un devis ferme, sans supplément surprise."],
            ["Combien de temps faut-il ?", "Comptez " + d + " semaines entre le devis signé et la pose. Le délai est écrit dans votre devis."],
            ["Que couvre la garantie ?", "La structure et les mécanismes sont garantis 10 ans. Et si quelque chose grince dans deux ans, on revient."],
            ["Dans quelles villes intervenez-vous ?", "Nos réalisations sont à Casablanca, Rabat, Marrakech et Tanger. Pour une autre ville, écrivez-nous sur WhatsApp."],
            ["Puis-je voir les matières avant de choisir ?", "Oui. Vous voyez et touchez chaque matière au showroom de " + sh + " avant de décider."],
            ["Travaillez-vous avec mon architecte ?", "Oui. Nous réalisons chaque meuble d’après le plan validé avec vous ou avec votre architecte d’intérieur."],
            ["Que se passe-t-il chez moi pendant la réalisation ?", "Notre équipe s’installe chez vous et réalise chaque meuble à la main. La maison est protégée pendant tout le travail, et nous nettoyons avant de vous remettre la pièce."],
        ],
        sTitle: "Par où voulez-vous commencer ?",
        sLead: "Quatre façons de nous rencontrer. Chacune prépare votre message WhatsApp : il ne reste qu’à l’envoyer.",
        waysLabel: "Façon de commencer",
        ways: {
            wa: ["Écrire sur WhatsApp", "Une question, une première idée"],
            devis: ["Demander un devis", "Votre projet décrit en une minute"],
            visite: ["Visiter le showroom", "Touchez les matières et les finitions"],
            mesure: ["Mesures à domicile", "Gratuit : un technicien vient chez vous"],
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
        send: { wa: "Envoyer sur WhatsApp", devis: "Envoyer ma demande de devis", visite: "Réserver ma visite", mesure: "Demander la prise de mesures" } as Record<WayId, string>,
        note: "Le message s’ouvre dans WhatsApp, prêt à envoyer.",
        errName: "Indiquez votre nom.",
        errPhone: "Indiquez un numéro de téléphone pour qu’on vous rappelle.",
        full: "Vous préférez un formulaire classique ?",
        fullLink: "Formulaire complet",
        startCraft: (n: string) => "Demander un devis : " + n.toLowerCase(),
    },
    en: {
        aria: "Mosa Cucina services",
        langLabel: "Language",
        lead: "One advisor follows your project from the first sketch to installation. Our team then makes every piece by hand, right in your home.",
        tabsLabel: "Our crafts",
        subs: ["The island, the material, the light", "Smoked glass, leather, light", "Wood draws the space"],
        hwMethod: "Method",
        hwQuote: "Quote",
        heroNav: "Explore our services",
        hand: ["Handmade,", "in your home."],
        s3: "Plan your project in 3D",
        seeIncluded: "See what is included",
        start: "Start a project",
        work: "See our work",
        fact: (d: string) => d + " weeks from signed quote to installation. 10-year guarantee.",
        incTitle: "What each craft includes.",
        incLead: "The same team designs, then builds in your home. Compare the three crafts and start your request from the column that fits.",
        pickCraft: "Choose a craft",
        rowProject: "The project",
        rowDetails: "Signature details",
        rowSpecs: "Materials and build",
        allIn: "Included in every project",
        included: ["Free measurement in your home", "Scaled plan and 3D render", "Materials to touch in the showroom", "Made by hand, in your home", "10-year guarantee on structure and mechanisms"],
        brandsLabel: "Mechanisms and appliances",
        mTitle: "Four steps, one point of contact.",
        mLead: (d: string) => "From signed quote to installation: " + d + " weeks, in writing. Your interior designer follows the project from the first measurements to the handover.",
        stepsLabel: "Project steps",
        short: ["Design", "Materials", "Build", "Handover"],
        tick: (n: number) => "W" + n,
        tickEnd: "D",
        who: "Your interior designer, from the first measurements to the handover.",
        place: ["In your home", "At the showroom", "In your home", "In your home"],
        why: "Why",
        out: "What you receive",
        promise: ["One contact, from start to finish.", "A fixed quote, no surprise extras.", "A deadline in writing."],
        after: "And if something creaks in two years, we come back.",
        matTitle: "What the hand recognises.",
        matLead: "Five materials you touch in the showroom before deciding.",
        matLabel: "Materials",
        usedIn: "Used for",
        crafts: { cuisines: "Kitchens", dressings: "Wardrobes", mobilier: "Furniture" } as Record<string, string>,
        faqTitle: "Your questions, answered.",
        faqLead: "Another question? An advisor replies on WhatsApp, in French or Darija.",
        faqAsk: "Ask a question",
        faqMsg: "Hello Mosa Cucina, I have a question about your services.",
        faq: (d: string, sh: string): [string, string][] => [
            ["How much does a bespoke project cost?", "The price depends on the dimensions, materials and appliances you choose. After a free measurement in your home and the choice of finishes, you receive a fixed quote with no surprise extras."],
            ["How long does it take?", "Allow " + d + " weeks between the signed quote and installation. The deadline is written into your quote."],
            ["What does the guarantee cover?", "Structure and mechanisms are guaranteed for 10 years. And if something creaks in two years, we come back."],
            ["Which cities do you work in?", "Our projects are in Casablanca, Rabat, Marrakech and Tangier. For another city, message us on WhatsApp."],
            ["Can I see the materials before choosing?", "Yes. You see and touch every material in our " + sh + " showroom before deciding."],
            ["Do you work with my architect?", "Yes. We build every piece from the plan agreed with you or with your interior architect."],
            ["What happens in my home during the build?", "Our team sets up in your home and makes each piece by hand. Your home stays protected throughout, and we clean before handing the room over."],
        ],
        sTitle: "How would you like to start?",
        sLead: "Four ways to meet us. Each one prepares your WhatsApp message, so all you do is press send.",
        waysLabel: "Way to start",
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
        send: { wa: "Send on WhatsApp", devis: "Send my quote request", visite: "Book my visit", mesure: "Request a measurement" } as Record<WayId, string>,
        note: "The message opens in WhatsApp, ready to send.",
        errName: "Add your name.",
        errPhone: "Add a phone number so we can call you back.",
        full: "Prefer a classic form?",
        fullLink: "Full contact form",
        startCraft: (n: string) => "Request a quote: " + n.toLowerCase(),
    },
}

const ICON = {
    arrow: "M5 12h14M13 6l6 6-6 6",
    down: "M12 5v14M6 13l6 6 6-6",
    check: "M5 12.5l4.5 4.5L19 7.5",
    plus: "M12 5v14M5 12h14",
    out: "M7 17L17 7M9 7h8v8",
}

// Film grain for the hero and the dark sections (white noise, blended over the photo).
const GRAIN =
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"
const STUDIO_URL = "/mosa-website/configurateur"
const HW_TO = ["metiers", "metiers", "metiers", "methode", "commencer"]

const css = [
    '.ms2{--stone:#EFEDE6;--mist:#E3DFD4;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--line:rgba(28,36,23,.14);--lineL:rgba(239,237,230,.18);--e:cubic-bezier(.23,1,.32,1);--io:cubic-bezier(.32,.72,0,1);--nav:76px;position:relative;width:100%;container:ms2/inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    '.ms2 *{box-sizing:border-box}',
    '.ms2 ::selection{background:var(--sage);color:var(--ink)}',
    '.ms2 img{display:block;width:100%;height:100%;object-fit:cover}',
    ':where(.ms2) :where(h1,h2,h3){margin:0;font-weight:500;letter-spacing:-.03em;text-wrap:balance}',
    ':where(.ms2) p{margin:0;text-wrap:pretty}',
    ':where(.ms2) ul,:where(.ms2) dl,:where(.ms2) dd{list-style:none;margin:0;padding:0}',
    '.ms2 :focus-visible{outline:2px solid var(--olive);outline-offset:3px}',
    '.ms2-m :focus-visible,.ms2-start :focus-visible{outline-color:var(--stone)}',
    '.ms2-form :focus-visible{outline-color:var(--olive)}',
    '.ms2-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',
    '.ms2-h2{font-size:clamp(36px,4cqi,60px);line-height:1.02}',
    '.ms2-lead2{max-width:46ch;font-size:16.5px;line-height:1.6;color:var(--muted)}',
    '.ms2-head{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:48px;align-items:end}',
    '.ms2-head .ms2-lead2{justify-self:end}',
    '.ms2-ck{flex:0 0 auto;color:var(--olive)}',

    '.ms2-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border:0;border-radius:4px;font:500 15.5px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap;transition:background-color .18s var(--e),color .18s var(--e),box-shadow .18s var(--e),transform .14s var(--e)}',
    '.ms2-b:active{transform:scale(.97)}',
    '.ms2-b svg{flex:0 0 auto;transition:transform .22s var(--e)}',
    '.ms2-b1{background:var(--olive);color:var(--stone)}',
    '.ms2-b2{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(28,36,23,.28)}',
    '.ms2-bl{background:var(--stone);color:var(--ink)}',
    '@media (hover:hover){.ms2-b1:hover{background:var(--ink)}.ms2-b2:hover{box-shadow:inset 0 0 0 1px var(--ink)}.ms2-bl:hover{background:#fff}.ms2-b:hover .ms2-mv{transform:translateX(3px)}.ms2-b:hover .ms2-dn{transform:translateY(2px)}}',
    '.ms2-u{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:inherit;font-size:15px;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px;transition:text-underline-offset .2s var(--e)}',
    '@media (hover:hover){.ms2-u:hover{text-underline-offset:9px}}',

    '.ms2-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}',
    '.ms2-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .18s var(--e),color .18s var(--e),transform .14s var(--e)}',
    '.ms2-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}',
    '.ms2-lang button:active{transform:scale(.95)}',

    '.ms2-hero{padding:24px 0 40px}',
    '.ms2-hero-in{display:grid;grid-template-columns:minmax(0,11fr) minmax(0,13fr);gap:56px;min-height:max(640px,calc(100svh - var(--nav) - 64px))}',
    '.ms2-hl{display:flex;flex-direction:column;justify-content:space-between;gap:36px;min-width:0}',
    '.ms2-h1{font-size:clamp(44px,5cqi,80px);line-height:.98;letter-spacing:-.04em}',
    '.ms2-h1 .l{display:block;overflow:hidden;padding-bottom:.07em;margin-bottom:-.07em}',
    '.ms2-h1 .l>span{display:block}',
    '.ms2-lead{max-width:44ch;margin-top:24px;font-size:17px;line-height:1.55;color:var(--muted)}',
    '.ms2-tabs{border-top:1px solid var(--line)}',
    '.ms2-tab{position:relative;display:flex;align-items:baseline;justify-content:space-between;gap:16px;width:100%;min-height:58px;padding:16px 0;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}',
    '.ms2-tab b{font-size:24px;font-weight:500;letter-spacing:-.02em;color:rgba(28,36,23,.45);transition:color .2s var(--e)}',
    '.ms2-tab span{font-size:14px;color:var(--muted);opacity:.7;transition:opacity .2s var(--e)}',
    '.ms2-tab[aria-selected=true] b{color:var(--ink)}',
    '.ms2-tab::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--ink);transform:scaleX(0);transform-origin:right center;transition:transform .45s var(--io)}',
    '.ms2-tab[aria-selected=true]::after{transform:scaleX(1);transform-origin:left center}',
    '.ms2-tab b{display:inline-block;transition:color .2s var(--e),transform .3s var(--e)}',
    '@media (hover:hover){.ms2-tab[aria-selected=false]:hover b{transform:translateX(6px)}}',
    '.ms2-tab[aria-selected=true] span{opacity:1}',
    '@media (hover:hover){.ms2-tab[aria-selected=false]:hover b{color:rgba(28,36,23,.75)}}',
    '.ms2-tpanel{padding-top:18px}',
    '.ms2-tpanel p{max-width:46ch;font-size:16px;line-height:1.6;color:#343A2D}',
    '.ms2-tpanel .ms2-u{margin-top:6px}',
    '.ms2-acts{display:flex;flex-wrap:wrap;gap:12px}',
    '.ms2-fact{margin-top:16px;font-size:14px;color:var(--muted)}',
    '.ms2-hp{position:relative;min-height:520px;border-radius:4px;overflow:hidden;background:var(--mist)}',
    '.ms2-hp img{position:absolute;inset:0;opacity:0;z-index:0}',
    '.ms2-hp img[data-on=true]{opacity:1;z-index:2}',
    '.ms2-hp img[data-prev=true]{opacity:1;z-index:1}',
    '.ms2-hp .ms2-lang{z-index:3 !important}',
    '.ms2-hp .ms2-lang{position:absolute;top:16px;right:16px;z-index:1;background:rgba(239,237,230,.92);box-shadow:none}',

    '@keyframes ms2-reveal{from{clip-path:inset(6% 6% 6% 6% round 12px)}to{clip-path:inset(0 round 4px)}}',
    '@keyframes ms2-rise{from{transform:translateY(106%)}to{transform:none}}',
    '@keyframes ms2-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
    '@keyframes ms2-fade{from{opacity:0}}',
    '@keyframes ms2-grow{from{transform:scaleX(0)}to{transform:none}}',
    '@keyframes ms2-settle{from{transform:scale(1.08);filter:brightness(.86)}to{transform:none;filter:none}}',
    '@keyframes ms2-door-r{from{clip-path:inset(0 0 0 100%);transform:scale(1.06)}to{clip-path:inset(0 0 0 0);transform:none}}',
    '@keyframes ms2-door-l{from{clip-path:inset(0 100% 0 0);transform:scale(1.06)}to{clip-path:inset(0 0 0 0);transform:none}}',
    '@keyframes ms2-push-r{from{transform:none;filter:none}to{transform:translateX(-6%);filter:brightness(.62)}}',
    '@keyframes ms2-push-l{from{transform:none;filter:none}to{transform:translateX(6%);filter:brightness(.62)}}',
    '.ms2[data-motion=on] .ms2-hp:not([data-sw]) img[data-on=true]{animation:ms2-settle 1.8s cubic-bezier(.16,1,.3,1) both}',
    '.ms2[data-motion=on] .ms2-hp[data-sw=r] img[data-on=true]{animation:ms2-door-r .8s cubic-bezier(.16,1,.3,1) both}',
    '.ms2[data-motion=on] .ms2-hp[data-sw=l] img[data-on=true]{animation:ms2-door-l .8s cubic-bezier(.16,1,.3,1) both}',
    '.ms2[data-motion=on] .ms2-hp[data-sw=r] img[data-prev=true]{animation:ms2-push-r .8s cubic-bezier(.16,1,.3,1) both}',
    '.ms2[data-motion=on] .ms2-hp[data-sw=l] img[data-prev=true]{animation:ms2-push-l .8s cubic-bezier(.16,1,.3,1) both}',
    '.ms2[data-motion=on] .ms2-h1 .l>span{animation:ms2-rise 1s cubic-bezier(.16,1,.3,1) .12s both}',
    '.ms2[data-motion=on] .ms2-h1 .l+.l>span{animation-delay:.2s}',
    '.ms2[data-motion=on] .ms2-lead,.ms2[data-motion=on] .ms2-tabs,.ms2[data-motion=on] .ms2-tpanel,.ms2[data-motion=on] .ms2-hb{animation:ms2-in .8s var(--e) .45s both}',
    '.ms2[data-motion=on] .ms2-tpanel[data-k]{animation:ms2-in .45s var(--e) both}',

    '.ms2-inc{padding:128px 0}',
    '.ms2-inc .ms2-head{margin-bottom:56px}',
    '.ms2-seg{position:relative;display:none;gap:4px;padding:4px;margin-bottom:24px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}',
    '.ms2-pill{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 16px) / 3);border-radius:999px;background:var(--ink);transform:translateX(calc(var(--i) * (100% + 4px)));transition:transform .42s var(--io);pointer-events:none}',
    '.ms2-seg button{position:relative;z-index:1;flex:1;height:40px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .18s var(--e),color .18s var(--e)}',
    '.ms2-seg button[aria-pressed=true]{color:var(--stone)}',
    '.ms2-seg button:active{transform:scale(.96)}',
    '.ms2-tbl{display:grid;grid-template-columns:200px repeat(3,minmax(0,1fr));column-gap:28px}',
    '.ms2-colh{display:flex;flex-direction:column;gap:14px;padding-bottom:28px}',
    '.ms2-colh .ph{aspect-ratio:4/3;border-radius:4px;overflow:hidden;background:var(--mist)}',
    '.ms2-colh .ph img{transition:transform .8s var(--e)}',
    '@media (hover:hover){.ms2-colh:hover .ph img{transform:scale(1.03)}}',
    '.ms2-colh h3{font-size:26px;line-height:1.1}',
    '.ms2-colh p{font-size:15px;line-height:1.45;color:var(--muted)}',
    '.ms2-rl,.ms2-cell{padding:22px 0;border-top:1px solid var(--line)}',
    '[data-col]{transition:opacity .28s var(--e)}',
    '.ms2-tbl[data-hc="0"] [data-col]:not([data-col="0"]),.ms2-tbl[data-hc="1"] [data-col]:not([data-col="1"]),.ms2-tbl[data-hc="2"] [data-col]:not([data-col="2"]){opacity:.42}',
    '.ms2-tbl[data-hc="0"] .ms2-colh[data-col="0"] .ph img,.ms2-tbl[data-hc="1"] .ms2-colh[data-col="1"] .ph img,.ms2-tbl[data-hc="2"] .ms2-colh[data-col="2"] .ph img{transform:scale(1.03)}',
    '.ms2-colh h3{transition:color .2s var(--e)}',
    '.ms2-tbl[data-hc="0"] .ms2-colh[data-col="0"] h3,.ms2-tbl[data-hc="1"] .ms2-colh[data-col="1"] h3,.ms2-tbl[data-hc="2"] .ms2-colh[data-col="2"] h3{color:var(--olive)}',
    '.ms2-rl{font-size:14px;color:var(--muted)}',
    '.ms2-cell{font-size:15px;line-height:1.55;min-width:0}',
    '.ms2-pts li{display:flex;gap:10px;padding:3px 0}',
    '.ms2-pts svg{margin-top:3px}',
    '.ms2-specs div+div{margin-top:12px}',
    '.ms2-specs dt{font-size:13px;color:var(--muted)}',
    '.ms2-specs dd{margin-top:2px}',
    '.ms2-band{grid-column:1/-1;display:grid;grid-template-columns:200px minmax(0,1fr);column-gap:28px;align-items:center;margin:8px 0 0;padding:28px 0;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink)}',
    '.ms2-band h3{font-size:17px;letter-spacing:-.01em}',
    '.ms2-band ul{display:flex;flex-wrap:wrap;gap:12px 32px}',
    '.ms2-band li{display:inline-flex;align-items:center;gap:10px;font-size:15px}',
    '.ms2-ctac{padding-top:24px}',
    '.ms2-ctac .ms2-b{width:100%;white-space:normal;text-align:center;line-height:1.25}',
    '.ms2-brands{margin-top:28px;font-size:14px;color:var(--muted)}',
    '.ms2-brands b{font-weight:500;color:var(--ink)}',

    '.ms2-m{background:var(--ink);color:var(--stone);padding:128px 0}',
    '.ms2-m .ms2-lead2{color:rgba(239,237,230,.72)}',
    '.ms2-mw{margin-top:56px}',
    '.ms2-pn{--cw:clamp(340px,32cqi,430px);display:flex;gap:10px;height:clamp(530px,40cqi,590px)}',
    '.ms2-pnl{position:relative;flex:1 1 0;min-width:0;border-radius:4px;overflow:hidden;background:#263020;transition:flex-grow .7s var(--io)}',
    '.ms2-pnl[data-on=true]{flex-grow:10}',
    '.ms2-pt{position:absolute;inset:0;display:block;width:100%;padding:0;border:0;border-radius:inherit;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}',
    '.ms2-pt:focus-visible{outline-offset:-4px}',
    '.ms2-pnl[data-on=true] .ms2-pt{cursor:default}',
    '.ms2-ph{position:absolute;left:0;top:0;bottom:0;right:0;overflow:hidden;transition:right .7s var(--io)}',
    '.ms2-pnl[data-on=true] .ms2-ph{right:var(--cw)}',
    '.ms2-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.85) brightness(.5);transform:scale(1.06);transition:filter .6s var(--e),transform 1s var(--io)}',
    '.ms2-pnl[data-on=true] .ms2-ph img{filter:none;transform:none}',
    '.ms2-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(28,36,23,.75),rgba(28,36,23,0) 60%);transition:opacity .4s var(--e)}',
    '.ms2-pnl[data-on=true] .ms2-ph::after{opacity:0}',
    '.ms2-pk{position:absolute;left:50%;bottom:24px;display:flex;align-items:center;gap:12px;white-space:nowrap;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg);transition:opacity .25s var(--e)}',
    '.ms2-pk b{font-size:18px;font-weight:500;letter-spacing:-.01em}',
    '.ms2-pk small{font-size:13px;color:rgba(239,237,230,.62)}',
    '.ms2-pnl[data-on=true] .ms2-pk{opacity:0}',
    '@media (hover:hover){.ms2-pnl[data-on=false]:hover .ms2-ph img{filter:grayscale(.35) brightness(.72);transform:scale(1.03)}}',
    '.ms2-pc{position:absolute;top:0;right:0;bottom:0;width:var(--cw);display:flex;flex-direction:column;padding:36px 34px 28px;background:#263020;overflow:auto}',
    '.ms2-when{display:flex;flex-wrap:wrap;align-items:center;gap:10px;font-size:14px;color:var(--sage)}',
    '.ms2-where{display:inline-flex;align-items:center;gap:7px;height:26px;padding:0 11px;border-radius:999px;border:1px solid rgba(185,196,154,.4);color:var(--stone);font-size:13px}',
    '.ms2-where::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--sage)}',
    '.ms2-pc h3{margin-top:16px;font-size:clamp(24px,2.1cqi,30px);line-height:1.12;letter-spacing:-.02em}',
    '.ms2-pc>p:not(.ms2-when){margin-top:14px;font-size:16px;line-height:1.55;color:rgba(239,237,230,.82)}',
    '.ms2-pc dl{margin-top:auto;padding-top:20px}',
    '.ms2-pc dl div{padding:13px 0;border-top:1px solid var(--lineL)}',
    '.ms2-pc dt{font-size:13px;color:rgba(239,237,230,.6)}',
    '.ms2-pc dd{display:flex;gap:10px;margin-top:5px;font-size:15.5px;line-height:1.45}',
    '.ms2-pc dd svg{flex:none;margin-top:2px;color:var(--sage)}',
    '@keyframes ms2-from-r{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none}}',
    '@keyframes ms2-from-l{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}',
    '.ms2[data-motion=on] .ms2-pc{animation:ms2-in .5s var(--e) .25s both}',
    '.ms2[data-motion=on] .ms2-pc[data-dir=f]{animation:ms2-from-r .55s cubic-bezier(.16,1,.3,1) .22s both}',
    '.ms2[data-motion=on] .ms2-pc[data-dir=b]{animation:ms2-from-l .55s cubic-bezier(.16,1,.3,1) .22s both}',
    '.ms2[data-motion=on] .ms2-pc dl{animation:ms2-in .5s var(--e) .42s both}',
    '.ms2[data-motion=on] .ms2-mw:not([data-in]) .ms2-pnl{opacity:0;transform:translateY(24px)}',
    '.ms2[data-motion=on] .ms2-mw[data-in] .ms2-pnl{animation:ms2-up .7s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(var(--k) * .09s)}',
    '.ms2-who{display:flex;align-items:center;gap:14px;margin-top:28px}',
    '.ms2-who::before{content:"";flex:none;width:10px;height:10px;border-radius:50%;background:var(--sage)}',
    '.ms2-who p{flex:none;max-width:70%;font-size:15px;line-height:1.4;color:var(--stone)}',
    '.ms2-who::after{content:"";flex:1 1 auto;height:2px;border-radius:2px;background:var(--sage);transform-origin:left center}',
    '.ms2[data-motion=on] .ms2-mw:not([data-in]) .ms2-who::after{transform:scaleX(0)}',
    '.ms2[data-motion=on] .ms2-mw[data-in] .ms2-who::after{animation:ms2-grow 1.1s var(--io) .35s both}',
    '.ms2-rul{position:relative;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));margin-top:22px;padding-top:12px;font-size:12.5px;font-variant-numeric:tabular-nums}',
    '.ms2-rul::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;border-radius:2px;background:rgba(239,237,230,.14)}',
    '.ms2-rul i{position:absolute;left:0;top:0;width:10%;height:3px;border-radius:2px;background:var(--sage);transform-origin:left center;transform:translateX(calc(var(--s) * 100%)) scaleX(var(--n));transition:transform .6s var(--io)}',
    '.ms2-rul span{color:rgba(239,237,230,.42);transition:color .3s var(--e)}',
    '.ms2-rul span[data-on=true]{color:var(--stone)}',
    '@container ms2 (max-width:899px){.ms2-pn{flex-direction:column;height:auto;gap:8px}.ms2-pnl{flex:none;transition:none}.ms2-pt{position:relative;height:76px}.ms2-pnl[data-on=true] .ms2-pt{height:auto;aspect-ratio:16/10}.ms2-pnl[data-on=true] .ms2-ph{right:0}.ms2-pk{left:20px;right:20px;top:50%;bottom:auto;justify-content:space-between;align-items:baseline;writing-mode:horizontal-tb;transform:translateY(-50%)}.ms2-pc{position:static;width:auto;padding:24px 22px 10px;overflow:visible}.ms2-who{margin-top:24px}.ms2-who p{max-width:none;flex:1 1 auto}.ms2-who::after{display:none}}',
    '.ms2-prom{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:72px;padding-top:28px;border-top:1px solid var(--lineL)}',
    '.ms2-prom li{display:flex;gap:12px;font-size:17px;line-height:1.45}',
    '.ms2-prom svg{margin-top:2px;color:var(--sage)}',
    '.ms2-after{margin-top:28px;font-size:15px;color:rgba(239,237,230,.72)}',

    '.ms2-mat{padding:128px 0}',
    '.ms2-tiles{display:flex;gap:12px;height:clamp(440px,40cqi,600px);margin-top:56px}',
    '.ms2-tile{position:relative;flex:1 1 0;min-width:0;padding:0;border:0;border-radius:4px;overflow:hidden;background:var(--mist);color:var(--stone);font:inherit;text-align:left;cursor:pointer;transition:flex-grow .7s var(--io)}',
    '.ms2-tile[aria-checked=true]{flex-grow:3.4;cursor:default}',
    '.ms2-tile img{position:absolute;inset:0;filter:grayscale(.9) brightness(.82) contrast(1.05);transition:transform .9s var(--e),filter .9s var(--e)}',
    '.ms2-tile[aria-checked=true] img{filter:none}',
    '@media (hover:hover){.ms2-tile[aria-checked=false]:hover img{transform:scale(1.04);filter:grayscale(.35) brightness(.9)}}',
    '.ms2-tile:active{transform:scale(.99)}',
    '@keyframes ms2-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}',
    '.ms2[data-motion=on] .ms2-tile[aria-checked=true] .ms2-tn{animation:ms2-up .55s cubic-bezier(.16,1,.3,1) .3s both}',
    '.ms2[data-motion=on] .ms2-tile[aria-checked=true] .ms2-tmore small{animation:ms2-up .55s cubic-bezier(.16,1,.3,1) .38s both}',
    '.ms2[data-motion=on] .ms2-tile[aria-checked=true] .ms2-tc{animation:ms2-up .5s cubic-bezier(.16,1,.3,1) both;animation-delay:calc(.44s + var(--c) * .06s)}',
    '.ms2-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(20,26,16,.78) 0%,rgba(20,26,16,.25) 40%,rgba(20,26,16,0) 65%);pointer-events:none}',
    '.ms2-tcap{position:absolute;left:20px;right:20px;bottom:20px;z-index:1}',
    '.ms2-tcap b{display:block;font-size:21px;line-height:1.1;font-weight:500;letter-spacing:-.02em;overflow-wrap:anywhere}',
    '.ms2-tmore{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .6s var(--io),opacity .3s var(--e)}',
    '.ms2-tile[aria-checked=true] .ms2-tmore{grid-template-rows:1fr;opacity:1;transition-delay:0s,.25s}',
    '.ms2-tmore>div{overflow:hidden}',
    '.ms2-tn{display:block;margin-top:8px;max-width:36ch;font-size:15.5px;line-height:1.5;color:rgba(239,237,230,.88)}',
    '.ms2-tu{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}',
    '.ms2-tc{height:30px;display:inline-flex;align-items:center;padding:0 12px;border-radius:999px;background:rgba(239,237,230,.92);color:var(--ink);font-size:13px}',
    '.ms2-tmore small{display:block;margin-top:14px;font-size:12.5px;color:rgba(239,237,230,.7)}',

    '.ms2-faq{padding:0 0 128px}',
    '.ms2-faq-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:64px;padding-top:96px;border-top:1px solid var(--line)}',
    '.ms2-faq .ms2-lead2{margin-top:20px}',
    '.ms2-faq .ms2-u{margin-top:12px}',
    '.ms2-qs{border-bottom:1px solid var(--line)}',
    '.ms2-q{border-top:1px solid var(--line)}',
    '.ms2-q h3{font-size:inherit;letter-spacing:inherit}',
    '.ms2-qb{display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;min-height:64px;padding:18px 0;border:0;background:none;color:var(--ink);font:500 19px/1.3 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:-.01em;text-align:left;cursor:pointer}',
    '.ms2-qb svg{flex:0 0 auto;transition:transform .35s var(--io)}',
    '.ms2-qb[aria-expanded=true] svg{transform:rotate(45deg)}',
    '.ms2-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s var(--io)}',
    '.ms2-q[data-open=true] .ms2-a{grid-template-rows:1fr}',
    '.ms2-a>div{overflow:hidden}',
    '.ms2-a p{max-width:62ch;padding-bottom:22px;font-size:16px;line-height:1.62;color:#343A2D;opacity:0;transform:translateY(-6px);transition:opacity .2s var(--e),transform .3s var(--e)}',
    '.ms2-q[data-open=true] .ms2-a p{opacity:1;transform:none;transition-delay:.12s}',
    '.ms2-qb .qt{transition:transform .3s var(--e),color .2s var(--e)}',
    '@media (hover:hover){.ms2-qb[aria-expanded=false]:hover svg{transform:rotate(90deg)}.ms2-qb[aria-expanded=false]:hover .qt{transform:translateX(6px)}}',

    '.ms2-start{background:var(--olive);color:var(--stone);padding:128px 0;scroll-margin-top:var(--nav)}',
    '.ms2-start-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:64px;align-items:start}',
    '.ms2-start .ms2-lead2{margin-top:20px;color:rgba(239,237,230,.85)}',
    '.ms2-ways{margin-top:40px;border-top:1px solid rgba(239,237,230,.24)}',
    '.ms2-way{display:grid;grid-template-columns:22px minmax(0,1fr);gap:4px 16px;align-items:center;width:100%;padding:18px 0;border:0;border-bottom:1px solid rgba(239,237,230,.24);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}',
    '.ms2-way i{grid-row:span 2;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(239,237,230,.6);transition:box-shadow .2s var(--e)}',
    '.ms2-way[aria-checked=true] i{box-shadow:inset 0 0 0 7px var(--stone)}',
    '@keyframes ms2-pop{0%{transform:scale(.7)}60%{transform:scale(1.12)}100%{transform:none}}',
    '.ms2[data-motion=on] .ms2-way[aria-checked=true] i{animation:ms2-pop .36s var(--e)}',
    '.ms2-way b{display:inline-block;transition:transform .3s var(--e)}',
    '@media (hover:hover){.ms2-way[aria-checked=false]:hover b{transform:translateX(6px)}}',
    '.ms2-way b{font-size:20px;font-weight:500;letter-spacing:-.015em}',
    '.ms2-way span{font-size:14.5px;color:rgba(239,237,230,.74)}',
    '@media (hover:hover){.ms2-way[aria-checked=false]:hover i{box-shadow:inset 0 0 0 1.5px var(--stone)}}',
    '.ms2-full{margin-top:28px;font-size:14.5px;color:rgba(239,237,230,.8)}',
    '.ms2-full a{margin-left:6px;color:var(--stone)}',
    '.ms2-fbox{border-radius:6px;background:var(--stone);color:var(--ink);box-shadow:0 24px 48px -28px rgba(10,14,8,.5);overflow:hidden;transition:height .45s var(--io)}',
    '.ms2-form{display:flex;flex-direction:column;gap:22px;padding:32px}',
    '.ms2-form[data-k]>*{animation:ms2-in .42s var(--e) both}',
    '.ms2-form[data-k]>*:nth-child(2){animation-delay:.05s}.ms2-form[data-k]>*:nth-child(3){animation-delay:.1s}.ms2-form[data-k]>*:nth-child(n+4){animation-delay:.14s}',
    '@keyframes ms2-hl{0%{background:rgba(75,91,48,.32)}100%{background:rgba(75,91,48,0)}}',
    '.ms2-prev mark{color:inherit;background:transparent;border-radius:3px;padding:0 1px;animation:ms2-hl 1.6s var(--e) both}',
    '.ms2-chip[aria-pressed=true]{animation:ms2-press .28s var(--e)}',
    '@keyframes ms2-press{0%{transform:scale(.94)}100%{transform:none}}',
    '.ms2[data-motion=off] .ms2-form[data-k]>*,.ms2[data-motion=off] .ms2-chip[aria-pressed=true]{animation:none}',
    '.ms2-fl{display:block;margin-bottom:10px;font-size:13.5px;color:var(--muted)}',
    '.ms2-chips{display:flex;flex-wrap:wrap;gap:6px}',
    '.ms2-chip{display:inline-flex;align-items:center;height:40px;padding:0 14px;border:0;border-radius:999px;background:transparent;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:500 14px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;white-space:nowrap;transition:background-color .18s var(--e),color .18s var(--e),box-shadow .18s var(--e),transform .14s var(--e)}',
    '.ms2-chip[aria-pressed=true]{background:var(--ink);color:var(--stone);box-shadow:inset 0 0 0 1px var(--ink)}',
    '.ms2-chip:active{transform:scale(.96)}',
    '@media (hover:hover){.ms2-chip[aria-pressed=false]:hover{box-shadow:inset 0 0 0 1px rgba(28,36,23,.5)}}',
    '.ms2-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}',
    '.ms2-in{width:100%;height:48px;padding:0 14px;border:0;border-radius:4px;background:#FBFAF7;box-shadow:inset 0 0 0 1px rgba(28,36,23,.2);color:var(--ink);font:400 16px/1.4 "Hanken Grotesk",system-ui,sans-serif;transition:box-shadow .18s var(--e)}',
    'textarea.ms2-in{height:96px;padding:12px 14px;resize:vertical}',
    '.ms2-in::placeholder{color:#7B8070}',
    '.ms2-in:focus{box-shadow:inset 0 0 0 1.5px var(--olive)}',
    '.ms2-in[aria-invalid=true]{box-shadow:inset 0 0 0 1.5px #9A3A22}',
    '.ms2-err{margin-top:8px;font-size:14px;color:#8A3320}',
    '.ms2-prev{padding:16px 18px;border-radius:4px;background:var(--mist);font-size:14.5px;line-height:1.55;white-space:pre-wrap}',
    '.ms2-form .ms2-b1{width:100%}',
    '.ms2-note{margin-top:-10px;font-size:13.5px;color:var(--muted)}',

    '@container ms2 (max-width:1199px){.ms2-wrap{padding-left:32px;padding-right:32px}.ms2-tbl{grid-template-columns:150px repeat(3,minmax(0,1fr));column-gap:20px}.ms2-band{grid-template-columns:150px minmax(0,1fr);column-gap:20px}}',
    '@container ms2 (max-width:1023px){.ms2-hero-in{grid-template-columns:minmax(0,1fr);min-height:0;gap:32px}.ms2-hp{min-height:0;aspect-ratio:16/10;order:-1}.ms2-head,.ms2-faq-in,.ms2-start-in{grid-template-columns:minmax(0,1fr);gap:24px}.ms2-head .ms2-lead2{justify-self:start}.ms2-faq-in{gap:32px}.ms2-start-in{gap:40px}}',
    '@container ms2 (max-width:899px){.ms2-colh .ph{aspect-ratio:16/9}.ms2-seg{display:flex}.ms2-tbl{grid-template-columns:minmax(0,1fr)}.ms2-tbl [data-hide=true]{display:none}.ms2-rl{padding-bottom:0}.ms2-rl+.ms2-cell{border-top:0;padding-top:8px}.ms2-band{grid-template-columns:minmax(0,1fr);gap:16px}.ms2-prom{grid-template-columns:minmax(0,1fr);gap:16px;margin-top:48px}.ms2-tiles{flex-direction:column;height:auto}.ms2-tile{flex:none;height:96px;transition:height .6s var(--io)}.ms2-tile[aria-checked=true]{height:400px}}',
    '@container ms2 (max-width:809px){.ms2-wrap{padding-left:20px;padding-right:20px}.ms2-hero{padding-top:16px}.ms2-acts .ms2-b{flex:1 1 100%}.ms2-tab b{font-size:21px}.ms2-hp{aspect-ratio:4/3}.ms2-inc,.ms2-m,.ms2-mat,.ms2-start{padding:80px 0}.ms2-faq{padding-bottom:80px}.ms2-faq-in{padding-top:64px}.ms2-inc .ms2-head{margin-bottom:32px}.ms2-form{padding:22px}.ms2-two{grid-template-columns:minmax(0,1fr)}.ms2-qb{font-size:17px}.ms2-start{scroll-margin-top:64px}}',
    '@media (prefers-reduced-motion:reduce){.ms2 *{transition-property:color,background-color,opacity,filter,box-shadow !important;transition-duration:.2s !important;animation:none !important}.ms2 .ms2-prev mark{background:rgba(75,91,48,.18)}}',
    '.ms2-hx{position:relative;height:max(620px,calc(100svh - var(--nav)));overflow:hidden;background:var(--ink);color:var(--stone);--wp:40px}',
    '.ms2-hbg{position:absolute;inset:0}',
    '.ms2-hbg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.05);transition:opacity .7s var(--e),transform 1.6s var(--io)}',
    '.ms2-hbg img[data-on=true]{opacity:1;transform:none}',
    '.ms2-hbg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(28,36,23,.5) 0%,rgba(28,36,23,.22) 32%,rgba(28,36,23,.3) 58%,rgba(28,36,23,.82) 100%)}',
    '.ms2-hx::after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;background-image:' + GRAIN + ';opacity:.28;mix-blend-mode:overlay}',
    '.ms2-hxw{position:relative;z-index:3;height:100%}',
    '.ms2-hxt{position:absolute;top:24px;left:var(--wp);right:var(--wp);display:flex;justify-content:space-between;align-items:flex-start;gap:24px}',
    '.ms2-hxt p{font-size:13px;line-height:1.35;color:rgba(239,237,230,.86)}',
    '.ms2-hx .ms2-lang{background:rgba(239,237,230,.92);box-shadow:none}',
    '.ms2-hw{position:absolute;left:var(--wp);right:var(--wp);top:50%;display:flex;justify-content:space-between;align-items:flex-start;transform:translateY(-50%)}',
    '.ms2-hwa{position:relative;display:inline-flex;flex-direction:column;align-items:flex-start;color:var(--stone);text-decoration:none;outline-offset:6px}',
    '.ms2-hwa:last-child{align-items:flex-end}',
    '.ms2-hwa span{position:relative;isolation:isolate;display:block;padding:4px 10px;margin:0 -10px;font-size:clamp(22px,2.5cqi,40px);font-weight:500;letter-spacing:-.025em;line-height:1.1;transition:color .3s var(--e)}',
    '.ms2-hwa span::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:2px;background:var(--stone);transform:scaleX(0);transform-origin:left center;transition:transform .42s var(--io)}',
    '.ms2-hwa[data-on=true] span{color:var(--ink)}',
    '.ms2-hwa[data-on=true] span::before{transform:scaleX(1)}',
    '.ms2-hwa small{position:absolute;left:0;top:calc(100% + 12px);width:max-content;max-width:240px;font-size:13.5px;line-height:1.4;color:rgba(239,237,230,.9);opacity:0;transform:translateY(-4px);transition:opacity .3s var(--e),transform .3s var(--e);pointer-events:none}',
    '.ms2-hwa:last-child small{left:auto;right:0;text-align:right}',
    '.ms2-hwa[data-on=true] small{opacity:1;transform:none}',
    '.ms2-lamp{position:absolute;left:0;top:0;width:0;height:calc(50% - 64px);z-index:2;pointer-events:none;transform:translateX(50cqi);transform-origin:0 0;will-change:transform}',
    '.ms2-lampin{position:absolute;inset:0}',
    '.ms2-cord{position:absolute;left:-.5px;top:0;bottom:50px;width:1px;background:linear-gradient(rgba(239,237,230,.2),rgba(239,237,230,.75))}',
    '.ms2-shade{position:absolute;left:-60px;bottom:0;width:120px;height:52px;border-radius:60px 60px 5px 5px/50px 50px 5px 5px;background:linear-gradient(100deg,#5e4720 0%,#c4a05c 28%,#f1dfae 45%,#b38e4a 62%,#4f3c1b 100%);box-shadow:0 18px 40px -12px rgba(0,0,0,.5)}',
    '.ms2-shade::before{content:"";position:absolute;left:50%;top:-10px;width:16px;height:12px;margin-left:-8px;border-radius:3px 3px 0 0;background:linear-gradient(90deg,#5e4720,#d8bd7f,#5e4720)}',
    '.ms2-shade::after{content:"";position:absolute;left:10px;right:10px;bottom:-6px;height:12px;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#fffaf0,#ffe1a3 40%,rgba(255,225,163,0) 72%)}',
    '.ms2-cone{position:absolute;left:-300px;top:100%;width:600px;height:min(440px,62svh);background:radial-gradient(ellipse 46% 85% at 50% 0%,rgba(255,224,168,.36),rgba(255,224,168,.1) 50%,rgba(255,224,168,0) 75%);mix-blend-mode:screen;clip-path:polygon(42% 0,58% 0,100% 100%,0 100%)}',
    '@keyframes ms2-drop{from{transform:translateY(-105%)}to{transform:none}}',
    '@keyframes ms2-on{0%{opacity:0}30%{opacity:.7}38%{opacity:.12}55%{opacity:1}64%{opacity:.45}100%{opacity:1}}',
    '.ms2[data-motion=on] .ms2-lampin{animation:ms2-drop 1s cubic-bezier(.16,1,.3,1) .1s both}',
    '.ms2[data-motion=on] .ms2-cone,.ms2[data-motion=on] .ms2-shade::after{animation:ms2-on .9s linear 1s both}',
    '.ms2-hxb{position:absolute;left:var(--wp);bottom:40px;max-width:min(780px,66%)}',
    '.ms2-hxc{margin-bottom:18px;font-size:13px;color:rgba(239,237,230,.82)}',
    '.ms2-hx .ms2-h1{font-size:clamp(36px,4.3cqi,70px);color:var(--stone)}',
    '.ms2-n{display:inline-flex;align-items:center;justify-content:center;width:1.6em;height:1.6em;margin-right:.55em;border:1.5px solid currentColor;border-radius:50%;font-size:.4em;font-style:normal;font-weight:500;letter-spacing:0;vertical-align:middle;position:relative;top:-.15em}',
    '.ms2-hxf{margin-top:18px;font-size:14px;color:rgba(239,237,230,.82)}',
    '.ms2-s3{position:absolute;right:var(--wp);bottom:40px;display:flex;flex-direction:column;gap:10px;width:210px;padding:8px;border-radius:6px;background:rgba(28,36,23,.55);box-shadow:inset 0 0 0 1px rgba(239,237,230,.22);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:var(--stone);text-decoration:none;transition:transform .3s var(--e),background-color .3s var(--e)}',
    '.ms2-s3i{position:relative;display:block;aspect-ratio:16/10;border-radius:3px;overflow:hidden}',
    '.ms2-s3i img{width:100%;height:100%;object-fit:cover;transition:transform .6s var(--e)}',
    '.ms2-s3t{display:flex;flex-direction:column;gap:3px;padding:0 4px 4px}',
    '.ms2-s3t b{font-size:14.5px;font-weight:500}',
    '.ms2-s3t small{font-size:12.5px;color:rgba(239,237,230,.74)}',
    '@media (hover:hover){.ms2-s3:hover{transform:translateY(-2px);background:rgba(28,36,23,.72)}.ms2-s3:hover .ms2-s3i img{transform:scale(1.04)}}',
    '.ms2-s3:active{transform:scale(.98)}',
    '.ms2[data-motion=on] .ms2-hbg{animation:ms2-settle 1.8s cubic-bezier(.16,1,.3,1) both}',
    '.ms2[data-motion=on] .ms2-hwa{animation:ms2-in .7s var(--e) both;animation-delay:calc(.55s + var(--k) * .07s)}',
    '.ms2[data-motion=on] .ms2-hxt,.ms2[data-motion=on] .ms2-hxc,.ms2[data-motion=on] .ms2-hxf,.ms2[data-motion=on] .ms2-s3{animation:ms2-in .8s var(--e) .9s both}',
    '.ms2-m,.ms2-start{position:relative;isolation:isolate}',
    '.ms2-m::before,.ms2-start::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background-image:' + GRAIN + ';opacity:.12;mix-blend-mode:overlay}',
    '.ms2-when>span:first-child{padding:3px 8px;border-radius:2px;background:var(--sage);color:var(--ink)}',
    '@container ms2 (max-width:1199px){.ms2-hx{--wp:32px}}',
    '@container ms2 (max-width:1023px){.ms2-s3{width:180px}.ms2-hxb{max-width:60%}}',
    '@container ms2 (max-width:809px){.ms2-hx{--wp:20px;height:auto;min-height:max(640px,calc(100svh - var(--nav)))}.ms2-hxw{display:flex;flex-direction:column;min-height:inherit;padding-top:20px;padding-bottom:32px}.ms2-hxt{position:static}.ms2-lamp{height:104px}.ms2-cone{height:300px}.ms2-hw{position:static;transform:none;flex-direction:column;align-items:flex-start;gap:6px;margin:auto 0;padding:100px 0 28px}.ms2-hwa,.ms2-hwa:last-child{align-items:flex-start}.ms2-hwa span{font-size:34px}.ms2-hwa small,.ms2-hwa:last-child small{position:static;display:none;margin-top:6px;text-align:left;opacity:1;transform:none}.ms2-hwa[data-on=true] small{display:block}.ms2-hxb{position:static;max-width:none}.ms2-s3{display:none}.ms2-hx .ms2-h1{font-size:clamp(32px,9cqi,44px)}}',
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
        <div className="ms2-lang" role="group" aria-label={props.label}>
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
 * Mosa Cucina — Services (studio). A hero whose three crafts switch photo and text together,
 * one comparison of what each craft includes, the method as a week-by-week timeline, a material
 * library to open tile by tile, answers to the usual questions, and a WhatsApp message builder.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaServicesStudio(props: Props) {
    const {
        defaultLang = "fr",
        heroHeadline = "Cuisines, dressings",
        heroHeadline2 = "et mobilier sur mesure.",
        heroHeadlineEn = "Kitchens, wardrobes",
        heroHeadline2En = "and bespoke furniture.",
        showroomCity = "Casablanca",
        delayWeeks = "6–8",
        brands = "Blum · Gaggenau · Bora",
        whatsappUrl = "https://wa.me/212662585897",
        contactUrl = "/mosa-website/contact",
        realisationsUrl = "/mosa-website/realisations",
        style,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const barRef = React.useRef<HTMLDivElement>(null)
    const nameRef = React.useRef<HTMLInputElement>(null)
    const phoneRef = React.useRef<HTMLInputElement>(null)
    const uid = "ms2" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [craft, setCraft] = React.useState(0)
    const [craftKey, setCraftKey] = React.useState(0)
    const [stp, setStp] = React.useState(0)
    const [mt, setMt] = React.useState(0)
    const [faq, setFaq] = React.useState<number | null>(0)
    const [barIn, setBarIn] = React.useState(false)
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
    const [sw, setSw] = React.useState<"" | "r" | "l">("")
    const [prevCraft, setPrevCraft] = React.useState(-1)
    const [hc, setHc] = React.useState<number | null>(null)
    const [stepDir, setStepDir] = React.useState<"" | "f" | "b">("")
    const stepT = React.useRef<number | undefined>(undefined)
    const hxRef = React.useRef<HTMLElement>(null)
    const lampRef = React.useRef<HTMLDivElement>(null)
    const lampTo = React.useRef<number | null>(null)
    const lampKick = React.useRef<() => void>(() => {})
    const hwRef = React.useRef(-1)
    const tapType = React.useRef("mouse")
    const [hw, setHw] = React.useState(-1)
    const [hl, setHl] = React.useState<{ full: string; a: string; m: string; z: string; n: number } | null>(null)
    const [boxH, setBoxH] = React.useState<number | null>(null)
    const hoverT = React.useRef<number | undefined>(undefined)
    const formRef = React.useRef<HTMLDivElement>(null)
    const lastMsg = React.useRef({ way: "" as string, text: "" })

    const t = T[lang]
    const fr = lang === "fr"
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = (text: string) => "https://wa.me/" + number + "?text=" + encodeURIComponent(text)

    const msg = (w: WayId): string => {
        if (w === "wa") {
            return fr
                ? "Bonjour Mosa Cucina, je souhaite échanger sur un projet " + KIND_PHRASE.fr[kind] + " " + cityIn(city, "fr") + "."
                : "Hello Mosa Cucina, I’d like to talk about a " + KIND_PHRASE.en[kind] + " " + cityIn(city, "en") + "."
        }
        if (w === "devis") {
            const lines = fr
                ? ["Bonjour Mosa Cucina, je souhaite recevoir un devis.", "Nom : " + name.trim(), "Téléphone : " + phone.trim(), "Ville : " + cityLabel(city, "fr"), "Projet : " + KIND_LABEL.fr[kind]]
                : ["Hello Mosa Cucina, I’d like a quote.", "Name: " + name.trim(), "Phone: " + phone.trim(), "City: " + cityLabel(city, "en"), "Project: " + KIND_LABEL.en[kind]]
            if (details.trim()) lines.push((fr ? "Détails : " : "Details: ") + details.trim())
            return lines.join("\n")
        }
        if (w === "visite") {
            const d = fr ? (day === "sat" ? "un samedi" : "en semaine") : day === "sat" ? "on a Saturday" : "on a weekday"
            const h = fr ? (time === "pm" ? "plutôt l’après-midi" : "plutôt le matin") : time === "pm" ? "ideally in the afternoon" : "ideally in the morning"
            return fr
                ? "Bonjour Mosa Cucina, je souhaite visiter votre showroom de " + showroomCity + " " + d + ", " + h + "."
                : "Hello Mosa Cucina, I’d like to visit your " + showroomCity + " showroom " + d + ", " + h + "."
        }
        const q = district.trim()
        return fr
            ? "Bonjour Mosa Cucina, je souhaite une prise de mesures à domicile pour un projet " + KIND_PHRASE.fr[kind] + ", " + cityIn(city, "fr") + (q ? " (quartier " + q + ")" : "") + "."
            : "Hello Mosa Cucina, I’d like a home measurement for a " + KIND_PHRASE.en[kind] + " " + cityIn(city, "en") + (q ? " (" + q + " area)" : "") + "."
    }

    const nameBad = tried && !name.trim()
    const phoneBad = tried && phone.replace(/\D/g, "").length < 6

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

    // The one scroll moment: the timeline draws itself once, the first time it is seen.
    React.useEffect(() => {
        const el = barRef.current
        if (motion !== "on" || !el) return
        if (typeof IntersectionObserver === "undefined") {
            setBarIn(true)
            return
        }
        const io = new IntersectionObserver((es) => {
            if (es[0].isIntersecting) {
                setBarIn(true)
                io.disconnect()
            }
        }, { threshold: 0.4 })
        io.observe(el)
        return () => io.disconnect()
    }, [motion])

    const goTo = (id: string) => (e?: React.MouseEvent) => {
        const el = root.current ? root.current.querySelector<HTMLElement>("#" + id) : null
        if (!el) return
        if (e) e.preventDefault()
        el.scrollIntoView({ behavior: motion === "on" ? "smooth" : "auto", block: "start" })
    }

    const pickCraft = (i: number) => {
        if (i === craft) return
        window.clearTimeout(hoverT.current)
        setSw(i > craft ? "r" : "l")
        setPrevCraft(craft)
        setCraft(i)
        setCraftKey((k) => k + 1)
    }
    // Hover intent: a pointer crossing the list does not slide every door on its way.
    const hoverCraft = (i: number) => {
        window.clearTimeout(hoverT.current)
        hoverT.current = window.setTimeout(() => pickCraft(i), 140)
    }
    React.useEffect(() => () => window.clearTimeout(hoverT.current), [])

    const pickStep = (i: number) => {
        if (i === stp) return
        window.clearTimeout(stepT.current)
        setStepDir(i > stp ? "f" : "b")
        setStp(i)
    }
    // Hover intent on the side-by-side panels only; stacked rows open on tap.
    const hoverStep = (i: number, el: HTMLElement) => {
        window.clearTimeout(stepT.current)
        const pn = el.closest(".ms2-pn") as HTMLElement | null
        if (!pn || window.getComputedStyle(pn).flexDirection !== "row") return
        stepT.current = window.setTimeout(() => pickStep(i), 180)
    }
    React.useEffect(() => () => window.clearTimeout(stepT.current), [])

    // The form box glides to the height of whatever the chosen way needs.
    React.useLayoutEffect(() => {
        const f = formRef.current
        if (!f || typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(() => setBoxH(f.offsetHeight))
        ro.observe(f)
        setBoxH(f.offsetHeight)
        return () => ro.disconnect()
    }, [way])

    // The hero lamp: follows the pointer along the top on a spring and swings with its speed;
    // otherwise it rests over the chosen word. Stops its loop once it has settled.
    React.useEffect(() => {
        const hx = hxRef.current
        const lamp = lampRef.current
        if (!hx || !lamp) return
        const wordX = () => {
            const a = hx.getBoundingClientRect()
            const i = hwRef.current
            const w = i >= 0 ? hx.querySelectorAll<HTMLElement>(".ms2-hwa span")[i] : null
            if (!w) return a.width / 2
            const b = w.getBoundingClientRect()
            return b.left - a.left + b.width / 2
        }
        const put = (x: number, r: number) => {
            lamp.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0) rotate(" + r.toFixed(2) + "deg)"
        }
        if (motion !== "on") {
            const still = () => put(wordX(), 0)
            lampKick.current = still
            still()
            const ro0 = typeof ResizeObserver !== "undefined" ? new ResizeObserver(still) : null
            if (ro0) ro0.observe(hx)
            return () => {
                if (ro0) ro0.disconnect()
                lampKick.current = () => {}
            }
        }
        let x = wordX(), v = 0, r = 0, rv = 0, raf = 0, last = 0
        const tick = (now: number) => {
            const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
            last = now
            const to = lampTo.current === null ? wordX() : lampTo.current
            v += (90 * (to - x) - 15 * v) * dt
            x += v * dt
            const rt = Math.max(-14, Math.min(14, v * 0.018))
            rv += (60 * (rt - r) - 5 * rv) * dt
            r += rv * dt
            put(x, r)
            if (Math.abs(to - x) < 0.3 && Math.abs(v) < 1 && Math.abs(r) < 0.05 && Math.abs(rv) < 0.1) {
                x = to
                put(to, 0)
                raf = 0
                last = 0
                return
            }
            raf = requestAnimationFrame(tick)
        }
        const kick = () => {
            if (!raf) raf = requestAnimationFrame(tick)
        }
        lampKick.current = kick
        put(x, 0)
        const move = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return
            const a = hx.getBoundingClientRect()
            lampTo.current = Math.max(70, Math.min(a.width - 70, e.clientX - a.left))
            kick()
        }
        const leave = () => {
            lampTo.current = null
            kick()
        }
        hx.addEventListener("pointermove", move)
        hx.addEventListener("pointerleave", leave)
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(kick) : null
        if (ro) ro.observe(hx)
        return () => {
            cancelAnimationFrame(raf)
            hx.removeEventListener("pointermove", move)
            hx.removeEventListener("pointerleave", leave)
            if (ro) ro.disconnect()
            lampKick.current = () => {}
        }
    }, [motion])

    const activate = (i: number) => {
        hwRef.current = i
        setHw(i)
        lampKick.current()
    }
    // A tap on a phone first shows the word's photo; a second tap (or any click) goes to its section.
    const heroGo = (i: number) => (e: React.MouseEvent) => {
        if (tapType.current === "touch" && hwRef.current !== i) {
            e.preventDefault()
            activate(i)
            return
        }
        if (i < 3) pickCraft(i)
        goTo(HW_TO[i])(e)
    }

    const tabKeys = (e: React.KeyboardEvent, i: number, n: number, set: (x: number) => void, sel: string) => {
        const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0
        if (!d) return
        e.preventDefault()
        const next = (i + d + n) % n
        set(next)
        const list = root.current ? root.current.querySelectorAll<HTMLElement>(sel) : null
        if (list && list[next]) list[next].focus()
    }

    const startFromCraft = (k: KindId) => (e: React.MouseEvent) => {
        setKind(k)
        setWay("devis")
        goTo("commencer")(e)
    }

    const cur = msg(way)
    React.useEffect(() => {
        const prev = lastMsg.current
        lastMsg.current = { way, text: cur }
        if (prev.way !== way || !prev.text || prev.text === cur) return
        let a = 0
        while (a < prev.text.length && a < cur.length && prev.text[a] === cur[a]) a++
        let z = 0
        while (z < prev.text.length - a && z < cur.length - a && prev.text[prev.text.length - 1 - z] === cur[cur.length - 1 - z]) z++
        // widen to whole words so a single changed letter does not flash alone
        while (a > 0 && /\S/.test(cur[a - 1])) a--
        let e = cur.length - z
        while (e < cur.length && /\S/.test(cur[e])) e++
        setHl((h) => ({ full: cur, a: cur.slice(0, a), m: cur.slice(a, e), z: cur.slice(e), n: (h ? h.n : 0) + 1 }))
    }, [cur, way])

    const h1a = lang === "fr" ? heroHeadline : heroHeadlineEn
    const h1b = lang === "fr" ? heroHeadline2 : heroHeadline2En
    const ch = CHAPTERS[craft]
    const step = STEPS[stp][lang]
    const faqs = t.faq(delayWeeks, showroomCity)
    const kindChips = (
        <div>
            <span className="ms2-fl" id={uid + "-k"}>{t.lKind}</span>
            <div className="ms2-chips" role="group" aria-labelledby={uid + "-k"}>
                {KINDS.map((k) => (
                    <button key={k} type="button" className="ms2-chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{KIND_LABEL[lang][k]}</button>
                ))}
            </div>
        </div>
    )
    const cityChips = (
        <div>
            <span className="ms2-fl" id={uid + "-c"}>{t.lCity}</span>
            <div className="ms2-chips" role="group" aria-labelledby={uid + "-c"}>
                {CITIES.concat([OTHER]).map((c) => (
                    <button key={c} type="button" className="ms2-chip" aria-pressed={city === c} onClick={() => setCity(c)}>{cityLabel(c, lang)}</button>
                ))}
            </div>
        </div>
    )

    const HW = [
        ...CHAPTERS.map((c, i) => ({ label: c[lang].name, sub: t.subs[i], img: c.img.replace(/w=\d+/, "w=2000") })),
        { label: t.hwMethod, sub: t.mTitle, img: STEP_IMG[0].src.replace(/w=\d+/, "w=2000") },
        { label: t.hwQuote, sub: t.promise[1], img: STEP_IMG[3].src.replace(/w=\d+/, "w=2000") },
    ]

    return (
        <section ref={root} className="ms2" data-motion={motion} lang={lang} style={style} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <header ref={hxRef as any} className="ms2-hx">
                <div className="ms2-hbg" aria-hidden="true">
                    <img src={IMG.hero} alt="" data-on={hw === -1} decoding="async" />
                    {HW.map((w, i) => (
                        <img key={i} src={w.img} alt="" data-on={hw === i} loading="lazy" decoding="async" />
                    ))}
                </div>
                <div className="ms2-lamp" ref={lampRef} aria-hidden="true">
                    <div className="ms2-lampin">
                        <span className="ms2-cord" />
                        <span className="ms2-shade" />
                        <span className="ms2-cone" />
                    </div>
                </div>
                <div className="ms2-wrap ms2-hxw">
                    <div className="ms2-hxt">
                        <p>{t.hand[0]}<br />{t.hand[1]}</p>
                        <LangToggle lang={lang} label={t.langLabel} onChange={chooseLang} />
                    </div>
                    <nav className="ms2-hw" aria-label={t.heroNav}>
                        {HW.map((w, i) => (
                            <a
                                key={i}
                                href={"#" + HW_TO[i]}
                                className="ms2-hwa"
                                data-on={hw === i}
                                style={{ ["--k" as any]: i }}
                                onPointerDown={(e) => { tapType.current = e.pointerType }}
                                onKeyDown={() => { tapType.current = "key" }}
                                onPointerEnter={(e) => { if (e.pointerType === "mouse") activate(i) }}
                                onFocus={() => { if (tapType.current !== "touch") activate(i) }}
                                onClick={heroGo(i)}
                            >
                                <span>{w.label}</span>
                                <small>{w.sub}</small>
                            </a>
                        ))}
                    </nav>
                    <div className="ms2-hxb">
                        <p className="ms2-hxc">/ {CITIES.map((c) => cityLabel(c, lang)).join(", ")} /</p>
                        <h1 className="ms2-h1">
                            <span className="l"><span><i className="ms2-n" aria-hidden="true">1</i>{h1a}</span></span>{" "}
                            <span className="l"><span>{h1b}</span></span>
                        </h1>
                        <p className="ms2-hxf">{t.fact(delayWeeks)}</p>
                    </div>
                    <a className="ms2-s3" href={STUDIO_URL}>
                        <span className="ms2-s3i"><img src={IMG.cuisine.replace(/w=\d+/, "w=600")} alt="" loading="lazy" decoding="async" /></span>
                        <span className="ms2-s3t"><b>Studio 3D</b><small>{t.s3}</small></span>
                    </a>
                </div>
            </header>

            <section className="ms2-inc" id="metiers" aria-labelledby={uid + "-inc"}>
                <div className="ms2-wrap">
                    <div className="ms2-head">
                        <h2 id={uid + "-inc"} className="ms2-h2">{t.incTitle}</h2>
                        <p className="ms2-lead2">{t.incLead}</p>
                    </div>
                    <div className="ms2-seg" role="group" aria-label={t.pickCraft} style={{ ["--i" as any]: craft }}>
                        <span className="ms2-pill" aria-hidden="true" />
                        {CHAPTERS.map((c, i) => (
                            <button key={c.id} type="button" aria-pressed={craft === i} onClick={() => pickCraft(i)}>{c[lang].name}</button>
                        ))}
                    </div>
                    <div className="ms2-tbl" data-hc={hc === null ? undefined : String(hc)} onPointerLeave={() => setHc(null)}>
                        <div aria-hidden="true" data-hide="true" />
                        {CHAPTERS.map((c, i) => (
                            <div key={c.id} id={c.id} className="ms2-colh" data-hide={craft !== i} data-col={i} onPointerEnter={(e) => { if (e.pointerType === "mouse") setHc(i) }}>
                                <div className="ph"><img src={c.detail.replace(/w=\d+/, "w=900")} alt={c[lang].detailAlt} loading="lazy" decoding="async" /></div>
                                <h3>{c[lang].name}</h3>
                                <p>{c[lang].title}</p>
                            </div>
                        ))}
                        <div className="ms2-rl">{t.rowProject}</div>
                        {CHAPTERS.map((c, i) => (
                            <div key={c.id} className="ms2-cell" data-hide={craft !== i} data-col={i} onPointerEnter={(e) => { if (e.pointerType === "mouse") setHc(i) }}><p>{c[lang].text}</p></div>
                        ))}
                        <div className="ms2-rl">{t.rowDetails}</div>
                        {CHAPTERS.map((c, i) => (
                            <div key={c.id} className="ms2-cell" data-hide={craft !== i} data-col={i} onPointerEnter={(e) => { if (e.pointerType === "mouse") setHc(i) }}>
                                <ul className="ms2-pts">
                                    {c[lang].points.map((pt) => (
                                        <li key={pt}><Icon className="ms2-ck" d={ICON.check} size={16} />{pt}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        <div className="ms2-rl">{t.rowSpecs}</div>
                        {CHAPTERS.map((c, i) => (
                            <div key={c.id} className="ms2-cell" data-hide={craft !== i} data-col={i} onPointerEnter={(e) => { if (e.pointerType === "mouse") setHc(i) }}>
                                <dl className="ms2-specs">
                                    {c[lang].specs.map(([l, v]) => (
                                        <div key={l}><dt>{l}</dt><dd>{v}</dd></div>
                                    ))}
                                </dl>
                            </div>
                        ))}
                        <div className="ms2-band">
                            <h3>{t.allIn}</h3>
                            <ul>
                                {t.included.map((x) => (
                                    <li key={x}><Icon className="ms2-ck" d={ICON.check} size={16} />{x}</li>
                                ))}
                            </ul>
                        </div>
                        <div aria-hidden="true" data-hide="true" />
                        {CHAPTERS.map((c, i) => (
                            <div key={c.id} className="ms2-ctac" data-hide={craft !== i} data-col={i} onPointerEnter={(e) => { if (e.pointerType === "mouse") setHc(i) }}>
                                <a className="ms2-b ms2-b2" href="#commencer" onClick={startFromCraft(c.kind)}>{t.startCraft(c[lang].name)}</a>
                            </div>
                        ))}
                    </div>
                    <p className="ms2-brands">{t.brandsLabel} : <b>{brands}</b></p>
                </div>
            </section>

            <section className="ms2-m" id="methode" aria-labelledby={uid + "-m"}>
                <div className="ms2-wrap">
                    <div className="ms2-head">
                        <h2 id={uid + "-m"} className="ms2-h2">{t.mTitle}</h2>
                        <p className="ms2-lead2">{t.mLead(delayWeeks)}</p>
                    </div>
                    <div ref={barRef} className="ms2-mw" data-in={barIn ? "" : undefined}>
                        <div className="ms2-pn" role="group" aria-label={t.stepsLabel}>
                            {STEPS.map((s, i) => {
                                const on = stp === i
                                const st = s[lang]
                                return (
                                    <div key={i} className="ms2-pnl" data-on={on} style={{ ["--k" as any]: i }}>
                                        <button
                                            type="button"
                                            id={uid + "-s" + i}
                                            className="ms2-pt"
                                            aria-expanded={on}
                                            aria-controls={on ? uid + "-sp" : undefined}
                                            onClick={() => pickStep(i)}
                                            onPointerEnter={(e) => { if (e.pointerType === "mouse" && !on) hoverStep(i, e.currentTarget) }}
                                            onPointerLeave={() => window.clearTimeout(stepT.current)}
                                            onKeyDown={(e) => tabKeys(e, i, STEPS.length, pickStep, ".ms2-pt")}
                                        >
                                            <span className="ms2-ph">
                                                <img src={STEP_IMG[i].src} alt="" loading="lazy" decoding="async" />
                                            </span>
                                            <span className="ms2-pk"><b>{t.short[i]}</b><small>{st.when}</small></span>
                                        </button>
                                        {on && (
                                            <div className="ms2-pc" id={uid + "-sp"} role="region" aria-labelledby={uid + "-s" + i} data-dir={stepDir || undefined}>
                                                <p className="ms2-when"><span>{st.when}</span><span className="ms2-where">{t.place[i]}</span></p>
                                                <h3>{st.title}</h3>
                                                <p>{st.text}</p>
                                                <dl>
                                                    <div><dt>{t.why}</dt><dd>{st.why}</dd></div>
                                                    <div><dt>{t.out}</dt><dd><Icon d={ICON.check} size={18} />{st.out}</dd></div>
                                                </dl>
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                        <div className="ms2-who"><p>{t.who}</p></div>
                        <div className="ms2-rul" aria-hidden="true" style={{ ["--s" as any]: STARTS[stp], ["--n" as any]: SPANS[stp] }}>
                            <i />
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => t.tick(n)).concat(t.tickEnd).map((lab, n) => (
                                <span key={n} data-on={n >= STARTS[stp] && n < STARTS[stp] + SPANS[stp]}>{lab}</span>
                            ))}
                        </div>
                    </div>
                    <ul className="ms2-prom">
                        {t.promise.map((x) => (
                            <li key={x}><Icon d={ICON.check} size={18} />{x}</li>
                        ))}
                    </ul>
                    <p className="ms2-after">{t.after}</p>
                </div>
            </section>

            <section className="ms2-mat" id="matieres" aria-labelledby={uid + "-mat"}>
                <div className="ms2-wrap">
                    <div className="ms2-head">
                        <h2 id={uid + "-mat"} className="ms2-h2">{t.matTitle}</h2>
                        <p className="ms2-lead2">{t.matLead}</p>
                    </div>
                    <div className="ms2-tiles" role="radiogroup" aria-label={t.matLabel}>
                        {MATERIALS.map((m, i) => (
                            <button
                                key={i}
                                type="button"
                                role="radio"
                                className="ms2-tile"
                                aria-checked={mt === i}
                                tabIndex={mt === i ? 0 : -1}
                                onClick={() => setMt(i)}
                                onKeyDown={(e) => tabKeys(e, i, MATERIALS.length, setMt, ".ms2-tile")}
                            >
                                <img src={m.img.replace(/w=\d+/, "w=1400")} alt={m[lang].alt} loading="lazy" decoding="async" />
                                <span className="ms2-tcap">
                                    <b>{m[lang].name}</b>
                                    <span className="ms2-tmore" aria-hidden={mt !== i}>
                                        <span style={{ display: "block", overflow: "hidden" }}>
                                            <span className="ms2-tn">{m[lang].note}</span>
                                            <small>{t.usedIn}</small>
                                            <span className="ms2-tu">
                                                {MAT_USE[i].map((u) => (
                                                    <span key={u} className="ms2-tc" style={{ ["--c" as any]: MAT_USE[i].indexOf(u) }}>{t.crafts[u]}</span>
                                                ))}
                                            </span>
                                        </span>
                                    </span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="ms2-faq" id="questions" aria-labelledby={uid + "-faq"}>
                <div className="ms2-wrap ms2-faq-in">
                    <div>
                        <h2 id={uid + "-faq"} className="ms2-h2">{t.faqTitle}</h2>
                        <p className="ms2-lead2">{t.faqLead}</p>
                        <a className="ms2-u" href={wa(t.faqMsg)} target="_blank" rel="noopener">{t.faqAsk}<Icon d={ICON.out} size={16} /></a>
                    </div>
                    <div className="ms2-qs">
                        {faqs.map(([q, a], i) => (
                            <div key={i} className="ms2-q" data-open={faq === i}>
                                <h3>
                                    <button type="button" className="ms2-qb" id={uid + "-q" + i} aria-expanded={faq === i} aria-controls={uid + "-a" + i} onClick={() => setFaq(faq === i ? null : i)}>
                                        <span className="qt">{q}</span>
                                        <Icon d={ICON.plus} size={20} />
                                    </button>
                                </h3>
                                <div className="ms2-a" id={uid + "-a" + i} role="region" aria-labelledby={uid + "-q" + i} aria-hidden={faq !== i}>
                                    <div><p>{a}</p></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="ms2-start" id="commencer" aria-labelledby={uid + "-st"}>
                <div className="ms2-wrap ms2-start-in">
                    <div>
                        <h2 id={uid + "-st"} className="ms2-h2">{t.sTitle}</h2>
                        <p className="ms2-lead2">{t.sLead}</p>
                        <div className="ms2-ways" role="radiogroup" aria-label={t.waysLabel}>
                            {WAYS.map((w, i) => (
                                <button
                                    key={w}
                                    type="button"
                                    role="radio"
                                    className="ms2-way"
                                    aria-checked={way === w}
                                    tabIndex={way === w ? 0 : -1}
                                    onClick={() => {
                                        setWay(w)
                                        setTried(false)
                                    }}
                                    onKeyDown={(e) => tabKeys(e, i, WAYS.length, (x) => setWay(WAYS[x]), ".ms2-way")}
                                >
                                    <i aria-hidden="true" />
                                    <b>{t.ways[w][0]}</b>
                                    <span>{t.ways[w][1]}</span>
                                </button>
                            ))}
                        </div>
                        <p className="ms2-full">{t.full}<a className="ms2-u" href={contactUrl}>{t.fullLink}</a></p>
                    </div>
                    <div className="ms2-fbox" style={boxH ? { height: boxH } : undefined}>
                    <div className="ms2-form" key={way} data-k="" ref={formRef}>
                        {way === "wa" ? (
                            <React.Fragment>
                                {kindChips}
                                {cityChips}
                            </React.Fragment>
                        ) : null}
                        {way === "devis" ? (
                            <React.Fragment>
                                <div className="ms2-two">
                                    <div>
                                        <label className="ms2-fl" htmlFor={uid + "-n"}>{t.lName}</label>
                                        <input ref={nameRef} id={uid + "-n"} className="ms2-in" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={nameBad} aria-describedby={nameBad ? uid + "-ne" : undefined} />
                                        {nameBad ? <p className="ms2-err" id={uid + "-ne"}>{t.errName}</p> : null}
                                    </div>
                                    <div>
                                        <label className="ms2-fl" htmlFor={uid + "-p"}>{t.lPhone}</label>
                                        <input ref={phoneRef} id={uid + "-p"} className="ms2-in" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" aria-invalid={phoneBad} aria-describedby={phoneBad ? uid + "-pe" : undefined} />
                                        {phoneBad ? <p className="ms2-err" id={uid + "-pe"}>{t.errPhone}</p> : null}
                                    </div>
                                </div>
                                {kindChips}
                                {cityChips}
                                <div>
                                    <label className="ms2-fl" htmlFor={uid + "-d"}>{t.lMsg}</label>
                                    <textarea id={uid + "-d"} className="ms2-in" value={details} placeholder={t.phMsg} onChange={(e) => setDetails(e.target.value)} />
                                </div>
                            </React.Fragment>
                        ) : null}
                        {way === "visite" ? (
                            <React.Fragment>
                                <div>
                                    <span className="ms2-fl" id={uid + "-dy"}>{t.lDay}</span>
                                    <div className="ms2-chips" role="group" aria-labelledby={uid + "-dy"}>
                                        {["week", "sat"].map((d) => (
                                            <button key={d} type="button" className="ms2-chip" aria-pressed={day === d} onClick={() => setDay(d)}>{t.days[d]}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <span className="ms2-fl" id={uid + "-tm"}>{t.lTime}</span>
                                    <div className="ms2-chips" role="group" aria-labelledby={uid + "-tm"}>
                                        {["am", "pm"].map((d) => (
                                            <button key={d} type="button" className="ms2-chip" aria-pressed={time === d} onClick={() => setTime(d)}>{t.times[d]}</button>
                                        ))}
                                    </div>
                                </div>
                            </React.Fragment>
                        ) : null}
                        {way === "mesure" ? (
                            <React.Fragment>
                                {kindChips}
                                {cityChips}
                                <div>
                                    <label className="ms2-fl" htmlFor={uid + "-q"}>{t.lDistrict}</label>
                                    <input id={uid + "-q"} className="ms2-in" value={district} placeholder={t.phDistrict} onChange={(e) => setDistrict(e.target.value)} />
                                </div>
                            </React.Fragment>
                        ) : null}
                        <div>
                            <span className="ms2-fl">{t.preview}</span>
                            <p className="ms2-prev" aria-live="polite">
                                {hl && hl.full === cur && hl.m ? (
                                    <React.Fragment>
                                        {hl.a}
                                        <mark key={hl.n}>{hl.m}</mark>
                                        {hl.z}
                                    </React.Fragment>
                                ) : (
                                    cur
                                )}
                            </p>
                        </div>
                        <a
                            className="ms2-b ms2-b1"
                            href={wa(msg(way))}
                            target="_blank"
                            rel="noopener"
                            onClick={(e) => {
                                if (way !== "devis") return
                                const okName = !!name.trim()
                                const okPhone = phone.replace(/\D/g, "").length >= 6
                                if (okName && okPhone) return
                                e.preventDefault()
                                setTried(true)
                                const f = !okName ? nameRef.current : phoneRef.current
                                if (f) f.focus()
                            }}
                        >
                            {t.send[way]}
                            <Icon className="ms2-mv" d={ICON.arrow} />
                        </a>
                        <p className="ms2-note">{t.note}</p>
                    </div>
                    </div>
                </div>
            </section>
        </section>
    )
}

addPropertyControls(MosaServicesStudio, {
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
    heroHeadline: { type: ControlType.String, title: "Titre ligne 1", defaultValue: "Cuisines, dressings" },
    heroHeadline2: { type: ControlType.String, title: "Titre ligne 2", defaultValue: "et mobilier sur mesure." },
    heroHeadlineEn: { type: ControlType.String, title: "Title line 1 (EN)", defaultValue: "Kitchens, wardrobes" },
    heroHeadline2En: { type: ControlType.String, title: "Title line 2 (EN)", defaultValue: "and bespoke furniture." },
    showroomCity: { type: ControlType.String, title: "Showroom", defaultValue: "Casablanca" },
    delayWeeks: { type: ControlType.String, title: "Délai (sem.)", defaultValue: "6–8" },
    years: { type: ControlType.String, title: "Années", defaultValue: "12" },
    projects: { type: ControlType.String, title: "Projets", defaultValue: "300+" },
    brands: { type: ControlType.String, title: "Marques", defaultValue: "Blum · Gaggenau · Bora" },
    whatsappUrl: { type: ControlType.String, title: "WhatsApp", defaultValue: "https://wa.me/212662585897" },
    contactUrl: { type: ControlType.String, title: "Contact", defaultValue: "/mosa-website/contact" },
    realisationsUrl: { type: ControlType.String, title: "Réalisations", defaultValue: "/mosa-website/realisations" },
})
