import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"

const U = (id: string, w = 1400) =>
    "https://images.unsplash.com/photo-" +
    id +
    "?auto=format&fit=crop&q=80&w=" +
    w

const URLS = {
    home: "/mosa-website/home",
    services: "/mosa-website/services",
    realisations: "/mosa-website/realisations",
    about: "/mosa-website/a-propos",
    contact: "/mosa-website/contact",
    studio: "/mosa-website/configurateur",
}

const WORKS: { img: string; fr: string[]; en: string[] }[] = [
    {
        img: U("1609347744403-2306e8a9ae27", 1200),
        fr: ["Cuisine Dar Bouazza", "Cuisine · Casablanca"],
        en: ["Dar Bouazza kitchen", "Kitchen · Casablanca"],
    },
    {
        img: U("1751806524616-47dd4fabd68d", 1200),
        fr: ["Dressing Villa Anfa", "Dressing · Casablanca"],
        en: ["Villa Anfa wardrobe", "Wardrobe · Casablanca"],
    },
    {
        img: U("1701422052139-e72ee5e67249", 1200),
        fr: ["Mobilier Riad Marrakech", "Mobilier · Marrakech"],
        en: ["Marrakech riad furniture", "Furniture · Marrakech"],
    },
    {
        img: U("1765766601532-90e9b96320c8", 1200),
        fr: ["Cuisine Anfa", "Cuisine · Casablanca"],
        en: ["Anfa kitchen", "Kitchen · Casablanca"],
    },
]



const T = {
    fr: {
        aria: "Services Mosa Cucina",
        langLabel: "Langue",
        boot: "Mosa Cucina · Casablanca",
        bootFoot: "Atelier de cuisine et mobilier sur mesure",
        menu: "Menu",
        close: "Fermer",
        nav: ["Services", "Réalisations", "À propos", "Contact"],
        heroMeta: "Design & fabrication\nCasablanca, Maroc",
        h1: ["Cuisines,", "dressings et", "mobilier sur mesure."],
        lead: "Trois métiers, un seul atelier. Chaque cuisine, chaque dressing et chaque meuble est dessiné avec vous, puis fabriqué et posé par la même équipe.",
        start: "Démarrer un projet",
        seeWork: "Voir les réalisations",
        scroll: "Faites défiler",
        labels: ["01 · Îlot en marbre", "02 · Façades en noyer", "03 · Lumière en laiton"],
        roomCap: "Une cuisine dessinée comme une pièce de la maison.",
        footBig: "Sous chaque finition, un geste.",
        sEye: "01 / Nos métiers",
        sTitle: "Ce que comprend chaque métier.",
        sLead: "Du premier relevé à la pose, les mêmes mains vous suivent. Pas de sous-traitance opaque, pas de surprise sur la finition.",
        pEye: "02 / Méthode",
        pTitle: "Quatre semaines, un seul interlocuteur.",
        pLead: "Le même atelier vous suit du premier relevé à la réception. Rien ne change de main, rien ne se perd en route.",
        acts: [
            ["01", "L’espace", "On écoute la pièce.", "Cotes, lumière, circulation : le projet part de chez vous, pas d’un catalogue."],
            ["02", "Le dessin", "On met la matière sur la table.", "Vous touchez les chants, les poignées, les pierres. On arrête la finition ensemble."],
            ["03", "La pose", "On assemble, on règle, on nettoie.", "Chaque caisson est monté à blanc à l’atelier, puis posé et réglé chez vous."],
        ],
        matEye: "03 / Matières",
        matTitle: "Ce que la main reconnaît.",
        matLead: "Les matières que vous touchez au showroom avant de choisir. Pas d’échantillon plastique, pas de rendu approximatif.",
        matCap: "L’atelier, Casablanca",
        matBand: ["Noyer", "Marbre", "Laiton brossé", "Verre fumé", "Coulisses Blum", "Fait main au Maroc"],
        faqEye: "04 / Questions fréquentes",
        faqTitle: "Vos questions, nos réponses.",
        faq: [
            ["Combien coûte un projet sur mesure ?", "Après le premier relevé, vous recevez un devis ferme, poste par poste : meubles, plans de travail, mécanismes et pose. Aucun supplément surprise en cours de chantier."],
            ["Combien de temps faut-il ?", "Comptez 6 à 8 semaines entre le devis signé et la pose, selon la pièce et les finitions choisies. Le planning vous est donné dès la validation du plan."],
            ["Que couvre la garantie ?", "10 ans sur la structure et les mécanismes, coulisses Blum comprises. Si quelque chose bouge, nous revenons régler."],
            ["Dans quelles villes intervenez-vous ?", "Casablanca, Marrakech, Rabat et Tanger pour la prise de mesures et la pose. Le showroom est à Casablanca."],
            ["Puis-je voir les matières avant de choisir ?", "Oui — c’est même le principe. Noyer, marbre, laiton brossé et verre fumé se touchent au showroom avant que la finition soit arrêtée."],
            ["Travaillez-vous avec mon architecte ?", "Régulièrement. Nous dessinons d’après ses plans ou avec lui en direct, et nous calons chaque implantation sur vos murs et vos angles."],
        ],
        cEye: "Votre projet",
        cTitle: "Tout commence par une conversation.",
        cLead: "Une pièce, une maison, un plan d’architecte. Dites-nous où vous en êtes : nous revenons vers vous avec les bonnes questions.",
        cStart: "Démarrer un projet",
        cWa: "Écrire sur WhatsApp",
        cLabels: ["Écrire", "Appeler", "Suivre"],
        cFoot: ["Mosa Cucina — Atelier de cuisine et mobilier sur mesure", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Retour en haut",
    },
    en: {
        aria: "Mosa Cucina services",
        langLabel: "Language",
        boot: "Mosa Cucina · Casablanca",
        bootFoot: "Kitchen and bespoke furniture atelier",
        menu: "Menu",
        close: "Close",
        nav: ["Services", "Work", "About", "Contact"],
        heroMeta: "Design & build\nCasablanca, Morocco",
        h1: ["Kitchens,", "wardrobes and", "bespoke furniture."],
        lead: "Three crafts, one workshop. Every kitchen, wardrobe and piece of furniture is drawn with you, then built and installed by the same team.",
        start: "Start a project",
        seeWork: "See the work",
        scroll: "Scroll",
        labels: ["01 · Marble island", "02 · Walnut fronts", "03 · Brass light"],
        roomCap: "A kitchen composed like a room of the house.",
        footBig: "Under every finish, a gesture.",
        sEye: "01 / Our crafts",
        sTitle: "What each craft includes.",
        sLead: "From the first measurement to the install, the same hands follow you. No opaque subcontracting, no surprise on the finish.",
        pEye: "02 / Method",
        pTitle: "One workshop, from sketch to key.",
        pLead: "The same workshop follows you from the first measurement to the handover. Nothing changes hands, nothing gets lost on the way.",
        acts: [
            ["01", "Space", "We listen to the room.", "Measurements, light, circulation: the project starts in your home, not in a catalogue."],
            ["02", "Drawing", "We put the material on the table.", "You touch the edges, the handles, the stone. We settle the finish together."],
            ["03", "Install", "We assemble, adjust, clean.", "Every unit is dry-assembled in the workshop, then installed and adjusted in your home."],
        ],
        matEye: "03 / Materials",
        matTitle: "What the hand recognises.",
        matLead: "The materials you touch in the showroom before deciding. No plastic samples, no rough renders.",
        matCap: "The workshop, Casablanca",
        matBand: ["Walnut", "Marble", "Brushed brass", "Smoked glass", "Blum runners", "Handmade in Morocco"],
        faqEye: "04 / Questions",
        faqTitle: "Your questions, our answers.",
        faq: [
            ["How much does a bespoke project cost?", "After the first measurement, you receive a fixed quote, line by line: furniture, worktops, hardware and installation. No surprise extras midway."],
            ["How long does it take?", "Allow 6 to 8 weeks between the signed quote and installation, depending on the room and finishes. The schedule is set once the plan is approved."],
            ["What does the warranty cover?", "10 years on the structure and the hardware, Blum runners included. If anything moves, we come back to adjust it."],
            ["Which cities do you work in?", "Casablanca, Marrakech, Rabat and Tangier for measurements and installation. The showroom is in Casablanca."],
            ["Can I see the materials before deciding?", "Yes — that is the point. Walnut, marble, brushed brass and smoked glass are touched in the showroom before the finish is settled."],
            ["Do you work with my architect?", "Regularly. We draw from their plans or directly with them, and set every layout on your walls and angles."],
        ],
        cEye: "Your project",
        cTitle: "It all starts with a conversation.",
        cLead: "A room, a house, an architect’s plan. Tell us where you are: we come back with the right questions.",
        cStart: "Start a project",
        cWa: "Message on WhatsApp",
        cLabels: ["Write", "Call", "Follow"],
        cFoot: ["Mosa Cucina — Kitchen and bespoke furniture atelier", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Back to top",
    },
}

const CSS = "\n.mc{--stone:#EFEDE6;--mist:#E6E2D6;--olive:#4B5B30;--ink:#1C2417;--muted:#5B6152;--sage:#B9C49A;--pale:#D9DFC6;--line:rgba(28,36,23,.14);--e:cubic-bezier(.23,1,.32,1);--nav:68px;--pad:max(24px,calc((100% - 1400px)/2));position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:\"Hanken Grotesk\",system-ui,sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}\n.mc *{box-sizing:border-box}\n.mc img{display:block;width:100%;height:100%;object-fit:cover}\n.mc a:not(.mc-b){color:inherit}\n.mc p{margin:0;text-wrap:pretty}\n.mc h1,.mc h2,.mc h3{margin:0;font-weight:500;letter-spacing:-.04em;text-wrap:balance}\n.mc-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:var(--pad);padding-right:var(--pad)}\n.mc-kicker{margin:0;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:10px}\n.mc-kicker::before{content:\"\";width:22px;height:1px;background:currentColor}\n.mc-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 20px;border-radius:999px;border:0;background:var(--ink);color:var(--stone);font:500 14px/1 \"Hanken Grotesk\",system-ui,sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap;transition:background-color .25s var(--e),color .25s var(--e),transform .12s var(--e),box-shadow .25s var(--e)}\n.mc-b:active{transform:scale(.97)}\n.mc-b i{font-style:normal;transition:transform .25s var(--e)}\n.mc-b--ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(28,36,23,.28)}\n@media (hover:hover){.mc-b:hover{background:var(--olive)}.mc-b--ghost:hover{background:rgba(28,36,23,.05);color:var(--ink)}.mc-b:hover i{transform:translateX(3px)}}\n.mc a:focus-visible,.mc button:focus-visible{outline:2px solid var(--olive);outline-offset:3px}\n\n/* nav */\n.mc-nav{position:sticky;top:0;z-index:60;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;height:var(--nav);padding:0 var(--pad);background:rgba(239,237,230,.82);-webkit-backdrop-filter:blur(18px) saturate(150%);backdrop-filter:blur(18px) saturate(150%);border-bottom:1px solid rgba(28,36,23,.08)}\n.mc-brand{font-size:19px;font-weight:600;letter-spacing:-.03em;text-decoration:none;display:inline-flex;gap:4px;align-items:baseline;justify-self:start}\n.mc-brand span{font-weight:400;color:var(--muted)}\n.mc-nav-links{display:flex;align-items:center;gap:26px}\n.mc-nav-links a{font-size:13px;text-decoration:none;color:var(--muted);transition:color .2s var(--e)}\n.mc-nav-links a:hover{color:var(--ink)}\n.mc-nav-act{display:flex;align-items:center;gap:8px;justify-self:end}\n.mc-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}\n.mc-lang button{min-width:38px;height:30px;padding:0 9px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 11px/1 \"Hanken Grotesk\",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e)}\n.mc-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}\n.mc-menu-btn{display:inline-flex;align-items:center;gap:9px;height:38px;padding:0 14px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--ink);font:500 11px/1 \"Hanken Grotesk\",system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}\n.mc-menu-btn i{display:block;width:16px;height:1px;background:currentColor;box-shadow:0 4px 0 currentColor;transition:transform .3s var(--e)}\n.mc-menu-btn:hover i{transform:translateY(-1px)}\n\n/* boot */\n.mc-boot{position:fixed;inset:0;z-index:300;background:var(--stone);display:grid;grid-template-rows:1fr auto;padding:22px var(--pad) 22px;clip-path:inset(0 0 0 0);transition:clip-path 1s var(--e)}\n.mc-boot[data-out=true]{clip-path:inset(0 0 100% 0)}\n.mc-boot::before{content:\"\";position:absolute;inset:0;background-image:linear-gradient(90deg,rgba(28,36,23,.055) 1px,transparent 1px),linear-gradient(0deg,rgba(28,36,23,.055) 1px,transparent 1px);background-size:80px 80px;pointer-events:none}\n.mc-boot-top{position:relative;display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--olive)}\n.mc-boot-mid{position:relative;display:grid;place-items:center;align-self:center}\n.mc-orbit{position:relative;width:min(46vw,300px);aspect-ratio:1;border:1px solid rgba(28,36,23,.16);border-radius:50%}\n.mc-orbit::before,.mc-orbit::after{content:\"\";position:absolute;border-radius:50%;border:1px solid rgba(28,36,23,.1)}\n.mc-orbit::before{inset:14%}\n.mc-orbit::after{inset:32%}\n.mc-orbit b{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;background:var(--olive);translate:-50% -50%}\n.mc-orbit i{position:absolute;left:50%;top:50%;width:50%;height:1px;background:linear-gradient(90deg,rgba(28,36,23,.35),transparent);transform-origin:left;animation:mc-orbit-spin 5s linear infinite}\n.mc-boot-foot{position:relative;display:flex;justify-content:space-between;align-items:flex-end}\n.mc-boot-foot small{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}\n.mc-count{font-size:clamp(56px,9cqi,120px);line-height:.8;font-weight:300;letter-spacing:-.06em;font-variant-numeric:tabular-nums;display:flex;align-items:baseline;gap:6px}\n.mc-count span{font-size:14px;letter-spacing:.06em;font-weight:500;color:var(--muted)}\n.mc-boot-bar{position:absolute;left:var(--pad);right:var(--pad);bottom:0;height:1px;background:rgba(28,36,23,.14)}\n.mc-boot-bar i{position:absolute;inset:0;background:var(--olive);transform-origin:left;transform:scaleX(var(--n,0))}\n\n/* menu */\n.mc-menu{position:fixed;inset:0;z-index:250;background:var(--ink);color:var(--stone);padding:22px var(--pad) 30px;display:grid;grid-template-rows:auto 1fr auto;clip-path:inset(0 0 100% 0);transition:clip-path .9s var(--e),visibility 0s linear .9s;pointer-events:none;visibility:hidden}\n.mc-menu[data-open=true]{clip-path:inset(0 0 0 0);pointer-events:auto;visibility:visible;transition:clip-path .9s var(--e),visibility 0s}\n.mc-menu-top{display:flex;justify-content:space-between;align-items:center}\n.mc-menu-close{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(239,237,230,.25);background:transparent;color:var(--stone);height:38px;padding:0 14px;border-radius:999px;font:500 11px/1 \"Hanken Grotesk\",system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}\n.mc-menu-body{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:48px;align-items:end;padding:6vh 0}\n.mc-mlinks{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}\n.mc-mlinks li{overflow:hidden;border-bottom:1px solid rgba(239,237,230,.14)}\n.mc-mlinks a{display:flex;align-items:baseline;justify-content:flex-start;gap:20px;padding:10px 0;text-decoration:none;font-size:clamp(34px,6cqi,86px);line-height:1.02;letter-spacing:-.05em}\n.mc-mlinks a span{font-size:11px;letter-spacing:.14em;color:var(--sage)}\n.mc-mlinks a i{font-style:normal;font-size:.5em;color:var(--sage);margin-left:auto;transition:transform .3s var(--e)}\n.mc-mlinks a:hover i{transform:translate(6px,-6px)}\n.mc-menu[data-open=true] .mc-mlinks li{animation:mc-menu-in .8s var(--e) backwards}\n.mc-menu[data-open=true] .mc-mlinks li:nth-child(2){animation-delay:.06s}\n.mc-menu[data-open=true] .mc-mlinks li:nth-child(3){animation-delay:.12s}\n.mc-menu[data-open=true] .mc-mlinks li:nth-child(4){animation-delay:.18s}\n.mc-maside{display:flex;flex-direction:column;gap:20px;padding-bottom:10px;font-size:14px;line-height:1.6;color:rgba(239,237,230,.7)}\n.mc-maside div{display:flex;flex-direction:column;gap:4px;align-items:flex-start}\n.mc-maside b{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--sage);font-weight:500}\n.mc-maside a{text-decoration:none;color:var(--stone)}\n.mc-menu-foot{display:flex;justify-content:space-between;gap:20px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(239,237,230,.45)}\n\n/* cursor + curtain + progress */\n.mc-cursor{position:fixed;left:0;top:0;z-index:400;pointer-events:none;mix-blend-mode:difference}.mc[data-motion=on],.mc[data-motion=on] *{cursor:none}\n.mc-cursor b{position:fixed;left:0;top:0;width:7px;height:7px;border-radius:50%;background:#fff;translate:-50% -50%;transition:scale .25s var(--e)}\n.mc-cursor i{position:fixed;left:0;top:0;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.6);translate:-50% -50%;transition:scale .3s var(--e),opacity .3s var(--e)}\n.mc-cursor[data-active=true] b{scale:2.4}\n.mc-cursor[data-active=true] i{scale:1.7;opacity:.6}\n@media (pointer:coarse){.mc-cursor{display:none}}\n.mc-curtain{position:fixed;inset:0;z-index:350;background:var(--ink);clip-path:inset(100% 0 0 0);transition:clip-path .7s var(--e);pointer-events:none}\n.mc-curtain[data-on=true]{clip-path:inset(0 0 0 0)}\n.mc-progress{position:fixed;right:0;top:0;bottom:0;width:2px;z-index:55;background:transparent;pointer-events:none}\n.mc-progress i{display:block;width:100%;height:100%;background:var(--olive);transform-origin:top;transform:scaleY(var(--pg,0))}\n\n/* hero */\n.mc-hero{position:relative;background:var(--stone)}\n.mc-hero-stage{position:relative;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;gap:clamp(8px,1.4vh,18px);height:calc(100svh - var(--nav) + 72px);min-height:632px;padding:16px var(--pad) 18px;overflow:clip}\n.mc-hero-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,320px);gap:32px;align-items:start}\n.mc-meta{font-size:10px;line-height:1.6;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);white-space:pre-line}\n.mc-hero-side{display:flex;flex-direction:column;align-items:flex-end;gap:14px;text-align:right}\n.mc-hero-side p{font-size:13.5px;line-height:1.55;color:var(--muted);max-width:34ch}\n.mc-acts{display:flex;gap:8px;flex-wrap:wrap}\n.mc-h1{font-size:clamp(44px,7.2cqi,116px);line-height:.9;letter-spacing:-.055em;font-weight:500}\n.mc-h1 .mc-l{display:block;overflow:hidden;padding-bottom:.06em;margin-bottom:-.06em}\n.mc-h1 .mc-l>span{display:block}\n.mc-h1 .mc-l:nth-child(2){padding-left:8cqi}\n.mc-h1 .mc-l:nth-child(3){text-align:right}\n.mc-room{position:relative;min-height:0;margin:0 calc(var(--pad) * -1)}\n.mc-room canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\n.mc-room::before{content:\"\";position:absolute;left:50%;top:52%;width:56%;aspect-ratio:1.85;translate:-50% -50%;background:radial-gradient(closest-side,rgba(255,250,238,.55),rgba(255,250,238,0));pointer-events:none}\n.mc-labels{position:absolute;inset:0;pointer-events:none;display:none}\n.mc-label{position:absolute;display:flex;align-items:center;gap:8px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--olive);white-space:nowrap;opacity:.9;transition:opacity .5s var(--e)}\n.mc-label i{display:block;width:22px;height:1px;background:currentColor;position:relative}\n.mc-label i::before{content:\"\";position:absolute;left:0;top:-2px;width:5px;height:5px;border-radius:50%;background:currentColor}\n.mc-label--1{left:72%;top:58%}\n.mc-label--2{left:3%;top:40%}\n.mc-label--3{left:74%;top:20%}\n.mc-room-cap{position:absolute;left:var(--pad);bottom:6px;font-size:11px;letter-spacing:.02em;color:var(--muted);max-width:26ch}\n.mc-hero-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;border-top:1px solid var(--line);padding-top:12px}\n.mc-big{font-size:clamp(30px,4.8cqi,70px);line-height:.92;letter-spacing:-.055em;font-weight:500}\n.mc-scroll{display:inline-flex;align-items:center;gap:8px;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--olive);white-space:nowrap;padding-bottom:4px}\n.mc-scroll i{font-style:normal;animation:mc-bob 2.4s var(--e) infinite}\n.mc[data-motion=on] .mc-hero{height:calc(100svh + 55svh)}\n.mc[data-motion=on] .mc-hero-stage{position:sticky;top:var(--nav);height:calc(100svh - var(--nav))}\n.mc[data-motion=on] .mc-h1{opacity:calc(1 - var(--q,0) * 1.15);translate:0 calc(var(--q,0) * -4vh)}\n.mc[data-motion=on] .mc-hero-top,.mc[data-motion=on] .mc-hero-foot{opacity:calc(1 - var(--q,0) * 1.8)}\n.mc[data-motion=on] .mc-room canvas{scale:calc(1 + var(--q,0) * .12)}\n.mc[data-motion=on] .mc-label{opacity:calc(.9 - var(--q,0) * 2.6)}\n.mc[data-motion=on] .mc-scroll{animation:mc-fade-out .8s var(--e) calc(var(--q,0) * .4s) forwards}\n\n/* statement */\n.mc-stat{padding:132px 0 120px;background:var(--stone)}\n.mc-stat-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,10fr);gap:28px 40px;align-items:start}\n.mc-stat-grid>.mc-kicker{grid-column:1/-1}\n.mc-stat-title{grid-column:1/8;font-size:clamp(40px,5.4cqi,86px);line-height:1.01;letter-spacing:-.05em}\n.mc-stat-title span{display:inline-block;opacity:0;translate:0 22px;transition:opacity .9s var(--e),translate .9s var(--e)}\n.mc-stat[data-in] .mc-stat-title span{opacity:1;translate:0 0}\n.mc-stat-lead{grid-column:8/13;font-size:16px;line-height:1.65;color:var(--muted);max-width:44ch;padding-top:10px}\n.mc-pr{grid-column:1/-1;list-style:none;margin:34px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--line)}\n.mc-pr li{display:flex;flex-direction:column;gap:9px;padding:22px 26px 6px 0;border-right:1px solid var(--line);transition:padding .4s var(--e)}\n.mc-pr li:last-child{border-right:0}\n.mc-pr li:not(:first-child){padding-left:26px}\n@media (hover:hover){.mc-pr li:hover{padding-top:28px}}\n.mc-pr span{font-size:10px;letter-spacing:.14em;color:var(--olive);font-variant-numeric:tabular-nums}\n.mc-pr b{font-size:17px;font-weight:500;letter-spacing:-.02em}\n.mc-pr p{font-size:13.5px;line-height:1.55;color:var(--muted);max-width:32ch}\n\n/* works */\n.mc-works{position:relative;background:var(--mist);overflow:clip}\n.mc-works-stage{position:relative;padding:74px 0 40px;display:flex;flex-direction:column;gap:34px}\n.mc-works-head{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px 60px;align-items:end}\n.mc-works-head .mc-kicker{grid-column:1/-1}\n.mc-works-head h2{font-size:clamp(34px,4.4cqi,66px);line-height:1.03;letter-spacing:-.045em}\n.mc-works-head p{font-size:15px;line-height:1.6;color:var(--muted);max-width:38ch}\n.mc-works-track{--card:clamp(280px,min(36cqi,45svh),500px);display:flex;align-items:flex-start;gap:22px;padding:0 var(--pad);will-change:transform}\n.mc-work{flex:0 0 var(--card,clamp(280px,36cqi,500px));text-decoration:none;display:flex;flex-direction:column;gap:12px}\n.mc-work-fig{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;background:#D8D3C6;border-radius:2px}\n.mc-work-fig img{scale:1.01;filter:saturate(.9);transition:scale 1.2s var(--e),filter .8s var(--e)}\n.mc-work-fig b{position:absolute;left:14px;top:12px;font-size:10px;letter-spacing:.14em;color:var(--stone);mix-blend-mode:difference}\n.mc-work:hover .mc-work-fig img{scale:1.07;filter:saturate(1.02)}\n.mc-work-meta{display:flex;justify-content:space-between;align-items:baseline;gap:14px;border-top:1px solid var(--line);padding-top:10px}\n.mc-work-meta b{font-size:15px;font-weight:500;letter-spacing:-.02em}\n.mc-work-meta small{font-size:11px;letter-spacing:.04em;color:var(--muted);white-space:nowrap}\n.mc-works-all{flex:0 0 clamp(180px,20cqi,260px);align-self:center;display:inline-flex;flex-direction:column;gap:10px;text-decoration:none;font-size:13px;color:var(--olive);padding:24px 0}\n.mc-works-all b{display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 0;font-weight:500;font-size:15px}\n.mc-works-all i{font-style:normal;transition:transform .3s var(--e)}\n.mc-works-all:hover i{transform:translate(3px,-3px)}\n.mc-works-bar{height:1px;margin:0 var(--pad);background:var(--line);position:relative}\n.mc-works-bar i{position:absolute;inset:0;background:var(--olive);transform-origin:left;transform:scaleX(var(--p,0))}\n.mc[data-motion=on] .mc-works[data-pin=true] .mc-works-stage{position:sticky;top:var(--nav);height:calc(100svh - var(--nav));justify-content:center;gap:22px;padding:14px 0}\n.mc[data-motion=on] .mc-works[data-pin=true] .mc-works-track{transform:translate3d(calc(var(--p,0) * var(--dist,0px) * -1),0,0)}\n.mc[data-motion=on] .mc-works[data-pin=true] .mc-works-bar{position:absolute;left:0;right:0;bottom:26px;margin:0 var(--pad)}\n\n/* process */\n.mc-proc{position:relative;background:var(--ink);color:var(--stone);overflow:clip}\n.mc-proc-stage{position:relative;height:100svh;min-height:620px;overflow:clip}\n.mc-proc-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\n.mc-proc-in{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:34px var(--pad) 30px;pointer-events:none}\n@container (min-width:801px){.mc-proc-in{background:linear-gradient(90deg,rgba(28,36,23,.92) 0%,rgba(28,36,23,.62) 26%,rgba(28,36,23,0) 50%)}}\n.mc-proc-copy{max-width:360px;display:flex;flex-direction:column;gap:14px}\n.mc-proc .mc-kicker{color:var(--sage)}\n.mc-proc h2{font-size:clamp(32px,3.5cqi,52px);line-height:1.04;letter-spacing:-.045em}\n.mc-proc-copy>p:not(.mc-kicker){font-size:14px;line-height:1.6;color:rgba(239,237,230,.62);max-width:34ch}\n.mc-steps{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;border-top:1px solid rgba(239,237,230,.16);pointer-events:auto}\n.mc-steps li{display:grid;grid-template-columns:26px 1fr;gap:2px 12px;padding:12px 0;border-bottom:1px solid rgba(239,237,230,.16);opacity:.5;transition:opacity .5s var(--e),padding .4s var(--e)}\n.mc-steps li[data-on=true]{opacity:1}\n.mc-steps li>span{font-size:9.5px;letter-spacing:.1em;color:var(--sage);padding-top:4px;font-variant-numeric:tabular-nums}\n.mc-steps li b{font-size:14px;font-weight:500;letter-spacing:-.01em}\n.mc-steps li p{grid-column:2;font-size:12px;line-height:1.5;color:rgba(239,237,230,.55)}\n.mc-proc-meta{margin-left:auto;width:min(260px,40%);display:flex;flex-direction:column;gap:10px;align-items:flex-end;font-size:10px;letter-spacing:.14em;color:rgba(239,237,230,.5)}\n.mc-proc-bar{width:100%;height:1px;background:rgba(239,237,230,.18);position:relative}\n.mc-proc-bar i{position:absolute;inset:0;background:var(--sage);transform-origin:left;transform:scaleX(var(--p,0))}\n.mc[data-motion=on] .mc-proc{height:250svh}\n.mc[data-motion=on] .mc-proc-stage{position:sticky;top:var(--nav);height:calc(100svh - var(--nav));min-height:0}\n.mc-proc-glow{position:absolute;inset:0;background:radial-gradient(60% 55% at 62% 48%,rgba(185,196,154,.14),transparent 70%);pointer-events:none}\n\n/* materials */\n.mc-mat{background:var(--stone);padding:0 0 110px}\n.mc-band{overflow:hidden;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:11px 0;margin-bottom:96px}\n.mc-band-track{display:flex;width:max-content;animation:mc-band 42s linear infinite}\n.mc-band-track:hover{animation-play-state:paused}\n.mc-band-set{display:flex}\n.mc-band-set span{display:inline-flex;align-items:center;gap:34px;padding-right:34px;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--olive);white-space:nowrap}\n.mc-band-set span::after{content:\"◆\";font-size:5px;color:var(--sage)}\n.mc-mat-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(40px,6cqi,100px);align-items:center}\n.mc-mat-copy{display:flex;flex-direction:column;gap:18px;max-width:440px}\n.mc-mat-copy h2{font-size:clamp(34px,4.2cqi,62px);line-height:1.02;letter-spacing:-.05em}\n.mc-mat-copy>p:not(.mc-kicker){font-size:15px;line-height:1.65;color:var(--muted)}\n.mc-mat-fig{position:relative;margin:0;aspect-ratio:4/3;overflow:hidden;background:#D8D3C6;border-radius:2px}\n.mc-mat-fig img{scale:1.06;filter:saturate(.9);transition:scale 1.4s var(--e)}\n.mc-mat-fig:hover img{scale:1.1}\n.mc-mat-fig figcaption{position:absolute;left:14px;bottom:14px;padding:7px 10px;border-radius:2px;background:rgba(28,36,23,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--stone)}\n\n/* contact */\n.mc-contact{background:var(--olive);color:var(--stone);padding:110px 0 0;overflow:clip}\n.mc-contact .mc-kicker{color:var(--pale)}\n.mc-contact h2{font-size:clamp(42px,6.2cqi,96px);line-height:.98;letter-spacing:-.055em;max-width:13ch;margin-top:16px}\n.mc-contact-lead{margin:20px 0 0;font-size:16px;line-height:1.65;color:rgba(239,237,230,.75);max-width:44ch}\n.mc-contact .mc-acts{margin-top:26px;border:0}\n.mc-contact .mc-b{background:var(--stone);color:var(--ink)}\n.mc-contact .mc-b--ghost{background:transparent;color:var(--stone);box-shadow:inset 0 0 0 1px rgba(239,237,230,.4)}\n.mc-contact .mc-b:hover{background:var(--pale);color:var(--ink)}\n.mc-cgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;margin-top:84px;border-top:1px solid rgba(239,237,230,.24);padding-top:22px}\n.mc-cgrid b{display:block;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--pale);margin-bottom:8px;font-weight:500}\n.mc-cgrid a,.mc-cgrid p{font-size:15px;line-height:1.6;color:rgba(239,237,230,.85);text-decoration:none}\n.mc-cgrid a:hover{color:var(--stone);text-decoration:underline;text-underline-offset:3px}\n.mc-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;margin-top:74px;padding:20px 0 26px;border-top:1px solid rgba(239,237,230,.18);font-size:11px;letter-spacing:.05em;color:rgba(239,237,230,.55)}\n.mc-foot a{text-decoration:none}\n.mc-foot a:hover{color:var(--stone)}\n\n.mc [data-rv]{opacity:0;translate:0 22px;transition:opacity .9s var(--e),translate .9s var(--e)}.mc [data-rv][data-in]{opacity:1;translate:none}/* keyframes */\n@keyframes mc-orbit-spin{to{transform:rotate(360deg)}}\n@keyframes mc-bob{0%,100%{transform:none}50%{transform:translateY(4px)}}\n@keyframes mc-menu-in{from{opacity:0;translate:0 40px}to{opacity:1;translate:0 0}}\n@keyframes mc-band{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}\n@keyframes mc-fade-out{to{opacity:0}}\n@keyframes mc-rise{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}\n.mc[data-motion=on] .mc-nav{animation:mc-rise .8s var(--e) 1.05s backwards}\n.mc[data-motion=on] .mc-hero-top{animation:mc-rise .9s var(--e) 1.2s backwards}\n.mc[data-motion=on] .mc-room{animation:mc-rise 1.1s var(--e) 1.55s backwards}\n.mc[data-motion=on] .mc-hero-foot{animation:mc-rise .9s var(--e) 1.68s backwards}\n.mc[data-motion=on] .mc-h1 .mc-l>span{animation:mc-rise .9s var(--e) 1.35s backwards}\n.mc[data-motion=on] .mc-h1 .mc-l:nth-child(2)>span{animation-delay:1.42s}\n.mc[data-motion=on] .mc-h1 .mc-l:nth-child(3)>span{animation-delay:1.49s}\n\n@container (max-width:1100px){\n.mc-nav-links{display:none}\n.mc-nav{grid-template-columns:1fr auto}\n.mc-nav-act{grid-column:2}\n.mc-stat-grid{grid-template-columns:minmax(0,1fr)}\n.mc-stat-title{grid-column:1/-1}\n.mc-stat-lead{grid-column:1/-1;max-width:52ch;padding-top:0}\n.mc-pr{grid-template-columns:1fr}\n.mc-pr li{border-right:0;border-bottom:1px solid var(--line);padding:18px 0!important}\n.mc-works-head{grid-template-columns:minmax(0,1fr);gap:14px}\n.mc-works-track{--card:clamp(230px,min(36cqi,42svh),460px)}\n.mc-works-head p{max-width:52ch}\n.mc-mat-grid{grid-template-columns:minmax(0,1fr);gap:32px}\n.mc-cgrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n}\n@container (max-width:800px){\n.mc-hero-stage{height:auto;min-height:0;padding-top:12px;padding-bottom:14px}\n.mc[data-motion=on] .mc-hero{height:auto}\n.mc[data-motion=on] .mc-hero-stage{position:relative;top:auto;height:auto;min-height:0}\n.mc[data-motion=on] .mc-h1,.mc[data-motion=on] .mc-hero-top,.mc[data-motion=on] .mc-hero-foot,.mc[data-motion=on] .mc-label{opacity:1;translate:none}\n.mc-hero-top{grid-template-columns:minmax(0,1fr);gap:12px}\n.mc-hero-side{align-items:flex-start;text-align:left}\n.mc-hero-side p{max-width:46ch}\n.mc-h1{font-size:clamp(40px,10.5cqi,64px);line-height:.94}\n.mc-h1 .mc-l:nth-child(2){padding-left:0}\n.mc-h1 .mc-l:nth-child(3){text-align:left}\n.mc-room{margin:0 calc(var(--pad) * -1);height:min(42svh,380px);min-height:260px}\n.mc-room-cap{display:none}\n.mc-labels{display:none}\n.mc-label i{width:12px}\n.mc-label--1{left:56%;top:58%}\n.mc-label--2{left:12%;top:36%}\n.mc-label--3{left:64%;top:18%}\n.mc-big{font-size:clamp(28px,8.6cqi,44px)}\n.mc-scroll{display:none}\n.mc-stat{padding:84px 0 76px}\n.mc-stat-title{font-size:clamp(34px,9.4cqi,52px)}\n.mc-stat-lead{font-size:15px}\n.mc-pr{margin-top:24px}\n.mc-works-stage{padding:56px 0 30px}\n.mc-works-track{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:8px;transform:none!important}\n.mc-works-track::-webkit-scrollbar{display:none}\n.mc-work{flex:0 0 76%;scroll-snap-align:center}\n.mc-works-all{flex:0 0 60%;padding:0}\n.mc-works[data-pin=true] .mc-works-stage{position:relative;height:auto}\n.mc-works-bar{display:none}\n.mc[data-motion=on] .mc-proc{height:auto}\n.mc[data-motion=on] .mc-proc-stage{position:relative;height:auto;min-height:0;padding-bottom:40px}\n.mc-proc-stage{height:auto;min-height:0}\n.mc-proc-canvas{position:relative;height:min(44svh,360px);min-height:280px}\n.mc-proc-in{position:relative;inset:auto;padding-top:24px;padding-bottom:0;gap:22px}\n.mc-proc-copy{max-width:none}\n.mc-proc h2{font-size:clamp(30px,8.4cqi,42px)}\n.mc-proc-meta{width:100%;margin:0;align-items:flex-start}\n.mc-steps li{opacity:.55}\n.mc-mat{padding-bottom:80px}\n.mc-band{margin-bottom:64px}\n.mc-contact{padding-top:80px}\n.mc-contact h2{font-size:clamp(38px,11cqi,58px)}\n.mc-cgrid{grid-template-columns:minmax(0,1fr);gap:20px;margin-top:52px}\n.mc-foot{margin-top:48px}\n.mc-menu-body{grid-template-columns:minmax(0,1fr);gap:28px;align-items:start;padding:8vh 0}\n.mc-maside{display:none}\n.mc-mlinks a{font-size:clamp(30px,9cqi,44px);padding:12px 0}\n.mc-menu-foot span:last-child{display:none}\n}\n.mc[data-motion=off] .mc-works-track{overflow-x:auto;scrollbar-width:none;padding-bottom:10px}.mc[data-motion=off] .mc-works-track::-webkit-scrollbar{display:none}.mc[data-motion=off] .mc-steps li{opacity:1}\n@media (max-width:800px){.mc{--nav:60px;--pad:20px}}\n@media (prefers-reduced-motion:reduce){\n.mc *{animation:none!important;transition-duration:.01ms!important}\n.mc-stat-title span{opacity:1;translate:none}.mc [data-rv]{opacity:1;translate:none}\n}\n"

const EXTRA_CSS = ".mc .pg-sec{padding:110px 0}\n.mc .pg-sec h2{font-size:clamp(34px,4.4cqi,60px);line-height:1.04;margin-top:18px}\n.mc .pglead{margin-top:20px;font-size:17px;line-height:1.6;color:var(--muted);max-width:56ch}\n.mc .pg-chap-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;margin-top:64px}\n.mc .pg-chap{display:flex;flex-direction:column}\n.mc .pg-chap-num{font-size:11px;letter-spacing:.16em;color:var(--olive);margin-bottom:14px}\n.mc .pg-chap-fig{margin:0;overflow:hidden;border-radius:6px;aspect-ratio:4/3}\n.mc .pg-chap-fig img{transition:transform 1.2s var(--e)}\n@media (hover:hover){.mc .pg-chap:hover .pg-chap-fig img{transform:scale(1.04)}}\n.mc .pg-chap-kind{margin-top:26px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--olive)}\n.mc .pg-chap h3{font-size:25px;line-height:1.15;margin-top:10px}\n.mc .pg-chap-text{margin-top:12px;font-size:15px;line-height:1.65;color:var(--muted)}\n.mc .pg-points{list-style:none;margin:22px 0 0;padding:0}\n.mc .pg-points li{padding:11px 0;border-top:1px solid var(--line);font-size:14.5px;line-height:1.5;color:var(--ink)}\n.mc .pg-points li::before{content:\"— \";color:var(--olive)}\n.mc .pg-specs{margin:22px 0 26px}\n.mc .pg-specs>div{display:flex;justify-content:space-between;gap:18px;padding:9px 0;border-top:1px solid var(--line);font-size:13.5px}\n.mc .pg-specs dt{color:var(--muted);letter-spacing:.06em;text-transform:uppercase;font-size:11px;padding-top:2px;white-space:nowrap}\n.mc .pg-specs dd{margin:0;text-align:right;font-weight:500}\n.mc .pg-chap .mc-b{align-self:flex-start;margin-top:auto}\n.mc .pg-faq-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:56px}\n.mc .pg-faq-item{border-top:1px solid var(--line)}\n.mc .pg-faq-item:last-child{border-bottom:1px solid var(--line)}\n.mc .pg-faq-item button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 2px;background:transparent;border:0;text-align:left;font:500 18px/1.3 \"Hanken Grotesk\",system-ui,sans-serif;color:var(--ink);cursor:pointer}\n.mc .pg-faq-item button i{font-style:normal;font-size:22px;color:var(--olive);transition:transform .3s var(--e)}\n.mc .pg-faq-item p{margin:0 0 24px;font-size:15px;line-height:1.65;color:var(--muted);max-width:62ch}\n@media (max-width:1100px){.mc .pg-chap-grid{gap:28px}}\n@media (max-width:900px){.mc .pg-chap-grid{grid-template-columns:1fr}.mc .pg-faq-grid{grid-template-columns:1fr;gap:32px}}\n@media (max-width:800px){.mc .pg-sec{padding:72px 0}.mc .pg-chap .mc-b{align-self:stretch}}";


type ChText = {
    name: string
    title: string
    text: string
    alt: string
    points: string[]
    specs: [string, string][]
    cta: string
}
type Chapter = { img: string; fr: ChText; en: ChText }

const CHAPTERS: Chapter[] = [
    {
        img: U("1765766601532-90e9b96320c8", 1400),
        fr: {
            name: "Cuisines",
            title: "L’îlot sculptural, la précision invisible.",
            text: "Une cuisine pensée pour recevoir. Les volumes cachent les zones de préparation, les portes escamotables et des coulisses à fermeture amortie.",
            alt: "Cuisine aux façades sombres et sol en marbre veiné",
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
            cta: "Démarrer ma cuisine",
        },
        en: {
            name: "Kitchens",
            title: "The sculptural island, invisible precision.",
            text: "A kitchen designed for entertaining. The volumes hide the prep areas, the pocket doors and the soft-close runners.",
            alt: "Dark-fronted kitchen with a veined marble floor",
            points: [
                "45° mitred corners with continuous grain",
                "Islands in Calacatta marble, quartzite or flamed granite",
                "Pocket doors with no floor footprint",
                "Gaggenau and Bora appliances fitted flush",
            ],
            specs: [
                ["Structure", "High-density moisture-resistant 19 mm panels"],
                ["Runners", "Blum Legrabox, brushed steel"],
                ["Worktops", "Carrara, Taj Mahal or Dekton marble, 20 mm"],
            ],
            cta: "Start my kitchen",
        },
    },
    {
        img: U("1751806524616-47dd4fabd68d", 1400),
        fr: {
            name: "Dressings",
            title: "Le dressing comme une pièce en soi.",
            text: "Un volume feutré, fermé comme un écrin. Verre fumé, laiton brossé et éclairage intégré dessinent une penderie où chaque chose a sa place.",
            alt: "Dressing en verre fumé et laiton avec éclairage intégré",
            points: [
                "Portes coulissantes et battantes en verre fumé",
                "Tiroirs amortis et éclairage LED intégré",
                "Penderies, étagères et niches pour accessoires",
                "Angles et renfoncements exploités au millimètre",
            ],
            specs: [
                ["Structure", "Panneaux 19 mm, finition mate ou laquée"],
                ["Coulisses", "Blum ou Häfele à fermeture amortie"],
                ["Éclairage", "LED intégrée, détecteur d’ouverture"],
            ],
            cta: "Démarrer mon dressing",
        },
        en: {
            name: "Wardrobes",
            title: "The wardrobe as a room of its own.",
            text: "A hushed volume, closed like a jewel box. Smoked glass, brushed brass and built-in lighting compose a wardrobe where everything has its place.",
            alt: "Smoked-glass and brass wardrobe with integrated lighting",
            points: [
                "Sliding and hinged doors in smoked glass",
                "Soft-close drawers and integrated LED lighting",
                "Hanging rails, shelves and niches for accessories",
                "Corners and recesses used to the millimetre",
            ],
            specs: [
                ["Structure", "19 mm panels, matte or lacquered finish"],
                ["Runners", "Blum or Häfele, soft-close"],
                ["Lighting", "Integrated LED, door-triggered"],
            ],
            cta: "Start my wardrobe",
        },
    },
    {
        img: U("1701422052139-e72ee5e67249", 1400),
        fr: {
            name: "Mobilier",
            title: "Bibliothèques, consoles et pièces uniques.",
            text: "Des meubles dessinés pour votre pièce et vos murs : bibliothèques, consoles, meubles TV et pièces uniques, sculptés dans le noyer ou le chêne massif.",
            alt: "Salon avec bibliothèque en bois et mobilier sur mesure",
            points: [
                "Bibliothèques et rangements muraux sur mesure",
                "Tables, consoles et meubles TV en noyer",
                "Chêne massif, placage noyer Canaletto ou laque mate",
                "Pièces uniques dessinées avec votre architecte",
            ],
            specs: [
                ["Bois", "Noyer Canaletto, chêne massif teinté"],
                ["Assemblage", "Tenons et queues d’aronde apparentes"],
                ["Finition", "Huile naturelle ou vernis mat"],
            ],
            cta: "Démarrer mon meuble",
        },
        en: {
            name: "Furniture",
            title: "Bookcases, consoles and one-off pieces.",
            text: "Furniture drawn for your room and your walls: bookcases, consoles, TV units and one-off pieces, carved in walnut or solid oak.",
            alt: "Living room with a wooden bookcase and bespoke furniture",
            points: [
                "Bespoke bookcases and wall storage",
                "Tables, consoles and TV units in walnut",
                "Solid oak, Canaletto walnut veneer or matte lacquer",
                "One-off pieces drawn with your architect",
            ],
            specs: [
                ["Wood", "Canaletto walnut, stained solid oak"],
                ["Joinery", "Visible tenons and dovetails"],
                ["Finish", "Natural oil or matte varnish"],
            ],
            cta: "Start my piece",
        },
    },
]


function Faq(props: { lang: Lang; eye: string; title: string; items: string[][] }) {
    const [open, setOpen] = React.useState(0)
    return (
        <section className="pg-sec" data-rv>
            <div className="mc-wrap">
                <div className="pg-faq-grid">
                    <div>
                        <p className="mc-kicker">{props.eye}</p>
                        <h2>{props.title}</h2>
                    </div>
                    <div className="pg-faq-list">
                        {props.items.map((it, i) => (
                            <div className="pg-faq-item" key={i}>
                                <button
                                    type="button"
                                    aria-expanded={open === i}
                                    onClick={() => setOpen(open === i ? -1 : i)}
                                >
                                    <span>{it[0]}</span>
                                    <i aria-hidden="true">{open === i ? "−" : "+"}</i>
                                </button>
                                {open === i ? <p>{it[1]}</p> : null}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

type V3 = [number, number, number]

type Box = {
    p: V3
    s: V3
    c: string
    r?: number
    from?: { p?: V3; r?: number }
    win?: [number, number]
}

const lerpNum = (a: number, b: number, t: number) => a + (b - a) * t

const hexRGB = (h: string): V3 => {
    const v = h.charAt(0) === "#" ? h.slice(1) : h
    return [
        parseInt(v.slice(0, 2), 16) / 255,
        parseInt(v.slice(2, 4), 16) / 255,
        parseInt(v.slice(4, 6), 16) / 255,
    ]
}

const BOX_FACES: { n: V3; v: V3[] }[] = [
    { n: [1, 0, 0], v: [[0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, -0.5]] },
    { n: [-1, 0, 0], v: [[-0.5, -0.5, 0.5], [-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [-0.5, 0.5, 0.5]] },
    { n: [0, 1, 0], v: [[-0.5, 0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]] },
    { n: [0, -1, 0], v: [[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [-0.5, -0.5, -0.5]] },
    { n: [0, 0, 1], v: [[0.5, -0.5, 0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [0.5, 0.5, 0.5]] },
    { n: [0, 0, -1], v: [[-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5], [0.5, -0.5, -0.5]] },
]

function buildRoom(objects: Box[], q: number): Float32Array {
    const out: number[] = []
    for (let i = 0; i < objects.length; i++) {
        const o = objects[i]
        let px = o.p[0]
        let py = o.p[1]
        let pz = o.p[2]
        let rot = o.r || 0
        if (o.from) {
            const win = o.win || [0, 1]
            const raw = clamp01((q - win[0]) / Math.max(0.001, win[1] - win[0]))
            const t = raw * raw * (3 - 2 * raw)
            if (o.from.p) {
                px = lerpNum(o.from.p[0], px, t)
                py = lerpNum(o.from.p[1], py, t)
                pz = lerpNum(o.from.p[2], pz, t)
            }
            if (typeof o.from.r === "number") rot = lerpNum(o.from.r, rot, t)
        }
        const rgb = hexRGB(o.c)
        const cs = Math.cos(rot)
        const sn = Math.sin(rot)
        for (let f = 0; f < BOX_FACES.length; f++) {
            const face = BOX_FACES[f]
            const nx = face.n[0] * cs + face.n[2] * sn
            const nz = -face.n[0] * sn + face.n[2] * cs
            const quad: number[] = []
            for (let k = 0; k < 4; k++) {
                const v = face.v[k]
                const lx = v[0] * o.s[0]
                const ly = v[1] * o.s[1]
                const lz = v[2] * o.s[2]
                quad.push(
                    lx * cs + lz * sn + px,
                    ly + py,
                    -lx * sn + lz * cs + pz,
                    nx,
                    face.n[1],
                    nz,
                    rgb[0],
                    rgb[1],
                    rgb[2]
                )
            }
            const order = [0, 1, 2, 0, 2, 3]
            for (let k = 0; k < 6; k++) {
                const b = order[k] * 9
                for (let m = 0; m < 9; m++) out.push(quad[b + m])
            }
        }
    }
    return new Float32Array(out)
}

const VERT = [
    "attribute vec3 aPos;",
    "attribute vec3 aNor;",
    "attribute vec3 aCol;",
    "uniform mat4 uMVP;",
    "uniform vec3 uEye;",
    "uniform vec3 uLight;",
    "varying vec3 vCol;",
    "varying float vFog;",
    "void main(){",
    "    vec3 n = normalize(aNor);",
    "    float key = max(dot(n, uLight), 0.0);",
    "    float fill = max(dot(n, normalize(vec3(-0.55, 0.4, -0.75))), 0.0);",
    "    float shade = 0.52 + key * 0.5 + fill * 0.2;",
    "    vec3 c = aCol * shade;",
    "    c += vec3(0.02, 0.022, 0.016) * max(n.y, 0.0);",
    "    vCol = c;",
    "    gl_Position = uMVP * vec4(aPos, 1.0);",
    "    vFog = smoothstep(11.0, 27.0, length(aPos - uEye));",
    "}",
].join("\n")

const FRAG = [
    "precision mediump float;",
    "varying vec3 vCol;",
    "varying float vFog;",
    "uniform vec3 uFog;",
    "void main(){",
    "    vec3 c = mix(vCol, uFog, vFog * 0.6);",
    "    gl_FragColor = vec4(c, 1.0);",
    "}",
].join("\n")

function mat4Mul(a: Float32Array, b: Float32Array): Float32Array {
    const o = new Float32Array(16)
    for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
            let s = 0
            for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]
            o[c * 4 + r] = s
        }
    }
    return o
}

function mat4Persp(fovy: number, aspect: number, near: number, far: number): Float32Array {
    const f = 1 / Math.tan(fovy / 2)
    const nf = 1 / (near - far)
    const m = new Float32Array(16)
    m[0] = f / aspect
    m[5] = f
    m[10] = (far + near) * nf
    m[11] = -1
    m[14] = 2 * far * near * nf
    return m
}

function mat4Look(eye: V3, at: V3, up: V3): Float32Array {
    let zx = eye[0] - at[0]
    let zy = eye[1] - at[1]
    let zz = eye[2] - at[2]
    let len = Math.hypot(zx, zy, zz) || 1
    zx /= len
    zy /= len
    zz /= len
    let xx = up[1] * zz - up[2] * zy
    let xy = up[2] * zx - up[0] * zz
    let xz = up[0] * zy - up[1] * zx
    len = Math.hypot(xx, xy, xz) || 1
    xx /= len
    xy /= len
    xz /= len
    const yx = zy * xz - zz * xy
    const yy = zz * xx - zx * xz
    const yz = zx * xy - zy * xx
    const m = new Float32Array(16)
    m[0] = xx
    m[1] = yx
    m[2] = zx
    m[3] = 0
    m[4] = xy
    m[5] = yy
    m[6] = zy
    m[7] = 0
    m[8] = xz
    m[9] = yz
    m[10] = zz
    m[11] = 0
    m[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2])
    m[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2])
    m[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2])
    m[15] = 1
    return m
}

type RoomOpts = {
    target: V3
    az: number
    el: number
    dist: number
    fog: string
    sweep: number
    tilt: number
    fitV?: boolean
}

class IsoRoom {
    canvas: HTMLCanvasElement
    gl: WebGLRenderingContext
    prog: WebGLProgram
    buf: WebGLBuffer
    objects: Box[]
    opts: RoomOpts
    aPos = 0
    aNor = 0
    aCol = 0
    locMVP: WebGLUniformLocation | null = null
    locEye: WebGLUniformLocation | null = null
    locLight: WebGLUniformLocation | null = null
    locFog: WebGLUniformLocation | null = null
    count = 0
    lastQ = -1
    fogRGB: V3

    constructor(canvas: HTMLCanvasElement, objects: Box[], opts: RoomOpts) {
        this.canvas = canvas
        this.objects = objects
        this.opts = opts
        this.fogRGB = hexRGB(opts.fog)
        const gl = canvas.getContext("webgl", {
            antialias: true,
            alpha: true,
            premultipliedAlpha: false,
            powerPreference: "high-performance",
        }) as WebGLRenderingContext | null
        if (!gl) throw new Error("no webgl")
        this.gl = gl
        const vs = IsoRoom.shader(gl, gl.VERTEX_SHADER, VERT)
        const fs = IsoRoom.shader(gl, gl.FRAGMENT_SHADER, FRAG)
        const prog = gl.createProgram() as WebGLProgram
        gl.attachShader(prog, vs)
        gl.attachShader(prog, fs)
        gl.linkProgram(prog)
        this.prog = prog
        this.buf = gl.createBuffer() as WebGLBuffer
        this.aPos = gl.getAttribLocation(prog, "aPos")
        this.aNor = gl.getAttribLocation(prog, "aNor")
        this.aCol = gl.getAttribLocation(prog, "aCol")
        this.locMVP = gl.getUniformLocation(prog, "uMVP")
        this.locEye = gl.getUniformLocation(prog, "uEye")
        this.locLight = gl.getUniformLocation(prog, "uLight")
        this.locFog = gl.getUniformLocation(prog, "uFog")
        this.fill(1)
    }

    static shader(gl: WebGLRenderingContext, type: number, src: string) {
        const s = gl.createShader(type) as WebGLShader
        gl.shaderSource(s, src)
        gl.compileShader(s)
        return s
    }

    fill(q: number) {
        const gl = this.gl
        const data = buildRoom(this.objects, q)
        gl.bindBuffer(gl.ARRAY_BUFFER, this.buf)
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW)
        this.count = data.length / 9
        this.lastQ = q
    }

    fitDist(az: number, el: number): number {
        const t = this.opts.target
        const se = Math.sin(el)
        const ce = Math.cos(el)
        const sa = Math.sin(az)
        const ca = Math.cos(az)
        const ut = t[1] * ce - (t[0] * sa + t[2] * ca) * se
        let lo = 0
        let hi = 0
        for (const b of this.objects) {
            for (let i = 0; i < 8; i++) {
                const x = b.p[0] + ((i & 1 ? 1 : -1) * b.s[0]) / 2
                const y = b.p[1] + ((i & 2 ? 1 : -1) * b.s[1]) / 2
                const z = b.p[2] + ((i & 4 ? 1 : -1) * b.s[2]) / 2
                const u = y * ce - (x * sa + z * ca) * se
                const d = u - ut
                if (d < lo) lo = d
                if (d > hi) hi = d
            }
        }
        const half = Math.max(-lo, hi) * 1.04
        return half / Math.tan((17 * Math.PI) / 180)
    }

    render(p: number, px: number, py: number, enter: number) {
        const gl = this.gl
        const c = this.canvas
        const w = c.clientWidth
        const h = c.clientHeight
        if (!w || !h) return
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
        const cw = Math.round(w * dpr)
        const ch = Math.round(h * dpr)
        if (c.width !== cw || c.height !== ch) {
            c.width = cw
            c.height = ch
        }
        const q = clamp01(p)
        if (Math.abs(q - this.lastQ) > 0.0012) this.fill(q)
        gl.viewport(0, 0, cw, ch)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        gl.enable(gl.DEPTH_TEST)
        gl.disable(gl.CULL_FACE)
        gl.useProgram(this.prog)

        const o = this.opts
        const aspect = w / h
        const fit = Math.max(1, Math.min(1.9, 1.85 / aspect))
        const idle = Math.sin(performance.now() * 0.00011) * 0.04
        const az = o.az + q * o.sweep + px * 0.13 + (1 - enter) * 0.34 + idle
        const el = o.el + py * 0.1 - q * o.tilt + (1 - enter) * 0.5
        const need = o.fitV ? this.fitDist(az, el) : 0
        const dist = Math.max(o.dist * fit, need) * (1 + (1 - enter) * 0.35)
        const eye: V3 = [
            o.target[0] + Math.sin(az) * Math.cos(el) * dist,
            o.target[1] + Math.sin(el) * dist,
            o.target[2] + Math.cos(az) * Math.cos(el) * dist,
        ]
        const proj = mat4Persp((34 * Math.PI) / 180, aspect, 0.2, 90)
        const view = mat4Look(eye, o.target, [0, 1, 0])
        const mvp = mat4Mul(proj, view)

        gl.uniformMatrix4fv(this.locMVP, false, mvp)
        gl.uniform3f(this.locEye, eye[0], eye[1], eye[2])
        gl.uniform3f(this.locLight, -0.42, 0.86, 0.46)
        gl.uniform3f(this.locFog, this.fogRGB[0], this.fogRGB[1], this.fogRGB[2])

        gl.bindBuffer(gl.ARRAY_BUFFER, this.buf)
        gl.enableVertexAttribArray(this.aPos)
        gl.vertexAttribPointer(this.aPos, 3, gl.FLOAT, false, 36, 0)
        gl.enableVertexAttribArray(this.aNor)
        gl.vertexAttribPointer(this.aNor, 3, gl.FLOAT, false, 36, 12)
        gl.enableVertexAttribArray(this.aCol)
        gl.vertexAttribPointer(this.aCol, 3, gl.FLOAT, false, 36, 24)
        gl.drawArrays(gl.TRIANGLES, 0, this.count)
    }

    dispose() {
        const gl = this.gl
        gl.deleteBuffer(this.buf)
        gl.deleteProgram(this.prog)
    }
}

const HERO_OBJECTS: Box[] = [
    { p: [0, -0.09, 0], s: [9, 0.18, 9], c: "#CDB995" },
    { p: [0.4, 0.015, 1.1], s: [5.4, 0.03, 3.2], c: "#DCD0B8" },
    { p: [0, 1.85, -4.5], s: [9, 3.7, 0.2], c: "#E6DFCD" },
    { p: [-4.5, 1.85, 0], s: [0.2, 3.7, 9], c: "#DCD4BE" },
    { p: [-4.38, 2.2, 1.9], s: [0.05, 2.1, 2.8], c: "#F8F4E7" },
    { p: [-4.32, 2.2, 1.9], s: [0.03, 2.2, 0.09], c: "#8E937C" },
    { p: [-4.32, 2.2, 0.5], s: [0.03, 2.2, 0.09], c: "#8E937C" },
    { p: [-1.9, 1.52, -4.36], s: [3.4, 0.9, 0.06], c: "#DCE2C8" },
    { p: [-2.2, 0.44, -3.72], s: [3.4, 0.88, 1.32], c: "#C8CFAF" },
    { p: [-2.2, 0.93, -3.7], s: [3.55, 0.1, 1.42], c: "#F7F4EB" },
    { p: [-3.3, 0.6, -3.05], s: [0.035, 0.34, 0.035], c: "#8C8E74" },
    { p: [-2.2, 0.6, -3.05], s: [0.035, 0.34, 0.035], c: "#8C8E74" },
    { p: [-1.1, 0.6, -3.05], s: [0.035, 0.34, 0.035], c: "#8C8E74" },
    { p: [-2.2, 1.0, -3.62], s: [0.8, 0.05, 0.56], c: "#2A3222" },
    { p: [-2.2, 2.3, -4.1], s: [0.86, 0.5, 0.52], c: "#C6A76C" },
    { p: [-2.2, 2.7, -4.1], s: [0.5, 0.28, 0.34], c: "#BFA167" },
    { p: [-3.5, 2.2, -4.12], s: [1.1, 1.0, 0.56], c: "#EDEAD9" },
    { p: [-3.5, 2.2, -3.82], s: [1.05, 0.9, 0.04], c: "#DCE0C9" },
    { p: [-1.0, 2.2, -4.12], s: [1.1, 1.0, 0.56], c: "#EDEAD9" },
    { p: [-1.0, 2.2, -3.82], s: [1.05, 0.9, 0.04], c: "#DCE0C9" },
    { p: [1.1, 1.3, -3.86], s: [1.5, 2.6, 1.1], c: "#4B5B30" },
    { p: [1.1, 1.5, -3.3], s: [0.04, 0.5, 0.04], c: "#B9C49A" },
    { p: [2.75, 1.4, -3.8], s: [1.15, 2.8, 1.16], c: "#C9CFBB" },
    { p: [2.75, 1.5, -3.21], s: [0.04, 1.1, 0.04], c: "#8C8E74" },
    { p: [0.1, 0.45, 0.55], s: [3.2, 0.9, 1.5], c: "#6A4A30" },
    { p: [0.1, 0.96, 0.55], s: [3.45, 0.12, 1.74], c: "#FAF8F0" },
    { p: [-1.62, 0.48, 0.55], s: [0.12, 0.96, 1.74], c: "#FAF8F0" },
    { p: [1.82, 0.48, 0.55], s: [0.12, 0.96, 1.74], c: "#FAF8F0" },
    { p: [-0.9, 0.5, 1.29], s: [0.9, 0.03, 0.03], c: "#5E442E" },
    { p: [1.0, 0.5, 1.29], s: [0.9, 0.03, 0.03], c: "#5E442E" },
    { p: [0.3, 1.06, 0.4], s: [0.5, 0.12, 0.5], c: "#B9C49A" },
    { p: [0.15, 1.16, 0.32], s: [0.16, 0.14, 0.16], c: "#C6A76C" },
    { p: [0.45, 1.15, 0.5], s: [0.14, 0.12, 0.14], c: "#8E9B62" },
    { p: [-0.85, 3.15, 0.55], s: [0.02, 1.2, 0.02], c: "#B39257" },
    { p: [-0.85, 2.5, 0.55], s: [0.42, 0.24, 0.42], c: "#C6A76C" },
    { p: [0.55, 3.15, 0.55], s: [0.02, 1.2, 0.02], c: "#B39257" },
    { p: [0.55, 2.5, 0.55], s: [0.42, 0.24, 0.42], c: "#C6A76C" },
    { p: [-0.9, 0.66, 1.9], s: [0.5, 0.08, 0.5], c: "#4B5B30" },
    { p: [-0.9, 0.33, 1.9], s: [0.06, 0.6, 0.06], c: "#6B7358" },
    { p: [0.1, 0.66, 1.9], s: [0.5, 0.08, 0.5], c: "#4B5B30" },
    { p: [0.1, 0.33, 1.9], s: [0.06, 0.6, 0.06], c: "#6B7358" },
    { p: [1.1, 0.66, 1.9], s: [0.5, 0.08, 0.5], c: "#4B5B30" },
    { p: [1.1, 0.33, 1.9], s: [0.06, 0.6, 0.06], c: "#6B7358" },
    { p: [3.3, 0.4, 2.5], s: [0.56, 0.56, 0.56], c: "#B7A98C" },
    { p: [3.3, 1.25, 2.5], s: [1.3, 1.1, 1.3], c: "#4B5B30" },
    { p: [3.0, 1.75, 2.3], s: [0.6, 0.5, 0.6], c: "#5C6D3C" },
    { p: [-4.3, 1.7, -1.6], s: [0.34, 0.06, 2.2], c: "#D2C6AC" },
    { p: [-4.28, 1.95, -2.2], s: [0.2, 0.28, 0.2], c: "#B9C49A" },
    { p: [-4.28, 1.92, -1.7], s: [0.18, 0.22, 0.18], c: "#4B5B30" },
    { p: [-4.28, 1.98, -1.15], s: [0.2, 0.34, 0.2], c: "#E4D8BD" },
    { p: [-4.36, 2.55, -2.6], s: [0.05, 1.0, 0.8], c: "#CBBFA4" },
]

const PROC_OBJECTS: Box[] = [
    { p: [0, -0.09, 0], s: [8.4, 0.18, 8.4], c: "#39452E" },
    { p: [0, 2.5, -4.2], s: [8.4, 5, 0.18], c: "#3C4A30" },
    { p: [-4.2, 2.5, 0], s: [0.18, 5, 8.4], c: "#333F28" },
    { p: [1.4, 3.0, -4.08], s: [2.6, 2.0, 0.06], c: "#B9C49A" },
    { p: [-1.6, 0.45, -3.5], s: [3.2, 0.9, 1.2], c: "#4E5C3E", from: { p: [-1.6, 1.9, -2.2], r: 0.34 }, win: [0.05, 0.55] },
    { p: [-1.6, 0.96, -3.5], s: [3.35, 0.1, 1.3], c: "#D9DFC6", from: { p: [-1.6, 3.2, -3.5] }, win: [0.35, 0.8] },
    { p: [1.5, 1.3, -3.6], s: [1.6, 2.6, 1.15], c: "#4B5B30", from: { p: [-2.6, 1.0, -1.2], r: -0.5 }, win: [0.15, 0.7] },
    { p: [0, 0.45, 0.5], s: [3.0, 0.9, 1.4], c: "#9A7A52", from: { p: [0, 2.4, 0.5] }, win: [0.3, 0.85] },
    { p: [0, 0.96, 0.5], s: [3.2, 0.1, 1.6], c: "#EFEDE6", from: { p: [0, 3.0, 0.5] }, win: [0.5, 1] },
    { p: [-0.75, 3.0, 0.5], s: [0.02, 1.0, 0.02], c: "#9AA680", from: { p: [-0.75, 4.4, 0.5] }, win: [0.6, 1] },
    { p: [-0.75, 2.45, 0.5], s: [0.4, 0.22, 0.4], c: "#C6A76C", from: { p: [-0.75, 3.8, 0.5] }, win: [0.6, 1] },
    { p: [0.75, 3.0, 0.5], s: [0.02, 1.0, 0.02], c: "#9AA680", from: { p: [0.75, 4.4, 0.5] }, win: [0.65, 1] },
    { p: [0.75, 2.45, 0.5], s: [0.4, 0.22, 0.4], c: "#C6A76C", from: { p: [0.75, 3.8, 0.5] }, win: [0.65, 1] },
    { p: [-0.8, 0.62, 1.8], s: [0.46, 0.07, 0.46], c: "#B9C49A", from: { p: [-0.8, 1.4, 2.6] }, win: [0.5, 0.9] },
    { p: [0.1, 0.62, 1.8], s: [0.46, 0.07, 0.46], c: "#B9C49A", from: { p: [0.1, 1.5, 2.6] }, win: [0.55, 0.95] },
    { p: [1.0, 0.62, 1.8], s: [0.46, 0.07, 0.46], c: "#B9C49A", from: { p: [1.0, 1.6, 2.6] }, win: [0.6, 1] },
    { p: [3.0, 0.42, 1.4], s: [1.6, 0.1, 0.8], c: "#7C6744" },
    { p: [3.0, 0.2, 1.05], s: [0.1, 0.5, 0.1], c: "#6B5A3C" },
    { p: [3.0, 0.2, 1.75], s: [0.1, 0.5, 0.1], c: "#6B5A3C" },
    { p: [3.0, 0.53, 1.3], s: [1.2, 0.12, 0.16], c: "#D9DFC6" },
]


const pad2 = (n: number) => (n < 10 ? "0" : "") + n
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3)


function LangToggle(props: {
    lang: Lang
    label: string
    onChange: (l: Lang) => void
    invert?: boolean
}) {
    return (
        <div className="mc-lang" role="group" aria-label={props.label}>
            <button
                type="button"
                aria-pressed={props.lang === "fr"}
                onClick={() => props.onChange("fr")}
            >
                FR
            </button>
            <button
                type="button"
                aria-pressed={props.lang === "en"}
                onClick={() => props.onChange("en")}
            >
                EN
            </button>
        </div>
    )
}

function Boot(props: { count: number; out: boolean; label: string; foot: string }) {
    return (
        <div className="mc-boot" data-out={props.out} aria-hidden="true">
            <div className="mc-boot-top">
                <span>{props.label}</span>
                <span>SEQ 001 — EST. 2026</span>
            </div>
            <div className="mc-boot-mid">
                <div className="mc-orbit">
                    <i />
                    <b />
                </div>
            </div>
            <div className="mc-boot-foot">
                <small>{props.foot}</small>
                <div className="mc-count">
                    {pad2(props.count)}
                    <span>%</span>
                </div>
            </div>
            <div className="mc-boot-bar">
                <i style={{ ["--n" as any]: props.count / 100 }} />
            </div>
        </div>
    )
}

function Cursor() {
    const dot = React.useRef<HTMLElement>(null)
    const ring = React.useRef<HTMLElement>(null)
    React.useEffect(() => {
        if (window.matchMedia("(pointer: coarse)").matches) return
        if (!dot.current) return
        let x = window.innerWidth / 2
        let y = window.innerHeight / 2
        let rx = x
        let ry = y
        let raf = 0
        const move = (e: PointerEvent) => {
            x = e.clientX
            y = e.clientY
            const t = e.target as HTMLElement | null
            const shell = dot.current && dot.current.closest(".mc-cursor")
            if (shell) shell.setAttribute("data-active", t && t.closest("a,button") ? "true" : "false")
        }
        const tick = () => {
            rx += (x - rx) * 0.16
            ry += (y - ry) * 0.16
            if (dot.current) dot.current.style.transform = "translate3d(" + x + "px," + y + "px,0)"
            if (ring.current) ring.current.style.transform = "translate3d(" + rx + "px," + ry + "px,0)"
            raf = requestAnimationFrame(tick)
        }
        window.addEventListener("pointermove", move, { passive: true })
        raf = requestAnimationFrame(tick)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("pointermove", move)
        }
    }, [])
    return (
        <div className="mc-cursor" aria-hidden="true">
            <b ref={dot as any} />
            <i ref={ring as any} />
        </div>
    )
}

function Menu(props: {
    open: boolean
    onClose: () => void
    lang: Lang
    t: (typeof T)["fr"]
    onNav: (url: string) => void
    whatsapp: string
}) {
    const links = [
        [props.t.nav[0], URLS.services],
        [props.t.nav[1], URLS.realisations],
        [props.t.nav[2], URLS.about],
        [props.t.nav[3], URLS.contact],
    ]
    return (
        <div className="mc-menu" data-open={props.open} aria-hidden={!props.open}>
            <div className="mc-menu-top">
                <span className="mc-brand" style={{ color: "var(--stone)" }}>
                    Mosa<span style={{ color: "var(--sage)" }}>Cucina</span>
                </span>
                <button className="mc-menu-close" type="button" onClick={props.onClose}>
                    {props.t.close} <span aria-hidden="true">✕</span>
                </button>
            </div>
            <div className="mc-menu-body">
                <ul className="mc-mlinks">
                    {links.map(([label, url], i) => (
                        <li key={url}>
                            <a
                                href={url}
                                onClick={(e) => {
                                    e.preventDefault()
                                    props.onNav(url)
                                }}
                            >
                                <span>{pad2(i + 1)}</span>
                                {label}
                                <i aria-hidden="true">↗</i>
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="mc-maside">
                    <div>
                        <b>Atelier</b>
                        <p>Casablanca, Maroc</p>
                    </div>
                    <div>
                        <b>{props.lang === "fr" ? "Écrire" : "Write"}</b>
                        <a href={"mailto:bonjour@mosacucina.ma"}>bonjour@mosacucina.ma</a>
                        <br />
                        <a href={"https://wa.me/" + props.whatsapp}>WhatsApp ↗</a>
                    </div>
                    <div>
                        <b>Instagram</b>
                        <a href="https://www.instagram.com/mosacucina" target="_blank" rel="noreferrer">
                            @mosacucina ↗
                        </a>
                    </div>
                </div>
            </div>
            <div className="mc-menu-foot">
                <span>MOSA CUCINA — 2026</span>
                <span>CASABLANCA · MARRAKECH · RABAT</span>
            </div>
        </div>
    )
}


export default function MosaServicesKinetic(props: {
    defaultLang?: "fr" | "en"
    heroImage?: string
    whatsapp?: string
    style?: React.CSSProperties
}) {
    const {
        defaultLang = "fr",
        heroImage = "https://images.unsplash.com/photo-1772567732969-c1506edf80a0?auto=format&fit=crop&q=80&w=2400",
        whatsapp = "212662585897",
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const uid = React.useId().replace(/:/g, "")
    const root = React.useRef<HTMLElement>(null)
    const heroRef = React.useRef<HTMLCanvasElement>(null)
    const procRef = React.useRef<HTMLCanvasElement>(null)
    const trackRef = React.useRef<HTMLDivElement>(null)
    const heroP = React.useRef(0)
    const procP = React.useRef(0)
    const ptr = React.useRef<[number, number]>([0, 0])
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [menu, setMenu] = React.useState(false)
    const [leaving, setLeaving] = React.useState(false)
    const [act, setAct] = React.useState(0)
    const [count, setCount] = React.useState(isCanvas ? 100 : 0)
    const [bootOut, setBootOut] = React.useState(false)
    const [booted, setBooted] = React.useState(isCanvas)
    const t = T[lang]
    const wa = whatsapp.replace(/[^0-9]/g, "")

    const choose = (l: Lang) => {
        setLang(l)
        try { window.localStorage.setItem("mosa-lang", l) } catch (e) {}
    }
    const nav = (url: string) => {
        if (isCanvas) return
        setLeaving(true)
        window.setTimeout(() => { window.location.href = url }, 620)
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
        if (isCanvas) return
        const start = performance.now()
        let raf = 0
        let done = false
        const tick = (now: number) => {
            const p = clamp01((now - start) / 1000)
            setCount(Math.round(easeOut(p) * 100))
            if (p < 1) raf = requestAnimationFrame(tick)
            else if (!done) {
                done = true
                if (window.scrollY > 0) window.scrollTo(0, 0)
                window.setTimeout(() => setBootOut(true), 180)
                window.setTimeout(() => setBooted(true), 1180)
            }
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [isCanvas])

    React.useEffect(() => {
        if (!menu) return
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false) }
        window.addEventListener("keydown", onKey)
        const prev = document.body.style.overflow
        if (!isCanvas) document.body.style.overflow = "hidden"
        return () => {
            window.removeEventListener("keydown", onKey)
            if (!isCanvas) document.body.style.overflow = prev
        }
    }, [menu, isCanvas])

    /* scroll engine */
    React.useEffect(() => {
        const el = root.current
        if (!el) return
        const hero = el.querySelector<HTMLElement>(".mc-hero")
        const works = el.querySelector<HTMLElement>(".mc-works")
        const proc = el.querySelector<HTMLElement>(".mc-proc")
        const track = trackRef.current
        let raf = 0
        let dist = 0
        let vh = window.innerHeight
        const navEl = el.querySelector<HTMLElement>(".mc-nav")
        let navH = navEl ? navEl.offsetHeight : 0
        const measure = () => {
            vh = window.innerHeight
            navH = navEl ? navEl.offsetHeight : 0
            if (!track || !works) return
            const stage = works.querySelector<HTMLElement>("[data-stage]")
            dist = Math.max(0, track.scrollWidth - (stage ? stage.clientWidth : el.clientWidth))
            const pin = dist > 40 && el.clientWidth > 760 && motion === "on"
            works.setAttribute("data-pin", pin ? "true" : "false")
            works.style.setProperty("--dist", dist + "px")
            if (pin) works.style.height = vh - navH + dist + "px"
            else works.style.height = ""
        }
        const update = () => {
            raf = 0
            const line = vh * 0.5
            if (hero) {
                const r = hero.getBoundingClientRect()
                const p = clamp01(-r.top / Math.max(1, vh * 0.9))
                hero.style.setProperty("--p", p.toFixed(4))
                hero.style.setProperty("--q", p.toFixed(4))
                heroP.current = p
            }
            if (works) {
                const r = works.getBoundingClientRect()
                const pinned = works.getAttribute("data-pin") === "true"
                const p = pinned ? clamp01((navH - r.top) / Math.max(1, dist)) : 0
                works.style.setProperty("--p", p.toFixed(4))
            }
            if (proc) {
                const r = proc.getBoundingClientRect()
                const p = clamp01((navH - r.top) / Math.max(1, r.height - (vh - navH)))
                proc.style.setProperty("--p", p.toFixed(4))
                procP.current = p
                const next = Math.min(2, Math.floor(p * 3))
                setAct((a) => (a === next ? a : next))
            }
            const doc = document.documentElement
            const pg = doc.scrollTop / Math.max(1, doc.scrollHeight - window.innerHeight)
            el.style.setProperty("--pg", clamp01(pg).toFixed(4))
        }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
        const onResize = () => { measure(); onScroll() }
        measure()
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onResize)
        const ro = new ResizeObserver(onResize)
        ro.observe(el)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onResize)
            ro.disconnect()
        }
    }, [motion])

    /* reveal */
    React.useEffect(() => {
        const el = root.current
        if (!el) return
        const items = Array.from(el.querySelectorAll<HTMLElement>("[data-rv]"))
        if (!("IntersectionObserver" in window)) {
            items.forEach((x) => x.setAttribute("data-in", ""))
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
        items.forEach((x) => io.observe(x))
        return () => io.disconnect()
    }, [])

    /* pointer parallax */
    React.useEffect(() => {
        const el = root.current
        if (!el) return
        const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            ptr.current = [
                (e.clientX - r.left) / Math.max(1, r.width) - 0.5,
                (e.clientY - r.top) / Math.max(1, r.height) - 0.5,
            ]
        }
        el.addEventListener("pointermove", move, { passive: true })
        return () => el.removeEventListener("pointermove", move)
    }, [])

    /* hero 3D */
    React.useEffect(() => {
        const c = heroRef.current
        if (!c) return
        let room: IsoRoom | null = null
        try {
            room = new IsoRoom(c, HERO_OBJECTS, {
                target: [0, 1.3, 0],
                az: 0.72,
                el: 0.55,
                dist: 11.2,
                fitV: true,
                fog: "#EFEDE6",
                sweep: 0.5,
                tilt: 0.15,
            })
        } catch (e) {
            return
        }
        if (motion !== "on") {
            room.render(0, 0, 0, 1)
            const ro = new ResizeObserver(() => {
                if (room) room.render(0, 0, 0, 1)
            })
            ro.observe(c)
            return () => {
                ro.disconnect()
                if (room) room.dispose()
            }
        }
        let visible = true
        const io = "IntersectionObserver" in window
            ? new IntersectionObserver(
                  (es) => {
                      visible = es[0].isIntersecting
                  },
                  { threshold: 0.01 }
              )
            : null
        if (io) io.observe(c)
        const t0 = performance.now() + 1250
        let raf = 0
        const draw = (now: number) => {
            const e = clamp01((now - t0) / 1300)
            if (visible && room) {
                room.render(heroP.current, ptr.current[0], ptr.current[1], easeOut(e))
            }
            raf = requestAnimationFrame(draw)
        }
        raf = requestAnimationFrame(draw)
        return () => {
            cancelAnimationFrame(raf)
            if (io) io.disconnect()
            if (room) room.dispose()
        }
    }, [motion])

    /* process 3D */
    React.useEffect(() => {
        const c = procRef.current
        if (!c) return
        let room: IsoRoom | null = null
        try {
            room = new IsoRoom(c, PROC_OBJECTS, {
                target: [0, 1.05, 0],
                az: 0.6,
                el: 0.6,
                dist: 12.5,
                fog: "#1C2417",
                sweep: 0.5,
                tilt: 0.2,
            })
        } catch (e) {
            return
        }
        if (motion !== "on") {
            room.render(1, 0, 0, 1)
            const ro = new ResizeObserver(() => {
                if (room) room.render(1, 0, 0, 1)
            })
            ro.observe(c)
            return () => {
                ro.disconnect()
                if (room) room.dispose()
            }
        }
        let visible = true
        const io = "IntersectionObserver" in window
            ? new IntersectionObserver(
                  (es) => {
                      visible = es[0].isIntersecting
                  },
                  { threshold: 0.01 }
              )
            : null
        if (io) io.observe(c)
        let raf = 0
        const draw = () => {
            if (visible && room) {
                room.render(procP.current, ptr.current[0], ptr.current[1], 1)
            }
            raf = requestAnimationFrame(draw)
        }
        raf = requestAnimationFrame(draw)
        return () => {
            cancelAnimationFrame(raf)
            if (io) io.disconnect()
            if (room) room.dispose()
        }
    }, [motion])



    return (
        <section
            ref={root}
            className="mc"
            id="top"
            data-motion={motion}
            lang={lang}
            style={style}
            aria-label={t.aria}
        >
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <style dangerouslySetInnerHTML={{ __html: EXTRA_CSS }} />
            {motion === "on" && !isCanvas && !booted ? (
                <Boot count={count} out={bootOut} label={t.boot} foot={t.bootFoot} />
            ) : null}
            {motion === "on" && !isCanvas ? <Cursor /> : null}
            {motion === "on" && !isCanvas ? <div className="mc-curtain" data-on={leaving} aria-hidden="true" /> : null}
            <div className="mc-progress" aria-hidden="true"><i /></div>

            <nav className="mc-nav">
                <a className="mc-brand" href={URLS.home} onClick={(e) => { e.preventDefault(); if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "smooth" }) }}>
                    Mosa<span>Cucina</span>
                </a>
                <div className="mc-nav-links">
                    {[[t.nav[0], URLS.services], [t.nav[1], URLS.realisations], [t.nav[2], URLS.about], [t.nav[3], URLS.contact]].map(([label, url]) => (
                        <a key={url} href={url} onClick={(e) => { e.preventDefault(); nav(url) }}>{label}</a>
                    ))}
                </div>
                <div className="mc-nav-act">
                    <LangToggle lang={lang} label={t.langLabel} onChange={choose} />
                    <button className="mc-menu-btn" type="button" aria-expanded={menu} onClick={() => setMenu(true)}>
                        {t.menu} <i aria-hidden="true" />
                    </button>
                </div>
            </nav>

            <Menu
                open={menu}
                onClose={() => setMenu(false)}
                lang={lang}
                t={t}
                onNav={nav}
                whatsapp={wa}
            />

            
            <header className="mc-hero" data-sc="hero">
                <div className="mc-hero-stage" data-stage="">
                    <div className="mc-hero-top">
                        <p className="mc-meta">{t.heroMeta}</p>
                        <div className="mc-hero-side">
                            <p>{t.lead}</p>
                            <div className="mc-acts">
                                <a className="mc-b" href={URLS.contact} onClick={(e) => { e.preventDefault(); nav(URLS.contact) }}>
                                    {t.start} <i aria-hidden="true">→</i>
                                </a>
                                <a className="mc-b mc-b--ghost" href={URLS.realisations} onClick={(e) => { e.preventDefault(); nav(URLS.realisations) }}>
                                    {t.seeWork} <i aria-hidden="true">↗</i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <h1 className="mc-h1">
                        {t.h1.map((line, i) => (
                            <span className="mc-l" key={i}><span>{line}</span></span>
                        ))}
                    </h1>
                    <div className="mc-room">
                        <canvas ref={heroRef} aria-hidden="true" />
                        <div className="mc-labels" aria-hidden="true">
                            {t.labels.map((l, i) => (
                                <span className={"mc-label mc-label--" + (i + 1)} key={i}>
                                    <i />{l}
                                </span>
                            ))}
                        </div>
                        <p className="mc-room-cap">{t.roomCap}</p>
                    </div>
                    <div className="mc-hero-foot">
                        <span className="mc-big" aria-hidden="true">{t.footBig}</span>
                        <span className="mc-scroll">{t.scroll} <i aria-hidden="true">↓</i></span>
                    </div>
                </div>
            </header>

            <section className="pg-sec" data-rv>
                <div className="mc-wrap">
                    <p className="mc-kicker">{t.sEye}</p>
                    <h2>{t.sTitle}</h2>
                    <p className="pglead">{t.sLead}</p>
                    <div className="pg-chap-grid">
                        {CHAPTERS.map((c, i) => {
                            const x = c[lang]
                            return (
                                <article className="pg-chap" key={i}>
                                    <span className="pg-chap-num">{pad2(i + 1)}</span>
                                    <figure className="pg-chap-fig">
                                        <img src={c.img} alt={x.alt} loading="lazy" />
                                    </figure>
                                    <p className="pg-chap-kind">{x.name}</p>
                                    <h3>{x.title}</h3>
                                    <p className="pg-chap-text">{x.text}</p>
                                    <ul className="pg-points">
                                        {x.points.map((p, j) => (
                                            <li key={j}>{p}</li>
                                        ))}
                                    </ul>
                                    <dl className="pg-specs">
                                        {x.specs.map((s, j) => (
                                            <div key={j}>
                                                <dt>{s[0]}</dt>
                                                <dd>{s[1]}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                    <a className="mc-b mc-b--ghost" href={URLS.contact} onClick={(e) => { e.preventDefault(); nav(URLS.contact) }}>
                                        {x.cta} <i aria-hidden="true">→</i>
                                    </a>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            <section className="mc-proc" data-sc="proc">
                <div className="mc-proc-stage" data-stage="">
                    <canvas ref={procRef} className="mc-proc-canvas" aria-hidden="true" />
                    <div className="mc-proc-glow" aria-hidden="true" />
                    <div className="mc-proc-in">
                        <div className="mc-proc-copy">
                            <p className="mc-kicker">{t.pEye}</p>
                            <h2>{t.pTitle}</h2>
                            <p>{t.pLead}</p>
                            <ul className="mc-steps">
                                {t.acts.map((row, i) => (
                                    <li key={i} data-on={i <= act ? "true" : "false"}>
                                        <span>{row[0]}</span>
                                        <b>{row[2]}</b>
                                        <p>{row[3]}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mc-proc-meta">
                            <div className="mc-proc-bar">
                                <i />
                            </div>
                            <span>
                                {(t.acts[act] || t.acts[0])[1]} — {pad2(act + 1)} / 03
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mc-mat" data-rv>
                <div className="mc-band" aria-hidden="true">
                    <div className="mc-band-track">
                        {[0, 1].map((k) => (
                            <div className="mc-band-set" key={k}>
                                {t.matBand.map((m, i) => (
                                    <span key={i}>{m}</span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mc-wrap mc-mat-grid">
                    <div className="mc-mat-copy">
                        <p className="mc-kicker">{t.matEye}</p>
                        <h2>{t.matTitle}</h2>
                        <p>{t.matLead}</p>
                        <div className="mc-acts">
                            <a
                                className="mc-b mc-b--ghost"
                                href={URLS.contact}
                                onClick={(e) => {
                                    e.preventDefault()
                                    nav(URLS.contact)
                                }}
                            >
                                {lang === "fr" ? "Visiter le showroom" : "Visit the showroom"}{" "}
                                <i aria-hidden="true">↗</i>
                            </a>
                        </div>
                    </div>
                    <figure className="mc-mat-fig">
                        <img src={heroImage} alt={t.matCap} loading="lazy" />
                        <figcaption>{t.matCap}</figcaption>
                    </figure>
                </div>
            </section>

            <Faq lang={lang} eye={t.faqEye} title={t.faqTitle} items={t.faq} />


            
        <section className="mc-contact" data-rv>
                <div className="mc-wrap">
                    <p className="mc-kicker">{t.cEye}</p>
                    <h2>{t.cTitle}</h2>
                    <p className="mc-contact-lead">{t.cLead}</p>
                    <div className="mc-acts">
                        <a
                            className="mc-b"
                            href={URLS.contact}
                            onClick={(e) => {
                                e.preventDefault()
                                nav(URLS.contact)
                            }}
                        >
                            {t.cStart} <i aria-hidden="true">→</i>
                        </a>
                        <a
                            className="mc-b mc-b--ghost"
                            href={"https://wa.me/" + wa}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {t.cWa} <i aria-hidden="true">↗</i>
                        </a>
                    </div>
                    <div className="mc-cgrid">
                        <div>
                            <b>{t.cLabels[0]}</b>
                            <a href="mailto:bonjour@mosacucina.ma">bonjour@mosacucina.ma</a>
                        </div>
                        <div>
                            <b>{t.cLabels[1]}</b>
                            <a href="tel:+212662585897">+212 662 585 897</a>
                        </div>
                        <div>
                            <b>{t.cLabels[2]}</b>
                            <a
                                href="https://www.instagram.com/mosacucina"
                                target="_blank"
                                rel="noreferrer"
                            >
                                @mosacucina <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                    </div>
                    <div className="mc-foot">
                        <span>{t.cFoot[0]}</span>
                        <span>{t.cFoot[1]}</span>
                        <span>
                            {t.cLegal} ·{" "}
                            <a
                                href="#top"
                                onClick={(e) => {
                                    e.preventDefault()
                                    window.scrollTo({ top: 0, behavior: "smooth" })
                                }}
                            >
                                {t.cTop}
                            </a>
                        </span>
                    </div>
                </div>
            </section>
            </section>
    )
}

addPropertyControls(MosaServicesKinetic, {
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


