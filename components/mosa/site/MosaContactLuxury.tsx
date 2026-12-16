import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Line = "cuisine" | "dressing" | "mobilier"

const U = (id: string, w = 1400) =>
    "https://images.unsplash.com/photo-" +
    id +
    "?auto=format&fit=crop&q=80&w=" +
    w
const IMG = {
    hero: U("1663811397261-916af74a9363", 1400),
    showroom: U("1762304817469-1d6c808324ee", 900),
    measure: U("1659930087003-2d64e33181f7", 900),
    work: U("1560562125-ab512e4d9d29", 900),
}
const LINES: Line[] = ["cuisine", "dressing", "mobilier"]
const COUNTRIES = [
    "maroc",
    "france",
    "belgique",
    "espagne",
    "suisse",
    "canada",
    "autre",
]
const CITIES = ["Agadir", "Casablanca", "Marrakech", "Rabat", "Tanger", "autre"]

const T = {
    fr: {
        aria: "Contact Mosa Cucina",
        langLabel: "Langue",
        eye: "Contact",
        h1a: "Un projet commence",
        h1b: "par une conversation.",
        lead: "Décrivez votre pièce, vos envies et le type d’aménagement souhaité. Le formulaire prépare un message WhatsApp que vous pouvez relire avant de l’envoyer.",
        heroAlt: "Cuisine sombre éclairée avec îlot en marbre noir",
        direct: "Nous écrire directement",
        fTitle: "Décrire mon projet.",
        fLead: "Quelques informations suffisent pour qu’un conseiller vous réponde avec les bonnes questions.",
        lines: {
            cuisine: "Cuisine",
            dressing: "Dressing",
            mobilier: "Ameublement",
        } as Record<Line, string>,
        lProject: "Votre projet",
        lName: "Nom et prénom",
        lCountry: "Pays de résidence",
        lCity: "Ville du projet",
        lBudget: "Budget indicatif",
        hBudget: "Facultatif, en dirhams ou en euros",
        lMsg: "Quelques mots sur la pièce",
        hMsg: "Facultatif",
        phMsg: "Dimensions approximatives, style souhaité, délai…",
        countries: {
            maroc: "Maroc",
            france: "France",
            belgique: "Belgique",
            espagne: "Espagne",
            suisse: "Suisse",
            canada: "Canada",
            autre: "Autre pays",
        } as Record<string, string>,
        otherCity: "Autre ville",
        preview: "Votre message",
        to: "à",
        hello: "Bonjour Mosa Cucina,",
        kProject: "Projet : ",
        kName: "Nom : ",
        kCountry: "Pays de résidence : ",
        kCity: "Ville du projet : ",
        kBudget: "Budget indicatif : ",
        send: "Envoyer sur WhatsApp",
        note: "Le message s’ouvre dans WhatsApp, prêt à envoyer. Rien ne part avant que vous appuyiez sur envoyer.",
        oEye: "Autres façons de commencer",
        oTitle: "Venez voir, ou laissez-nous venir.",
        ways: [
            {
                k: "showroom",
                title: "Visiter le showroom",
                text: "Touchez les marbres, les bois et les laitons avant de choisir.",
                cta: "Prévoir une visite",
                msg: "Bonjour Mosa Cucina, je souhaite visiter votre showroom.",
            },
            {
                k: "measure",
                title: "Mesures à domicile",
                text: "Un conseiller vient prendre les mesures chez vous, à l’heure qui vous convient.",
                cta: "Demander un rendez-vous",
                msg: "Bonjour Mosa Cucina, je souhaite une prise de mesures à domicile.",
            },
            {
                k: "work",
                title: "Voir les réalisations",
                text: "Cuisines, dressings et mobilier posés chez nos clients.",
                cta: "Parcourir les projets",
                msg: "",
            },
        ],
    },
    en: {
        aria: "Contact Mosa Cucina",
        langLabel: "Language",
        eye: "Contact",
        h1a: "Every project starts",
        h1b: "with a conversation.",
        lead: "Describe your room, what you want and the kind of fit-out you have in mind. The form prepares a WhatsApp message you can read again before sending.",
        heroAlt: "Dark lit kitchen with a black marble island",
        direct: "Write to us directly",
        langs: "Replies in French or Darija.",
        fEye: "Project sheet",
        fTitle: "Describe my project.",
        fLead: "A few details are enough for an advisor to reply with the right questions.",
        lines: {
            cuisine: "Kitchen",
            dressing: "Wardrobe",
            mobilier: "Furniture",
        } as Record<Line, string>,
        lProject: "Your project",
        lName: "Full name",
        lCountry: "Country of residence",
        lCity: "Project city",
        lBudget: "Indicative budget",
        hBudget: "Optional, in dirhams or euros",
        lMsg: "A few words about the room",
        hMsg: "Optional",
        phMsg: "Approximate dimensions, style, ideal timing…",
        countries: {
            maroc: "Morocco",
            france: "France",
            belgique: "Belgium",
            espagne: "Spain",
            suisse: "Switzerland",
            canada: "Canada",
            autre: "Other country",
        } as Record<string, string>,
        otherCity: "Other city",
        preview: "Your message",
        to: "to",
        hello: "Hello Mosa Cucina,",
        kProject: "Project: ",
        kName: "Name: ",
        kCountry: "Country of residence: ",
        kCity: "Project city: ",
        kBudget: "Indicative budget: ",
        send: "Send on WhatsApp",
        note: "The message opens in WhatsApp, ready to send. Nothing leaves until you press send.",
        oEye: "Other ways to start",
        oTitle: "Come and see, or let us come to you.",
        ways: [
            {
                k: "showroom",
                title: "Visit the showroom",
                text: "Touch the marbles, woods and brass before you choose.",
                cta: "Plan a visit",
                msg: "Hello Mosa Cucina, I’d like to visit your showroom.",
            },
            {
                k: "measure",
                title: "Home measurement",
                text: "An advisor comes to measure your room, at a time that suits you.",
                cta: "Request an appointment",
                msg: "Hello Mosa Cucina, I’d like a home measurement.",
            },
            {
                k: "work",
                title: "See our work",
                text: "Kitchens, wardrobes and furniture installed in our clients’ homes.",
                cta: "Browse the projects",
                msg: "",
            },
        ],
    },
}

const css = [
    '.mc{--stone:#EFEDE6;--mist:#E6E2D6;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--pale:#D9DFC6;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--nav:76px;position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    ".mc *{box-sizing:border-box}",
    ".mc img{display:block;width:100%;height:100%;object-fit:cover}",
    ".mc-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}",
    ".mc-eye{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:12px}",
    '.mc-eye::before{content:"";width:28px;height:1px;background:currentColor}',
    ".mc h1,.mc h2,.mc h3{margin:0;font-weight:500;letter-spacing:-.035em;text-wrap:balance}",
    ".mc p{text-wrap:pretty}",
    ".mc h2{font-size:clamp(36px,3.9cqi,58px);line-height:1.03;margin-top:0}",
    ".mc a:focus-visible,.mc button:focus-visible{outline:2px solid var(--olive);outline-offset:3px}",
    '.mc-b{display:inline-flex;align-items:center;justify-content:space-between;gap:12px;height:56px;padding:0 26px;border-radius:3px;font:500 16px/1 "Hanken Grotesk",system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    ".mc-b:active{transform:scale(.97)}",
    ".mc-b i{font-style:normal;transition:transform .22s var(--e)}",
    "@media (hover:hover){.mc-b:hover i{transform:translateX(4px)}}",
    ".mc-u{position:relative;color:inherit;text-decoration:none;font-weight:500;display:inline-flex;align-items:center;gap:10px;padding:10px 0;min-height:44px}",
    '.mc-u::after,.mc-u::before{content:"";position:absolute;left:0;right:0;bottom:6px;height:1px;background:currentColor}',
    ".mc-u::before{opacity:.25}",
    ".mc-u::after{transform-origin:right;transform:scaleX(.0001);transition:transform .45s var(--e)}",
    ".mc-u i{font-style:normal;transition:transform .22s var(--e)}",
    "@media (hover:hover){.mc-u:hover::after{transform-origin:left;transform:none}.mc-u:hover i{transform:translateX(4px)}}",
    ".mc-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}",
    '.mc-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Hanken Grotesk",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    ".mc-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}",
    ".mc-lang button:active{transform:scale(.96)}",

    ".mc-hero{padding-top:28px}",
    ".mc-hrow{display:flex;justify-content:space-between;align-items:center;gap:24px}",
    ".mc-top{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(40px,6cqi,96px);align-items:end;margin-top:28px}",
    ".mc .mc-h1{font-size:clamp(52px,6.4cqi,104px);line-height:.98;letter-spacing:-.048em}",
    ".mc-l{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}",
    ".mc-l>span{display:block}",
    ".mc-l+.mc-l{color:var(--olive)}",
    ".mc-lead{margin:32px 0 0;font-size:18px;line-height:1.6;color:var(--muted);max-width:520px}",
    ".mc-direct{margin-top:40px;border-top:1px solid var(--line)}",
    ".mc-direct p{margin:0;padding:14px 0 6px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}",
    ".mc-direct a{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none;font-size:clamp(20px,1.8cqi,26px);font-weight:500;letter-spacing:-.02em;transition:padding .4s var(--e)}",
    ".mc-direct a span{font-size:14px;font-weight:400;letter-spacing:0;color:var(--muted)}",
    ".mc-direct a i{font-style:normal;font-size:18px;transition:transform .25s var(--e)}",
    "@media (hover:hover){.mc-direct a:hover{padding-left:10px}.mc-direct a:hover i{transform:translate(3px,-3px)}}",
    ".mc-direct small{display:block;padding-top:14px;font-size:15px;color:var(--olive)}",
    ".mc-arch{position:relative;aspect-ratio:4/5;max-height:76vh;width:100%;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2DED3}",
    ".mc-arch img{transform:scale(calc(1.12 - var(--p,0) * .12))}",

    ".mc-form{padding:140px 0 0}",
    ".mc-fhead{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:56px;align-items:end;margin-bottom:48px}",
    ".mc-fhead>p{margin:0;font-size:18px;line-height:1.6;color:var(--muted);max-width:420px}",
    ".mc-fgrid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(32px,4cqi,64px);align-items:start}",
    ".mc-card{background:#F7F5EF;border-radius:6px;padding:40px;display:flex;flex-direction:column;gap:28px;box-shadow:0 1px 0 rgba(28,36,23,.06)}",
    ".mc-group{border:0;margin:0;padding:0;min-width:0}",
    ".mc-group legend,.mc-field label{display:block;padding:0;margin:0 0 10px;font-size:14px;font-weight:500}",
    ".mc-field small{display:block;margin:-6px 0 10px;font-size:13px;color:var(--muted)}",
    ".mc-chips{display:flex;flex-wrap:wrap;gap:8px}",
    '.mc-chip{display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 20px;border-radius:999px;border:0;background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font:500 15px/1 "Hanken Grotesk",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    '.mc-chip::before{content:"";width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor;transition:background-color .2s var(--e)}',
    ".mc-chip[aria-pressed=true]{background:var(--olive);color:var(--stone);box-shadow:none}",
    ".mc-chip[aria-pressed=true]::before{background:currentColor}",
    ".mc-chip:active{transform:scale(.96)}",
    "@media (hover:hover){.mc-chip[aria-pressed=false]:hover{box-shadow:inset 0 0 0 1px rgba(28,36,23,.5)}}",
    ".mc-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}",
    ".mc-field{display:flex;flex-direction:column;min-width:0}",
    '.mc-input{width:100%;height:52px;padding:0 16px;border:0;border-radius:4px;background:var(--stone);box-shadow:inset 0 0 0 1px transparent;color:var(--ink);font:400 16px/1.4 "Hanken Grotesk",system-ui,sans-serif;transition:box-shadow .2s var(--e),background-color .2s var(--e);-webkit-appearance:none;appearance:none}',
    "select.mc-input{padding-right:40px;background-image:linear-gradient(45deg,transparent 50%,var(--ink) 50%),linear-gradient(135deg,var(--ink) 50%,transparent 50%);background-position:calc(100% - 22px) 23px,calc(100% - 16px) 23px;background-size:6px 6px,6px 6px;background-repeat:no-repeat;cursor:pointer}",
    ".mc-input::placeholder{color:rgba(91,97,82,.7)}",
    ".mc-input:focus{outline:none;background-color:#fff;box-shadow:inset 0 0 0 1.5px var(--olive)}",
    "textarea.mc-input{height:120px;padding:14px 16px;resize:vertical}",
    ".mc-side{position:sticky;top:calc(var(--nav) + 24px);display:flex;flex-direction:column;gap:16px}",
    ".mc-msg{background:var(--ink);color:var(--stone);border-radius:6px;padding:28px;display:flex;flex-direction:column;gap:20px}",
    ".mc-msg-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:16px;border-bottom:1px solid rgba(239,237,230,.14)}",
    ".mc-msg-h b{font-weight:500;font-size:18px}",
    ".mc-msg-h span{font-size:14px;color:rgba(239,237,230,.6)}",
    ".mc-bubble{position:relative;align-self:flex-start;max-width:100%;padding:18px 20px;border-radius:4px 16px 16px 16px;background:#2B3524;font-size:16px;line-height:1.6;min-height:120px}",
    ".mc-bubble p{margin:0;min-height:1.6em}",
    ".mc-bubble p[data-empty=true]{color:rgba(239,237,230,.42)}",
    ".mc[data-motion=on] .mc-bubble p{animation:mc-line .5s var(--e) backwards}",
    ".mc-caret{display:inline-block;width:2px;height:1.1em;margin-left:3px;vertical-align:-.15em;background:var(--sage)}",
    ".mc[data-motion=on] .mc-caret{animation:mc-blink 1.1s steps(1) infinite}",
    ".mc-send{background:var(--stone);color:var(--ink);width:100%}",
    "@media (hover:hover){.mc-send:hover{background:#fff}}",
    ".mc-note{margin:0;font-size:13px;line-height:1.5;color:rgba(239,237,230,.6)}",

    ".mc-ways{padding:150px 0 140px}",
    ".mc-wgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:56px}",
    ".mc-way{display:flex;flex-direction:column;gap:18px;color:inherit;text-decoration:none}",
    ".mc-way-fig{aspect-ratio:4/3;border-radius:4px;overflow:hidden;background:#E2DED3}",
    ".mc-way:nth-child(2) .mc-way-fig{border-radius:999px 999px 4px 4px;aspect-ratio:4/4.2}",
    ".mc-way-fig img{transition:transform 1s var(--e)}",
    "@media (hover:hover){.mc-way:hover .mc-way-fig img{transform:scale(1.03)}.mc-way:hover .mc-u::after{transform-origin:left;transform:none}.mc-way:hover .mc-u i{transform:translateX(4px)}}",
    ".mc .mc-way h3{font-size:clamp(22px,2cqi,28px);letter-spacing:-.02em}",
    ".mc-way p{margin:-8px 0 0;font-size:16px;line-height:1.6;color:var(--muted)}",
    ".mc-way:active .mc-way-fig{transform:scale(.99)}",
    ".mc-way-fig{transition:transform .2s var(--e)}",

    "@keyframes mc-rise{from{transform:translateY(105%)}to{transform:none}}",
    "@keyframes mc-fade{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}",
    "@keyframes mc-open{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}",
    "@keyframes mc-line{from{opacity:0;translate:0 6px}to{opacity:1;translate:0 0}}",
    "@keyframes mc-blink{0%,50%{opacity:1}50.01%,100%{opacity:0}}",
    ".mc[data-motion=on] .mc-l>span{animation:mc-rise 1s var(--e) backwards}",
    ".mc[data-motion=on] .mc-l+.mc-l>span{animation-delay:.09s}",
    ".mc[data-motion=on] .mc-hrow,.mc[data-motion=on] .mc-hleft>p,.mc[data-motion=on] .mc-direct{animation:mc-fade .9s var(--e) .3s backwards}",
    ".mc[data-motion=on] .mc-arch{animation:mc-open 1.4s var(--e) .25s backwards}",
    ".mc[data-motion=on] [data-rv]>*{transition:opacity 1s var(--e),translate 1s var(--e)}",
    ".mc[data-motion=on] [data-rv]:not([data-in])>*{opacity:0;translate:0 28px}",
    ".mc[data-motion=on] [data-rv]>*:nth-child(2){transition-delay:.08s}",
    ".mc[data-motion=on] [data-rv]>*:nth-child(3){transition-delay:.16s}",

    "@container (max-width:1000px){",
    ".mc-wrap{padding-left:32px;padding-right:32px}",
    ".mc-top,.mc-fhead,.mc-fgrid{grid-template-columns:minmax(0,1fr);gap:40px}",
    ".mc-arch{max-height:none;width:min(100%,520px);justify-self:center}",
    ".mc-side{position:relative;top:auto}",
    ".mc-form{padding-top:110px}",
    ".mc-ways{padding:110px 0}",
    "}",
    "@container (max-width:600px){",
    ".mc-wrap{padding-left:20px;padding-right:20px}",
    ".mc .mc-h1{font-size:44px;letter-spacing:-.04em}",
    ".mc h2{font-size:34px}",
    ".mc-lead,.mc-fhead>p{font-size:16px}",
    ".mc-card{padding:24px 20px;gap:24px}",
    ".mc-two{grid-template-columns:minmax(0,1fr)}",
    ".mc-msg{padding:22px 18px}",
    ".mc-wgrid{grid-template-columns:minmax(0,1fr);gap:40px}",
    ".mc-form{padding-top:88px}",
    ".mc-ways{padding:88px 0}",
    "}",
    "@media (prefers-reduced-motion:reduce){.mc *{animation:none!important;transition-duration:.01ms!important}}",
].join("\n")

interface Props {
    defaultLang?: Lang
    whatsappUrl?: string
    phoneLabel?: string
    instagram?: string
    realisationsUrl?: string
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — Contact. A project sheet that writes a WhatsApp message live, direct
 * contacts, and three other ways to start (showroom, home measurement, past work). FR / EN.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaContactLuxury(props: Props) {
    const {
        defaultLang = "fr",
        whatsappUrl = "https://wa.me/212662585897",
        phoneLabel = "+212 6 62 58 58 97",
        instagram = "mosa.cucina",
        realisationsUrl = "/mosa-website/realisations",
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLElement>(null)
    const uid = "mc" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(
        defaultLang === "en" ? "en" : "fr"
    )
    const [wanted, setWanted] = React.useState<Line[]>(["cuisine"])
    const [name, setName] = React.useState("")
    const [country, setCountry] = React.useState("maroc")
    const [city, setCity] = React.useState("Agadir")
    const [budget, setBudget] = React.useState("")
    const [words, setWords] = React.useState("")
    const t = T[lang]
    const number =
        (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const wa = (text: string) =>
        "https://wa.me/" + number + "?text=" + encodeURIComponent(text)
    const cityLabel = (c: string) =>
        c === "autre"
            ? t.otherCity
            : lang === "en" && c === "Tanger"
              ? "Tangier"
              : c

    const lines: { k: string; v: string; empty?: boolean }[] = [
        { k: "hi", v: t.hello },
        {
            k: "p",
            v:
                t.kProject +
                (wanted.length
                    ? wanted.map((w) => t.lines[w]).join(", ")
                    : "…"),
            empty: !wanted.length,
        },
        { k: "n", v: t.kName + (name.trim() || "…"), empty: !name.trim() },
        { k: "c", v: t.kCountry + t.countries[country] },
        { k: "v", v: t.kCity + cityLabel(city) },
    ]
    if (budget.trim()) lines.push({ k: "b", v: t.kBudget + budget.trim() })
    if (words.trim()) lines.push({ k: "m", v: words.trim() })
    const message = [lines[0].v, ""]
        .concat(
            lines
                .slice(1)
                .filter((l) => l.k !== "m")
                .map((l) => l.v)
        )
        .concat(words.trim() ? ["", words.trim()] : [])
        .join("\n")

    const toggle = (l: Line) =>
        setWanted((w) =>
            w.includes(l) ? w.filter((x) => x !== l) : w.concat([l])
        )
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
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return
        setMotion("on")
    }, [isCanvas])

    React.useEffect(() => {
        const el = root.current
        if (motion !== "on" || !el) return
        const rv = Array.from(el.querySelectorAll("[data-rv]"))
        const arch = el.querySelector<HTMLElement>(".mc-arch")
        let raf = 0
        const update = () => {
            raf = 0
            if (!arch) return
            const r = arch.getBoundingClientRect()
            const vh = window.innerHeight
            const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
            arch.style.setProperty("--p", p.toFixed(4))
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        update()
        const opts: AddEventListenerOptions = { passive: true, capture: true }
        window.addEventListener("scroll", onScroll, opts)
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
                { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
            )
            rv.forEach((x) => io && io.observe(x))
        } else rv.forEach((x) => x.setAttribute("data-in", ""))
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScroll, opts)
            if (io) io.disconnect()
        }
    }, [motion])

    const wayImg: Record<string, string> = {
        showroom: IMG.showroom,
        measure: IMG.measure,
        work: IMG.work,
    }

    return (
        <section
            ref={root}
            className="mc"
            data-motion={motion}
            lang={lang}
            style={style}
            aria-label={t.aria}
        >
            <style dangerouslySetInnerHTML={{ __html: css }} />

            <header className="mc-hero mc-wrap">
                <div className="mc-hrow">
                    <span aria-hidden="true" />
                    <div
                        className="mc-lang"
                        role="group"
                        aria-label={t.langLabel}
                    >
                        <button
                            type="button"
                            lang="fr"
                            aria-pressed={lang === "fr"}
                            onClick={() => chooseLang("fr")}
                        >
                            FR
                        </button>
                        <button
                            type="button"
                            lang="en"
                            aria-pressed={lang === "en"}
                            onClick={() => chooseLang("en")}
                        >
                            EN
                        </button>
                    </div>
                </div>
                <div className="mc-top">
                    <div className="mc-hleft">
                        <h1 className="mc-h1">
                            <span className="mc-l">
                                <span>{t.h1a}</span>
                            </span>{" "}
                            <span className="mc-l">
                                <span>{t.h1b}</span>
                            </span>
                        </h1>
                        <p className="mc-lead">{t.lead}</p>
                        <div className="mc-direct">
                            <p>{t.direct}</p>
                            <a
                                href={wa(
                                    lang === "fr"
                                        ? "Bonjour Mosa Cucina, je souhaite parler d’un projet."
                                        : "Hello Mosa Cucina, I’d like to talk about a project."
                                )}
                                target="_blank"
                                rel="noopener"
                            >
                                <span
                                    style={{
                                        fontSize: "inherit",
                                        fontWeight: 500,
                                        color: "inherit",
                                        letterSpacing: "-.02em",
                                    }}
                                >
                                    WhatsApp
                                </span>
                                <span>{phoneLabel}</span>
                                <i aria-hidden="true">↗</i>
                            </a>
                            <a
                                href={"https://instagram.com/" + instagram}
                                target="_blank"
                                rel="noopener"
                            >
                                <span
                                    style={{
                                        fontSize: "inherit",
                                        fontWeight: 500,
                                        color: "inherit",
                                        letterSpacing: "-.02em",
                                    }}
                                >
                                    Instagram
                                </span>
                                <span>@{instagram}</span>
                                <i aria-hidden="true">↗</i>
                            </a>
                            <small>{t.langs}</small>
                        </div>
                    </div>
                    <div className="mc-arch">
                        <img
                            src={IMG.hero}
                            alt={t.heroAlt}
                            loading="eager"
                            decoding="async"
                        />
                    </div>
                </div>
            </header>

            <section className="mc-form" aria-labelledby={uid + "-f"}>
                <div className="mc-wrap">
                    <div className="mc-fhead" data-rv="">
                        <div>
                            <h2 id={uid + "-f"}>{t.fTitle}</h2>
                        </div>
                        <p>{t.fLead}</p>
                    </div>
                    <div className="mc-fgrid">
                        <form
                            className="mc-card"
                            onSubmit={(e) => {
                                e.preventDefault()
                                window.open(wa(message), "_blank", "noopener")
                            }}
                        >
                            <fieldset className="mc-group">
                                <legend>{t.lProject}</legend>
                                <div className="mc-chips">
                                    {LINES.map((l) => (
                                        <button
                                            key={l}
                                            type="button"
                                            className="mc-chip"
                                            aria-pressed={wanted.includes(l)}
                                            onClick={() => toggle(l)}
                                        >
                                            {t.lines[l]}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <div className="mc-field">
                                <label htmlFor={uid + "-name"}>{t.lName}</label>
                                <input
                                    id={uid + "-name"}
                                    className="mc-input"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    autoComplete="name"
                                />
                            </div>
                            <div className="mc-two">
                                <div className="mc-field">
                                    <label htmlFor={uid + "-country"}>
                                        {t.lCountry}
                                    </label>
                                    <select
                                        id={uid + "-country"}
                                        className="mc-input"
                                        value={country}
                                        onChange={(e) =>
                                            setCountry(e.target.value)
                                        }
                                    >
                                        {COUNTRIES.map((c) => (
                                            <option key={c} value={c}>
                                                {t.countries[c]}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="mc-field">
                                    <label htmlFor={uid + "-city"}>
                                        {t.lCity}
                                    </label>
                                    <select
                                        id={uid + "-city"}
                                        className="mc-input"
                                        value={city}
                                        onChange={(e) =>
                                            setCity(e.target.value)
                                        }
                                    >
                                        {CITIES.map((c) => (
                                            <option key={c} value={c}>
                                                {cityLabel(c)}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="mc-field">
                                <label htmlFor={uid + "-budget"}>
                                    {t.lBudget}
                                </label>
                                <small>{t.hBudget}</small>
                                <input
                                    id={uid + "-budget"}
                                    className="mc-input"
                                    value={budget}
                                    onChange={(e) => setBudget(e.target.value)}
                                    inputMode="text"
                                />
                            </div>
                            <div className="mc-field">
                                <label htmlFor={uid + "-words"}>{t.lMsg}</label>
                                <small>{t.hMsg}</small>
                                <textarea
                                    id={uid + "-words"}
                                    className="mc-input"
                                    value={words}
                                    onChange={(e) => setWords(e.target.value)}
                                    placeholder={t.phMsg}
                                />
                            </div>
                        </form>
                        <div className="mc-side">
                            <div className="mc-msg">
                                <div className="mc-msg-h">
                                    <b>{t.preview}</b>
                                    <span>
                                        {t.to} {phoneLabel}
                                    </span>
                                </div>
                                <div className="mc-bubble" aria-live="polite">
                                    {lines.map((l, i) => (
                                        <p
                                            key={l.k + l.v}
                                            data-empty={
                                                l.empty ? "true" : "false"
                                            }
                                            style={
                                                l.k === "p" || l.k === "m"
                                                    ? { marginTop: "0.8em" }
                                                    : undefined
                                            }
                                        >
                                            {l.v}
                                            {i === lines.length - 1 && (
                                                <span
                                                    className="mc-caret"
                                                    aria-hidden="true"
                                                />
                                            )}
                                        </p>
                                    ))}
                                </div>
                                <a
                                    className="mc-b mc-send"
                                    href={wa(message)}
                                    target="_blank"
                                    rel="noopener"
                                >
                                    {t.send} <i aria-hidden="true">→</i>
                                </a>
                                <p className="mc-note">{t.note}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mc-ways" aria-labelledby={uid + "-o"}>
                <div className="mc-wrap">
                    <div data-rv="">
                        <h2 id={uid + "-o"}>{t.oTitle}</h2>
                    </div>
                    <div className="mc-wgrid" data-rv="">
                        {t.ways.map((w) => (
                            <a
                                key={w.k}
                                className="mc-way"
                                href={w.msg ? wa(w.msg) : realisationsUrl}
                                target={w.msg ? "_blank" : undefined}
                                rel={w.msg ? "noopener" : undefined}
                            >
                                <div className="mc-way-fig">
                                    <img
                                        src={wayImg[w.k]}
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <h3>{w.title}</h3>
                                <p>{w.text}</p>
                                <span className="mc-u">
                                    {w.cta} <i aria-hidden="true">→</i>
                                </span>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </section>
    )
}

addPropertyControls(MosaContactLuxury, {
    defaultLang: {
        type: ControlType.Enum,
        title: "Langue",
        options: ["fr", "en"],
        optionTitles: ["Français", "English"],
        defaultValue: "fr",
        displaySegmentedControl: true,
    },
    whatsappUrl: {
        type: ControlType.String,
        title: "WhatsApp",
        defaultValue: "https://wa.me/212662585897",
    },
    phoneLabel: {
        type: ControlType.String,
        title: "Téléphone affiché",
        defaultValue: "+212 6 62 58 58 97",
    },
    instagram: {
        type: ControlType.String,
        title: "Instagram",
        defaultValue: "mosa.cucina",
    },
    realisationsUrl: {
        type: ControlType.String,
        title: "Réalisations",
        defaultValue: "/mosa-website/realisations",
    },
})
