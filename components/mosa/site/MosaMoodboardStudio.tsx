import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

export type LightingMode = "daylight" | "golden" | "evening"
export type Shape3DType = "monolith" | "sphere" | "cylinder" | "prism"

export type Material = {
    id: string
    name: string
    subtitle: string
    category: string
    swatchUrl?: string
    swatchColor?: string
    photo: string
    alt: string
    origin: string
    finish: string
    touch: string
    pairWith: string
    description: string
    accentColor: string
    hotspots?: { x: number; y: number; label: string; detail: string }[]
}

export type Collection = {
    id: string
    tag: string
    title: string
    subtitle: string
    statement: string
    materials: Material[]
}

const collections: Collection[] = [
    {
        id: "cuisines",
        tag: "COLLECTION 01 · HAUTE CUISINE",
        title: "L'Atelier des Matières",
        subtitle: "L'élégance architecturale d'un mobilier haute-couture.",
        statement: "Une fusion de noyer fumé nervuré, de marbres rares et de laitons patinés à la main pour une cuisine qui s'impose comme une pièce maîtresse.",
        materials: [
            {
                id: "noyer-fume",
                name: "Noyer Fumé Massif",
                subtitle: "Veinage sculpté & finition huilée mate",
                category: "Ébénisterie",
                swatchUrl: "https://images.unsplash.com/photo-1611600700192-d87eaeed4f81?auto=format&fit=crop&w=400&q=80",
                photo: "https://images.unsplash.com/photo-1771371282665-545256b20dca?auto=format&fit=crop&w=1800&q=85",
                alt: "Cuisine haute-couture en noyer fumé avec îlot central et grandes baies vitrées",
                origin: "Vallée de la Loire, France",
                finish: "Brossé profond, vernis mat 5 gloss",
                touch: "Grain soyeux et texturé au toucher",
                pairWith: "Laiton champagnisé & Calacatta",
                accentColor: "#7B5838",
                description: "Sélectionné pour ses fibres sombres et son veinage expressif, le noyer fumé apporte une chaleur enveloppante et intemporelle.",
                hotspots: [
                    { x: 38, y: 55, label: "Assemblage en Onglet", detail: "Coupes d'angles à 45° pour une continuité parfaite du veinage." },
                    { x: 68, y: 42, label: "Finition Huilée Mate", detail: "Protège le bois en profondeur sans effet de brillance artificielle." },
                ],
            },
            {
                id: "calacatta-gold",
                name: "Calacatta Borghini",
                subtitle: "Marbre précieux à veines ambrées",
                category: "Marbrerie",
                swatchUrl: "https://images.unsplash.com/photo-1762304817469-1d6c808324ee?auto=format&fit=crop&w=400&q=80",
                photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
                alt: "Îlot monolithique en marbre blanc veiné d'ambre et d'or",
                origin: "Carrières de Carrare, Italie",
                finish: "Adouci velours (Honed silk)",
                touch: "Frais minéral et douceur poudrée",
                pairWith: "Noyer fumé & Bronze florentin",
                accentColor: "#CBB393",
                description: "Chaque tranche est une toile géologique unique. Le veinage doré traverse l'îlot pour créer une silhouette sculpturale.",
                hotspots: [
                    { x: 50, y: 62, label: "Livre Ouvert (Bookmatched)", detail: "Alignement symétrique des veines sur les retours d'îlot." },
                    { x: 74, y: 50, label: "Chant Évidé Invisible", detail: "Finesse de tranche 12mm avec renfort sous-jacent." },
                ],
            },
            {
                id: "laiton-patine",
                name: "Laiton Champagne Brossé",
                subtitle: "Métallerie d'art & quincaillerie cachée",
                category: "Métallerie",
                swatchUrl: "https://images.unsplash.com/photo-1645743754938-98b77f7524bd?auto=format&fit=crop&w=400&q=80",
                photo: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1800&q=85",
                alt: "Détails d'ébénisterie fine avec poignées intégrées en laiton brossé",
                origin: "Ateliers d'art de Milan",
                finish: "Brossage horizontal à l'abrasif fin",
                touch: "Métal massif velouté et dense",
                pairWith: "Laque noir d'ébène & Chêne blond",
                accentColor: "#B59966",
                description: "Le laiton champagne capte les reflets ambiants sans ostentation, créant un dialogue délicat avec les matériaux bruts.",
                hotspots: [
                    { x: 44, y: 58, label: "Gorge Intégrée", detail: "Profil de préhension fraisé dans la masse du panneau." },
                ],
            },
            {
                id: "laque-nuit",
                name: "Noir d'Encre & Lin",
                subtitle: "Laque mate minérale anti-trace",
                category: "Laque Studio",
                swatchColor: "#181C16",
                photo: "https://images.unsplash.com/photo-1631048498692-af6262577031?auto=format&fit=crop&w=1800&q=85",
                alt: "Façades contemporaines sombres contrastées avec détails clairs",
                origin: "Laboratoire Mosa, Casablanca",
                finish: "Super-mat texturé soft-touch",
                touch: "Toucher peau de pêche infini",
                pairWith: "Marbre Nero Marquina & Verre fumé",
                accentColor: "#333A2E",
                description: "Une laque technique ultra-résistante qui absorbe la lumière directe pour révéler des noirs profonds d'une pureté absolue.",
                hotspots: [
                    { x: 30, y: 48, label: "Finition Soft-Touch", detail: "Répulsion oléophobe pour une pureté sans traces de doigts." },
                ],
            },
        ],
    },
    {
        id: "dressings",
        tag: "COLLECTION 02 · ATELIER DRESSING",
        title: "La Suite Privée",
        subtitle: "L'art de l'organisation haute-couture pour vos vêtements.",
        statement: "Une expérience d'habillage digne des plus grands salons parisiens : verre fumé rétroéclairé, cuir surpiqué et bois précieux.",
        materials: [
            {
                id: "chene-cannele",
                name: "Chêne Flûté & Cuir Cognac",
                subtitle: "Façades rainurées & tiroirs gainés",
                category: "Habillage",
                swatchUrl: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?auto=format&fit=crop&w=400&q=80",
                photo: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?auto=format&fit=crop&w=1800&q=85",
                alt: "Dressing contemporain en bois cannelé avec penderies éclairées",
                origin: "Forêts éco-gérées d'Allemagne",
                finish: "Fraisage cannelé 10mm à pas régulier",
                touch: "Rythme tactile tridimensionnel",
                pairWith: "Cuir pleine fleur cognac & Laiton",
                accentColor: "#A36B3B",
                description: "Le cannelage vertical élance les volumes du dressing et confère un jeu d'ombre et de lumière raffiné à chaque heure du jour.",
                hotspots: [
                    { x: 45, y: 35, label: "Penderie Éclairée 2700K", detail: "Ruban micro-LED intégré en feuillure haute sans éblouissement." },
                    { x: 62, y: 68, label: "Tiroirs Gainés de Cuir", detail: "Fond feutrine et compartiments sur-mesure pour joaillerie." },
                ],
            },
            {
                id: "verre-fume",
                name: "Verre Fumé & Aluminium Bronze",
                subtitle: "Transparences théâtrales & vitrines",
                category: "Vitrines",
                swatchColor: "#332F2C",
                photo: "https://images.unsplash.com/photo-1662454419622-a41092ecd245?auto=format&fit=crop&w=1800&q=85",
                alt: "Grand dressing moderne avec portes en verre teinté et étagères illuminées",
                origin: "Murano & Ateliers Brianza",
                finish: "Verre trempé extra-clair teinté gris bronze",
                touch: "Lisse glacé et acoustique amortie",
                pairWith: "Structures aluminium anodisé champagne",
                accentColor: "#5E564E",
                description: "Des portes transparentes qui magnifient vos tenues tout en les protégeant de la poussière avec des cadres en profilés d'une extrême finesse.",
                hotspots: [
                    { x: 55, y: 40, label: "Charnières Invisibles Pivot", detail: "Intégrées directement dans le montant haut et bas du meuble." },
                ],
            },
            {
                id: "tissu-boucle",
                name: "Lin Belge & Bouclé Ivoire",
                subtitle: "Revêtement acoustique & fonds matelassés",
                category: "Tapisserie",
                swatchColor: "#EAE6DE",
                photo: "https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1800&q=85",
                alt: "Espace dressing feutré avec banquette centrale et matières douces",
                origin: "Flandres, Belgique",
                finish: "Tissage serré antitache hydrofuge",
                touch: "Chaleur moelleuse et absorption sonore",
                pairWith: "Noyer naturel & Miroir bronze",
                accentColor: "#D6CEBF",
                description: "L'habillage textile adoucit l'acoustique de la suite parentale et sublime le confort des assises et des tiroirs intimes.",
                hotspots: [
                    { x: 50, y: 70, label: "Banquette d'Habillage", detail: "Mousse haute résilience gainée de tissu bouclé texturé." },
                ],
            },
        ],
    },
    {
        id: "ameublement",
        tag: "COLLECTION 03 · AMEUBLEMENT & SALON",
        title: "La Galerie de Vie",
        subtitle: "Meubles sur-mesure intégrés à l'architecture de la maison.",
        statement: "Bibliothèques toute hauteur, meubles TV suspendus et consoles sculpturales conçues comme des œuvres d'art fonctionnelles.",
        materials: [
            {
                id: "travertin-romano",
                name: "Travertin Romano Navona",
                subtitle: "Pierre naturelle aux pores ouverts et patine chaude",
                category: "Pierre Sculpturale",
                swatchUrl: "https://images.unsplash.com/photo-1598887142487-3c854d51d2c2?auto=format&fit=crop&w=400&q=80",
                photo: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85",
                alt: "Séjour minimaliste avec console basse en travertin et bibliothèque murale",
                origin: "Tivoli, Italie",
                finish: "Adouci mat avec résinage transparent sélectif",
                touch: "Frais minéral à aspérités nobles",
                pairWith: "Chêne blanchi & Acier corten ciré",
                accentColor: "#C9BAA3",
                description: "Utilisé pour des consoles suspendues et des socles de bibliothèques, le travertin ancre le salon dans une monumentalité sereine.",
                hotspots: [
                    { x: 48, y: 72, label: "Socle Suspendu Monobloc", detail: "Fixation sur châssis acier invisible capable de supporter 300kg." },
                ],
            },
            {
                id: "chene-japonais",
                name: "Chêne Blanchi Nara",
                subtitle: "Inspiration wabi-sabi & lignes pures",
                category: "Ébénisterie Zen",
                swatchUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=80",
                photo: "https://images.unsplash.com/photo-1631048498692-af6262577031?auto=format&fit=crop&w=1800&q=85",
                alt: "Bibliothèque sur-mesure en bois clair et rangements dissimulés",
                origin: "Hokkaido & Forêts durables",
                finish: "Brossé savonné mat ultra-naturel",
                touch: "Bois brut velouté au toucher chaud",
                pairWith: "Travertin & Textiles lin naturel",
                accentColor: "#C0B29E",
                description: "Une tonalité claire et apaisante qui laisse respirer l'espace et sublime les livres, sculptures et objets de collection.",
                hotspots: [
                    { x: 38, y: 40, label: "Étagères à Portée Continue", detail: "Structure alvéolaire renforcée garantissant une planéité sans fléchissement." },
                ],
            },
            {
                id: "bronze-architectural",
                name: "Bronze d'Art Florentin",
                subtitle: "Finitions métalliques patinées à la cire d'abeille",
                category: "Métallerie Fine",
                swatchColor: "#4A3E31",
                photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
                alt: "Détails de salon avec bibliothèque métallique et finitions en bronze chaud",
                origin: "Fonderies artisanales toscanes",
                finish: "Brunissage chimique & patine manuelle cirée",
                touch: "Sensation de bronze massif vivant",
                pairWith: "Noyer américain & Marbre vert du Guatemala",
                accentColor: "#614E3C",
                description: "Le bronze vit avec les années : il s'oxyde très subtilement au contact des mains et acquiert une patine patrimoniale inestimable.",
                hotspots: [
                    { x: 60, y: 52, label: "Mains Courantes & Poignées", detail: "Coulées et ciselées une à une par les maîtres artisans." },
                ],
            },
        ],
    },
]

interface Props {
    defaultCollection?: "cuisines" | "dressings" | "ameublement"
    headline?: string
    eyebrow?: string
    style?: React.CSSProperties
}

/**
 * High-Fashion Reactive Moodboard, 3D Sculptural Shapes & Finishes Atelier for Mosa Cucina.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaMoodboardStudio({
    defaultCollection = "cuisines",
    headline = "L'Atelier des Matières & Formes 3D",
    eyebrow = "HAUTE-COUTURE ARCHITECTURALE & GÉOMÉTRIES",
    style,
}: Props) {
    const [selectedCollectionId, setSelectedCollectionId] = React.useState<string>(defaultCollection)
    const [selectedMaterialIndex, setSelectedMaterialIndex] = React.useState<number>(0)
    const [lighting, setLighting] = React.useState<LightingMode>("daylight")
    const [viewMode, setViewMode] = React.useState<"studio" | "3d">("3d")
    const [selectedShape, setSelectedShape] = React.useState<Shape3DType>("monolith")
    const [activeHotspot, setActiveHotspot] = React.useState<number | null>(null)
    const [isZoomed, setIsZoomed] = React.useState<boolean>(false)

    // Interactive 3D drag / tilt rotation
    const [rotX, setRotX] = React.useState<number>(-14)
    const [rotY, setRotY] = React.useState<number>(24)
    const isDragging = React.useRef<boolean>(false)
    const lastMousePos = React.useRef<{ x: number; y: number }>({ x: 0, y: 0 })

    React.useEffect(() => {
        setSelectedCollectionId(defaultCollection)
        setSelectedMaterialIndex(0)
    }, [defaultCollection])

    const currentCollection = collections.find((c) => c.id === selectedCollectionId) || collections[0]
    const currentMaterial = currentCollection.materials[selectedMaterialIndex] || currentCollection.materials[0]

    // Pointer event handlers for 3D rotation
    const onPointerDown = (e: React.PointerEvent) => {
        isDragging.current = true
        lastMousePos.current = { x: e.clientX, y: e.clientY }
    }
    const onPointerMove = (e: React.PointerEvent) => {
        if (!isDragging.current) return
        const dx = e.clientX - lastMousePos.current.x
        const dy = e.clientY - lastMousePos.current.y
        lastMousePos.current = { x: e.clientX, y: e.clientY }
        setRotY((prev) => prev + dx * 0.45)
        setRotX((prev) => Math.max(-50, Math.min(50, prev - dy * 0.45)))
    }
    const onPointerUp = () => {
        isDragging.current = false
    }

    // Lighting filter CSS helpers
    const lightingFilter = React.useMemo(() => {
        switch (lighting) {
            case "golden":
                return "sepia(0.24) contrast(1.08) brightness(1.03) saturate(1.22)"
            case "evening":
                return "contrast(1.18) brightness(0.86) saturate(1.1) hue-rotate(-8deg)"
            case "daylight":
            default:
                return "contrast(1.02) brightness(1.01) saturate(1.02)"
        }
    }, [lighting])

    const lightingLabel = React.useMemo(() => {
        switch (lighting) {
            case "golden":
                return "Crépuscule Doré (2700K)"
            case "evening":
                return "Soir Feutré & LEDs Ambiance"
            case "daylight":
            default:
                return "Lumière Zénithale Naturelle (5000K)"
        }
    }, [lighting])

    const whatsappMessage = encodeURIComponent(
        `Bonjour Mosa Cucina, je découvre votre collection "${currentCollection.title}" et je souhaite obtenir un coffret échantillon pour la matière : ${currentMaterial.name} (${currentMaterial.category}).`
    )

    const materialTexture = currentMaterial.swatchUrl || currentMaterial.photo

    return (
        <section className="mms-root" style={style}>
            <style dangerouslySetInnerHTML={{ __html: componentCss }} />

            {/* Ambient Aurora Glow reflecting current material */}
            <div
                className="mms-ambient-aurora"
                style={{
                    background: `radial-gradient(circle at 60% 30%, ${currentMaterial.accentColor}33 0%, rgba(28,36,23,0) 70%)`,
                }}
            />

            {/* Floating 3D Background Decorative Geometric Shapes */}
            <div className="mms-floating-geo-bg" aria-hidden="true">
                <div className="mms-geo-shape mms-geo-ring" />
                <div className="mms-geo-shape mms-geo-cube" />
                <div className="mms-geo-shape mms-geo-prism" />
                <div className="mms-geo-shape mms-geo-sphere" />
            </div>

            <div className="mms-shell">
                {/* Header Section */}
                <header className="mms-header">
                    <div className="mms-header-left">
                        <h2 className="mms-title">
                            {headline} <em className="mms-italic">en volume & lumière.</em>
                        </h2>
                    </div>
                    <div className="mms-header-right">
                        <p className="mms-lead">
                            Manipulez les volumes 3D de vos futurs aménagements. Touchez les textures réactives,
                            pivotez les sculptures de matières et modulez l'éclairage pour ressentir l'espace.
                        </p>
                    </div>
                </header>

                {/* Collection Switcher Tabs */}
                <nav className="mms-collection-tabs" aria-label="Collections Mosa Cucina">
                    {collections.map((col) => {
                        const isActive = col.id === currentCollection.id
                        return (
                            <button
                                key={col.id}
                                type="button"
                                className={`mms-col-tab ${isActive ? "is-active" : ""}`}
                                onClick={() => {
                                    setSelectedCollectionId(col.id)
                                    setSelectedMaterialIndex(0)
                                    setActiveHotspot(null)
                                }}
                            >
                                <span className="mms-tab-tag">{col.tag.split("·")[0].trim()}</span>
                                <strong className="mms-tab-title">{col.title}</strong>
                            </button>
                        )
                    })}
                </nav>

                {/* Main Interactive Stage Grid */}
                <div className="mms-stage-grid">
                    {/* Visual Showcase (3D Mode / Studio Mode) */}
                    <div className="mms-visual-card">
                        <div
                            className="mms-photo-wrapper"
                            onPointerDown={viewMode === "3d" ? onPointerDown : undefined}
                            onPointerMove={viewMode === "3d" ? onPointerMove : undefined}
                            onPointerUp={viewMode === "3d" ? onPointerUp : undefined}
                        >
                            {/* Mode 1: 3D Sculptural Volume Stage */}
                            {viewMode === "3d" ? (
                                <div className="mms-3d-stage">
                                    <div className="mms-3d-grid-floor" />
                                    <div className="mms-3d-glow-pad" style={{ background: currentMaterial.accentColor }} />

                                    {/* 3D Interactive Object Container */}
                                    <div
                                        className="mms-3d-object-rig"
                                        style={{
                                            transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                                            filter: lightingFilter,
                                        }}
                                    >
                                        {selectedShape === "monolith" && (
                                            <div className="mms-cube-3d">
                                                <div className="mms-cube-face mms-front" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-cube-face mms-back" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-cube-face mms-right" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-cube-face mms-left" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-cube-face mms-top" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-cube-face mms-bottom" style={{ backgroundColor: currentMaterial.accentColor }} />
                                            </div>
                                        )}

                                        {selectedShape === "sphere" && (
                                            <div
                                                className="mms-sphere-3d"
                                                style={{
                                                    backgroundImage: `url(${materialTexture})`,
                                                    boxShadow: `inset -35px -35px 75px rgba(0,0,0,0.85), inset 25px 25px 50px rgba(255,255,255,0.45), 0 35px 70px rgba(0,0,0,0.4)`,
                                                }}
                                            />
                                        )}

                                        {selectedShape === "cylinder" && (
                                            <div className="mms-cylinder-3d">
                                                <div className="mms-cylinder-body" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-cylinder-top" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-cylinder-bottom" style={{ backgroundColor: currentMaterial.accentColor }} />
                                            </div>
                                        )}

                                        {selectedShape === "prism" && (
                                            <div className="mms-prism-3d">
                                                <div className="mms-prism-side mms-p-front" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-prism-side mms-p-right" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-prism-side mms-p-back" style={{ backgroundImage: `url(${materialTexture})` }} />
                                                <div className="mms-prism-side mms-p-left" style={{ backgroundImage: `url(${materialTexture})` }} />
                                            </div>
                                        )}
                                    </div>

                                    {/* 3D Shape Selector Dock */}
                                    <div className="mms-3d-shape-dock">
                                        <span className="mms-dock-label">Formes 3D :</span>
                                        <button
                                            type="button"
                                            className={`mms-shape-btn ${selectedShape === "monolith" ? "is-active" : ""}`}
                                            onClick={() => setSelectedShape("monolith")}
                                            title="Monolithe Architectural"
                                        >
                                            🧊 Monolithe
                                        </button>
                                        <button
                                            type="button"
                                            className={`mms-shape-btn ${selectedShape === "sphere" ? "is-active" : ""}`}
                                            onClick={() => setSelectedShape("sphere")}
                                            title="Sphère Sculpturale"
                                        >
                                            ⚪ Sphère
                                        </button>
                                        <button
                                            type="button"
                                            className={`mms-shape-btn ${selectedShape === "cylinder" ? "is-active" : ""}`}
                                            onClick={() => setSelectedShape("cylinder")}
                                            title="Colonne Flûtée"
                                        >
                                            🏛️ Colonne
                                        </button>
                                        <button
                                            type="button"
                                            className={`mms-shape-btn ${selectedShape === "prism" ? "is-active" : ""}`}
                                            onClick={() => setSelectedShape("prism")}
                                            title="Polyèdre Prisme"
                                        >
                                            💎 Prisme
                                        </button>
                                    </div>

                                    <div className="mms-3d-hint">
                                        <span>🖱️ Glissez pour pivoter à 360°</span>
                                    </div>
                                </div>
                            ) : (
                                /* Mode 2: Studio Photographic Showcase */
                                <>
                                    <img
                                        key={currentMaterial.photo}
                                        src={currentMaterial.photo}
                                        alt={currentMaterial.alt}
                                        className={`mms-photo ${isZoomed ? "is-zoomed" : ""}`}
                                        style={{ filter: lightingFilter }}
                                        loading="eager"
                                    />

                                    {/* Lighting Gradient Overlay */}
                                    <div className={`mms-lighting-overlay is-${lighting}`} />

                                    {/* Interactive Hotspots */}
                                    {currentMaterial.hotspots?.map((spot, i) => {
                                        const isOpen = activeHotspot === i
                                        return (
                                            <div
                                                key={spot.label}
                                                className={`mms-hotspot ${isOpen ? "is-open" : ""}`}
                                                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                                            >
                                                <button
                                                    type="button"
                                                    className="mms-hotspot-pin"
                                                    onClick={() => setActiveHotspot(isOpen ? null : i)}
                                                    aria-label={`Détail: ${spot.label}`}
                                                >
                                                    <span className="mms-hotspot-inner" />
                                                </button>
                                                {isOpen && (
                                                    <div className="mms-hotspot-card">
                                                        <div className="mms-hotspot-header">
                                                            <strong>{spot.label}</strong>
                                                            <button
                                                                type="button"
                                                                onClick={() => setActiveHotspot(null)}
                                                                className="mms-hotspot-close"
                                                            >
                                                                ×
                                                            </button>
                                                        </div>
                                                        <p>{spot.detail}</p>
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    })}
                                </>
                            )}

                            {/* Floating Visual Controls Bar */}
                            <div className="mms-floating-bar">
                                {/* Mode Toggle (3D vs Studio) */}
                                <div className="mms-view-toggle">
                                    <button
                                        type="button"
                                        className={`mms-mode-btn ${viewMode === "3d" ? "is-active" : ""}`}
                                        onClick={() => setViewMode("3d")}
                                    >
                                        🧊 Formes 3D
                                    </button>
                                    <button
                                        type="button"
                                        className={`mms-mode-btn ${viewMode === "studio" ? "is-active" : ""}`}
                                        onClick={() => setViewMode("studio")}
                                    >
                                        📷 Vue Pièce
                                    </button>
                                </div>

                                {/* Lighting Atmosphere Simulator */}
                                <div className="mms-lighting-pill">
                                    <span className="mms-pill-label">Lumière</span>
                                    <button
                                        type="button"
                                        className={`mms-light-btn ${lighting === "daylight" ? "is-active" : ""}`}
                                        onClick={() => setLighting("daylight")}
                                        title="Lumière Zénithale"
                                    >
                                        ☀️ Jour
                                    </button>
                                    <button
                                        type="button"
                                        className={`mms-light-btn ${lighting === "golden" ? "is-active" : ""}`}
                                        onClick={() => setLighting("golden")}
                                        title="Lumière Dorée"
                                    >
                                        🌅 Dorée
                                    </button>
                                    <button
                                        type="button"
                                        className={`mms-light-btn ${lighting === "evening" ? "is-active" : ""}`}
                                        onClick={() => setLighting("evening")}
                                        title="Soir Feutré"
                                    >
                                        🌙 Soir
                                    </button>
                                </div>

                                {viewMode === "studio" && (
                                    <button
                                        type="button"
                                        className={`mms-zoom-btn ${isZoomed ? "is-active" : ""}`}
                                        onClick={() => setIsZoomed(!isZoomed)}
                                    >
                                        {isZoomed ? "Vue globale" : "Macro texture 🔍"}
                                    </button>
                                )}
                            </div>

                            {/* Corner Status Badge */}
                            <div className="mms-photo-badge">
                                <span>{currentCollection.tag}</span>
                                <strong>{currentMaterial.name}</strong>
                                <small>{lightingLabel} · {viewMode === "3d" ? "Volume 3D Actif" : "Vue Réelle"}</small>
                            </div>
                        </div>

                        {/* Reactive Swatches Ribbon */}
                        <div className="mms-swatches-ribbon" role="radiogroup" aria-label="Nuancier de finitions">
                            {currentCollection.materials.map((mat, idx) => {
                                const isSelected = idx === selectedMaterialIndex
                                return (
                                    <button
                                        key={mat.id}
                                        type="button"
                                        role="radio"
                                        aria-checked={isSelected}
                                        className={`mms-swatch-card ${isSelected ? "is-selected" : ""}`}
                                        onClick={() => {
                                            setSelectedMaterialIndex(idx)
                                            setActiveHotspot(null)
                                        }}
                                    >
                                        <div
                                            className="mms-swatch-thumb"
                                            style={{
                                                backgroundImage: mat.swatchUrl ? `url(${mat.swatchUrl})` : "none",
                                                backgroundColor: mat.swatchColor || "#4A382A",
                                            }}
                                        />
                                        <div className="mms-swatch-meta">
                                            <span className="mms-swatch-cat">{mat.category}</span>
                                            <strong className="mms-swatch-name">{mat.name}</strong>
                                        </div>
                                        {isSelected && <span className="mms-active-indicator" aria-hidden="true">●</span>}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Specimen / Tactile Passport Card */}
                    <aside className="mms-spec-card">
                        <div className="mms-spec-inner">
                            <div className="mms-spec-header">
                                <span className="mms-passport-tag">PASSEPORT MATIÈRE & VOLUMES</span>
                                <h3 className="mms-spec-title">{currentMaterial.name}</h3>
                                <p className="mms-spec-sub">{currentMaterial.subtitle}</p>
                            </div>

                            <p className="mms-spec-desc">{currentMaterial.description}</p>

                            {/* Technical Spec Grid */}
                            <div className="mms-spec-grid">
                                <div className="mms-spec-item">
                                    <span className="mms-spec-label">Provenance</span>
                                    <strong className="mms-spec-val">{currentMaterial.origin}</strong>
                                </div>
                                <div className="mms-spec-item">
                                    <span className="mms-spec-label">Traitement Surface</span>
                                    <strong className="mms-spec-val">{currentMaterial.finish}</strong>
                                </div>
                                <div className="mms-spec-item">
                                    <span className="mms-spec-label">Sensation Tactile</span>
                                    <strong className="mms-spec-val">{currentMaterial.touch}</strong>
                                </div>
                                <div className="mms-spec-item">
                                    <span className="mms-spec-label">Harmonie Conseillée</span>
                                    <strong className="mms-spec-val">{currentMaterial.pairWith}</strong>
                                </div>
                            </div>

                            {/* Architectural Statement */}
                            <blockquote className="mms-spec-quote">
                                « Les formes tridimensionnelles capturent l'ombre et la lumière pour donner une âme vivante à l'architecture. »
                            </blockquote>

                            {/* Direct Actions */}
                            <div className="mms-spec-actions">
                                <a
                                    href={`https://wa.me/212662585897?text=${whatsappMessage}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mms-btn-primary"
                                >
                                    Commander cet échantillon <span>↗</span>
                                </a>
                                <a href="/mosa-website/contact" className="mms-btn-secondary">
                                    Échanger avec notre designer 3D
                                </a>
                            </div>

                            <p className="mms-guarantee-note">
                                ✳ Livré sous 48h dans notre coffret d'échantillonnage signature avec certification matière.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    )
}

addPropertyControls(MosaMoodboardStudio, {
    defaultCollection: {
        type: ControlType.Enum,
        title: "Collection",
        options: ["cuisines", "dressings", "ameublement"],
        optionTitles: ["01 · Cuisines Haute Matière", "02 · Atelier Dressings", "03 · Ameublement Salon"],
        defaultValue: "cuisines",
    },
    headline: {
        type: ControlType.String,
        title: "Titre",
        defaultValue: "L'Atelier des Matières & Formes 3D",
    },
    eyebrow: {
        type: ControlType.String,
        title: "Kicker",
        defaultValue: "HAUTE-COUTURE ARCHITECTURALE & GÉOMÉTRIES",
    },
})

const componentCss = `
.mms-root {
    --bg-paper: #EFEDE6;
    --bg-surface: #F8F6F0;
    --ink: #1C2417;
    --ink-soft: #384232;
    --walnut: #4B5B30;
    --walnut-hover: #3A4725;
    --sand: #C6AE8D;
    --gold: #A78A67;
    --border-light: rgba(28, 36, 23, 0.12);
    --border-dark: rgba(28, 36, 23, 0.22);
    position: relative;
    box-sizing: border-box;
    width: 100%;
    padding: clamp(54px, 7vw, 100px) 0;
    background: var(--bg-paper);
    color: var(--ink);
    font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    overflow: hidden;
}

.mms-root * {
    box-sizing: border-box;
}

/* Ambient Aurora Glow */
.mms-ambient-aurora {
    position: absolute;
    inset: -20%;
    pointer-events: none;
    filter: blur(80px);
    opacity: 0.65;
    transition: background 0.8s ease;
    z-index: 0;
}

/* Floating 3D Geometric Accents in Background */
.mms-floating-geo-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 1;
}

.mms-geo-shape {
    position: absolute;
    opacity: 0.22;
    border: 1px solid var(--gold);
    border-radius: 4px;
}

.mms-geo-ring {
    top: 8%;
    right: 5%;
    width: 160px;
    height: 160px;
    border-radius: 50%;
    border: 1.5px dashed var(--gold);
    animation: mms-spin 45s linear infinite;
}

.mms-geo-cube {
    bottom: 12%;
    left: 4%;
    width: 90px;
    height: 90px;
    transform: rotate(25deg) skewX(12deg);
    border: 1px solid var(--walnut);
    animation: mms-float 12s ease-in-out infinite alternate;
}

.mms-geo-prism {
    top: 35%;
    left: 2%;
    width: 60px;
    height: 60px;
    transform: rotate(45deg);
    border: 1px solid var(--sand);
    animation: mms-float 16s ease-in-out infinite alternate-reverse;
}

.mms-geo-sphere {
    bottom: 25%;
    right: 3%;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, rgba(198, 174, 141, 0.4) 0%, rgba(28, 36, 23, 0.05) 80%);
    animation: mms-float 14s ease-in-out infinite alternate;
}

@keyframes mms-spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

@keyframes mms-float {
    0% { transform: translateY(0px) rotate(0deg); }
    100% { transform: translateY(-24px) rotate(15deg); }
}

.mms-shell {
    position: relative;
    z-index: 2;
    width: min(100%, 1360px);
    margin: 0 auto;
    padding-left: clamp(20px, 5vw, 64px);
    padding-right: clamp(20px, 5vw, 64px);
}

/* Header */
.mms-header {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
    gap: clamp(32px, 6vw, 84px);
    align-items: end;
    margin-bottom: clamp(36px, 5vw, 56px);
}

.mms-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 16px;
    color: var(--walnut);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
}

.mms-pulse-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--gold);
    box-shadow: 0 0 0 4px rgba(167, 138, 103, 0.22);
}

.mms-title {
    margin: 0;
    font-size: clamp(36px, 4.8vw, 64px);
    font-weight: 500;
    line-height: 1.05;
    letter-spacing: -0.055em;
    color: var(--ink);
}

.mms-italic { font-style: normal; font-weight: inherit; color: #4B5B30; }

.mms-lead {
    margin: 0;
    font-size: clamp(14px, 1.5vw, 16px);
    line-height: 1.7;
    color: #63574A;
    max-width: 440px;
}

/* Collection Tabs */
.mms-collection-tabs {
    display: flex;
    gap: 10px;
    margin-bottom: 28px;
    border-bottom: 1px solid var(--border-light);
    padding-bottom: 16px;
    overflow-x: auto;
    scrollbar-width: none;
}
.mms-collection-tabs::-webkit-scrollbar { display: none; }

.mms-col-tab {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 12px 22px;
    background: rgba(248, 246, 240, 0.7);
    backdrop-filter: blur(8px);
    border: 1px solid var(--border-light);
    border-radius: 4px;
    cursor: pointer;
    text-align: left;
    transition: all 0.25s ease;
    white-space: nowrap;
}

.mms-col-tab:hover {
    border-color: var(--walnut);
    background: rgba(75, 91, 48, 0.08);
}

.mms-col-tab.is-active {
    background: var(--ink);
    border-color: var(--ink);
    color: #F8F6F0;
    box-shadow: 0 8px 24px rgba(28, 36, 23, 0.15);
}

.mms-tab-tag {
    font-size: 9px;
    letter-spacing: 0.14em;
    font-weight: 600;
    color: var(--gold);
    margin-bottom: 4px;
    text-transform: uppercase;
}
.mms-col-tab.is-active .mms-tab-tag {
    color: var(--sand);
}

.mms-tab-title {
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.02em;
}

/* Stage Grid */
.mms-stage-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(320px, 0.9fr);
    gap: clamp(24px, 4vw, 44px);
    align-items: stretch;
}

/* Visual Card */
.mms-visual-card {
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.mms-photo-wrapper {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    min-height: 520px;
    background: #171C14;
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(28, 36, 23, 0.18);
    perspective: 1200px;
    cursor: grab;
}
.mms-photo-wrapper:active {
    cursor: grabbing;
}

.mms-photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), filter 0.5s ease;
}

.mms-photo.is-zoomed {
    transform: scale(1.35);
}

/* 3D SCULPTURAL STAGE */
.mms-3d-stage {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at 50% 40%, #2A3324 0%, #12170E 100%);
    overflow: hidden;
    perspective: 1000px;
    user-select: none;
}

.mms-3d-grid-floor {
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

.mms-3d-glow-pad {
    position: absolute;
    width: 280px;
    height: 120px;
    border-radius: 50%;
    filter: blur(48px);
    opacity: 0.35;
    bottom: 22%;
    pointer-events: none;
    transition: background 0.6s ease;
}

/* 3D Object Rig */
.mms-3d-object-rig {
    position: relative;
    width: 220px;
    height: 220px;
    transform-style: preserve-3d;
    transition: transform 0.1s ease-out;
}

/* 1. Monolith / Cube 3D */
.mms-cube-3d {
    position: absolute;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
}

.mms-cube-face {
    position: absolute;
    width: 220px;
    height: 220px;
    background-size: cover;
    background-position: center;
    border: 1px solid rgba(255, 255, 255, 0.25);
    box-shadow: inset 0 0 35px rgba(0,0,0,0.5);
}

.mms-front  { transform: translateZ(110px); }
.mms-back   { transform: rotateY(180deg) translateZ(110px); }
.mms-right  { transform: rotateY(90deg) translateZ(110px); filter: brightness(0.85); }
.mms-left   { transform: rotateY(-90deg) translateZ(110px); filter: brightness(0.75); }
.mms-top    { transform: rotateX(90deg) translateZ(110px); filter: brightness(1.15); }
.mms-bottom { transform: rotateX(-90deg) translateZ(110px); filter: brightness(0.45); }

/* 2. Sphere 3D */
.mms-sphere-3d {
    position: absolute;
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background-size: cover;
    background-position: center;
    transform: translateZ(20px);
}

/* 3. Cylinder 3D */
.mms-cylinder-3d {
    position: absolute;
    width: 180px;
    height: 250px;
    left: 20px;
    top: -15px;
    transform-style: preserve-3d;
}
.mms-cylinder-body {
    width: 100%;
    height: 100%;
    border-radius: 90px / 25px;
    background-size: cover;
    box-shadow: inset 30px 0 50px rgba(0,0,0,0.7), inset -30px 0 50px rgba(255,255,255,0.3);
}
.mms-cylinder-top {
    position: absolute;
    top: -20px;
    left: 0;
    width: 180px;
    height: 48px;
    border-radius: 50%;
    background-size: cover;
    filter: brightness(1.2);
    border: 1px solid rgba(255,255,255,0.4);
}
.mms-cylinder-bottom {
    position: absolute;
    bottom: -15px;
    left: 0;
    width: 180px;
    height: 40px;
    border-radius: 50%;
    filter: brightness(0.5);
}

/* 4. Prism 3D */
.mms-prism-3d {
    position: absolute;
    width: 200px;
    height: 200px;
    left: 10px;
    transform-style: preserve-3d;
}
.mms-prism-side {
    position: absolute;
    width: 200px;
    height: 200px;
    background-size: cover;
    clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    border: 1px solid rgba(255,255,255,0.2);
}
.mms-p-front { transform: translateZ(70px) rotateX(30deg); }
.mms-p-right { transform: rotateY(90deg) translateZ(70px) rotateX(30deg); filter: brightness(0.85); }
.mms-p-back  { transform: rotateY(180deg) translateZ(70px) rotateX(30deg); filter: brightness(0.65); }
.mms-p-left  { transform: rotateY(-90deg) translateZ(70px) rotateX(30deg); filter: brightness(0.95); }

/* 3D Shape Dock */
.mms-3d-shape-dock {
    position: absolute;
    top: 20px;
    left: 20px;
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(23, 28, 20, 0.85);
    backdrop-filter: blur(14px);
    padding: 6px 12px;
    border-radius: 30px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    z-index: 15;
}
.mms-dock-label {
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--sand);
    font-weight: 600;
    margin-right: 4px;
}
.mms-shape-btn {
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
.mms-shape-btn:hover {
    color: #FFFFFF;
    background: rgba(255, 255, 255, 0.12);
}
.mms-shape-btn.is-active {
    background: #FFFFFF;
    color: var(--ink);
    font-weight: 600;
}

.mms-3d-hint {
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

/* Floating Controls Bar */
.mms-floating-bar {
    position: absolute;
    left: 20px;
    bottom: 20px;
    display: flex;
    gap: 10px;
    align-items: center;
    flex-wrap: wrap;
    z-index: 20;
}

.mms-view-toggle {
    display: flex;
    background: rgba(28, 36, 23, 0.85);
    backdrop-filter: blur(14px);
    padding: 3px;
    border-radius: 30px;
    border: 1px solid rgba(255, 255, 255, 0.2);
}

.mms-mode-btn {
    border: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.75);
    font-size: 11px;
    font-weight: 600;
    padding: 7px 14px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
}
.mms-mode-btn.is-active {
    background: var(--walnut);
    color: #FFFFFF;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}

.mms-lighting-pill {
    display: flex;
    align-items: center;
    gap: 4px;
    background: rgba(28, 36, 23, 0.85);
    backdrop-filter: blur(14px);
    padding: 4px 6px;
    border-radius: 30px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #FFFFFF;
}

.mms-pill-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--sand);
    padding: 0 8px;
    font-weight: 600;
}

.mms-light-btn {
    border: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.75);
    font-size: 11px;
    font-weight: 500;
    padding: 6px 12px;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
}
.mms-light-btn:hover {
    color: #FFFFFF;
    background: rgba(255, 255, 255, 0.12);
}
.mms-light-btn.is-active {
    background: #FFFFFF;
    color: var(--ink);
    font-weight: 600;
}

.mms-zoom-btn {
    background: rgba(28, 36, 23, 0.85);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #FFFFFF;
    font-size: 11px;
    padding: 8px 14px;
    border-radius: 30px;
    cursor: pointer;
    transition: background 0.2s ease;
}
.mms-zoom-btn:hover, .mms-zoom-btn.is-active {
    background: #FFFFFF;
    color: var(--ink);
}

.mms-photo-badge {
    position: absolute;
    top: 20px;
    right: 20px;
    background: rgba(248, 246, 240, 0.92);
    backdrop-filter: blur(14px);
    padding: 12px 18px;
    border-radius: 6px;
    color: var(--ink);
    display: flex;
    flex-direction: column;
    box-shadow: 0 12px 28px rgba(0,0,0,0.22);
    pointer-events: none;
    z-index: 15;
    border: 1px solid rgba(255,255,255,0.7);
}
.mms-photo-badge span {
    font-size: 9px;
    letter-spacing: 0.15em;
    color: var(--walnut);
    font-weight: 600;
}
.mms-photo-badge strong {
    font-size: 15px;
    font-weight: 600;
    margin: 2px 0;
}
.mms-photo-badge small {
    font-size: 10px;
    color: #7A6F62;
}

/* Lighting Overlay */
.mms-lighting-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    transition: background 0.6s ease;
}
.mms-lighting-overlay.is-golden {
    background: radial-gradient(circle at 75% 20%, rgba(247, 195, 120, 0.28) 0%, rgba(184, 115, 51, 0.15) 60%, rgba(0,0,0,0.12) 100%);
    mix-blend-mode: overlay;
}
.mms-lighting-overlay.is-evening {
    background: radial-gradient(circle at 50% 80%, rgba(255, 214, 150, 0.22) 0%, rgba(15, 20, 12, 0.45) 85%);
    mix-blend-mode: multiply;
}

/* Hotspots */
.mms-hotspot {
    position: absolute;
    transform: translate(-50%, -50%);
    z-index: 10;
}
.mms-hotspot-pin {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(239, 237, 230, 0.65);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(0,0,0,0.25);
    transition: transform 0.25s ease, background 0.25s ease;
}
.mms-hotspot-pin:hover {
    transform: scale(1.18);
    background: #FFFFFF;
}
.mms-hotspot-inner {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--walnut);
}

.mms-hotspot-card {
    position: absolute;
    bottom: calc(100% + 12px);
    left: 50%;
    transform: translateX(-50%);
    width: 250px;
    background: #FFFFFF;
    color: var(--ink);
    padding: 16px;
    border-radius: 6px;
    box-shadow: 0 16px 36px rgba(0,0,0,0.28);
    font-size: 12px;
    line-height: 1.5;
    z-index: 25;
    animation: mms-fade-up 0.25s ease;
}
.mms-hotspot-card::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: #FFFFFF;
}

.mms-hotspot-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
}
.mms-hotspot-header strong {
    font-size: 13px;
    font-weight: 600;
}
.mms-hotspot-close {
    background: none;
    border: none;
    font-size: 16px;
    cursor: pointer;
    color: #888;
}

@keyframes mms-fade-up {
    from { opacity: 0; transform: translate(-50%, 6px); }
    to { opacity: 1; transform: translate(-50%, 0); }
}

/* Swatches Ribbon */
.mms-swatches-ribbon {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
}

.mms-swatch-card {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: rgba(248, 246, 240, 0.85);
    backdrop-filter: blur(12px);
    border: 1px solid var(--border-light);
    border-radius: 6px;
    cursor: pointer;
    text-align: left;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
.mms-swatch-card:hover {
    transform: translateY(-3px) translateZ(10px);
    border-color: var(--walnut);
    box-shadow: 0 10px 24px rgba(28, 36, 23, 0.1);
}
.mms-swatch-card.is-selected {
    border-color: var(--ink);
    background: #FFFFFF;
    box-shadow: 0 10px 28px rgba(28, 36, 23, 0.15);
}

.mms-swatch-thumb {
    width: 44px;
    height: 44px;
    border-radius: 4px;
    background-size: cover;
    background-position: center;
    flex-shrink: 0;
    border: 1px solid rgba(0, 0, 0, 0.12);
}

.mms-swatch-meta {
    display: flex;
    flex-direction: column;
    overflow: hidden;
}
.mms-swatch-cat {
    font-size: 9px;
    letter-spacing: 0.1em;
    color: var(--gold);
    font-weight: 600;
    text-transform: uppercase;
}
.mms-swatch-name {
    font-size: 12px;
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.mms-active-indicator {
    position: absolute;
    top: 6px;
    right: 8px;
    font-size: 8px;
    color: var(--walnut);
}

/* Specimen Card */
.mms-spec-card {
    background: rgba(250, 248, 242, 0.85);
    backdrop-filter: blur(24px);
    border: 1px solid rgba(255, 255, 255, 0.7);
    border-radius: 6px;
    padding: clamp(24px, 3.5vw, 36px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 16px 44px rgba(28, 36, 23, 0.08);
}

.mms-spec-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.mms-passport-tag {
    display: inline-block;
    font-size: 9px;
    letter-spacing: 0.18em;
    font-weight: 600;
    color: var(--gold);
    margin-bottom: 8px;
}

.mms-spec-title {
    margin: 0 0 4px;
    font-size: clamp(24px, 3vw, 32px);
    font-weight: 500;
    letter-spacing: -0.04em;
    color: var(--ink);
}

.mms-spec-sub {
    margin: 0 0 20px;
    font-size: 13px;
    color: var(--walnut);
    font-weight: 500;
}

.mms-spec-desc {
    font-size: 14px;
    line-height: 1.65;
    color: #554A3E;
    margin: 0 0 24px;
}

.mms-spec-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    padding: 20px 0;
    border-top: 1px solid var(--border-light);
    border-bottom: 1px solid var(--border-light);
    margin-bottom: 24px;
}

.mms-spec-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.mms-spec-label {
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #8C7F70;
    font-weight: 600;
}

.mms-spec-val {
    font-size: 12px;
    font-weight: 500;
    color: var(--ink);
    line-height: 1.4;
}

.mms-spec-quote {
    margin: 0 0 28px;
    padding-left: 14px;
    border-left: 2px solid var(--gold);
    font-style: italic;
    font-size: 13px;
    line-height: 1.6;
    color: #63574A;
}

.mms-spec-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: auto;
}

.mms-btn-primary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    height: 52px;
    background: var(--walnut);
    color: #FAF8F2;
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.02em;
    border-radius: 4px;
    transition: background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
    box-shadow: 0 6px 18px rgba(75, 91, 48, 0.25);
}
.mms-btn-primary:hover {
    background: var(--walnut-hover);
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(75, 91, 48, 0.35);
}
.mms-btn-primary span {
    font-size: 16px;
}

.mms-btn-secondary {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 46px;
    background: rgba(255, 255, 255, 0.5);
    backdrop-filter: blur(8px);
    border: 1px solid var(--border-dark);
    color: var(--ink);
    text-decoration: none;
    font-size: 12px;
    font-weight: 500;
    border-radius: 4px;
    transition: all 0.2s ease;
}
.mms-btn-secondary:hover {
    background: rgba(28, 36, 23, 0.06);
    border-color: var(--ink);
}

.mms-guarantee-note {
    margin: 16px 0 0;
    font-size: 11px;
    line-height: 1.5;
    color: #7E7364;
    text-align: center;
}

/* Responsiveness */
@media (max-width: 1024px) {
    .mms-header {
        grid-template-columns: 1fr;
        gap: 20px;
    }
    .mms-stage-grid {
        grid-template-columns: 1fr;
    }
    .mms-photo-wrapper {
        min-height: 440px;
    }
}

@media (max-width: 640px) {
    .mms-photo-wrapper {
        min-height: 360px;
        aspect-ratio: 4 / 3;
    }
    .mms-swatches-ribbon {
        grid-template-columns: 1fr 1fr;
    }
    .mms-floating-bar {
        position: static;
        margin-top: 10px;
    }
    .mms-photo-badge {
        top: 12px;
        right: 12px;
        padding: 8px 12px;
    }
    .mms-spec-grid {
        grid-template-columns: 1fr;
    }
    .mms-3d-shape-dock {
        top: 10px;
        left: 10px;
        padding: 4px 8px;
    }
    .mms-3d-object-rig {
        width: 160px;
        height: 160px;
    }
    .mms-cube-face {
        width: 160px;
        height: 160px;
    }
    .mms-front  { transform: translateZ(80px); }
    .mms-back   { transform: rotateY(180deg) translateZ(80px); }
    .mms-right  { transform: rotateY(90deg) translateZ(80px); }
    .mms-left   { transform: rotateY(-90deg) translateZ(80px); }
    .mms-top    { transform: rotateX(90deg) translateZ(80px); }
    .mms-bottom { transform: rotateX(-90deg) translateZ(80px); }
    .mms-sphere-3d {
        width: 160px;
        height: 160px;
    }
}
`
