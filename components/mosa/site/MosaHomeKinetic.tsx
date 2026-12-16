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

const U = (id: string, w = 1400) =>
    "https://images.unsplash.com/photo-" +
    id +
    "?auto=format&fit=crop&q=80&w=" +
    w

const WORKS: {
    img: string
    fr: [string, string, string, string]
    en: [string, string, string, string]
}[] = [
    {
        img: U("1609347744403-2306e8a9ae27", 1200),
        fr: ["Cuisine Dar Bouazza", "Cuisine · Casablanca", "Noyer d’Amérique rainuré & quartzite Taj Mahal", "54 m² · 6 semaines"],
        en: ["Dar Bouazza kitchen", "Kitchen · Casablanca", "American walnut & Taj Mahal quartzite", "54 m² · 6 weeks"],
    },
    {
        img: U("1751806524616-47dd4fabd68d", 1200),
        fr: ["Dressing Villa Anfa", "Dressing · Casablanca", "Noyer Canaletto & marbre Calacatta Gold", "48 m² · 7 semaines"],
        en: ["Villa Anfa wardrobe", "Wardrobe · Casablanca", "Canaletto walnut & Calacatta Gold marble", "48 m² · 7 weeks"],
    },
    {
        img: U("1701422052139-e72ee5e67249", 1200),
        fr: ["Mobilier Riad Marrakech", "Mobilier · Marrakech", "Chêne teinté olive & cannelures", "28 ml · 4 semaines"],
        en: ["Marrakech riad furniture", "Furniture · Marrakech", "Olive-stained oak & fluting", "28 lm · 4 weeks"],
    },
    {
        img: U("1765766601532-90e9b96320c8", 1200),
        fr: ["Cuisine Anfa", "Cuisine · Casablanca", "Laque mate terre cuite & granit noir", "32 m² · 6 semaines"],
        en: ["Anfa kitchen", "Kitchen · Casablanca", "Matte terracotta lacquer & black granite", "32 m² · 6 weeks"],
    },
]

const T = {
    fr: {
        aria: "Accueil Mosa Cucina",
        langLabel: "Langue",
        menu: "Menu",
        close: "Fermer",
        nav: ["Services", "Réalisations", "À propos", "Contact"],
        navUrls: [URLS.services, URLS.realisations, URLS.about, URLS.contact],
        heroKicker: "01 / Accueil — Mosa Cucina",
        heroMeta: "Design & fabrication\nCasablanca, Maroc",
        h1: ["Cuisines,", "dressings", "et mobilier."],
        lead: "Une cuisine dessinée comme une pièce de la maison. Nous dessinons, fabriquons et posons chaque pièce — de la cuisine ouverte au dressing qui se referme comme un écrin.",
        start: "Démarrer un projet",
        seeWork: "Voir les réalisations",
        scroll: "Faites défiler",
        heroImgCap: ["Îlot en marbre", "Façades en noyer", "Lumière en laiton"],
        marquee: ["Cuisines", "Dressings", "Mobilier", "Sur mesure", "Fait à la main", "Casablanca · Marrakech · Rabat"],
        stEye: "02 / Approche",
        stLead: "Trois principes, une seule maison. Chaque projet part de votre pièce, de sa lumière et de vos gestes — jamais d’un catalogue.",
        principles: [
            ["La lumière d’abord", "Nous dessinons avec les fenêtres, pas contre elles. Chaque plan de travail reçoit la lumière au bon moment de la journée."],
            ["La matière ensuite", "Noyer, marbre, laiton brossé, verre fumé. Vous touchez les finitions au showroom avant qu’elles n’entrent chez vous."],
            ["Le geste enfin", "Une porte qui ferme sans bruit, un tiroir qui vient à vous, un angle qui ne dépasse pas. Le détail est la structure."],
        ],
        tags: ["Cuisines", "Dressings", "Mobilier", "Sur mesure"],
        wEye: "03 / Réalisations",
        wTitle: ["Quatre projets,", "quatre manières", "d’habiter."],
        wLead: "Chaque pièce raconte une maison. Découvrez les matières, les surfaces et les délais de chaque réalisation.",
        wAll: "Toutes les réalisations",
        wView: "Voir le projet",
        pEye: "04 / De l’idée à la pose",
        pTitle: ["De l’esquisse", "à la pose."],
        pVertical: "POSE.",
        pLead: "Le même atelier vous suit du premier relevé à la réception. Rien ne change de main, rien ne se perd en route.",
        acts: [
            ["01", "L’espace", "On écoute la pièce.", "Cotes, lumière, circulation : le projet part de chez vous, pas d’un catalogue."],
            ["02", "Le dessin", "On met la matière sur la table.", "Vous touchez les chants, les poignées, les pierres. On arrête la finition ensemble."],
            ["03", "La pose", "On assemble, on règle, on nettoie.", "Chaque caisson est monté à blanc à l’atelier, puis posé et réglé chez vous."],
        ],
        pScroll: "Défilez pour explorer",
        cEye: "05 / Votre prochain projet",
        cTitle: ["Créons-la", "ensemble."],
        cLead: "Une pièce, une maison, un plan d’architecte. Dites-nous où vous en êtes : nous revenons vers vous avec les bonnes questions.",
        cStart: "Démarrer un projet",
        cWa: "Écrire sur WhatsApp",
        cLabels: ["Écrire", "Appeler", "Suivre"],
        cMail: "bonjour@mosacucina.ma",
        cPhone: "+212 662 585 897",
        cInsta: "@mosacucina",
        cFoot: ["Mosa Cucina — Atelier de cuisine et mobilier sur mesure", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Retour en haut",
        basedIn: "Basé à Casablanca, Maroc",
        menuTitle: "Navigation",
    },
    en: {
        aria: "Mosa Cucina home",
        langLabel: "Language",
        menu: "Menu",
        close: "Close",
        nav: ["Services", "Work", "About", "Contact"],
        navUrls: [URLS.services, URLS.realisations, URLS.about, URLS.contact],
        heroKicker: "01 / Home — Mosa Cucina",
        heroMeta: "Design & build\nCasablanca, Morocco",
        h1: ["Kitchens,", "wardrobes", "and furniture."],
        lead: "A kitchen composed like a room of the house. We draw, build and install every piece — from the open kitchen to the wardrobe that closes like a jewel box.",
        start: "Start a project",
        seeWork: "See the work",
        scroll: "Scroll",
        heroImgCap: ["Marble island", "Walnut fronts", "Brass light"],
        marquee: ["Kitchens", "Wardrobes", "Furniture", "Bespoke", "Handmade", "Casablanca · Marrakech · Rabat"],
        stEye: "02 / Approach",
        stLead: "Three principles, one house. Every project starts from your room, its light and your gestures — never from a catalogue.",
        principles: [
            ["Light first", "We design with the windows, not against them. Every worktop receives light at the right hour of the day."],
            ["Material second", "Walnut, marble, brushed brass, smoked glass. You touch the finishes in the showroom before they enter your home."],
            ["Gesture last", "A door that closes without a sound, a drawer that comes to you, an edge that does not protrude. Detail is structure."],
        ],
        tags: ["Kitchens", "Wardrobes", "Furniture", "Bespoke"],
        wEye: "03 / Selected work",
        wTitle: ["Four projects,", "four ways", "of living."],
        wLead: "Every piece tells a home. Discover the materials, surfaces and timelines of each project.",
        wAll: "All projects",
        wView: "View project",
        pEye: "04 / From idea to install",
        pTitle: ["From the first", "sketch to the", "last key."],
        pVertical: "INSTALL.",
        pLead: "The same workshop follows you from the first measurement to the handover. Nothing changes hands, nothing gets lost on the way.",
        acts: [
            ["01", "Space", "We listen to the room.", "Measurements, light, circulation: the project starts in your home, not in a catalogue."],
            ["02", "Drawing", "We put the material on the table.", "You touch the edges, the handles, the stone. We settle the finish together."],
            ["03", "Install", "We assemble, adjust, clean.", "Every unit is dry-assembled in the workshop, then installed and adjusted in your home."],
        ],
        pScroll: "Scroll to explore",
        cEye: "05 / Your next project",
        cTitle: ["Let’s build", "it together."],
        cLead: "A room, a house, an architect’s plan. Tell us where you are: we come back with the right questions.",
        cStart: "Start a project",
        cWa: "Message on WhatsApp",
        cLabels: ["Write", "Call", "Follow"],
        cMail: "bonjour@mosacucina.ma",
        cPhone: "+212 662 585 897",
        cInsta: "@mosacucina",
        cFoot: ["Mosa Cucina — Kitchen and bespoke furniture atelier", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Back to top",
        basedIn: "Based in Casablanca, Morocco",
        menuTitle: "Navigation",
    },
}

const CSS = String.raw`
@import url("https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap");
.rk{--bg:#F0F0F7;--ink:#111219;--accent:#2E3BFF;--mut:#6F707D;--mut2:#A2A3B0;--line:#E2E2EB;--card:#FFFFFF;--e:cubic-bezier(.22,1,.36,1);container-type:inline-size;position:relative;width:100%;background:var(--bg);color:var(--ink);font-family:"Inter",system-ui,-apple-system,sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;overflow-x:clip}
.rk *{box-sizing:border-box;margin:0;padding:0}
.rk a{color:inherit;text-decoration:none}
.rk img{display:block;max-width:100%}
.rk ::selection{background:var(--accent);color:#fff}
.rk button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.rk-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:clamp(20px,4cqw,64px);padding-right:clamp(20px,4cqw,64px)}

.rk-lab{display:flex;align-items:center;gap:1.2cqw;font-size:clamp(9px,0.72cqw,11px);letter-spacing:.32cqw;text-transform:uppercase;color:var(--mut);font-weight:500;white-space:nowrap}
.rk-lab i{font-style:normal;color:var(--accent)}
.rk-lab--inv{color:var(--mut2)}
.rk-lab--inv i{color:#8FA0FF}

.rk-disp{font-weight:500;letter-spacing:-.035em;line-height:.98}
.rk-line{display:block;overflow:hidden;padding-bottom:.06em;margin-bottom:-.06em}
.rk-line>span{display:block;transform:translateY(115%);transition:transform 1s var(--e)}
.rk-in .rk-line>span,.rk-static .rk-line>span{transform:none}
.rk-echo{position:relative}
.rk-echo::after{content:attr(data-echo);position:absolute;inset:0;color:transparent;-webkit-text-stroke:1px rgba(17,18,25,.14);transform:translate(2.5%,3.5%);pointer-events:none;user-select:none;white-space:pre-wrap}

.rk-rv{opacity:0;transform:translateY(28px);transition:opacity .9s var(--e),transform .9s var(--e)}
.rk-in.rk-rv,.rk-static .rk-rv{opacity:1;transform:none}

.rk-grain{position:fixed;inset:-50%;width:200%;height:200%;pointer-events:none;z-index:90;opacity:.05;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");animation:rkGrain 8s steps(10) infinite}
@keyframes rkGrain{0%,100%{transform:translate(0,0)}10%{transform:translate(-5%,-8%)}30%{transform:translate(3%,-12%)}50%{transform:translate(8%,4%)}70%{transform:translate(-9%,6%)}90%{transform:translate(4%,10%)}}

.rk-cur{position:fixed;left:0;top:0;width:34px;height:34px;border:1px solid rgba(46,59,255,.55);border-radius:50%;pointer-events:none;z-index:120;transition:width .3s var(--e),height .3s var(--e),background-color .3s var(--e),border-color .3s var(--e);mix-blend-mode:multiply}
.rk-cur.on{width:64px;height:64px;background:rgba(46,59,255,.08);border-color:var(--accent)}
.rk-cur.hide{opacity:0;transition:opacity .3s}
@media (pointer:coarse){.rk-cur{display:none}}

.rk-boot{position:fixed;inset:0;z-index:200;background:var(--bg);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(20px,4cqw,56px);transition:transform 1s var(--e)}
.rk-boot.out{transform:translateY(-101%)}
.rk-boot-top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
.rk-boot-word{font-size:clamp(28px,5cqw,72px);font-weight:500;letter-spacing:-.03em;line-height:1}
.rk-boot-meta{font-size:clamp(9px,.8cqw,11px);letter-spacing:.3cqw;text-transform:uppercase;color:var(--mut)}
.rk-boot-bar{height:1px;background:var(--line);position:relative;overflow:hidden}
.rk-boot-bar i{position:absolute;inset:0;background:var(--accent);transform-origin:left;transform:scaleX(0)}
.rk-boot-count{font-size:clamp(10px,.85cqw,12px);letter-spacing:.25cqw;color:var(--mut);font-variant-numeric:tabular-nums}

.rk-head{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:clamp(14px,2cqw,26px) clamp(20px,4cqw,64px);transition:background-color .4s var(--e),backdrop-filter .4s var(--e)}
.rk-head.scrolled{background:rgba(240,240,247,.78);-webkit-backdrop-filter:blur(16px) saturate(140%);backdrop-filter:blur(16px) saturate(140%);border-bottom:1px solid var(--line)}
.rk-brand{font-size:clamp(13px,1.05cqw,16px);font-weight:600;letter-spacing:-.01em;display:flex;align-items:baseline;gap:.6cqw}
.rk-brand em{font-style:normal;font-weight:400;color:var(--mut)}
.rk-head-r{display:flex;align-items:center;gap:clamp(10px,1.4cqw,20px)}
.rk-navlinks{display:flex;gap:clamp(12px,1.8cqw,28px)}
.rk-navlinks a{font-size:clamp(10px,.85cqw,12.5px);letter-spacing:.14cqw;text-transform:uppercase;color:var(--ink);opacity:.72;transition:opacity .25s}
.rk-navlinks a:hover{opacity:1}
.rk-menu-btn{display:inline-flex;align-items:center;gap:.7cqw;font-size:clamp(10px,.85cqw,12.5px);letter-spacing:.18cqw;text-transform:uppercase;padding:.7cqw 1.4cqw;border:1px solid var(--ink);border-radius:999px;transition:background-color .3s,color .3s,border-color .3s}
.rk-menu-btn:hover{background:var(--ink);color:var(--bg)}
.rk-lang{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden}
.rk-lang button{font-size:clamp(9px,.75cqw,11px);letter-spacing:.1cqw;padding:.5cqw .9cqw;color:var(--mut);transition:background-color .25s,color .25s}
.rk-lang button.on{background:var(--ink);color:var(--bg)}
@media (max-width:900px){.rk-navlinks{display:none}}

.rk-menu{position:fixed;inset:0;z-index:150;background:var(--ink);color:var(--bg);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(20px,4cqw,56px);clip-path:inset(0 0 100% 0);transition:clip-path .8s var(--e),visibility 0s .8s;visibility:hidden}
.rk-menu.open{clip-path:inset(0 0 0% 0);visibility:visible;transition:clip-path .8s var(--e)}
.rk-menu-top{display:flex;justify-content:space-between;align-items:center}
.rk-menu-close{font-size:clamp(10px,.85cqw,12.5px);letter-spacing:.18cqw;text-transform:uppercase;border:1px solid rgba(240,240,247,.4);border-radius:999px;padding:.7cqw 1.4cqw;transition:border-color .3s}
.rk-menu-close:hover{border-color:var(--bg)}
.rk-menu-links{display:flex;flex-direction:column}
.rk-menu-links a{font-size:clamp(34px,7.5cqw,110px);font-weight:500;letter-spacing:-.03em;line-height:1.08;display:flex;align-items:baseline;gap:2cqw;padding:.35cqw 0;opacity:0;transform:translateY(40px);transition:opacity .7s var(--e),transform .7s var(--e),color .3s}
.rk-menu.open .rk-menu-links a{opacity:1;transform:none}
.rk-menu-links a small{font-size:clamp(9px,.8cqw,12px);letter-spacing:.3cqw;color:var(--mut2);font-weight:400}
.rk-menu-links a:hover{color:#8FA0FF}
.rk-menu-bot{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}
.rk-menu-note{font-size:clamp(9px,.8cqw,11px);letter-spacing:.28cqw;text-transform:uppercase;color:var(--mut2)}

.rk-hero{min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(96px,13cqw,170px) 0 clamp(24px,3cqw,44px);position:relative}
.rk-hero-top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:auto;padding-top:clamp(10px,4cqw,60px)}
.rk-hero-meta{font-size:clamp(9px,.8cqw,11px);letter-spacing:.26cqw;text-transform:uppercase;color:var(--mut);line-height:1.9;text-align:right;white-space:pre-line}
.rk-hero h1{font-size:clamp(46px,10.5cqw,170px)}
.rk-hero-sub{display:grid;grid-template-columns:1.2fr .8fr;gap:clamp(20px,4cqw,80px);align-items:end;margin-top:clamp(28px,4cqw,64px)}
.rk-hero-lead{font-size:clamp(13px,1.25cqw,18px);line-height:1.65;color:var(--mut);max-width:52ch;text-wrap:pretty}
.rk-hero-acts{display:flex;gap:12px;flex-wrap:wrap}
.rk-btn{display:inline-flex;align-items:center;gap:.8cqw;height:clamp(46px,4.4cqw,58px);padding:0 clamp(18px,2cqw,30px);border-radius:999px;background:var(--ink);color:var(--bg);font-size:clamp(11px,.95cqw,14px);letter-spacing:.08cqw;font-weight:500;transition:background-color .3s,color .3s,transform .15s var(--e);white-space:nowrap}
.rk-btn:hover{background:var(--accent)}
.rk-btn:active{transform:scale(.97)}
.rk-btn--ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(17,18,25,.35)}
.rk-btn--ghost:hover{background:rgba(17,18,25,.05);color:var(--ink)}
.rk-hero-scroll{display:flex;align-items:center;gap:1cqw;font-size:clamp(9px,.8cqw,11px);letter-spacing:.3cqw;text-transform:uppercase;color:var(--mut2)}
.rk-hero-scroll i{display:block;width:1px;height:clamp(30px,3.4cqw,48px);background:linear-gradient(var(--mut2),transparent);animation:rkDrop 1.8s var(--e) infinite}
@keyframes rkDrop{0%{transform:scaleY(0);transform-origin:top}45%{transform:scaleY(1);transform-origin:top}55%{transform:scaleY(1);transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
.rk-hero-img{margin-top:clamp(28px,4cqw,56px);position:relative}
.rk-hero-img{position:relative}
.rk-hero-img .ph{position:relative;border-radius:clamp(12px,1.4cqw,22px);overflow:hidden;aspect-ratio:21/9;background:#E4E4EE}
.rk-hero-img img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--e)}
.rk-hero-img:hover img{transform:scale(1.03)}
.rk-hero-img .cap{position:absolute;left:clamp(12px,1.6cqw,24px);bottom:clamp(12px,1.6cqw,24px);z-index:90;display:flex;gap:clamp(10px,1.6cqw,24px);flex-wrap:wrap}
.rk-hero-img .cap span{font-size:clamp(9px,.75cqw,11px);letter-spacing:.24cqw;text-transform:uppercase;color:#fff;background:rgba(17,18,25,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.7cqw 1.2cqw;border-radius:999px}
@media (max-width:900px){.rk-hero-sub{grid-template-columns:1fr}.rk-hero-scroll{align-items:flex-start}}

.rk-mq{overflow:hidden;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:clamp(14px,2cqw,28px) 0;position:relative}
.rk-mq-in{display:flex;width:max-content;animation:rkMq 30s linear infinite}
.rk-mq-in>span{display:flex}
.rk-mq-in span{font-size:clamp(22px,3.4cqw,54px);font-weight:500;letter-spacing:-.02em;white-space:nowrap;padding-right:3cqw;color:var(--ink)}
.rk-mq-in span i{font-style:normal;color:var(--accent);padding:0 1.5cqw}
@keyframes rkMq{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.rk-mq-in{animation:none}.rk-grain{animation:none}.rk-hero-scroll i{animation:none}}

.rk-sec{padding:clamp(70px,10cqw,160px) 0;position:relative}
.rk-sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:clamp(20px,4cqw,80px);margin-bottom:clamp(36px,6cqw,96px)}
.rk-sec-head h2{font-size:clamp(36px,7.6cqw,120px)}
.rk-sec-side{max-width:34ch;font-size:clamp(12px,1.1cqw,16px);line-height:1.7;color:var(--mut);padding-bottom:.6cqw}

.rk-tags{display:flex;gap:clamp(8px,1cqw,14px);flex-wrap:wrap;margin-top:clamp(30px,4cqw,60px)}
.rk-tag{font-size:clamp(10px,.85cqw,13px);letter-spacing:.2cqw;text-transform:uppercase;padding:.9cqw 1.8cqw;border:1px solid var(--line);border-radius:999px;color:var(--mut);transition:border-color .3s,color .3s,background-color .3s}
.rk-tag:hover{border-color:var(--accent);color:var(--accent)}
.rk-prin{margin-top:clamp(48px,7cqw,110px);border-top:1px solid var(--line)}
.rk-prin>div{display:grid;grid-template-columns:.5fr 1fr 1.4fr;gap:clamp(16px,3cqw,56px);padding:clamp(22px,3cqw,44px) 0;border-bottom:1px solid var(--line);align-items:baseline;transition:background-color .4s var(--e),padding-left .4s var(--e)}
.rk-prin>div:hover{background:rgba(255,255,255,.6);padding-left:1.4cqw}
.rk-prin .n{font-size:clamp(10px,.85cqw,13px);letter-spacing:.24cqw;color:var(--accent);font-weight:600}
.rk-prin h3{font-size:clamp(20px,2.4cqw,38px);font-weight:500;letter-spacing:-.025em}
.rk-prin p{font-size:clamp(12px,1.05cqw,15px);line-height:1.7;color:var(--mut);max-width:56ch}
@media (max-width:900px){.rk-prin>div{grid-template-columns:1fr;gap:8px}}

.rk-works{display:grid;grid-template-columns:repeat(2,1fr);gap:clamp(18px,2.4cqw,36px)}
@media (max-width:1000px){.rk-works{grid-template-columns:1fr}}
.rk-work{background:var(--card);border-radius:clamp(14px,1.6cqw,24px);overflow:hidden;border:1px solid var(--line);display:flex;flex-direction:column;transition:transform .5s var(--e),box-shadow .5s var(--e)}
.rk-work:hover{transform:translateY(-6px);box-shadow:0 24px 60px -24px rgba(17,18,25,.22)}
.rk-work .ph{position:relative;aspect-ratio:3/2;overflow:hidden;background:#E4E4EE}
.rk-work .ph img{width:100%;height:100%;object-fit:cover;transition:transform 1s var(--e)}
.rk-work:hover .ph img{transform:scale(1.045)}
.rk-work .idx{position:absolute;left:clamp(12px,1.4cqw,20px);bottom:clamp(12px,1.4cqw,20px);font-size:clamp(9px,.8cqw,12px);letter-spacing:.2cqw;color:#fff;background:rgba(17,18,25,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.6cqw 1.1cqw;border-radius:999px;font-variant-numeric:tabular-nums}
.rk-work .view{position:absolute;right:clamp(12px,1.4cqw,20px);bottom:clamp(12px,1.4cqw,20px);display:inline-flex;align-items:center;gap:.6cqw;font-size:clamp(9px,.8cqw,12px);letter-spacing:.18cqw;text-transform:uppercase;color:#fff;background:var(--accent);padding:.8cqw 1.5cqw;border-radius:999px;opacity:0;transform:translateY(8px);transition:opacity .4s var(--e),transform .4s var(--e)}
.rk-work:hover .view{opacity:1;transform:none}
.rk-work .meta{padding:clamp(18px,2.2cqw,32px);display:flex;flex-direction:column;gap:clamp(8px,1cqw,14px);flex:1}
.rk-work .type{font-size:clamp(9px,.78cqw,12px);letter-spacing:.26cqw;text-transform:uppercase;color:var(--accent);font-weight:600}
.rk-work h3{font-size:clamp(20px,2.1cqw,34px);font-weight:500;letter-spacing:-.025em;line-height:1.1}
.rk-work .tag{font-size:clamp(12px,1.05cqw,15px);color:var(--mut);line-height:1.55}
.rk-work .foot{margin-top:auto;padding-top:clamp(10px,1.2cqw,18px);display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);font-size:clamp(9px,.78cqw,12px);letter-spacing:.18cqw;text-transform:uppercase;color:var(--mut2)}
.rk-work .foot b{color:var(--ink);font-weight:600}
.rk-works-more{margin-top:clamp(30px,4cqw,56px);display:flex;justify-content:center}

.rk-proc{display:grid;grid-template-columns:auto 1fr;gap:clamp(30px,6cqw,120px);align-items:start}
.rk-vtext{writing-mode:vertical-rl;font-size:clamp(40px,7cqw,110px);font-weight:500;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:1px rgba(17,18,25,.35);line-height:1;position:sticky;top:20vh;user-select:none}
.rk-acts{display:flex;flex-direction:column}
.rk-act{display:grid;grid-template-columns:auto 1fr;gap:clamp(20px,3cqw,60px);padding:clamp(26px,3.6cqw,56px) 0;border-top:1px solid var(--line)}
.rk-act:last-child{border-bottom:1px solid var(--line)}
.rk-act .no{font-size:clamp(11px,.9cqw,14px);letter-spacing:.24cqw;color:var(--accent);font-weight:600;padding-top:.6cqw}
.rk-act h3{font-size:clamp(22px,2.6cqw,42px);font-weight:500;letter-spacing:-.025em;margin-bottom:.6cqw}
.rk-act .lead2{font-size:clamp(13px,1.15cqw,17px);color:var(--ink);font-weight:500;margin-bottom:.5cqw}
.rk-act p{font-size:clamp(12px,1.05cqw,15px);line-height:1.7;color:var(--mut);max-width:58ch}
.rk-proc-foot{display:flex;justify-content:space-between;align-items:center;margin-top:clamp(26px,3cqw,48px);gap:20px;flex-wrap:wrap}
.rk-proc-count{font-size:clamp(10px,.85cqw,13px);letter-spacing:.26cqw;color:var(--mut2);font-variant-numeric:tabular-nums}
@media (max-width:900px){.rk-proc{grid-template-columns:1fr}.rk-vtext{position:static;writing-mode:horizontal-tb;-webkit-text-stroke:0;color:var(--mut2);font-size:clamp(28px,8cqw,54px)}}

.rk-contact{background:var(--ink);color:var(--bg);position:relative;overflow:hidden}
.rk-contact::before{content:"";position:absolute;inset:0;background:radial-gradient(60cqw 40cqw at 80% 0%,rgba(46,59,255,.16),transparent 60%);pointer-events:none}
.rk-contact h2{color:#F5F5FA}
.rk-contact .rk-sec-side{color:var(--mut2)}
.rk-contact-acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:clamp(28px,3.6cqw,52px)}
.rk-btn--w{background:var(--bg);color:var(--ink)}
.rk-btn--w:hover{background:var(--accent);color:#fff}
.rk-btn--inv{background:transparent;color:var(--bg);box-shadow:inset 0 0 0 1px rgba(240,240,247,.4)}
.rk-btn--inv:hover{background:rgba(240,240,247,.1);color:var(--bg)}
.rk-cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,3cqw,48px);margin-top:clamp(50px,7cqw,110px);padding-top:clamp(28px,4cqw,56px);border-top:1px solid rgba(240,240,247,.14)}
.rk-cgrid b{display:block;font-size:clamp(9px,.78cqw,12px);letter-spacing:.28cqw;text-transform:uppercase;color:var(--mut2);font-weight:500;margin-bottom:clamp(8px,1cqw,14px)}
.rk-cgrid a{font-size:clamp(14px,1.5cqw,22px);letter-spacing:-.01em;transition:color .3s}
.rk-cgrid a:hover{color:#8FA0FF}
.rk-foot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:clamp(40px,5cqw,80px);padding-top:clamp(20px,2.6cqw,36px);border-top:1px solid rgba(240,240,247,.14);font-size:clamp(9px,.8cqw,12px);letter-spacing:.2cqw;color:var(--mut2);text-transform:uppercase}
.rk-foot a{transition:color .3s}
.rk-foot a:hover{color:#fff}
@media (max-width:900px){.rk-cgrid{grid-template-columns:1fr;gap:22px}}

.rk-end{padding:clamp(20px,3cqw,40px) 0;background:var(--bg);border-top:1px solid var(--line)}
.rk-end-in{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.rk-end-brand{font-size:clamp(11px,.95cqw,14px);font-weight:600;letter-spacing:-.01em}
.rk-end-note{font-size:clamp(9px,.78cqw,12px);letter-spacing:.22cqw;text-transform:uppercase;color:var(--mut2)}

/* ---------- scroll shatter ---------- */
.rk-shatter{position:fixed;inset:0;z-index:80;pointer-events:none}
.rk-shatter-stage{position:absolute;transform-style:preserve-3d;perspective:1500px;will-change:transform,opacity}
.rk-shard{position:absolute;background-repeat:no-repeat;will-change:transform;backface-visibility:hidden}
.rk-shatter.on .rk-shard{box-shadow:inset 0 0 0 1px rgba(17,18,25,.30),inset 0 0 18px rgba(17,18,25,.12)}

.rk-wa{position:fixed;right:clamp(14px,2cqw,28px);bottom:clamp(14px,2cqw,28px);z-index:95;width:clamp(48px,4.6cqw,60px);height:clamp(48px,4.6cqw,60px);border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 32px -8px rgba(37,211,102,.55);transition:transform .3s var(--e)}
.rk-wa:hover{transform:scale(1.08)}
.rk-wa svg{width:55%;height:55%}
@media (max-width:700px){.rk-wa{display:none}}
`

const ss = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)
}

function Reveal(props: {
    children: React.ReactNode
    delay?: number
    className?: string
    style?: React.CSSProperties
    instant?: boolean
}) {
    const ref = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        if (props.instant) return
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(
            (es) => {
                es.forEach((e) => {
                    if (e.isIntersecting) {
                        el.classList.add("rk-in")
                        io.disconnect()
                    }
                })
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [props.instant])
    return (
        <div
            ref={ref}
            className={"rk-rv" + (props.instant ? " rk-in" : "") + (props.className ? " " + props.className : "")}
            style={{ transitionDelay: (props.delay || 0) + "ms", ...props.style }}
        >
            {props.children}
        </div>
    )
}

function Lines(props: { lines: string[] }) {
    return (
        <span>
            {props.lines.map((l, i) => (
                <span className="rk-line" key={i}>
                    <span>{l}</span>
                </span>
            ))}
        </span>
    )
}

function Marquee(props: { items: string[] }) {
    const row = (key: string) => (
        <span key={key} aria-hidden={key === "b"}>
            {props.items.map((it, i) => (
                <React.Fragment key={i}>
                    {it}
                    <i>✦</i>
                </React.Fragment>
            ))}
        </span>
    )
    return (
        <div className="rk-mq">
            <div className="rk-mq-in">
                {row("a")}
                {row("b")}
            </div>
        </div>
    )
}

/** @framerSupportedLayoutWidth any
 *  @framerSupportedLayoutHeight any */
export default function MosaHomeKinetic(props: {
    defaultLang?: "fr" | "en"
    heroImage?: string
    whatsapp?: string
    style?: React.CSSProperties
}) {
    const {
        defaultLang = "fr",
        heroImage = "https://framerusercontent.com/images/YkvqPrv043ny76MKJfsK0155WRo.png",
        whatsapp = "212662585897",
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    const [motion, setMotion] = React.useState(false)
    const [menu, setMenu] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const [count, setCount] = React.useState(isCanvas ? 100 : 0)
    const [bootOut, setBootOut] = React.useState(isCanvas)
    const t = T[lang]
    const wa = whatsapp.replace(/[^0-9]/g, "")
    const instant = isCanvas || !motion

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (!reduce) setMotion(true)
    }, [isCanvas])

    React.useEffect(() => {
        if (isCanvas) return
        if (!motion) {
            setCount(100)
            setBootOut(true)
            return
        }
        const t0 = performance.now()
        const dur = 1500
        let raf = 0
        let to = 0
        const step = (now: number) => {
            const v = Math.min(100, Math.round(((now - t0) / dur) * 100))
            setCount(v)
            if (v < 100) raf = requestAnimationFrame(step)
            else to = window.setTimeout(() => setBootOut(true), 350)
        }
        raf = requestAnimationFrame(step)
        return () => {
            cancelAnimationFrame(raf)
            window.clearTimeout(to)
        }
    }, [isCanvas, motion])

    React.useEffect(() => {
        if (isCanvas) return
        const onScroll = () => setScrolled(window.scrollY > 24)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [isCanvas])

    React.useEffect(() => {
        if (isCanvas) return
        document.body.style.overflow = menu ? "hidden" : ""
        return () => {
            document.body.style.overflow = ""
        }
    }, [menu, isCanvas])

    const curRef = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        if (isCanvas || !motion) return
        if (!window.matchMedia("(pointer:fine)").matches) return
        const el = curRef.current
        if (!el) return
        let x = -100, y = -100, tx = -100, ty = -100, raf = 0
        const move = (e: MouseEvent) => {
            tx = e.clientX
            ty = e.clientY
            el.classList.remove("hide")
        }
        const loop = () => {
            x += (tx - x) * 0.16
            y += (ty - y) * 0.16
            el.style.transform = "translate(" + (x - 17) + "px," + (y - 17) + "px)"
            raf = requestAnimationFrame(loop)
        }
        const over = (e: MouseEvent) => {
            const hot = (e.target as HTMLElement).closest("a,button,[data-hot]")
            el.classList.toggle("on", !!hot)
        }
        window.addEventListener("mousemove", move, { passive: true })
        window.addEventListener("mouseover", over, { passive: true })
        raf = requestAnimationFrame(loop)
        return () => {
            window.removeEventListener("mousemove", move)
            window.removeEventListener("mouseover", over)
            cancelAnimationFrame(raf)
        }
    }, [isCanvas, motion])

    const phRef = React.useRef<HTMLDivElement>(null)
    const stageRef = React.useRef<HTMLDivElement>(null)
    const shardEls = React.useRef<(HTMLDivElement | null)[]>([])
    const [shardBox, setShardBox] = React.useState<{
        x: number
        y: number
        w: number
        h: number
        r: number
    } | null>(null)
    const [shardImg, setShardImg] = React.useState<{ w: number; h: number } | null>(null)
    const [shardGrid, setShardGrid] = React.useState({ c: 0, r: 0 })

    React.useEffect(() => {
        if (isCanvas || !motion) return
        const measure = () => {
            const el = phRef.current
            if (!el) return
            const b = el.getBoundingClientRect()
            const rad = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
            setShardBox({
                x: b.left + window.scrollX,
                y: b.top + window.scrollY,
                w: b.width,
                h: b.height,
                r: rad,
            })
            setShardGrid({
                c: Math.max(8, Math.min(16, Math.round(b.width / 110))),
                r: Math.max(4, Math.min(9, Math.round(b.height / 110))),
            })
        }
        measure()
        const ro = new ResizeObserver(measure)
        if (phRef.current) ro.observe(phRef.current)
        window.addEventListener("resize", measure)
        return () => {
            ro.disconnect()
            window.removeEventListener("resize", measure)
        }
    }, [isCanvas, motion])

    React.useEffect(() => {
        if (isCanvas || !motion) return
        const im = new Image()
        im.onload = () => setShardImg({ w: im.naturalWidth, h: im.naturalHeight })
        im.src = heroImage
    }, [heroImage, isCanvas, motion])

    const shards = React.useMemo(() => {
        if (!shardBox || !shardImg || shardGrid.c < 1 || shardGrid.r < 1) return []
        const { w, h } = shardBox
        const scale = Math.max(w / shardImg.w, h / shardImg.h)
        const bgW = shardImg.w * scale
        const bgH = shardImg.h * scale
        const offX = (w - bgW) / 2
        const offY = (h - bgH) / 2
        const tw = w / shardGrid.c
        const th = h / shardGrid.r
        const rnd = (i: number, n: number) => {
            const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453
            return x - Math.floor(x)
        }
        const out: {
            key: number
            style: React.CSSProperties
            vx: number
            vy: number
            rot: number
            rx: number
            ry: number
            sc: number
            dl: number
            sp: number
        }[] = []
        for (let r = 0; r < shardGrid.r; r++) {
            for (let c = 0; c < shardGrid.c; c++) {
                const i = r * shardGrid.c + c
                const nx = ((c + 0.5) / shardGrid.c) * 2 - 1
                const ny = ((r + 0.5) / shardGrid.r) * 2 - 1
                const last = c === shardGrid.c - 1
                const lastR = r === shardGrid.r - 1
                out.push({
                    key: i,
                    style: {
                        left: c * tw,
                        top: r * th,
                        width: tw + 0.8,
                        height: th + 0.8,
                        backgroundImage: "url(" + heroImage + ")",
                        backgroundSize: bgW + "px " + bgH + "px",
                        backgroundPosition: offX - c * tw + "px " + (offY - r * th) + "px",
                        borderTopLeftRadius: c === 0 && r === 0 ? shardBox.r : 0,
                        borderTopRightRadius: last && r === 0 ? shardBox.r : 0,
                        borderBottomLeftRadius: c === 0 && lastR ? shardBox.r : 0,
                        borderBottomRightRadius: last && lastR ? shardBox.r : 0,
                    },
                    vx: nx * (0.7 + rnd(i, 1) * 0.7) + (rnd(i, 2) - 0.5) * 0.9,
                    vy: ny * (0.7 + rnd(i, 3) * 0.7) + (rnd(i, 4) - 0.5) * 0.9 - 0.25,
                    rot: (rnd(i, 5) - 0.5) * 56,
                    rx: (rnd(i, 6) - 0.5) * 36,
                    ry: (rnd(i, 7) - 0.5) * 36,
                    sc: 0.82 + rnd(i, 8) * 0.3,
                    dl: Math.min(0.55, (Math.sqrt(nx * nx + ny * ny) / 1.414) * 0.4 + rnd(i, 9) * 0.18),
                    sp: 0.75 + rnd(i, 10) * 0.6,
                })
            }
        }
        return out
    }, [shardBox, shardImg, shardGrid, heroImage])

    React.useEffect(() => {
        if (isCanvas || !motion || !shardBox || shards.length === 0) return
        const stage = stageRef.current
        if (!stage) return
        const els = shardEls.current
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const dist = Math.min(shardBox.w, shardBox.h) * 0.85
        let raf = 0
        const loop = (now: number) => {
            const p = Math.min(1, Math.max(0, window.scrollY / max))
            const s = ss(0.015, 0.14, p) * (1 - ss(0.8, 0.94, p))
            const glue = 1 - ss(0.0, 0.05, p)
            const drift = -Math.min(window.scrollY * 0.1, window.innerHeight * 0.16)
            stage.style.opacity = String(1 - ss(0.962, 0.992, p))
            stage.style.transform = "translate3d(0," + (-window.scrollY * glue + drift) + "px,0)"
            stage.classList.toggle("on", s > 0.02)
            for (let i = 0; i < shards.length; i++) {
                const sh = shards[i]
                const el = els[i]
                if (!el) continue
                const li = Math.min(1, Math.max(0, (s * 1.5 - sh.dl) / (1.5 - sh.dl)))
                if (li <= 0.001) {
                    el.style.transform = "none"
                    el.style.zIndex = ""
                    continue
                }
                const d = dist * sh.sp * li
                const fx = Math.sin(now * 0.0006 + i * 1.71) * 7 * li
                const fy = Math.cos(now * 0.0005 + i * 2.33) * 6 * li
                el.style.zIndex = String(Math.round(li * sh.sp * 30))
                el.style.transform =
                    "translate3d(" +
                    (sh.vx * d + fx) +
                    "px," +
                    (sh.vy * d + fy) +
                    "px,0)" +
                    " rotate(" +
                    sh.rot * li +
                    "deg)" +
                    " rotateX(" +
                    sh.rx * li +
                    "deg)" +
                    " rotateY(" +
                    sh.ry * li +
                    "deg)" +
                    " scale(" +
                    (1 + (sh.sc - 1) * li) +
                    ")"
            }
            raf = requestAnimationFrame(loop)
        }
        raf = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(raf)
    }, [isCanvas, motion, shardBox, shards])

    const choose = (l: Lang) => {
        setLang(l)
        try { window.localStorage.setItem("mosa-lang", l) } catch (e) {}
    }

    const workIdx = (i: number) =>
        String(i + 1).padStart(2, "0") + " / " + String(WORKS.length).padStart(2, "0")

    return (
        <section className={"rk" + (instant ? " rk-static" : "")} style={style} aria-label={t.aria}>
            <style>{CSS}</style>

            {!isCanvas && (
                <div className={"rk-boot" + (bootOut ? " out" : "")} aria-hidden={bootOut}>
                    <div className="rk-boot-top">
                        <div>
                            <div className="rk-boot-word">Mosa Cucina</div>
                            <div className="rk-boot-meta" style={{ marginTop: 10 }}>
                                Atelier de cuisine et mobilier sur mesure
                            </div>
                        </div>
                        <div className="rk-boot-meta" style={{ textAlign: "right" }}>
                            Design &amp; fabrication
                            <br />
                            Casablanca, Maroc
                        </div>
                    </div>
                    <div>
                        <div className="rk-boot-bar">
                            <i style={{ transform: "scaleX(" + count / 100 + ")" }} />
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
                            <span className="rk-boot-meta">Préchargeur — seq 001</span>
                            <span className="rk-boot-count">{String(count).padStart(3, "0")}%</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="rk-grain" aria-hidden="true" />
            {!isCanvas && motion && <div ref={curRef} className="rk-cur hide" aria-hidden="true" />}

            {!isCanvas && motion && shardBox && shards.length > 0 && (
                <div className="rk-shatter" aria-hidden="true">
                    <div
                        ref={stageRef}
                        className="rk-shatter-stage"
                        style={{
                            left: shardBox.x,
                            top: shardBox.y,
                            width: shardBox.w,
                            height: shardBox.h,
                        }}
                    >
                        {shards.map((sh) => (
                            <div
                                key={sh.key}
                                ref={(el) => {
                                    shardEls.current[sh.key] = el
                                }}
                                className="rk-shard"
                                style={sh.style}
                            />
                        ))}
                    </div>
                </div>
            )}

            <header className={"rk-head" + (scrolled ? " scrolled" : "")}>
                <a className="rk-brand" href={URLS.home}>
                    Mosa <em>Cucina</em>
                </a>
                <nav className="rk-navlinks" aria-label={t.menuTitle}>
                    {t.nav.map((n, i) => (
                        <a key={n} href={t.navUrls[i]}>
                            {n}
                        </a>
                    ))}
                </nav>
                <div className="rk-head-r">
                    <div className="rk-lang" role="group" aria-label={t.langLabel}>
                        <button className={lang === "fr" ? "on" : ""} onClick={() => choose("fr")}>
                            FR
                        </button>
                        <button className={lang === "en" ? "on" : ""} onClick={() => choose("en")}>
                            EN
                        </button>
                    </div>
                    <button className="rk-menu-btn" onClick={() => setMenu(true)} aria-expanded={menu}>
                        {t.menu}
                    </button>
                </div>
            </header>

            <div className={"rk-menu" + (menu ? " open" : "")} role="dialog" aria-modal="true" aria-hidden={!menu}>
                <div className="rk-menu-top">
                    <span className="rk-lab rk-lab--inv">
                        <i>●</i> {t.menuTitle}
                    </span>
                    <button className="rk-menu-close" onClick={() => setMenu(false)}>
                        {t.close} ✕
                    </button>
                </div>
                <nav className="rk-menu-links">
                    {t.nav.map((n, i) => (
                        <a
                            key={n}
                            href={t.navUrls[i]}
                            style={{ transitionDelay: menu ? 120 + i * 70 + "ms" : "0ms" }}
                            onClick={() => setMenu(false)}
                        >
                            {n}
                            <small>
                                0{i + 2} / 0{t.nav.length + 1}
                            </small>
                        </a>
                    ))}
                </nav>
                <div className="rk-menu-bot">
                    <span className="rk-menu-note">
                        {t.cFoot[1]} — {lang === "fr" ? "Démarrer un projet" : "Start a project"}
                    </span>
                </div>
            </div>

            <main>
                <section className="rk-hero">
                    <div className="rk-wrap" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                        <div className="rk-hero-top">
                            <Reveal instant={instant}>
                                <span className="rk-lab">
                                    <i>●</i> {t.heroKicker}
                                </span>
                            </Reveal>
                            <Reveal instant={instant} delay={80}>
                                <div className="rk-hero-meta">{t.heroMeta}</div>
                            </Reveal>
                        </div>

                        <Reveal instant={instant} delay={140}>
                            <h1 className="rk-disp rk-echo" data-echo={t.h1.join(" ")}>
                                <Lines lines={t.h1} />
                            </h1>
                        </Reveal>

                        <div className="rk-hero-sub">
                            <Reveal instant={instant} delay={260}>
                                <p className="rk-hero-lead">{t.lead}</p>
                            </Reveal>
                            <Reveal
                                instant={instant}
                                delay={340}
                                style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}
                            >
                                <div className="rk-hero-acts">
                                    <a className="rk-btn" href={URLS.contact}>
                                        {t.start} <span aria-hidden="true">→</span>
                                    </a>
                                    <a className="rk-btn rk-btn--ghost" href={URLS.realisations}>
                                        {t.seeWork}
                                    </a>
                                </div>
                                <div className="rk-hero-scroll">
                                    {t.scroll} <i aria-hidden="true" />
                                </div>
                            </Reveal>
                        </div>

                        <Reveal instant={instant} delay={420} className="rk-hero-img">
                            <div className="ph" ref={phRef}>
                                <img src={heroImage} alt={t.h1.join(" ")} loading="eager" />
                            </div>
                            <div className="cap">
                                {t.heroImgCap.map((c) => (
                                    <span key={c}>{c}</span>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                <Marquee items={t.marquee} />

                <section className="rk-sec">
                    <div className="rk-wrap">
                        <Reveal instant={instant}>
                            <span className="rk-lab">
                                <i>02</i> / {lang === "fr" ? "Approche" : "Approach"}
                            </span>
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                            <Reveal instant={instant} delay={80}>
                                <h2 className="rk-disp">
                                    <Lines
                                        lines={
                                            lang === "fr"
                                                ? ["Nous ne remplissons pas", "une pièce.", "Nous la mettons en scène."]
                                                : ["We don’t fill", "a room.", "We stage it."]
                                        }
                                    />
                                </h2>
                            </Reveal>
                            <Reveal instant={instant} delay={160} className="rk-sec-side">
                                {t.stLead}
                            </Reveal>
                        </div>

                        <Reveal instant={instant}>
                            <div className="rk-tags">
                                {t.tags.map((g) => (
                                    <span className="rk-tag" key={g}>
                                        {g}
                                    </span>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal instant={instant} className="rk-prin">
                            {t.principles.map((p, i) => (
                                <div key={p[0]}>
                                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                                    <h3>{p[0]}</h3>
                                    <p>{p[1]}</p>
                                </div>
                            ))}
                        </Reveal>
                    </div>
                </section>

                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <Reveal instant={instant}>
                            <span className="rk-lab">
                                <i>03</i> / {lang === "fr" ? "Réalisations" : "Work"} — {WORKS.length}{" "}
                                {lang === "fr" ? "projets" : "projects"}
                            </span>
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                            <Reveal instant={instant} delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.wTitle} />
                                </h2>
                            </Reveal>
                            <Reveal instant={instant} delay={160} className="rk-sec-side">
                                {t.wLead}
                            </Reveal>
                        </div>

                        <div className="rk-works">
                            {WORKS.map((w, i) => {
                                const d = lang === "fr" ? w.fr : w.en
                                return (
                                    <Reveal key={w.img} instant={instant} delay={i * 90}>
                                        <article className="rk-work">
                                            <div className="ph">
                                                <img src={w.img} alt={d[0]} loading="lazy" />
                                                <span className="idx">{workIdx(i)}</span>
                                                <a className="view" href={URLS.realisations}>
                                                    {t.wView} ↗
                                                </a>
                                            </div>
                                            <div className="meta">
                                                <span className="type">{d[1]}</span>
                                                <h3>{d[0]}</h3>
                                                <p className="tag">{d[2]}</p>
                                                <div className="foot">
                                                    <b>{d[3]}</b>
                                                    <span>{d[1].split("·")[1]}</span>
                                                </div>
                                            </div>
                                        </article>
                                    </Reveal>
                                )
                            })}
                        </div>
                        <Reveal instant={instant} className="rk-works-more">
                            <a className="rk-btn rk-btn--ghost" href={URLS.realisations}>
                                {t.wAll} <span aria-hidden="true">→</span>
                            </a>
                        </Reveal>
                    </div>
                </section>

                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <Reveal instant={instant}>
                            <span className="rk-lab">
                                <i>04</i> / {lang === "fr" ? "De l’idée à la pose" : "From idea to install"}
                            </span>
                        </Reveal>
                        <div className="rk-proc" style={{ marginTop: "clamp(30px,4cqw,64px)" }}>
                            <Reveal instant={instant} delay={80}>
                                <div className="rk-vtext" aria-hidden="true">
                                    {t.pVertical}
                                </div>
                            </Reveal>
                            <div>
                                <Reveal instant={instant} delay={120}>
                                    <h2
                                        className="rk-disp"
                                        style={{ fontSize: "clamp(38px,7cqw,112px)", marginBottom: "clamp(14px,2cqw,28px)" }}
                                    >
                                        <Lines lines={t.pTitle} />
                                    </h2>
                                </Reveal>
                                <Reveal instant={instant} delay={200}>
                                    <p
                                        style={{
                                            fontSize: "clamp(13px,1.2cqw,17px)",
                                            lineHeight: 1.7,
                                            color: "var(--mut)",
                                            maxWidth: "56ch",
                                            marginBottom: "clamp(20px,3cqw,44px)",
                                        }}
                                    >
                                        {t.pLead}
                                    </p>
                                </Reveal>
                                <Reveal instant={instant}>
                                    <div className="rk-acts">
                                        {t.acts.map((a) => (
                                            <div className="rk-act" key={a[0]}>
                                                <span className="no">{a[0]}</span>
                                                <div>
                                                    <h3>{a[1]}</h3>
                                                    <p className="lead2">{a[2]}</p>
                                                    <p>{a[3]}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Reveal>
                                <Reveal instant={instant} className="rk-proc-foot">
                                    <span className="rk-lab" style={{ color: "var(--mut2)" }}>
                                        ↓ {t.pScroll}
                                    </span>
                                    <span className="rk-proc-count">01 — 03</span>
                                </Reveal>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    className="rk-contact"
                    style={{ paddingTop: "clamp(70px,10cqw,160px)", paddingBottom: "clamp(40px,5cqw,80px)" }}
                >
                    <div className="rk-wrap" style={{ position: "relative" }}>
                        <Reveal instant={instant}>
                            <span className="rk-lab rk-lab--inv">
                                <i>05</i> / {lang === "fr" ? "Votre prochain projet" : "Your next project"}
                            </span>
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)", marginBottom: 0 }}>
                            <Reveal instant={instant} delay={80}>
                                <h2 className="rk-disp" style={{ color: "#F5F5FA" }}>
                                    <Lines lines={t.cTitle} />
                                </h2>
                            </Reveal>
                            <Reveal instant={instant} delay={160} className="rk-sec-side">
                                {t.cLead}
                            </Reveal>
                        </div>

                        <Reveal instant={instant} delay={220} className="rk-contact-acts">
                            <a className="rk-btn rk-btn--w" href={URLS.contact}>
                                {t.cStart} <span aria-hidden="true">→</span>
                            </a>
                            <a className="rk-btn rk-btn--inv" href={"https://wa.me/" + wa} target="_blank" rel="noreferrer">
                                {t.cWa} <span aria-hidden="true">↗</span>
                            </a>
                        </Reveal>

                        <Reveal instant={instant} className="rk-cgrid">
                            <div>
                                <b>{t.cLabels[0]}</b>
                                <a href={"mailto:" + t.cMail}>{t.cMail}</a>
                            </div>
                            <div>
                                <b>{t.cLabels[1]}</b>
                                <a href={"tel:+" + wa}>{t.cPhone}</a>
                            </div>
                            <div>
                                <b>{t.cLabels[2]}</b>
                                <a href="https://www.instagram.com/mosacucina" target="_blank" rel="noreferrer">
                                    {t.cInsta} ↗
                                </a>
                            </div>
                        </Reveal>

                        <Reveal instant={instant} className="rk-foot">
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
                                    {t.cTop} ↑
                                </a>
                            </span>
                        </Reveal>
                    </div>
                </section>

                <div className="rk-end">
                    <div className="rk-wrap rk-end-in">
                        <span className="rk-end-brand">Mosa Cucina — Atelier</span>
                        <span className="rk-end-note">{t.basedIn}</span>
                    </div>
                </div>
            </main>

            <a
                className="rk-wa"
                href={"https://wa.me/" + wa}
                target="_blank"
                rel="noreferrer"
                aria-label={t.cWa}
            >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            </a>
        </section>
    )
}

addPropertyControls(MosaHomeKinetic, {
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
