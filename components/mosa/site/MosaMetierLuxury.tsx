import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Metier = "cuisine" | "dressing" | "mobilier"
type Part = "main" | "mid" | "end"
type Card = { img: string; title: string; text: string }

const U = (id: string, w = 1400) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w

const IMG: Record<Metier, { hero: string; detail: string; cards: string[]; quote: string }> = {
    cuisine: { hero: U("1609347744403-2306e8a9ae27"), detail: U("1617873228868-f64a54e91a01", 700), cards: [U("1781249144237-1946dd3e0389"), U("1720694035658-220bc2d2a3d1"), U("1622372738946-62e02505feb3")], quote: U("1772567732969-c1506edf80a0", 2200) },
    dressing: { hero: U("1751806524616-47dd4fabd68d"), detail: U("1714386450251-54d9276d10dd", 700), cards: [U("1708397016786-8916880649b8"), U("1649361811423-a55616f7ab11"), U("1738229115082-b5647ffb3503")], quote: U("1672137233327-37b0c1049e77", 2200) },
    mobilier: { hero: U("1701422052139-e72ee5e67249"), detail: U("1784462303215-5cacfa5d04bf", 700), cards: [U("1738168259543-d0c58e2b91ed"), U("1593430980369-68efc5a5eb34"), U("1781032392300-ed3bdf78ef4c")], quote: U("1701421052582-9f6935aff566", 2200) },
}
const OTHER_URL: Record<Metier, string> = { cuisine: "/mosa-website/services#cuisines", dressing: "/mosa-website/services#dressings", mobilier: "/mosa-website/services#mobilier" }
const PLAN_IMG = [U("1512916194211-3f2b7f5f7de3"), U("1560562125-ab512e4d9d29"), U("1600684388091-627109f3cd60")]
const DETAIL_IMG = [U("1772475385442-9e2c59cab288", 900), U("1720694025145-6f05b62fa334", 900), U("1617873228868-f64a54e91a01", 900)]

const C = {
    fr: {
        langLabel: "Langue",
        talk: "Parlons de votre projet",
        config: "Configurer ma cuisine en 3D",
        hero: {
            cuisine: { eye: "Cuisines sur mesure", a: "La cuisine,", b: "à votre image.", lead: "Une cuisine se dessine autour de vos gestes, de votre pièce et de vos envies. Nous réunissons implantation, rangements et finitions dans un projet cohérent.", alt: "Cuisine claire avec îlot en marbre et tabourets tressés" },
            dressing: { eye: "Dressings & rangements", a: "Une place pour tout.", b: "De l’espace pour vous.", lead: "Un dressing bien pensé rend le quotidien plus simple. Penderies, tiroirs et étagères trouvent leur place autour de votre garde-robe et de votre pièce.", alt: "Dressing éclairé aux portes vitrées et lames de bois" },
            mobilier: { eye: "Ameublement & intérieurs", a: "Le mobilier qui fait", b: "le lien dans la maison.", lead: "Un meuble TV, une bibliothèque ou un rangement intégré : un mobilier pensé comme une partie de votre espace, avec des proportions et des finitions qui se répondent.", alt: "Salon avec un mur de bois cannelé et un canapé olive" },
        } as Record<Metier, { eye: string; a: string; b: string; lead: string; alt: string }>,
        cardsHead: {
            cuisine: ["Pensée dans les moindres détails", "Belle à regarder. Agréable à vivre."],
            dressing: ["Un dressing bien pensé", "Dessiné autour de votre garde-robe."],
            mobilier: ["Ce que nous dessinons", "Des meubles qui font partie de la pièce."],
        } as Record<Metier, string[]>,
        cards: {
            cuisine: [
                { title: "Une implantation juste", text: "En L, avec îlot ou en couloir : explorons une disposition adaptée aux dimensions et aux usages de votre pièce." },
                { title: "Des détails qui se répondent", text: "Façades, poignées, plan de travail et équipements se choisissent ensemble pour une cuisine qui vous ressemble." },
                { title: "Une vision en 2D et 3D", text: "Le plan clarifie les dimensions. La vue en 3D vous aide à comprendre les volumes et à affiner vos choix." },
            ],
            dressing: [
                { title: "Selon votre pièce", text: "Un mur à aménager, une alcôve ou une pièce dédiée : commençons par ses dimensions et ses contraintes." },
                { title: "Selon votre quotidien", text: "Vêtements suspendus, linge plié, chaussures et accessoires : définissons ce qui doit rester accessible." },
                { title: "Selon votre style", text: "Façades, matières et éclairage composent un rangement qui s’intègre naturellement à votre intérieur." },
            ],
            mobilier: [
                { title: "Meubles TV & compositions", text: "Réunir équipements et rangements dans une composition adaptée à votre salon." },
                { title: "Bibliothèques & étagères", text: "Alterner espaces ouverts et fermés pour exposer, ranger et donner du rythme à votre pièce." },
                { title: "Rangements intégrés", text: "Exploiter une niche, un couloir ou un mur avec une solution pensée autour de vos besoins." },
            ],
        } as Record<Metier, { title: string; text: string }[]>,
        quote: {
            cuisine: ["Plus qu’une pièce pour cuisiner", "Le café du matin.", "Les grandes tablées.", "Et tout ce qu’il y a entre les deux."],
            dressing: ["Au quotidien", "Le matin, tout est à sa place.", "Le soir, tout se range", "sans y penser."],
            mobilier: ["Dans la maison", "Un mur devient un décor.", "Une niche devient un rangement.", "Une pièce trouve son rythme."],
        } as Record<Metier, string[]>,
        plans: {
            eye: "Chaque pièce a sa logique",
            title: "La bonne implantation change tout.",
            lead: "Projetez-vous dans de vrais volumes : un angle optimisé, un îlot convivial ou une cuisine enveloppante. La bonne configuration se choisit avec les dimensions, les ouvertures et votre quotidien.",
            label: "Choisir une implantation",
            plus: "L’atout",
            check: "À vérifier",
            note: "Visuels d’inspiration. Chaque implantation est à adapter aux mesures et aux contraintes de votre pièce.",
            items: [
                { tab: "En L", kicker: "L’angle qui ouvre la pièce", text: "Deux lignes de meubles se rencontrent pour organiser la préparation et les rangements. Le centre reste dégagé : une implantation qui peut bien dialoguer avec un espace repas.", plus: "Un espace central libre et des fonctions proches les unes des autres.", check: "Les retours de mur, les ouvertures et l’accès aux rangements d’angle." },
                { tab: "Avec îlot", kicker: "Le point de rencontre", text: "Un plan central pour préparer, partager ou s’asseoir. L’îlot relie la cuisine à la vie de la maison, lorsque les dimensions permettent une circulation confortable autour.", plus: "Une surface supplémentaire et un lieu où se retrouver.", check: "La circulation autour de l’îlot et la place nécessaire pour les assises." },
                { tab: "En U", kicker: "Tout à portée de main", text: "Trois côtés composent une cuisine enveloppante. Préparation, cuisson et rangements peuvent se répartir autour de vous dans un espace dédié.", plus: "Des plans de travail généreux et une organisation continue.", check: "La largeur de passage, l’ouverture des portes et les angles." },
            ],
        },
        planner: { eye: "Votre cuisine prend forme", title: "Voyez l’ensemble. Affinez chaque choix.", lead: "Une implantation se comprend mieux quand on peut la voir. Explorez les volumes, changez les façades et comparez les matériaux dans cette esquisse interactive.", note: "Esquisse indicative : les dimensions et les matières seront précisées avec votre conseiller." },
        draw: {
            eye: "Du dessin au projet réalisable",
            title: "Une belle idée. Des décisions concrètes.",
            lead: "Une image donne une direction. Le projet se construit ensuite avec les mesures de la pièce, ses contraintes techniques et les choix qui comptent pour vous.",
            shareT: "À partager avec votre conseiller",
            share: "Photos de la pièce, dimensions approximatives, ouvertures, équipements à conserver et inspirations.",
            cta: "Commencer ma cuisine en 3D",
            steps: [
                { title: "Les mesures & les contraintes", text: "Largeur, profondeur, portes, fenêtres, arrivées d’eau et prises : les informations qui orientent l’implantation." },
                { title: "Les usages au quotidien", text: "Qui cuisine, ce qui doit rester accessible, ce que vous rangez et la manière dont vous circulez dans la pièce." },
                { title: "Les choix à valider", text: "Façades, plan de travail, équipements, budget et calendrier sont précisés avec votre conseiller avant validation." },
            ],
        },
        details: {
            eye: "Le beau se joue aussi à l’intérieur",
            title: "Les petits détails. La grande différence.",
            items: [
                { title: "Chaque chose à sa place", text: "Des tiroirs et des rangements pensés autour de ce que vous utilisez vraiment." },
                { title: "Des gestes plus simples", text: "Préparer, cuire et ranger : des fonctions qui s’enchaînent dans une implantation lisible." },
                { title: "Une cuisine qui vous ressemble", text: "Un rangement accessible et une organisation adaptés à votre quotidien." },
            ],
        },
        faq: {
            eye: "Avant de vous lancer",
            title: "Quelques réponses pour commencer.",
            items: [
                ["Faut-il déjà avoir un plan précis ?", "Non. Des dimensions approximatives, quelques photos et vos priorités suffisent pour engager un premier échange. Les mesures du projet seront précisées ensuite."],
                ["À quoi sert la vue en 3D ?", "Elle permet de mieux comprendre les volumes et d’explorer une implantation, des façades et des matières. L’esquisse reste indicative et ne remplace pas les mesures ni le devis."],
                ["Comment définir mon budget ?", "Commencez par une enveloppe indicative. La configuration, les dimensions, les matériaux et les équipements seront ensuite précisés pour préparer un devis adapté."],
                ["Puis-je partager mes inspirations ?", "Oui. Des photos de cuisines, des couleurs ou des détails qui vous plaisent peuvent aider à préciser la direction du projet."],
            ],
        },
        prep: { eye: "Votre projet", title: "Pour préparer notre premier échange.", text: "Les dimensions approximatives de votre pièce, quelques photos, vos inspirations et les besoins qui comptent le plus pour vous. Un budget indicatif et un délai souhaité peuvent aussi guider la discussion.", cta: "Décrire mon projet", wa: "Écrire sur WhatsApp", work: "Voir les réalisations", waMsg: { cuisine: "Bonjour Mosa Cucina, je souhaite parler d’un projet de cuisine.", dressing: "Bonjour Mosa Cucina, je souhaite parler d’un projet de dressing.", mobilier: "Bonjour Mosa Cucina, je souhaite parler d’un projet d’ameublement." } as Record<Metier, string> },
    },
    en: {
        langLabel: "Language",
        talk: "Let’s talk about your project",
        config: "Design my kitchen in 3D",
        hero: {
            cuisine: { eye: "Bespoke kitchens", a: "The kitchen,", b: "made in your image.", lead: "A kitchen is drawn around your gestures, your room and what you want. We bring layout, storage and finishes together into one coherent project.", alt: "Bright kitchen with a marble island and woven stools" },
            dressing: { eye: "Wardrobes & storage", a: "A place for everything.", b: "Room for you.", lead: "A well-designed wardrobe makes every day simpler. Hanging rails, drawers and shelves find their place around your clothes and your room.", alt: "Lit walk-in wardrobe with glass doors and wood slats" },
            mobilier: { eye: "Furniture & interiors", a: "The furniture that", b: "ties the house together.", lead: "A TV unit, a bookcase or built-in storage: furniture designed as part of your space, with proportions and finishes that answer each other.", alt: "Living room with a fluted wood wall and an olive sofa" },
        } as Record<Metier, { eye: string; a: string; b: string; lead: string; alt: string }>,
        cardsHead: {
            cuisine: ["Thought through to the last detail", "Beautiful to look at. Easy to live with."],
            dressing: ["A well-designed wardrobe", "Drawn around your clothes."],
            mobilier: ["What we design", "Furniture that belongs to the room."],
        } as Record<Metier, string[]>,
        cards: {
            cuisine: [
                { title: "The right layout", text: "L-shaped, with an island or galley: let’s find a layout that suits your room’s dimensions and how you use it." },
                { title: "Details that answer each other", text: "Fronts, handles, worktop and appliances are chosen together for a kitchen that feels like you." },
                { title: "A view in 2D and 3D", text: "The plan clarifies the dimensions. The 3D view helps you understand the volumes and refine your choices." },
            ],
            dressing: [
                { title: "Around your room", text: "A wall to fit out, an alcove or a dedicated room: we start with its dimensions and constraints." },
                { title: "Around your day", text: "Hanging clothes, folded linen, shoes and accessories: let’s decide what must stay within reach." },
                { title: "Around your style", text: "Fronts, materials and lighting make storage that blends naturally into your interior." },
            ],
            mobilier: [
                { title: "TV units & compositions", text: "Bringing equipment and storage together in a composition made for your living room." },
                { title: "Bookcases & shelving", text: "Alternating open and closed spaces to display, store and give your room a rhythm." },
                { title: "Built-in storage", text: "Making the most of a niche, a hallway or a wall with a solution designed around your needs." },
            ],
        } as Record<Metier, { title: string; text: string }[]>,
        quote: {
            cuisine: ["More than a room to cook in", "The morning coffee.", "The long family dinners.", "And everything in between."],
            dressing: ["Every day", "In the morning, everything is in its place.", "In the evening, everything goes away", "without a thought."],
            mobilier: ["In the house", "A wall becomes a backdrop.", "A niche becomes storage.", "A room finds its rhythm."],
        } as Record<Metier, string[]>,
        plans: {
            eye: "Every room has its logic",
            title: "The right layout changes everything.",
            lead: "Picture yourself in real volumes: a smart corner, a welcoming island or a wraparound kitchen. The right layout depends on the dimensions, the openings and your daily life.",
            label: "Choose a layout",
            plus: "The strength",
            check: "To check",
            note: "Inspiration images. Every layout must be adapted to your room’s measurements and constraints.",
            items: [
                { tab: "L-shaped", kicker: "The corner that opens the room", text: "Two runs of cabinets meet to organise prep and storage. The centre stays clear: a layout that works well with a dining area.", plus: "A free central space and functions close to each other.", check: "Wall returns, openings and access to corner storage." },
                { tab: "With island", kicker: "The meeting point", text: "A central counter to prepare, share or sit. The island links the kitchen to the life of the house, when there is room to move comfortably around it.", plus: "Extra surface and a place to gather.", check: "Circulation around the island and space for seating." },
                { tab: "U-shaped", kicker: "Everything within reach", text: "Three sides form a wraparound kitchen. Prep, cooking and storage can be spread around you in a dedicated space.", plus: "Generous worktops and a continuous workflow.", check: "Passage width, door openings and corners." },
            ],
        },
        planner: { eye: "Your kitchen takes shape", title: "See the whole. Refine every choice.", lead: "A layout is easier to understand when you can see it. Explore the volumes, change the fronts and compare materials in this interactive sketch.", note: "Indicative sketch: dimensions and materials will be confirmed with your advisor." },
        draw: {
            eye: "From drawing to buildable project",
            title: "A good idea. Concrete decisions.",
            lead: "An image sets a direction. The project is then shaped with the room’s measurements, its technical constraints and the choices that matter to you.",
            shareT: "To share with your advisor",
            share: "Photos of the room, approximate dimensions, openings, appliances to keep and inspirations.",
            cta: "Start my kitchen in 3D",
            steps: [
                { title: "Measurements & constraints", text: "Width, depth, doors, windows, water inlets and sockets: the information that guides the layout." },
                { title: "Daily use", text: "Who cooks, what must stay within reach, what you store and how you move around the room." },
                { title: "Choices to confirm", text: "Fronts, worktop, appliances, budget and schedule are confirmed with your advisor before sign-off." },
            ],
        },
        details: {
            eye: "Beauty also lives inside",
            title: "Small details. A big difference.",
            items: [
                { title: "A place for everything", text: "Drawers and storage designed around what you really use." },
                { title: "Simpler gestures", text: "Prepare, cook and tidy: functions that flow in a clear layout." },
                { title: "A kitchen that feels like you", text: "Accessible storage and an organisation suited to your daily life." },
            ],
        },
        faq: {
            eye: "Before you start",
            title: "A few answers to begin with.",
            items: [
                ["Do I need a precise plan already?", "No. Approximate dimensions, a few photos and your priorities are enough to start a first conversation. The project’s measurements are confirmed afterwards."],
                ["What is the 3D view for?", "It helps you understand the volumes and explore a layout, fronts and materials. The sketch stays indicative and does not replace measurements or the quote."],
                ["How do I set my budget?", "Start with an indicative envelope. Layout, dimensions, materials and appliances are then refined to prepare a suitable quote."],
                ["Can I share my inspirations?", "Yes. Photos of kitchens, colours or details you like help clarify the direction of the project."],
            ],
        },
        prep: { eye: "Your project", title: "To prepare our first conversation.", text: "Your room’s approximate dimensions, a few photos, your inspirations and the needs that matter most to you. An indicative budget and ideal timing can also guide the discussion.", cta: "Describe my project", wa: "Message on WhatsApp", work: "See our work", waMsg: { cuisine: "Hello Mosa Cucina, I’d like to talk about a kitchen project.", dressing: "Hello Mosa Cucina, I’d like to talk about a wardrobe project.", mobilier: "Hello Mosa Cucina, I’d like to talk about a furniture project." } as Record<Metier, string> },
    },
}

const PLANS = [
    ["M34 34 H166", "M34 34 V126"],
    ["M34 34 H166", "M72 86 H128 V108 H72 Z"],
    ["M34 126 V34 H166 V126"],
]

const css = [
    '.mt{--stone:#EFEDE6;--mist:#E6E2D6;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--pale:#D9DFC6;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--nav:76px;position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    '.mt *{box-sizing:border-box}',
    '.mt img{display:block;width:100%;height:100%;object-fit:cover}',
    '.mt-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',
    '.mt-eye{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:12px}',
    '.mt-eye::before{content:"";width:28px;height:1px;background:currentColor}',
    '.mt h1,.mt h2,.mt h3{margin:0;font-weight:500;letter-spacing:-.035em;text-wrap:balance}',
    '.mt p{text-wrap:pretty}',
    '.mt h2{font-size:clamp(36px,4cqi,60px);line-height:1.03;margin-top:24px}',
    '.mt-lead{margin:0;font-size:18px;line-height:1.6;color:var(--muted);max-width:460px}',
    '.mt a:focus-visible,.mt button:focus-visible{outline:2px solid var(--olive);outline-offset:3px}',
    '.mt-b{display:inline-flex;align-items:center;justify-content:space-between;gap:14px;height:56px;padding:0 26px;border-radius:3px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    '.mt-b:active{transform:scale(.97)}',
    '.mt-b i{font-style:normal;transition:transform .22s var(--e)}',
    '.mt-b1{background:var(--olive);color:var(--stone)}',
    '.mt-b2{background:transparent;color:var(--olive);box-shadow:inset 0 0 0 1.5px var(--olive)}',
    '@media (hover:hover){.mt-b1:hover{background:var(--ink)}.mt-b2:hover{background:rgba(75,91,48,.08)}.mt-b:hover i{transform:translateX(4px)}}',
    '.mt-u{position:relative;color:inherit;text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:10px;padding:10px 0;min-height:44px}',
    '.mt-u::after,.mt-u::before{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:currentColor}',
    '.mt-u::before{opacity:.25}',
    '.mt-u::after{transform-origin:right;transform:scaleX(.0001);transition:transform .45s var(--e)}',
    '.mt-u i{font-style:normal;transition:transform .22s var(--e)}',
    '@media (hover:hover){.mt-u:hover::after{transform-origin:left;transform:none}.mt-u:hover i{transform:translateX(4px)}}',
    '.mt-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}',
    '.mt-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    '.mt-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}',
    '.mt-lang button:active{transform:scale(.96)}',
    '.mt-head{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:end}',

    '.mt-hero{padding-top:28px}',
    '.mt-hrow{display:flex;justify-content:space-between;align-items:center;gap:24px}',
    '.mt-top{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(40px,6cqi,96px);align-items:end;margin-top:32px}',
    '.mt .mt-h1{font-size:clamp(52px,6.6cqi,110px);line-height:.97;letter-spacing:-.048em}',
    '.mt-l{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}',
    '.mt-l>span{display:block}',
    '.mt-l+.mt-l{color:var(--olive)}',
    '.mt-hcopy>.mt-lead{margin-top:32px}',
    '.mt-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}',
    '.mt-media{position:relative;padding-bottom:56px}',
    '.mt-arch{aspect-ratio:4/5;max-height:76vh;width:100%;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3}',
    '.mt-arch img{transform:scale(calc(1.14 - var(--p,0) * .14))}',
    '.mt-det{position:absolute;left:-40px;bottom:0;width:38%;aspect-ratio:1;border:10px solid var(--stone);border-radius:4px;overflow:hidden;background:#E2DED3;translate:0 calc((.5 - var(--p,.5)) * 60px)}',

    '.mt-cards{padding:150px 0 40px}',
    '.mt-stack{margin-top:64px;display:flex;flex-direction:column;gap:24px}',
    '.mt-card{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);min-height:min(64vh,560px);background:#F7F5EF;border-radius:6px;overflow:hidden;box-shadow:0 -1px 0 rgba(28,36,23,.06),0 24px 48px -32px rgba(28,36,23,.35)}',
    '.mt-card-fig{position:relative;overflow:hidden;background:#E2DED3}',
    '.mt-card-fig img{transition:transform 1.2s var(--e)}',
    '@media (hover:hover){.mt-card:hover .mt-card-fig img{transform:scale(1.03)}}',
    '.mt-card-body{display:flex;flex-direction:column;justify-content:space-between;gap:32px;padding:clamp(28px,4cqi,56px)}',
    '.mt-card-n{font-size:clamp(56px,6cqi,96px);line-height:.9;font-weight:400;letter-spacing:-.05em;color:var(--olive);font-variant-numeric:tabular-nums}',
    '.mt .mt-card h3{font-size:clamp(26px,2.6cqi,38px);line-height:1.08}',
    '.mt-card p{margin:14px 0 0;font-size:17px;line-height:1.65;color:var(--muted);max-width:420px}',
    '@container (min-width:701px){.mt[data-motion=on] .mt-card{position:sticky;top:calc(var(--nav) + 32px + var(--i,0) * 22px)}}',

    '.mt-quote{position:relative;margin-top:110px;min-height:88vh;display:flex;align-items:flex-end;overflow:hidden;background:var(--ink);color:var(--stone)}',
    '.mt-quote-bg{position:absolute;inset:-10% 0;z-index:0}',
    '.mt-quote-bg img{translate:0 calc((var(--p,.5) - .5) * -12%);opacity:.72}',
    '.mt-quote::after{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,rgba(28,36,23,.1) 20%,rgba(28,36,23,.78))}',
    '.mt-quote .mt-wrap{position:relative;z-index:1;padding-top:120px;padding-bottom:96px}',
    '.mt-quote .mt-eye{color:var(--pale)}',
    '.mt-qt{margin:24px 0 0;font-size:clamp(40px,5.6cqi,92px);line-height:1.02;font-weight:500;letter-spacing:-.045em;max-width:18ch}',
    '.mt-qt span{display:block;transition:opacity .5s var(--e)}',
    '.mt[data-motion=on] .mt-qt span:nth-child(1){opacity:calc(.25 + clamp(0, (var(--p,1) - .25) * 6, 1) * .75)}',
    '.mt[data-motion=on] .mt-qt span:nth-child(2){opacity:calc(.25 + clamp(0, (var(--p,1) - .37) * 6, 1) * .75)}',
    '.mt[data-motion=on] .mt-qt span:nth-child(3){opacity:calc(.25 + clamp(0, (var(--p,1) - .49) * 6, 1) * .75)}',

    '.mt-plans{padding:150px 0 40px}',
    '.mt-tabs{display:inline-flex;gap:4px;padding:4px;margin-top:48px;border-radius:999px;background:var(--mist)}',
    '.mt-tab{height:48px;padding:0 24px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .25s var(--e),color .25s var(--e),transform .14s var(--e)}',
    '.mt-tab[aria-selected=true]{background:var(--ink);color:var(--stone)}',
    '.mt-tab:active{transform:scale(.96)}',
    '@media (hover:hover){.mt-tab[aria-selected=false]:hover{color:var(--ink)}}',
    '.mt-pgrid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1fr) minmax(0,.9fr);gap:clamp(24px,3cqi,48px);margin-top:40px;align-items:stretch}',
    '.mt-plan{background:#F7F5EF;border-radius:6px;padding:28px;display:flex;flex-direction:column;gap:16px}',
    '.mt-plan svg{width:100%;height:auto;display:block}',
    '.mt-plan small{font-size:13px;color:var(--muted);letter-spacing:.04em}',
    '.mt-room{fill:none;stroke:rgba(28,36,23,.22);stroke-width:1.5;stroke-dasharray:4 5}',
    '.mt-run{fill:none;stroke:var(--olive);stroke-width:16;stroke-linejoin:miter;stroke-linecap:square;stroke-dasharray:1;stroke-dashoffset:0}',
    '.mt[data-motion=on] .mt-run{animation:mt-draw 1.1s var(--e) backwards}',
    '.mt[data-motion=on] .mt-run+.mt-run{animation-delay:.25s}',
    '.mt-pfig{position:relative;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3;min-height:420px}',
    '.mt-pfig img{position:absolute;inset:0;opacity:0;scale:1.06;transition:opacity .7s var(--e),scale 1.2s var(--e)}',
    '.mt-pfig img[data-on=true]{opacity:1;scale:1}',
    '.mt-ptext{display:flex;flex-direction:column;gap:18px;justify-content:center}',
    '.mt-ptext>small{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--olive)}',
    '.mt .mt-ptext h3{font-size:clamp(32px,3.2cqi,48px)}',
    '.mt-ptext>p{margin:0;font-size:17px;line-height:1.65;color:var(--muted)}',
    '.mt-pros{margin:0;display:grid;gap:12px}',
    '.mt-pros div{padding:16px 18px;border-radius:4px;background:#F7F5EF}',
    '.mt-pros div+div{background:transparent;box-shadow:inset 0 0 0 1px var(--line)}',
    '.mt-pros dt{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--olive);margin-bottom:6px}',
    '.mt-pros dd{margin:0;font-size:15px;line-height:1.55}',
    '.mt[data-motion=on] .mt-ptext>*{animation:mt-fade .7s var(--e) backwards}',
    '.mt[data-motion=on] .mt-ptext>*:nth-child(2){animation-delay:.06s}',
    '.mt[data-motion=on] .mt-ptext>*:nth-child(3){animation-delay:.12s}',
    '.mt[data-motion=on] .mt-ptext>*:nth-child(4){animation-delay:.18s}',
    '.mt-note{margin:20px 0 0;font-size:13px;color:var(--muted)}',
    '.mt-planner{padding:150px 0 48px}',

    '.mt-draw{padding:150px 0 40px}',
    '.mt-dgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(40px,6cqi,96px);margin-top:56px;align-items:start}',
    '.mt-share{position:sticky;top:calc(var(--nav) + 32px);background:var(--olive);color:var(--stone);border-radius:6px;padding:36px;display:flex;flex-direction:column;gap:18px}',
    '.mt .mt-share h3{font-size:26px;letter-spacing:-.02em}',
    '.mt-share p{margin:0;font-size:17px;line-height:1.6;color:rgba(239,237,230,.82)}',
    '.mt-share .mt-b1{background:var(--stone);color:var(--olive);margin-top:8px}',
    '@media (hover:hover){.mt-share .mt-b1:hover{background:#fff}}',
    '.mt-steps{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}',
    '.mt-steps li{display:grid;grid-template-columns:72px minmax(0,1fr);gap:16px;padding:28px 0;border-bottom:1px solid var(--line)}',
    '.mt-steps b{font-size:40px;line-height:1;font-weight:400;letter-spacing:-.04em;color:var(--olive);font-variant-numeric:tabular-nums}',
    '.mt .mt-steps h3{font-size:24px;letter-spacing:-.02em}',
    '.mt-steps p{margin:10px 0 0;font-size:16px;line-height:1.65;color:var(--muted)}',

    '.mt-details{padding:150px 0 80px}',
    '.mt-dlist{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:56px}',
    '.mt-ditem{display:flex;flex-direction:column;gap:16px}',
    '.mt-ditem>div{aspect-ratio:3/4;border-radius:4px;overflow:hidden;background:#E2DED3}',
    '.mt-ditem:nth-child(2)>div{border-radius:999px 999px 4px 4px;margin-top:56px}',
    '.mt-ditem img{transition:transform 1s var(--e)}',
    '@media (hover:hover){.mt-ditem:hover img{transform:scale(1.03)}}',
    '.mt .mt-ditem h3{font-size:22px;letter-spacing:-.02em}',
    '.mt-ditem p{margin:-6px 0 0;font-size:16px;line-height:1.6;color:var(--muted)}',

    '.mt-faq{padding:140px 0 120px}',
    '.mt-fgrid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(40px,6cqi,96px);align-items:start}',
    '.mt-acc{border-top:1px solid var(--line)}',
    '.mt-q{display:grid;grid-template-columns:40px minmax(0,1fr) 24px;gap:12px;align-items:center;width:100%;padding:24px 0;border:0;background:transparent;color:inherit;font:500 clamp(18px,1.6cqi,22px)/1.35 "Hanken Grotesk",system-ui,sans-serif;text-align:left;cursor:pointer}',
    '.mt-q span{font-size:12px;color:var(--olive);letter-spacing:.08em;font-variant-numeric:tabular-nums}',
    '.mt-q i{position:relative;width:16px;height:16px;justify-self:end}',
    '.mt-q i::before,.mt-q i::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;background:currentColor;transition:transform .35s var(--e)}',
    '.mt-q i::after{transform:rotate(90deg)}',
    '.mt-q[aria-expanded=true] i::after{transform:rotate(0)}',
    '.mt-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--e);border-bottom:1px solid var(--line)}',
    '.mt-a[data-open=true]{grid-template-rows:1fr}',
    '.mt-a>div{overflow:hidden}',
    '.mt-a p{margin:0;padding:0 40px 26px 52px;font-size:16px;line-height:1.65;color:var(--muted)}',

    '.mt-prep{background:var(--olive);color:var(--stone);padding:130px 0}',
    '.mt-prep .mt-eye{color:var(--pale)}',
    '.mt-prep-in{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:end}',
    '.mt-prep p{margin:0;font-size:18px;line-height:1.6;color:rgba(239,237,230,.82);max-width:460px}',
    '.mt-prep .mt-b1{background:var(--stone);color:var(--olive)}',
    '.mt-prep .mt-b2{color:var(--stone);box-shadow:inset 0 0 0 1.5px rgba(239,237,230,.6)}',
    '@media (hover:hover){.mt-prep .mt-b1:hover{background:#fff}.mt-prep .mt-b2:hover{background:rgba(239,237,230,.1)}}',
    '.mt-prep a:focus-visible,.mt-share a:focus-visible{outline-color:var(--stone)}',

    '.mt-others{padding:40px 0 120px}',
    '.mt-ogrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:28px}',
    '.mt-ocard{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1fr);align-items:stretch;min-height:240px;border-radius:6px;overflow:hidden;background:#F7F5EF;color:inherit;text-decoration:none;box-shadow:0 0 0 1px var(--line);transition:box-shadow .3s var(--e),transform .2s var(--e)}',
    '.mt-ocard:active{transform:scale(.99)}',
    '.mt-ofig{overflow:hidden;background:#E2DED3}',
    '.mt-ofig img{transition:transform 1s var(--e)}',
    '.mt-otext{display:flex;flex-direction:column;justify-content:space-between;gap:16px;padding:28px}',
    '.mt-otext small{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--olive)}',
    '.mt-otext b{font-size:clamp(22px,2.2cqi,30px);font-weight:500;letter-spacing:-.02em;line-height:1.12}',
    '.mt-otext i{font-style:normal;font-size:22px;align-self:flex-end;transition:transform .25s var(--e)}',
    '@media (hover:hover){.mt-ocard:hover{box-shadow:0 0 0 1px rgba(75,91,48,.5),0 20px 40px -28px rgba(28,36,23,.5)}.mt-ocard:hover .mt-ofig img{transform:scale(1.04)}.mt-ocard:hover .mt-otext i{transform:translateX(5px)}}',
    '@container (max-width:760px){.mt-ogrid{grid-template-columns:minmax(0,1fr)}.mt-ocard{min-height:180px}.mt-others{padding:24px 0 88px}}',
    '@keyframes mt-rise{from{transform:translateY(105%)}to{transform:none}}',
    '@keyframes mt-fade{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}',
    '@keyframes mt-open{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}',
    '@keyframes mt-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}',
    '.mt[data-motion=on] .mt-l>span{animation:mt-rise 1s var(--e) backwards}',
    '.mt[data-motion=on] .mt-l+.mt-l>span{animation-delay:.09s}',
    '.mt[data-motion=on] .mt-hrow,.mt[data-motion=on] .mt-hcopy>.mt-lead,.mt[data-motion=on] .mt-act{animation:mt-fade .9s var(--e) .35s backwards}',
    '.mt[data-motion=on] .mt-arch{animation:mt-open 1.4s var(--e) .2s backwards}',
    '.mt[data-motion=on] .mt-det{animation:mt-fade 1s var(--e) .8s backwards}',
    '.mt[data-motion=on] [data-rv]>*{transition:opacity 1s var(--e),translate 1s var(--e)}',
    '.mt[data-motion=on] [data-rv]:not([data-in])>*{opacity:0;translate:0 28px}',
    '.mt[data-motion=on] [data-rv]>*:nth-child(2){transition-delay:.08s}',
    '.mt[data-motion=on] [data-rv]>*:nth-child(3){transition-delay:.16s}',

    '@container (max-width:1000px){',
    '.mt-wrap{padding-left:32px;padding-right:32px}',
    '.mt-top,.mt-head,.mt-dgrid,.mt-fgrid,.mt-prep-in{grid-template-columns:minmax(0,1fr);gap:36px}',
    '.mt-media{width:min(100%,520px);justify-self:center}',
    '.mt-arch{max-height:none}',
    '.mt-det{left:-16px}',
    '.mt-pgrid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}',
    '.mt-ptext{grid-column:1/-1}',
    '.mt-share{position:relative;top:auto}',
    '.mt-cards,.mt-plans,.mt-draw,.mt-details,.mt-planner{padding-top:110px}',
    '}',
    '@container (max-width:700px){',
    '.mt-card{grid-template-columns:minmax(0,1fr);min-height:0}',
    '.mt-card-fig{aspect-ratio:4/3}',
    '}',
    '@container (max-width:600px){',
    '.mt-wrap{padding-left:20px;padding-right:20px}',
    '.mt .mt-h1{font-size:42px;letter-spacing:-.04em}',
    '.mt h2{font-size:32px}',
    '.mt-lead,.mt-prep p,.mt-ptext>p,.mt-card p{font-size:16px}',
    '.mt-act .mt-b{flex:1 1 100%}',
    '.mt-det{width:42%;left:-8px;border-width:6px}',
    '.mt-cards,.mt-plans,.mt-draw,.mt-details,.mt-planner{padding-top:88px}',
    '.mt-quote{margin-top:88px;min-height:72vh}',
    '.mt-qt{font-size:34px}',
    '.mt-tabs{display:flex;width:100%}',
    '.mt-tab{flex:1;padding:0 10px;font-size:14px}',
    '.mt-pgrid{grid-template-columns:minmax(0,1fr)}',
    '.mt-pfig{min-height:0;aspect-ratio:4/5}',
    '.mt-dlist{grid-template-columns:minmax(0,1fr);gap:40px}',
    '.mt-ditem:nth-child(2)>div{margin-top:0}',
    '.mt-faq{padding:88px 0}',
    '.mt-a p{padding:0 8px 22px 52px}',
    '.mt-prep{padding:96px 0}',
    '.mt-share{padding:26px 22px}',
    '}',
    '@media (prefers-reduced-motion:reduce){.mt *{animation:none!important;transition-duration:.01ms!important}}',
].join("\n")

interface Props {
    metier?: Metier
    part?: Part
    defaultLang?: Lang
    contactUrl?: string
    configUrl?: string
    realisationsUrl?: string
    whatsappUrl?: string
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — métier pages (Cuisines, Dressings, Ameublement). Split in parts so the
 * page can host the 3D planner and the material board between them.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaMetierLuxury(props: Props) {
    const {
        metier = "cuisine",
        part = "main",
        defaultLang = "fr",
        contactUrl = "/mosa-website/contact",
        configUrl = "/mosa-website/configurateur",
        realisationsUrl = "/mosa-website/realisations",
        whatsappUrl = "https://wa.me/212662585897",
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const uid = "mt" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [plan, setPlan] = React.useState(0)
    const [openQ, setOpenQ] = React.useState(0)
    const t = C[lang]
    const img = IMG[metier]
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = (text: string) => "https://wa.me/" + number + "?text=" + encodeURIComponent(text)

    const chooseLang = (l: Lang) => {
        setLang(l)
        try {
            window.localStorage.setItem("mosa-lang", l)
            window.dispatchEvent(new CustomEvent("mosa-lang", { detail: l }))
        } catch (e) {}
    }

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        const onLang = (e: Event) => {
            const l = (e as CustomEvent).detail
            if (l === "fr" || l === "en") setLang(l)
        }
        window.addEventListener("mosa-lang", onLang)
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion("on")
        return () => window.removeEventListener("mosa-lang", onLang)
    }, [isCanvas])

    React.useEffect(() => {
        const el = root.current
        if (motion !== "on" || !el) return
        const scenes = Array.from(el.querySelectorAll<HTMLElement>("[data-sc]"))
        let raf = 0
        const update = () => {
            raf = 0
            const vh = window.innerHeight
            const rects = scenes.map((s) => s.getBoundingClientRect())
            scenes.forEach((s, i) => {
                const r = rects[i]
                if (r.bottom < -vh || r.top > vh * 2) return
                const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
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
        const rv = Array.from(el.querySelectorAll("[data-rv]"))
        let io: IntersectionObserver | null = null
        if ("IntersectionObserver" in window) {
            io = new IntersectionObserver(
                (es) => es.forEach((e) => {
                    if (e.isIntersecting && io) {
                        e.target.setAttribute("data-in", "")
                        io.unobserve(e.target)
                    }
                }),
                { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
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

    const hero = t.hero[metier]
    const cards: Card[] = t.cards[metier].map((c, i) => ({ ...c, img: img.cards[i] }))
    const q = t.quote[metier]
    const p = t.plans.items[plan]

    const onTabKey = (e: React.KeyboardEvent) => {
        let n = -1
        if (e.key === "ArrowRight") n = (plan + 1) % 3
        else if (e.key === "ArrowLeft") n = (plan + 2) % 3
        if (n < 0) return
        e.preventDefault()
        setPlan(n)
        const b = root.current ? root.current.querySelector<HTMLElement>('[data-plan="' + n + '"]') : null
        if (b) b.focus()
    }

    return (
        <section ref={root} className="mt" data-motion={motion} lang={lang} style={style} aria-label={hero.eye}>
            <style dangerouslySetInnerHTML={{ __html: css }} />

            {part === "main" && (
                <>
                    <header className="mt-hero mt-wrap">
                        <div className="mt-hrow">
                            <p className="mt-eye">{hero.eye}</p>
                            <div className="mt-lang" role="group" aria-label={t.langLabel}>
                                <button type="button" lang="fr" aria-pressed={lang === "fr"} onClick={() => chooseLang("fr")}>FR</button>
                                <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>EN</button>
                            </div>
                        </div>
                        <div className="mt-top">
                            <div className="mt-hcopy">
                                <h1 className="mt-h1">
                                    <span className="mt-l"><span>{hero.a}</span></span>{" "}
                                    <span className="mt-l"><span>{hero.b}</span></span>
                                </h1>
                                <p className="mt-lead">{hero.lead}</p>
                                <div className="mt-act">
                                    <a className="mt-b mt-b1" href={contactUrl}>{t.talk} <i aria-hidden="true">→</i></a>
                                    {metier === "cuisine" && <a className="mt-b mt-b2" href={configUrl}>{t.config} <i aria-hidden="true">↗</i></a>}
                                </div>
                            </div>
                            <div className="mt-media" data-sc="">
                                <div className="mt-arch"><img src={img.hero} alt={hero.alt} loading="eager" decoding="async" /></div>
                                <div className="mt-det"><img src={img.detail} alt="" loading="lazy" decoding="async" /></div>
                            </div>
                        </div>
                    </header>

                    <section className="mt-cards" aria-labelledby={uid + "-c"}>
                        <div className="mt-wrap">
                            <div data-rv="">
                                <p className="mt-eye">{t.cardsHead[metier][0]}</p>
                                <h2 id={uid + "-c"}>{t.cardsHead[metier][1]}</h2>
                            </div>
                            <div className="mt-stack">
                                {cards.map((c, i) => (
                                    <article key={i} className="mt-card" style={{ ["--i" as any]: i }}>
                                        <div className="mt-card-fig"><img src={c.img} alt="" loading="lazy" decoding="async" /></div>
                                        <div className="mt-card-body">
                                            <span className="mt-card-n" aria-hidden="true">{"0" + (i + 1)}</span>
                                            <div>
                                                <h3>{c.title}</h3>
                                                <p>{c.text}</p>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="mt-quote" data-sc="" aria-label={q[0]}>
                        <div className="mt-quote-bg" aria-hidden="true"><img src={img.quote} alt="" loading="lazy" decoding="async" /></div>
                        <div className="mt-wrap">
                            <p className="mt-eye">{q[0]}</p>
                            <p className="mt-qt"><span>{q[1]}</span><span>{q[2]}</span><span>{q[3]}</span></p>
                        </div>
                    </section>

                    {metier === "cuisine" && (
                        <section className="mt-plans" aria-labelledby={uid + "-p"}>
                            <div className="mt-wrap">
                                <div className="mt-head" data-rv="">
                                    <div>
                                        <p className="mt-eye">{t.plans.eye}</p>
                                        <h2 id={uid + "-p"}>{t.plans.title}</h2>
                                    </div>
                                    <p className="mt-lead">{t.plans.lead}</p>
                                </div>
                                <div className="mt-tabs" role="tablist" aria-label={t.plans.label}>
                                    {t.plans.items.map((it, i) => (
                                        <button key={i} type="button" role="tab" className="mt-tab" data-plan={i} id={uid + "-tab" + i} aria-selected={plan === i} aria-controls={uid + "-panel"} tabIndex={plan === i ? 0 : -1} onClick={() => setPlan(i)} onKeyDown={onTabKey}>{it.tab}</button>
                                    ))}
                                </div>
                                <div className="mt-pgrid" id={uid + "-panel"} role="tabpanel" aria-labelledby={uid + "-tab" + plan}>
                                    <div className="mt-plan">
                                        <svg viewBox="0 0 200 160" aria-hidden="true" key={plan}>
                                            <rect className="mt-room" x="20" y="20" width="160" height="120" rx="2" />
                                            {PLANS[plan].map((d, k) => (
                                                <path key={k} className="mt-run" d={d} pathLength={1} />
                                            ))}
                                        </svg>
                                        <small>{p.tab}</small>
                                    </div>
                                    <div className="mt-pfig">
                                        {PLAN_IMG.map((src, i) => (
                                            <img key={src} src={src} alt="" data-on={plan === i ? "true" : "false"} loading="lazy" decoding="async" />
                                        ))}
                                    </div>
                                    <div className="mt-ptext" key={plan + lang}>
                                        <small>{p.kicker}</small>
                                        <h3>{p.tab}</h3>
                                        <p>{p.text}</p>
                                        <dl className="mt-pros">
                                            <div><dt>{t.plans.plus}</dt><dd>{p.plus}</dd></div>
                                            <div><dt>{t.plans.check}</dt><dd>{p.check}</dd></div>
                                        </dl>
                                    </div>
                                </div>
                                <p className="mt-note">{t.plans.note}</p>
                            </div>
                        </section>
                    )}

                    {metier === "cuisine" && (
                        <section className="mt-planner" aria-labelledby={uid + "-pl"}>
                            <div className="mt-wrap mt-head" data-rv="">
                                <div>
                                    <p className="mt-eye">{t.planner.eye}</p>
                                    <h2 id={uid + "-pl"}>{t.planner.title}</h2>
                                </div>
                                <div>
                                    <p className="mt-lead">{t.planner.lead}</p>
                                    <p className="mt-note">{t.planner.note}</p>
                                </div>
                            </div>
                        </section>
                    )}
                </>
            )}

            {part === "mid" && (
                <>
                    <section className="mt-draw" aria-labelledby={uid + "-d"}>
                        <div className="mt-wrap">
                            <div className="mt-head" data-rv="">
                                <div>
                                    <p className="mt-eye">{t.draw.eye}</p>
                                    <h2 id={uid + "-d"}>{t.draw.title}</h2>
                                </div>
                                <p className="mt-lead">{t.draw.lead}</p>
                            </div>
                            <div className="mt-dgrid">
                                <div className="mt-share">
                                    <h3>{t.draw.shareT}</h3>
                                    <p>{t.draw.share}</p>
                                    <a className="mt-b mt-b1" href={configUrl}>{t.draw.cta} <i aria-hidden="true">→</i></a>
                                </div>
                                <ol className="mt-steps" data-rv="">
                                    {t.draw.steps.map((s, i) => (
                                        <li key={i}><b aria-hidden="true">{"0" + (i + 1)}</b><div><h3>{s.title}</h3><p>{s.text}</p></div></li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </section>
                    <section className="mt-details" aria-labelledby={uid + "-de"}>
                        <div className="mt-wrap">
                            <div data-rv="">
                                <p className="mt-eye">{t.details.eye}</p>
                                <h2 id={uid + "-de"}>{t.details.title}</h2>
                            </div>
                            <div className="mt-dlist" data-rv="">
                                {t.details.items.map((d, i) => (
                                    <div key={i} className="mt-ditem">
                                        <div><img src={DETAIL_IMG[i]} alt="" loading="lazy" decoding="async" /></div>
                                        <h3>{d.title}</h3>
                                        <p>{d.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </>
            )}

            {part === "end" && (
                <>
                    {metier === "cuisine" && (
                        <section className="mt-faq" aria-labelledby={uid + "-f"}>
                            <div className="mt-wrap mt-fgrid">
                                <div data-rv="">
                                    <p className="mt-eye">{t.faq.eye}</p>
                                    <h2 id={uid + "-f"}>{t.faq.title}</h2>
                                </div>
                                <div className="mt-acc">
                                    {t.faq.items.map(([qq, aa], i) => (
                                        <div key={i}>
                                            <button type="button" className="mt-q" id={uid + "-q" + i} aria-expanded={openQ === i} aria-controls={uid + "-a" + i} onClick={() => setOpenQ(openQ === i ? -1 : i)}>
                                                <span>{"0" + (i + 1)}</span>{qq}<i aria-hidden="true" />
                                            </button>
                                            <div className="mt-a" id={uid + "-a" + i} role="region" aria-labelledby={uid + "-q" + i} data-open={openQ === i ? "true" : "false"}>
                                                <div><p>{aa}</p></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                    <section className="mt-others" aria-label={lang === "fr" ? "Nos autres métiers" : "Our other crafts"}>
                        <div className="mt-wrap">
                            <p className="mt-eye">{lang === "fr" ? "Nos autres métiers" : "Our other crafts"}</p>
                            <div className="mt-ogrid">
                                {(["cuisine", "dressing", "mobilier"] as Metier[]).filter((m) => m !== metier).map((m) => (
                                    <a key={m} className="mt-ocard" href={OTHER_URL[m]}>
                                        <span className="mt-ofig"><img src={IMG[m].hero.replace("w=1400", "w=900")} alt="" loading="lazy" decoding="async" /></span>
                                        <span className="mt-otext">
                                            <small>{t.hero[m].eye}</small>
                                            <b>{t.hero[m].a} {t.hero[m].b}</b>
                                            <i aria-hidden="true">→</i>
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </section>
                    <section className="mt-prep" aria-labelledby={uid + "-r"}>
                        <div className="mt-wrap mt-prep-in" data-rv="">
                            <div>
                                <p className="mt-eye">{t.prep.eye}</p>
                                <h2 id={uid + "-r"}>{t.prep.title}</h2>
                            </div>
                            <div>
                                <p>{t.prep.text}</p>
                                <div className="mt-act">
                                    <a className="mt-b mt-b1" href={contactUrl}>{t.prep.cta} <i aria-hidden="true">→</i></a>
                                    <a className="mt-b mt-b2" href={wa(t.prep.waMsg[metier])} target="_blank" rel="noopener">{t.prep.wa} <i aria-hidden="true">↗</i></a>
                                </div>
                                <a className="mt-u" href={realisationsUrl} style={{ marginTop: 12 }}>{t.prep.work} <i aria-hidden="true">→</i></a>
                            </div>
                        </div>
                    </section>
                </>
            )}
        </section>
    )
}

addPropertyControls(MosaMetierLuxury, {
    metier: { type: ControlType.Enum, title: "Métier", options: ["cuisine", "dressing", "mobilier"], optionTitles: ["Cuisines", "Dressings", "Ameublement"], defaultValue: "cuisine" },
    part: { type: ControlType.Enum, title: "Partie", options: ["main", "mid", "end"], optionTitles: ["Début", "Milieu", "Fin"], defaultValue: "main" },
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
    contactUrl: { type: ControlType.String, title: "Contact", defaultValue: "/mosa-website/contact" },
    configUrl: { type: ControlType.String, title: "Configurateur", defaultValue: "/mosa-website/configurateur" },
    realisationsUrl: { type: ControlType.String, title: "Réalisations", defaultValue: "/mosa-website/realisations" },
    whatsappUrl: { type: ControlType.String, title: "WhatsApp", defaultValue: "https://wa.me/212662585897" },
})
