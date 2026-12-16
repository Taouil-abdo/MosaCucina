import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

type LightingMode = "daylight" | "golden" | "evening"
type Shape3D = "monolith" | "sphere" | "cylinder" | "prism"

interface ServicePillar {
    number: string
    title: string
    eyebrow: string
    tagline: string
    description: string
    photo: string
    alt: string
    href: string
    specs: string[]
    quote: string
}

const servicePillars: ServicePillar[] = [
    {
        number: "01",
        title: "Cuisines Monolithiques",
        eyebrow: "LE CŒUR SCULPTURAL DE LA MAISON",
        tagline: "L'équilibre parfait entre haute gastronomie et pureté architecturale.",
        description:
            "Conçues autour de vos gestes et de la lumière naturelle de votre pièce. Nos îlots en marbre massif sans joints apparents dialoguent avec des façades en noyer fumé et une aspiration invisible de pointe.",
        photo: "https://images.unsplash.com/photo-1771371282665-545256b20dca?auto=format&fit=crop&w=1600&q=85",
        alt: "Cuisine haute-couture en noyer fumé et îlot en marbre blanc",
        href: "/mosa-v1/cuisines",
        specs: ["Marbre Calacatta & Nero Marquina", "Quincaillerie Blum Onyx Black à vie", "Arrière-cuisine secrète intégrée", "Électroménager affleurant Gaggenau / Bora"],
        quote: "« Un monolithe minéral qui ancre l'espace de vie avec une majesté silencieuse. »",
    },
    {
        number: "02",
        title: "Dressings de Maître & Suites",
        eyebrow: "L'INTIMITÉ HAUTE-COUTURE",
        tagline: "L'élégance feutrée des plus grands salons parisiens dans votre chambre.",
        description:
            "Des dressings pensés comme des écrins précieux. Penderies rétroéclairées en ruban micro-LED 2700K, tiroirs compartimentés gainés de cuir pleine fleur, et vitrines en verre fumé bronze à profilés extra-fins.",
        photo: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?auto=format&fit=crop&w=1600&q=85",
        alt: "Dressing contemporain en bois cannelé avec penderies éclairées",
        href: "/mosa-v1/dressings",
        specs: ["Cuir pleine fleur italien cousu sellier", "Verre trempé teinté gris bronze", "Charnières invisibles à pivot intégré", "Coffre-fort et module joaillerie sur-mesure"],
        quote: "« Chaque tenue trouve sa place dans une atmosphère tamisée d'une douceur absolue. »",
    },
    {
        number: "03",
        title: "Ameublement & Boiseries d'Art",
        eyebrow: "CONTINUITÉ ARCHITECTURALE",
        tagline: "Des pièces de mobilier uniques intégrées aux volumes de votre intérieur.",
        description:
            "Bibliothèques monumentales toute hauteur, meubles TV suspendus avec socles en travertin romain et portes à pivot dissimulées. Nous créons un langage visuel cohérent pour chaque pièce de votre demeure.",
        photo: "https://images.unsplash.com/photo-1631048501813-f9eda5b0b527?auto=format&fit=crop&w=1600&q=85",
        alt: "Salon d'architecte avec grande bibliothèque sur-mesure et boiseries claires",
        href: "/mosa-v1/ameublement",
        specs: ["Socles suspendus en travertin brut", "Panneaux acoustiques en lattes de chêne", "Portes à fleur de mur invisibles", "Étagères grande portée sans fléchissement"],
        quote: "« L'ébénisterie prolonge l'architecture pour faire de votre salon une galerie privée. »",
    },
]

interface MaterialItem {
    id: string
    name: string
    category: string
    origin: string
    finish: string
    accentColor: string
    textureUrl: string
}

const luxuryMaterials: MaterialItem[] = [
    {
        id: "noyer",
        name: "Noyer Fumé Massif",
        category: "Ébénisterie Noble",
        origin: "Vallée de la Loire",
        finish: "Brossé profond mat 5 gloss",
        accentColor: "#6D4C30",
        textureUrl: "https://images.unsplash.com/photo-1611600700192-d87eaeed4f81?auto=format&fit=crop&w=500&q=80",
    },
    {
        id: "calacatta",
        name: "Calacatta Borghini",
        category: "Marbrerie Rare",
        origin: "Carrare, Italie",
        finish: "Adouci velours (Honed silk)",
        accentColor: "#C5B293",
        textureUrl: "https://images.unsplash.com/photo-1762304817469-1d6c808324ee?auto=format&fit=crop&w=500&q=80",
    },
    {
        id: "laiton",
        name: "Laiton Champagne Brossé",
        category: "Métallerie Fine",
        origin: "Milan, Italie",
        finish: "Brossage horizontal soyeux",
        accentColor: "#B89B64",
        textureUrl: "https://images.unsplash.com/photo-1645743754938-98b77f7524bd?auto=format&fit=crop&w=500&q=80",
    },
    {
        id: "travertin",
        name: "Travertin Romano Navona",
        category: "Pierre Sculpturale",
        origin: "Tivoli, Italie",
        finish: "Pores ouverts adouci naturel",
        accentColor: "#C9BAA2",
        textureUrl: "https://images.unsplash.com/photo-1598887142487-3c854d51d2c2?auto=format&fit=crop&w=500&q=80",
    },
    {
        id: "noir",
        name: "Noir d'Encre Soft-Touch",
        category: "Laque Minérale",
        origin: "Casablanca, Maroc",
        finish: "Super-mat anti-traces oléophobe",
        accentColor: "#22271F",
        textureUrl: "https://images.unsplash.com/photo-1631048498692-af6262577031?auto=format&fit=crop&w=500&q=80",
    },
]

const protocolSteps = [
    {
        number: "01",
        name: "L'Immersion & Analyse",
        subtitle: "Comprendre votre art de vivre",
        description: "Rencontre privée in-situ ou au showroom. Nous étudions l'orientation de la lumière, les flux de circulation et vos exigences ergonomiques les plus précises.",
    },
    {
        number: "02",
        name: "Conception 3D & Matériauthèque",
        subtitle: "L'esquisse millimétrée",
        description: "Modélisation photoréaliste et sélection physique des tranches de marbre et placages de bois précieux directement dans notre matériauthèque exclusive.",
    },
    {
        number: "03",
        name: "Façonnage en Atelier d'Art",
        subtitle: "La main du maître artisan",
        description: "Usinage numérique de haute précision associé aux finitions manuelles traditionnelles : assemblages en onglet, veinage continu bookmatched et patines cirées.",
    },
    {
        number: "04",
        name: "Installation & Réception Dédiée",
        subtitle: "L'inauguration sans compromis",
        description: "Pose méticuleuse par notre équipe interne de compagnons ébénistes, sous la supervision continue de votre architecte de projet dédié jusqu'au parfait achèvement.",
    },
]

const luxuryFaqs: [string, string][] = [
    [
        "Quel est le délai de fabrication pour un projet d'agencement sur-mesure ?",
        "Chaque création est entièrement fabriquée sur commande dans nos ateliers. Le délai moyen varie entre 6 et 10 semaines à compter de la validation des plans techniques et du choix des marbres et essences nobles.",
    ],
    [
        "Collaborez-vous avec nos architectes et décorateurs d'intérieur ?",
        "Absolument. Une grande partie de nos réalisations s'effectue en étroite synergie avec les agences d'architecture et les décorateurs. Nous fournissons tous les détails techniques, coupes d'élévation et échantillons nécessaires.",
    ],
    [
        "Comment garantissez-vous la longévité et la tenue des matériaux ?",
        "Nous sélectionnons exclusivement des bois stabilisés séchés sous vide, des quincailleries allemandes haut de gamme garanties à vie (Blum, Grass) et appliquons des traitements protecteurs oléophobes ultra-mats certifiés de haute résistance.",
    ],
    [
        "Pouvons-nous concevoir plusieurs espaces de la maison en harmonie ?",
        "C'est notre spécialité la plus demandée. Nous créons une continuité esthétique fluide entre la cuisine de réception, le cellier de préparation, le dressing de maître et les boiseries murales du séjour.",
    ],
]

/**
 * World-class luxury Services presentation for Mosa Cucina.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaServices({ style }: { style?: React.CSSProperties }) {
    const [activePillar, setActivePillar] = React.useState<number>(0)
    const [selectedMatIdx, setSelectedMatIdx] = React.useState<number>(0)
    const [selectedShape, setSelectedShape] = React.useState<Shape3D>("monolith")
    const [lighting, setLighting] = React.useState<LightingMode>("daylight")
    const [openFaq, setOpenFaq] = React.useState<number>(0)

    // 3D drag rotation
    const [rotX, setRotX] = React.useState<number>(-14)
    const [rotY, setRotY] = React.useState<number>(25)
    const isDragging = React.useRef<boolean>(false)
    const lastPos = React.useRef<{ x: number; y: number }>({ x: 0, y: 0 })

    const onPointerDown = (e: React.PointerEvent) => {
        isDragging.current = true
        lastPos.current = { x: e.clientX, y: e.clientY }
    }
    const onPointerMove = (e: React.PointerEvent) => {
        if (!isDragging.current) return
        const dx = e.clientX - lastPos.current.x
        const dy = e.clientY - lastPos.current.y
        lastPos.current = { x: e.clientX, y: e.clientY }
        setRotY((prev) => prev + dx * 0.45)
        setRotX((prev) => Math.max(-50, Math.min(50, prev - dy * 0.45)))
    }
    const onPointerUp = () => {
        isDragging.current = false
    }

    const currentPillar = servicePillars[activePillar]
    const currentMat = luxuryMaterials[selectedMatIdx]

    const whatsappMessage = encodeURIComponent(
        `Bonjour Mosa Cucina, je souhaite échanger avec votre direction artistique au sujet d'un projet d'agencement (${currentPillar.title}).`
    )

    return (
        <main className="ms-pro-root" style={style}>
            <style dangerouslySetInnerHTML={{ __html: proCss }} />

            {/* Ambient Aurora Glow */}
            <div
                className="ms-aurora"
                style={{
                    background: `radial-gradient(circle at 60% 20%, ${currentMat.accentColor}30 0%, rgba(20,26,18,0) 65%)`,
                }}
            />

            {/* SECTION 1: HAUTE-COUTURE EDITORIAL HERO */}
            <section className="ms-hero ms-shell">
                <div className="ms-hero-content">
                    <div className="ms-badge-row">
                        <span className="ms-pill-badge">
                            <span className="ms-live-dot" />
                            CRÉATEURS D'ESPACES D'EXCEPTION
                        </span>
                        <span className="ms-badge-sub">ATELIER CASABLANCA & PARIS</span>
                    </div>

                    <h1 className="ms-hero-h1">
                        L'Art du Sur-Mesure, <br />
                        <em className="ms-serif">pensé pour traverser le temps.</em>
                    </h1>

                    <p className="ms-hero-lead">
                        Nous imaginons des aménagements intérieurs d'exception où la rigueur géométrique
                        dialogue avec l'émotion des matières rares — du premier tracé architectural aux dernières finitions d'art.
                    </p>

                    <div className="ms-hero-actions">
                        <a
                            href={`https://wa.me/212662585897?text=${whatsappMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ms-btn-gold"
                        >
                            Prendre rendez-vous au showroom <span>↗</span>
                        </a>
                        <a href="/mosa-website-v1/contact" className="ms-btn-outline">
                            Décrire mon projet en ligne
                        </a>
                    </div>

                    <div className="ms-hero-pillars-bar">
                        <div className="ms-pillar-item">
                            <strong>🏛️ Ébénisterie & Marbres d'Art</strong>
                            <span>Tranches sélectionnées à la carrière</span>
                        </div>
                        <div className="ms-pillar-sep" />
                        <div className="ms-pillar-item">
                            <strong>📐 Modélisation 3D Précise</strong>
                            <span>Perspectives immersives avant fabrication</span>
                        </div>
                        <div className="ms-pillar-sep" />
                        <div className="ms-pillar-item">
                            <strong>✨ Garantie & Suivi Privé</strong>
                            <span>Accompagnement exclusif de A à Z</span>
                        </div>
                    </div>
                </div>

                <div className="ms-hero-visual-card">
                    <div className="ms-hero-img-wrap">
                        <img
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
                            alt="Cuisine de maître Mosa Cucina avec îlot monolithique"
                            className="ms-hero-img"
                            fetchPriority="high"
                        />
                        <div className="ms-hero-overlay" />
                        <div className="ms-hero-tag">
                            <span>MOSA CUCINA · SERVICES PRIVÉS</span>
                            <strong>De l’idée à la pièce finie.</strong>
                        </div>
                        <div className="ms-hero-stamp">HABILLAGE SUR-MESURE</div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: THE 3 SIGNATURE SUITES (PILLARS OF EXCELLENCE) */}
            <section className="ms-suites ms-shell">
                <div className="ms-section-header">
                    <div>
                        <p className="ms-eyebrow">
                            <span className="ms-dot" />
                            NOS DOMAINES D'INTERVENTION
                        </p>
                        <h2 className="ms-section-h2">
                            Trois univers d'expression, <br />
                            <em className="ms-serif">une seule signature de prestige.</em>
                        </h2>
                    </div>
                    <p className="ms-section-lead">
                        Chaque univers est abordé comme une commande artistique. Nous concevons le mobilier en harmonie absolue avec les volumes de votre résidence.
                    </p>
                </div>

                {/* Interactive Pillar Selector Tabs */}
                <div className="ms-suites-tabs">
                    {servicePillars.map((p, idx) => (
                        <button
                            key={p.number}
                            type="button"
                            className={`ms-suite-tab ${activePillar === idx ? "is-active" : ""}`}
                            onClick={() => setActivePillar(idx)}
                        >
                            <span className="ms-tab-num">{p.number}</span>
                            <div className="ms-tab-text">
                                <strong>{p.title}</strong>
                                <small>{p.eyebrow}</small>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Active Pillar Showcase Stage */}
                <div className="ms-suite-display">
                    <div className="ms-suite-photo-side">
                        <div className="ms-suite-photo-wrapper">
                            <img
                                key={currentPillar.photo}
                                src={currentPillar.photo}
                                alt={currentPillar.alt}
                                className="ms-suite-photo"
                            />
                            <div className="ms-suite-badge">
                                <span>UNIVERS {currentPillar.number}</span>
                                <strong>{currentPillar.title}</strong>
                            </div>
                        </div>
                    </div>

                    <div className="ms-suite-content-side">
                        <span className="ms-suite-eyebrow">{currentPillar.eyebrow}</span>
                        <h3 className="ms-suite-h3">{currentPillar.title}</h3>
                        <p className="ms-suite-tagline">{currentPillar.tagline}</p>
                        <p className="ms-suite-desc">{currentPillar.description}</p>

                        <div className="ms-suite-specs-list">
                            <h4 className="ms-specs-title">SPÉCIFICATIONS D'ATELIER :</h4>
                            <ul>
                                {currentPillar.specs.map((spec) => (
                                    <li key={spec}>
                                        <span className="ms-check-icon">✓</span>
                                        {spec}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <blockquote className="ms-suite-quote">{currentPillar.quote}</blockquote>

                        <div className="ms-suite-actions">
                            <a href={currentPillar.href} className="ms-btn-gold">
                                Découvrir cette collection <span>↗</span>
                            </a>
                            <a
                                href={`https://wa.me/212662585897?text=${whatsappMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ms-btn-outline"
                            >
                                Demander une étude privée
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3: THE 3D SCULPTURAL MATERIALS ATELIER */}
            <section className="ms-3d-atelier ms-shell">
                <div className="ms-atelier-header">
                    <div>
                        <p className="ms-eyebrow">
                            <span className="ms-dot" />
                            MATÉRIAUTHÈQUE 3D INTERACTIVE
                        </p>
                        <h2 className="ms-section-h2">
                            La matière en volume, <br />
                            <em className="ms-serif">avant même la première découpe.</em>
                        </h2>
                    </div>
                    <p className="ms-section-lead">
                        Manipulez nos textures nobles en temps réel. Pivotez les sculptures 3D pour observer le comportement des fibres, des veines et du grain sous la lumière.
                    </p>
                </div>

                <div className="ms-atelier-stage-card">
                    {/* 3D Visual Stage */}
                    <div
                        className="ms-3d-viewport"
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                    >
                        <div className="ms-3d-grid-floor" />
                        <div className="ms-3d-glow" style={{ background: currentMat.accentColor }} />

                        {/* 3D Object Rig */}
                        <div
                            className="ms-3d-rig"
                            style={{
                                transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                            }}
                        >
                            {selectedShape === "monolith" && (
                                <div className="ms-cube-3d">
                                    <div className="ms-c-face ms-c-front" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-c-face ms-c-back" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-c-face ms-c-right" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-c-face ms-c-left" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-c-face ms-c-top" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-c-face ms-c-bottom" style={{ backgroundColor: currentMat.accentColor }} />
                                </div>
                            )}

                            {selectedShape === "sphere" && (
                                <div
                                    className="ms-sphere-3d"
                                    style={{
                                        backgroundImage: `url(${currentMat.textureUrl})`,
                                        boxShadow: `inset -30px -30px 60px rgba(0,0,0,0.85), inset 20px 20px 40px rgba(255,255,255,0.45), 0 30px 60px rgba(0,0,0,0.5)`,
                                    }}
                                />
                            )}

                            {selectedShape === "cylinder" && (
                                <div className="ms-cylinder-3d">
                                    <div className="ms-cyl-body" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-cyl-top" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                </div>
                            )}

                            {selectedShape === "prism" && (
                                <div className="ms-prism-3d">
                                    <div className="ms-prism-side ms-p-front" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-prism-side ms-p-right" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-prism-side ms-p-back" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                    <div className="ms-prism-side ms-p-left" style={{ backgroundImage: `url(${currentMat.textureUrl})` }} />
                                </div>
                            )}
                        </div>

                        {/* Top Shape Dock */}
                        <div className="ms-shape-dock">
                            <span className="ms-dock-title">Formes 3D :</span>
                            <button
                                type="button"
                                className={`ms-dock-btn ${selectedShape === "monolith" ? "is-active" : ""}`}
                                onClick={() => setSelectedShape("monolith")}
                            >
                                🧊 Monolithe
                            </button>
                            <button
                                type="button"
                                className={`ms-dock-btn ${selectedShape === "sphere" ? "is-active" : ""}`}
                                onClick={() => setSelectedShape("sphere")}
                            >
                                ⚪ Sphère
                            </button>
                            <button
                                type="button"
                                className={`ms-dock-btn ${selectedShape === "cylinder" ? "is-active" : ""}`}
                                onClick={() => setSelectedShape("cylinder")}
                            >
                                🏛️ Colonne
                            </button>
                            <button
                                type="button"
                                className={`ms-dock-btn ${selectedShape === "prism" ? "is-active" : ""}`}
                                onClick={() => setSelectedShape("prism")}
                            >
                                💎 Prisme
                            </button>
                        </div>

                        <div className="ms-3d-hint">
                            <span>🖱️ Glissez pour faire pivoter à 360°</span>
                        </div>
                    </div>

                    {/* Material Specimen Panel */}
                    <div className="ms-atelier-spec-panel">
                        <span className="ms-spec-tag">PASSEPORT TECHNIQUE</span>
                        <h3 className="ms-spec-name">{currentMat.name}</h3>
                        <p className="ms-spec-cat">{currentMat.category}</p>

                        <div className="ms-spec-props">
                            <div className="ms-spec-row">
                                <span>Origine</span>
                                <strong>{currentMat.origin}</strong>
                            </div>
                            <div className="ms-spec-row">
                                <span>Finition</span>
                                <strong>{currentMat.finish}</strong>
                            </div>
                            <div className="ms-spec-row">
                                <span>Application</span>
                                <strong>Façades, Îlots, Habillages</strong>
                            </div>
                        </div>

                        {/* Swatches Ribbon */}
                        <div className="ms-atelier-swatches">
                            {luxuryMaterials.map((mat, i) => (
                                <button
                                    key={mat.id}
                                    type="button"
                                    className={`ms-mat-chip ${selectedMatIdx === i ? "is-selected" : ""}`}
                                    onClick={() => setSelectedMatIdx(i)}
                                >
                                    <div
                                        className="ms-chip-thumb"
                                        style={{ backgroundImage: `url(${mat.textureUrl})` }}
                                    />
                                    <div className="ms-chip-info">
                                        <strong>{mat.name}</strong>
                                        <small>{mat.category}</small>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <a
                            href={`https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20je%20souhaite%20recevoir%20un%20échantillon%20de%20${encodeURIComponent(currentMat.name)}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ms-btn-gold"
                            style={{ width: "100%", justifyContent: "center", marginTop: 24 }}
                        >
                            Commander cet échantillon physique <span>↗</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* SECTION 4: THE 4-STEP MASTERPIECE PROTOCOL */}
            <section className="ms-protocol ms-shell">
                <div className="ms-protocol-header">
                    <div>
                        <p className="ms-eyebrow ms-eyebrow-light">
                            <span className="ms-dot" />
                            NOTRE PROTOCOLE D'EXCELLENCE
                        </p>
                        <h2 className="ms-section-h2 ms-h2-light">
                            De la première esquisse, <br />
                            <em className="ms-serif" style={{ color: "#D4BC9B" }}>à la pose millimétrée.</em>
                        </h2>
                    </div>
                    <p className="ms-protocol-lead">
                        Chaque étape est rythmée par un contrôle qualité rigoureux et un dialogue permanent avec votre architecte de projet.
                    </p>
                </div>

                <div className="ms-protocol-grid">
                    {protocolSteps.map((s) => (
                        <div key={s.number} className="ms-protocol-card">
                            <span className="ms-card-num">{s.number}</span>
                            <h3 className="ms-card-title">{s.name}</h3>
                            <p className="ms-card-sub">{s.subtitle}</p>
                            <p className="ms-card-desc">{s.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 5: VIP CLIENT FAQ & CONCIERGE */}
            <section className="ms-faq-section ms-shell">
                <div className="ms-faq-grid">
                    <div className="ms-faq-intro">
                        <p className="ms-eyebrow">
                            <span className="ms-dot" />
                            ASSISTANCE PRIVÉE
                        </p>
                        <h2 className="ms-section-h2">
                            Questions fréquentes <br />
                            <em className="ms-serif">de nos clients.</em>
                        </h2>
                        <p className="ms-section-lead" style={{ marginBottom: 32 }}>
                            Vous avez un projet d'envergure ? Nos conseillers et directeurs artistiques sont à votre entière disposition.
                        </p>

                        <div className="ms-concierge-card">
                            <span className="ms-concierge-badge">CONCIERGE PROJETS</span>
                            <strong>Échange direct avec un architecte</strong>
                            <p>Prenez contact sans engagement pour échanger sur vos plans et métrés.</p>
                            <a
                                href={`https://wa.me/212662585897?text=${whatsappMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ms-btn-gold"
                            >
                                Discuter sur WhatsApp <span>↗</span>
                            </a>
                        </div>
                    </div>

                    <div className="ms-faq-list">
                        {luxuryFaqs.map(([question, answer], index) => {
                            const isOpen = openFaq === index
                            return (
                                <div key={question} className={`ms-faq-item ${isOpen ? "is-open" : ""}`}>
                                    <button
                                        type="button"
                                        className="ms-faq-trigger"
                                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                                        aria-expanded={isOpen}
                                    >
                                        <span className="ms-faq-num">0{index + 1}</span>
                                        <strong>{question}</strong>
                                        <span className="ms-faq-toggle-icon">{isOpen ? "−" : "+"}</span>
                                    </button>
                                    {isOpen && (
                                        <div className="ms-faq-body">
                                            <p>{answer}</p>
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>
        </main>
    )
}



const proCss = `
.ms-pro-root {
    --bg-paper: #F7F5EE;
    --bg-surface: #FFFFFF;
    --ink: #141A12;
    --ink-soft: #3A4634;
    --walnut: #465430;
    --walnut-dark: #323E21;
    --gold: #B89B64;
    --sand: #C9BAA2;
    --border-light: rgba(20, 26, 18, 0.1);
    --border-gold: rgba(184, 155, 100, 0.35);
    position: relative;
    box-sizing: border-box;
    width: 100%;
    background: var(--bg-paper);
    color: var(--ink);
    font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    overflow: hidden;
}

.ms-pro-root * {
    box-sizing: border-box;
}

.ms-aurora {
    position: absolute;
    inset: -20%;
    pointer-events: none;
    filter: blur(100px);
    opacity: 0.55;
    transition: background 0.8s ease;
    z-index: 0;
}

.ms-shell {
    position: relative;
    z-index: 2;
    width: min(100%, 1380px);
    margin: 0 auto;
    padding-left: clamp(22px, 5vw, 72px);
    padding-right: clamp(22px, 5vw, 72px);
}

/* SECTION 1: HERO */
.ms-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: clamp(40px, 7vw, 96px);
    align-items: center;
    padding-top: clamp(64px, 8vw, 120px);
    padding-bottom: clamp(64px, 8vw, 110px);
}

.ms-badge-row {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
    flex-wrap: wrap;
}

.ms-pill-badge {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 6px 14px;
    background: rgba(70, 84, 48, 0.12);
    border: 1px solid rgba(70, 84, 48, 0.25);
    border-radius: 30px;
    color: var(--walnut);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
}

.ms-live-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 0 4px rgba(184, 155, 100, 0.25);
}

.ms-badge-sub {
    font-size: 11px;
    letter-spacing: 0.14em;
    color: #7A6F62;
    font-weight: 600;
}

.ms-hero-h1 {
    margin: 0 0 28px;
    font-size: clamp(44px, 6vw, 84px);
    font-weight: 500;
    line-height: 1.02;
    letter-spacing: -0.055em;
    color: var(--ink);
}

.ms-serif {
    font-family: 'Bodoni Moda', 'Instrument Serif', Georgia, serif;
    font-style: italic;
    font-weight: 400;
    color: var(--walnut);
}

.ms-hero-lead {
    margin: 0 0 38px;
    font-size: clamp(16px, 1.6vw, 19px);
    line-height: 1.65;
    color: #584F44;
    max-width: 580px;
}

.ms-hero-actions {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: wrap;
    margin-bottom: 48px;
}

.ms-btn-gold {
    display: inline-flex;
    align-items: center;
    gap: 18px;
    padding: 0 28px;
    height: 54px;
    background: var(--walnut);
    color: #F8F6F0;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.02em;
    border-radius: 4px;
    transition: all 0.25s ease;
    box-shadow: 0 8px 24px rgba(70, 84, 48, 0.25);
}
.ms-btn-gold:hover {
    background: var(--walnut-dark);
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(70, 84, 48, 0.35);
}
.ms-btn-gold span {
    font-size: 17px;
}

.ms-btn-outline {
    display: inline-flex;
    align-items: center;
    padding: 0 24px;
    height: 54px;
    background: transparent;
    border: 1px solid var(--border-light);
    color: var(--ink);
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    border-radius: 4px;
    transition: all 0.2s ease;
}
.ms-btn-outline:hover {
    border-color: var(--ink);
    background: rgba(20, 26, 18, 0.04);
}

.ms-hero-pillars-bar {
    display: grid;
    grid-template-columns: 1fr auto 1fr auto 1fr;
    gap: 16px;
    align-items: center;
    padding: 20px 0 0;
    border-top: 1px solid var(--border-light);
}

.ms-pillar-item {
    display: flex;
    flex-direction: column;
    gap: 3px;
}
.ms-pillar-item strong {
    font-size: 12px;
    font-weight: 600;
    color: var(--ink);
}
.ms-pillar-item span {
    font-size: 11px;
    color: #7A6F62;
}

.ms-pillar-sep {
    width: 1px;
    height: 32px;
    background: var(--border-light);
}

.ms-hero-visual-card {
    position: relative;
}

.ms-hero-img-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 5;
    min-height: 520px;
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 24px 60px rgba(20, 26, 18, 0.16);
}

.ms-hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.ms-hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(20,26,18,0.7) 0%, transparent 50%);
}

.ms-hero-tag {
    position: absolute;
    bottom: 24px;
    left: 24px;
    color: #FFFFFF;
}
.ms-hero-tag span {
    display: block;
    font-size: 9px;
    letter-spacing: 0.18em;
    color: var(--gold);
    margin-bottom: 4px;
}
.ms-hero-tag strong {
    font-size: 20px;
    font-weight: 500;
}

.ms-hero-stamp {
    position: absolute;
    top: 20px;
    right: 20px;
    padding: 8px 14px;
    background: rgba(248, 246, 240, 0.9);
    backdrop-filter: blur(12px);
    color: var(--ink);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.16em;
    border-radius: 3px;
}

/* SECTION 2: SUITES / PILLARS */
.ms-suites {
    padding-top: clamp(60px, 8vw, 110px);
    padding-bottom: clamp(70px, 9vw, 120px);
}

.ms-section-header {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    gap: 40px;
    align-items: end;
    margin-bottom: 44px;
}

.ms-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--walnut);
    margin-bottom: 16px;
}
.ms-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--gold);
}

.ms-section-h2 {
    margin: 0;
    font-size: clamp(34px, 4.5vw, 60px);
    font-weight: 500;
    line-height: 1.05;
    letter-spacing: -0.05em;
    color: var(--ink);
}

.ms-section-lead {
    margin: 0;
    font-size: 16px;
    line-height: 1.7;
    color: #63574A;
}

.ms-suites-tabs {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin-bottom: 36px;
}

.ms-suite-tab {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 18px 22px;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid var(--border-light);
    border-radius: 4px;
    cursor: pointer;
    text-align: left;
    transition: all 0.25s ease;
}
.ms-suite-tab:hover {
    background: #FFFFFF;
    border-color: var(--walnut);
}
.ms-suite-tab.is-active {
    background: var(--ink);
    border-color: var(--ink);
    color: #FFFFFF;
    box-shadow: 0 10px 28px rgba(20, 26, 18, 0.15);
}
.ms-tab-num {
    font-size: 18px;
    font-weight: 600;
    color: var(--gold);
}
.ms-tab-text strong {
    display: block;
    font-size: 14px;
    margin-bottom: 2px;
}
.ms-tab-text small {
    font-size: 9px;
    letter-spacing: 0.14em;
    opacity: 0.7;
    text-transform: uppercase;
}

.ms-suite-display {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: clamp(36px, 6vw, 76px);
    align-items: center;
    background: #FFFFFF;
    border: 1px solid var(--border-light);
    border-radius: 6px;
    padding: clamp(24px, 4vw, 48px);
    box-shadow: 0 16px 44px rgba(20, 26, 18, 0.06);
}

.ms-suite-photo-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 11;
    border-radius: 4px;
    overflow: hidden;
}
.ms-suite-photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}
.ms-suite-badge {
    position: absolute;
    bottom: 20px;
    left: 20px;
    padding: 10px 16px;
    background: rgba(20, 26, 18, 0.85);
    backdrop-filter: blur(10px);
    color: #FFFFFF;
    border-radius: 3px;
}
.ms-suite-badge span {
    font-size: 9px;
    letter-spacing: 0.15em;
    color: var(--gold);
    display: block;
}
.ms-suite-badge strong {
    font-size: 15px;
}

.ms-suite-eyebrow {
    font-size: 10px;
    letter-spacing: 0.18em;
    font-weight: 600;
    color: var(--gold);
    display: block;
    margin-bottom: 8px;
}
.ms-suite-h3 {
    margin: 0 0 12px;
    font-size: clamp(28px, 3.5vw, 42px);
    font-weight: 500;
    letter-spacing: -0.04em;
    color: var(--ink);
}
.ms-suite-tagline {
    font-size: 15px;
    font-weight: 500;
    color: var(--walnut);
    margin: 0 0 16px;
}
.ms-suite-desc {
    font-size: 14px;
    line-height: 1.7;
    color: #63574A;
    margin: 0 0 24px;
}

.ms-suite-specs-list {
    padding: 18px 0;
    border-top: 1px solid var(--border-light);
    border-bottom: 1px solid var(--border-light);
    margin-bottom: 22px;
}
.ms-specs-title {
    margin: 0 0 12px;
    font-size: 10px;
    letter-spacing: 0.16em;
    color: #8A7E70;
}
.ms-suite-specs-list ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}
.ms-suite-specs-list li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--ink);
}
.ms-check-icon {
    color: var(--walnut);
    font-weight: bold;
}

.ms-suite-quote {
    margin: 0 0 28px;
    padding-left: 14px;
    border-left: 2px solid var(--gold);
    font-style: italic;
    font-size: 13px;
    line-height: 1.6;
    color: #6D6154;
}

.ms-suite-actions {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
}

/* SECTION 3: 3D ATELIER */
.ms-3d-atelier {
    padding-top: 40px;
    padding-bottom: clamp(60px, 8vw, 110px);
}
.ms-atelier-header {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    gap: 40px;
    align-items: end;
    margin-bottom: 36px;
}

.ms-atelier-stage-card {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(320px, 0.85fr);
    gap: 32px;
    background: #FFFFFF;
    border: 1px solid var(--border-light);
    border-radius: 6px;
    padding: clamp(20px, 3.5vw, 36px);
    box-shadow: 0 20px 50px rgba(20, 26, 18, 0.08);
}

.ms-3d-viewport {
    position: relative;
    width: 100%;
    min-height: 480px;
    aspect-ratio: 16 / 10;
    background: radial-gradient(circle at 50% 40%, #263020 0%, #10140D 100%);
    border-radius: 4px;
    overflow: hidden;
    perspective: 1000px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: grab;
    user-select: none;
}
.ms-3d-viewport:active {
    cursor: grabbing;
}

.ms-3d-grid-floor {
    position: absolute;
    bottom: -15%;
    width: 180%;
    height: 60%;
    background-image: 
        linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px);
    background-size: 40px 40px;
    transform: rotateX(72deg);
    mask-image: radial-gradient(circle at 50% 50%, black 20%, transparent 75%);
    pointer-events: none;
}

.ms-3d-glow {
    position: absolute;
    width: 260px;
    height: 120px;
    border-radius: 50%;
    filter: blur(48px);
    opacity: 0.35;
    bottom: 22%;
    pointer-events: none;
    transition: background 0.6s ease;
}

.ms-3d-rig {
    position: relative;
    width: 210px;
    height: 210px;
    transform-style: preserve-3d;
    transition: transform 0.08s ease-out;
}

.ms-cube-3d {
    position: absolute;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
}
.ms-c-face {
    position: absolute;
    width: 210px;
    height: 210px;
    background-size: cover;
    background-position: center;
    border: 1px solid rgba(255,255,255,0.25);
    box-shadow: inset 0 0 35px rgba(0,0,0,0.5);
}
.ms-c-front  { transform: translateZ(105px); }
.ms-c-back   { transform: rotateY(180deg) translateZ(105px); }
.ms-c-right  { transform: rotateY(90deg) translateZ(105px); filter: brightness(0.85); }
.ms-c-left   { transform: rotateY(-90deg) translateZ(105px); filter: brightness(0.75); }
.ms-c-top    { transform: rotateX(90deg) translateZ(105px); filter: brightness(1.15); }
.ms-c-bottom { transform: rotateX(-90deg) translateZ(105px); filter: brightness(0.45); }

.ms-sphere-3d {
    position: absolute;
    width: 210px;
    height: 210px;
    border-radius: 50%;
    background-size: cover;
    background-position: center;
    transform: translateZ(20px);
}

.ms-cylinder-3d {
    position: absolute;
    width: 170px;
    height: 240px;
    left: 20px;
    top: -15px;
    transform-style: preserve-3d;
}
.ms-cyl-body {
    width: 100%;
    height: 100%;
    border-radius: 85px / 25px;
    background-size: cover;
    box-shadow: inset 30px 0 50px rgba(0,0,0,0.7), inset -30px 0 50px rgba(255,255,255,0.3);
}
.ms-cyl-top {
    position: absolute;
    top: -20px;
    left: 0;
    width: 170px;
    height: 48px;
    border-radius: 50%;
    background-size: cover;
    filter: brightness(1.2);
    border: 1px solid rgba(255,255,255,0.4);
}

.ms-prism-3d {
    position: absolute;
    width: 190px;
    height: 190px;
    left: 10px;
    transform-style: preserve-3d;
}
.ms-prism-side {
    position: absolute;
    width: 190px;
    height: 190px;
    background-size: cover;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    border: 1px solid rgba(255,255,255,0.2);
}
.ms-p-front { transform: translateZ(65px) rotateX(30deg); }
.ms-p-right { transform: rotateY(90deg) translateZ(65px) rotateX(30deg); filter: brightness(0.85); }
.ms-p-back  { transform: rotateY(180deg) translateZ(65px) rotateX(30deg); filter: brightness(0.65); }
.ms-p-left  { transform: rotateY(-90deg) translateZ(65px) rotateX(30deg); filter: brightness(0.95); }

.ms-shape-dock {
    position: absolute;
    top: 20px;
    left: 20px;
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(20, 26, 18, 0.85);
    backdrop-filter: blur(14px);
    padding: 6px 12px;
    border-radius: 30px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    z-index: 10;
}
.ms-dock-title {
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--gold);
    font-weight: 600;
    margin-right: 4px;
}
.ms-dock-btn {
    border: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.75);
    font-size: 11px;
    font-weight: 500;
    padding: 5px 10px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
}
.ms-dock-btn:hover {
    color: #FFFFFF;
    background: rgba(255, 255, 255, 0.12);
}
.ms-dock-btn.is-active {
    background: #FFFFFF;
    color: var(--ink);
    font-weight: 600;
}

.ms-3d-hint {
    position: absolute;
    bottom: 20px;
    right: 20px;
    font-size: 11px;
    color: rgba(255,255,255,0.7);
    background: rgba(0,0,0,0.4);
    backdrop-filter: blur(8px);
    padding: 6px 14px;
    border-radius: 20px;
    pointer-events: none;
}

.ms-atelier-spec-panel {
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.ms-spec-tag {
    font-size: 9px;
    letter-spacing: 0.18em;
    font-weight: 600;
    color: var(--gold);
    margin-bottom: 6px;
}
.ms-spec-name {
    margin: 0 0 4px;
    font-size: clamp(24px, 2.5vw, 32px);
    font-weight: 500;
    letter-spacing: -0.04em;
    color: var(--ink);
}
.ms-spec-cat {
    font-size: 13px;
    color: var(--walnut);
    font-weight: 500;
    margin: 0 0 20px;
}

.ms-spec-props {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px 0;
    border-top: 1px solid var(--border-light);
    border-bottom: 1px solid var(--border-light);
    margin-bottom: 20px;
}
.ms-spec-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
}
.ms-spec-row span {
    color: #7A6F62;
}
.ms-spec-row strong {
    color: var(--ink);
}

.ms-atelier-swatches {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.ms-mat-chip {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 12px;
    background: rgba(248, 246, 240, 0.7);
    border: 1px solid var(--border-light);
    border-radius: 4px;
    cursor: pointer;
    text-align: left;
    transition: all 0.2s ease;
}
.ms-mat-chip:hover {
    border-color: var(--walnut);
    background: #FFFFFF;
}
.ms-mat-chip.is-selected {
    border-color: var(--ink);
    background: #FFFFFF;
    box-shadow: 0 4px 14px rgba(20, 26, 18, 0.08);
}
.ms-chip-thumb {
    width: 32px;
    height: 32px;
    border-radius: 3px;
    background-size: cover;
    background-position: center;
    flex-shrink: 0;
}
.ms-chip-info strong {
    display: block;
    font-size: 12px;
    color: var(--ink);
}
.ms-chip-info small {
    font-size: 10px;
    color: #8C7F70;
}

/* SECTION 4: PROTOCOL */
.ms-protocol {
    background: var(--ink);
    color: #F8F6F0;
    padding-top: clamp(60px, 8vw, 110px);
    padding-bottom: clamp(70px, 9vw, 120px);
    border-radius: 6px;
    margin-top: 40px;
    margin-bottom: 60px;
}
.ms-protocol-header {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    gap: 40px;
    align-items: end;
    margin-bottom: 54px;
}
.ms-eyebrow-light {
    color: var(--gold);
}
.ms-h2-light {
    color: #F8F6F0;
}
.ms-protocol-lead {
    color: #B5AA9C;
    font-size: 16px;
    line-height: 1.7;
    margin: 0;
}
.ms-protocol-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}
.ms-protocol-card {
    padding: 24px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 4px;
}
.ms-card-num {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    color: var(--gold);
    letter-spacing: 0.1em;
    margin-bottom: 12px;
}
.ms-card-title {
    margin: 0 0 6px;
    font-size: 18px;
    font-weight: 500;
    color: #F8F6F0;
}
.ms-card-sub {
    font-size: 12px;
    color: var(--gold);
    margin: 0 0 12px;
}
.ms-card-desc {
    font-size: 13px;
    line-height: 1.6;
    color: #A39789;
    margin: 0;
}

/* SECTION 5: FAQ & CONCIERGE */
.ms-faq-section {
    padding-top: 40px;
    padding-bottom: clamp(70px, 9vw, 120px);
}
.ms-faq-grid {
    display: grid;
    grid-template-columns: minmax(280px, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(40px, 7vw, 90px);
}

.ms-concierge-card {
    padding: 28px;
    background: #FFFFFF;
    border: 1px solid var(--border-light);
    border-radius: 6px;
    box-shadow: 0 14px 38px rgba(20, 26, 18, 0.06);
}
.ms-concierge-badge {
    display: inline-block;
    font-size: 9px;
    letter-spacing: 0.16em;
    font-weight: 600;
    color: var(--gold);
    margin-bottom: 10px;
}
.ms-concierge-card strong {
    display: block;
    font-size: 17px;
    margin-bottom: 8px;
}
.ms-concierge-card p {
    font-size: 13px;
    line-height: 1.6;
    color: #63574A;
    margin: 0 0 20px;
}

.ms-faq-list {
    border-top: 1px solid var(--border-light);
}
.ms-faq-item {
    border-bottom: 1px solid var(--border-light);
}
.ms-faq-trigger {
    width: 100%;
    display: grid;
    grid-template-columns: 36px 1fr 28px;
    align-items: center;
    gap: 16px;
    padding: 24px 0;
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
    color: var(--ink);
}
.ms-faq-num {
    font-size: 12px;
    color: var(--gold);
    font-weight: 600;
}
.ms-faq-trigger strong {
    font-size: 17px;
    font-weight: 500;
}
.ms-faq-toggle-icon {
    width: 28px;
    height: 28px;
    border: 1px solid var(--border-light);
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 16px;
    transition: all 0.2s ease;
}
.ms-faq-item.is-open .ms-faq-toggle-icon {
    background: var(--ink);
    color: #FFFFFF;
    border-color: var(--ink);
}
.ms-faq-body {
    padding: 0 44px 24px 52px;
}
.ms-faq-body p {
    margin: 0;
    font-size: 14px;
    line-height: 1.7;
    color: #63574A;
}

/* RESPONSIVENESS */
@media (max-width: 1024px) {
    .ms-hero {
        grid-template-columns: 1fr;
        gap: 40px;
    }
    .ms-hero-img-wrap {
        min-height: 400px;
        aspect-ratio: 16 / 10;
    }
    .ms-section-header, .ms-atelier-header, .ms-protocol-header {
        grid-template-columns: 1fr;
        gap: 18px;
    }
    .ms-suites-tabs {
        grid-template-columns: 1fr;
    }
    .ms-suite-display {
        grid-template-columns: 1fr;
    }
    .ms-atelier-stage-card {
        grid-template-columns: 1fr;
    }
    .ms-protocol-grid {
        grid-template-columns: 1fr 1fr;
    }
    .ms-faq-grid {
        grid-template-columns: 1fr;
        gap: 40px;
    }
}

@media (max-width: 640px) {
    .ms-hero-pillars-bar {
        grid-template-columns: 1fr;
        gap: 14px;
    }
    .ms-pillar-sep {
        display: none;
    }
    .ms-suite-specs-list ul {
        grid-template-columns: 1fr;
    }
    .ms-protocol-grid {
        grid-template-columns: 1fr;
    }
    .ms-faq-trigger {
        grid-template-columns: 28px 1fr 24px;
        gap: 10px;
    }
    .ms-faq-trigger strong {
        font-size: 15px;
    }
    .ms-faq-body {
        padding: 0 10px 20px 38px;
    }
}
`
