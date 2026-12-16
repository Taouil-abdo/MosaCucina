import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

export type LightingMode = "daylight" | "golden" | "evening"
export type KitchenZone = "storage" | "cooking" | "washing" | "cooling" | "materials"
export type CategoryTab = "base" | "tall" | "wall"
export type RoomShape = "I" | "L" | "U" | "open"
export type FloorType = "parquet" | "terrazzo" | "travertin"
export type SidebarMode = "catalog" | "room"

export interface RoomConfig {
    shape: RoomShape
    widthCm: number
    depthCm: number
    heightCm: number
    wallColor: string
    floorType: FloorType
    hasBackWindows: boolean
    hasLeftWindow: boolean
    includeRoomPrep: boolean
}

export interface FurnitureModule {
    id: string
    code: string
    name: string
    category: CategoryTab
    zone: KitchenZone
    width: number
    height: number
    depth: number
    basePriceMAD: number
    icon: string
    description: string
    defaultMaterial: string
}

export interface PlacedItem {
    instanceId: string
    moduleId: string
    materialId: string
    x: number
    y: number
    z: number
    rotY: number
    isOpen?: boolean
}

export interface MaterialFinish {
    id: string
    name: string
    category: string
    color: string
    accentColor: string
    textureUrl: string
    priceMultiplier: number
    origin: string
}

const FINISHES: Record<string, MaterialFinish> = {
    "noyer-fume": {
        id: "noyer-fume",
        name: "Noyer Fumé Massif",
        category: "Bois & Ébénisterie",
        color: "#4A3525",
        accentColor: "#322217",
        textureUrl: "https://images.unsplash.com/photo-1611600700192-d87eaeed4f81?auto=format&fit=crop&w=600&q=80",
        priceMultiplier: 1.18,
        origin: "Vallée de la Loire",
    },
    calacatta: {
        id: "calacatta",
        name: "Marbre Calacatta Borghini",
        category: "Marbrerie Rare",
        color: "#EFECE6",
        accentColor: "#CFC9BE",
        textureUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
        priceMultiplier: 1.35,
        origin: "Carrare, Italie",
    },
    "blanc-velours": {
        id: "blanc-velours",
        name: "Blanc Minéral Velours",
        category: "Laque Soft-Touch",
        color: "#F4F3EE",
        accentColor: "#DFDDD5",
        textureUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
        priceMultiplier: 1.0,
        origin: "Ateliers Mosa",
    },
    "noir-encre": {
        id: "noir-encre",
        name: "Noir d'Encre & Lin",
        category: "Laque Mate Anti-Trace",
        color: "#1C1F1B",
        accentColor: "#111310",
        textureUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80",
        priceMultiplier: 1.08,
        origin: "Ateliers Mosa",
    },
    "laiton-brosse": {
        id: "laiton-brosse",
        name: "Laiton Champagne Brossé",
        category: "Métallerie Fine",
        color: "#C9A76E",
        accentColor: "#9A7B46",
        textureUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80",
        priceMultiplier: 1.22,
        origin: "Milan, Italie",
    },
}

const WALL_COLORS = [
    { id: "#EAE6DF", name: "Chaux Minérale", swatch: "#EAE6DF" },
    { id: "#D5D2CA", name: "Béton Architectural", swatch: "#D5D2CA" },
    { id: "#3B4236", name: "Sauges Profondes", swatch: "#3B4236" },
    { id: "#232622", name: "Anthracite Mat", swatch: "#232622" },
]

const FLOOR_TYPES: { id: FloorType; name: string; bg: string }[] = [
    { id: "parquet", name: "Parquet Chêne", bg: "#C4A57B" },
    { id: "terrazzo", name: "Terrazzo Vénitien", bg: "#D6D1C7" },
    { id: "travertin", name: "Travertin Mat", bg: "#CBBBA0" },
]

const ROOM_SHAPES: { id: RoomShape; label: string; desc: string }[] = [
    { id: "I", label: "Linéaire (1 Mur)", desc: "Mur du fond" },
    { id: "L", label: "En L (2 Murs)", desc: "Fond + Gauche" },
    { id: "U", label: "En U (3 Murs)", desc: "Fond + 2 Côtés" },
    { id: "open", label: "Ouvert (Îlot)", desc: "Espace loft" },
]

const CATALOG_MODULES: FurnitureModule[] = [
    {
        id: "base-doors",
        code: "UB-60",
        name: "Meuble Bas 2 Portes Battantes",
        category: "base",
        zone: "storage",
        width: 60,
        height: 78,
        depth: 56,
        basePriceMAD: 1450,
        icon: "🚪",
        description: "Caisson bas avec étagères intérieures réglables et charnières amorties 110°.",
        defaultMaterial: "blanc-velours",
    },
    {
        id: "base-drawers-doors",
        code: "UB-60-TD",
        name: "Meuble Bas 1 Tiroir & 2 Portes",
        category: "base",
        zone: "storage",
        width: 60,
        height: 78,
        depth: 56,
        basePriceMAD: 1850,
        icon: "🗄️",
        description: "Tiroir supérieur à couverts et caisson portes avec étagère centrale.",
        defaultMaterial: "blanc-velours",
    },
    {
        id: "base-drawers-pullout",
        code: "UB-60-3T",
        name: "Meuble Bas 3 Tiroirs Coulissants",
        category: "base",
        zone: "storage",
        width: 60,
        height: 78,
        depth: 56,
        basePriceMAD: 2250,
        icon: "📂",
        description: "Coulisses invisibles synchronisées Blumotion à ouverture totale et amortisseur hydraulique.",
        defaultMaterial: "noyer-fume",
    },
    {
        id: "base-shelf-niche",
        code: "UB-30-NICHE",
        name: "Meuble Niche & Étagères Ouvertes",
        category: "base",
        zone: "storage",
        width: 30,
        height: 78,
        depth: 56,
        basePriceMAD: 1100,
        icon: "📚",
        description: "Niche ouverte pour livres de cuisine, paniers à épices et céramiques d'art.",
        defaultMaterial: "noyer-fume",
    },
    {
        id: "base-corner-lemans",
        code: "UB-CORNER",
        name: "Meuble d'Angle Étagère LeMans",
        category: "base",
        zone: "storage",
        width: 105,
        height: 78,
        depth: 65,
        basePriceMAD: 2800,
        icon: "🔄",
        description: "Deux plateaux coulissants ergonomiques sortant intégralement du caisson d'angle.",
        defaultMaterial: "blanc-velours",
    },
    {
        id: "base-cooktop",
        code: "UB-COOKTOP",
        name: "Meuble Bas Sous-Plaque Cuisson",
        category: "base",
        zone: "cooking",
        width: 90,
        height: 78,
        depth: 56,
        basePriceMAD: 2400,
        icon: "🍳",
        description: "Caisson renforcé thermique avec tiroir bas pour casseroles et tiroir à épices latéral.",
        defaultMaterial: "blanc-velours",
    },
    {
        id: "base-sink",
        code: "UB-SINK",
        name: "Meuble Bas Sous-Évier & Tri",
        category: "base",
        zone: "washing",
        width: 90,
        height: 78,
        depth: 56,
        basePriceMAD: 2150,
        icon: "💧",
        description: "Protection fond en aluminium étanche et tiroir coulissant à 3 bacs de tri des déchets.",
        defaultMaterial: "blanc-velours",
    },
    {
        id: "island-monolith",
        code: "ILOT-MONOLITHE",
        name: "Îlot Central Monolithe Cascade",
        category: "base",
        zone: "cooking",
        width: 220,
        height: 90,
        depth: 100,
        basePriceMAD: 18500,
        icon: "🏛️",
        description: "Îlot d'art sculptural avec plan de travail en marbre Calacatta retombant au sol en cascade.",
        defaultMaterial: "calacatta",
    },
    {
        id: "tall-oven-microwave",
        code: "COL-FOUR",
        name: "Colonne Four & Micro-Ondes",
        category: "tall",
        zone: "cooking",
        width: 60,
        height: 210,
        depth: 58,
        basePriceMAD: 3900,
        icon: "🔥",
        description: "Niches d'encastrement aérées aux normes Eurocodes avec placards supérieur et inférieur.",
        defaultMaterial: "noir-encre",
    },
    {
        id: "tall-fridge",
        code: "COL-FRIDGE",
        name: "Colonne Réfrigérateur Intégré",
        category: "tall",
        zone: "cooling",
        width: 60,
        height: 210,
        depth: 58,
        basePriceMAD: 3600,
        icon: "❄️",
        description: "Façade intégrable à glissières lourdes et grille de ventilation basse en laiton.",
        defaultMaterial: "noir-encre",
    },
    {
        id: "tall-pantry",
        code: "COL-CELLIER",
        name: "Colonne Cellier Télescopique",
        category: "tall",
        zone: "storage",
        width: 60,
        height: 210,
        depth: 58,
        basePriceMAD: 4200,
        icon: "🥫",
        description: "Paniers métalliques coulissants à amortisseur avec fond en cuir ou bois noble.",
        defaultMaterial: "noyer-fume",
    },
    {
        id: "wall-lift",
        code: "MH-LIFT-90",
        name: "Meuble Haut Porte Relevable",
        category: "wall",
        zone: "storage",
        width: 90,
        height: 45,
        depth: 35,
        basePriceMAD: 1750,
        icon: "⬆️",
        description: "Mécanisme relevable parallèle Aventos avec arrêt multiposition et fermeture en douceur.",
        defaultMaterial: "blanc-velours",
    },
    {
        id: "wall-doors",
        code: "MH-60",
        name: "Meuble Haut 2 Portes Battantes",
        category: "wall",
        zone: "storage",
        width: 60,
        height: 70,
        depth: 35,
        basePriceMAD: 1550,
        icon: "🔲",
        description: "Caisson suspendu avec étagères en verre trempé et éclairage LED sous-meuble intégré.",
        defaultMaterial: "blanc-velours",
    },
    {
        id: "wall-open-shelf",
        code: "MH-SHELF-90",
        name: "Étagère Suspendue Claire-Voie",
        category: "wall",
        zone: "storage",
        width: 90,
        height: 35,
        depth: 25,
        basePriceMAD: 950,
        icon: "📖",
        description: "Étagère aérienne en profilé laiton brossé et tablette noyer massif.",
        defaultMaterial: "laiton-brosse",
    },
]

const PX_PER_CM = 1.25

interface Props {
    title?: string
    style?: React.CSSProperties
}

export default function MosaKitchen3DConfigurator({ style }: Props) {
    const [activeNavTab, setActiveNavTab] = React.useState<string>("einrichtung")
    const [sidebarMode, setSidebarMode] = React.useState<SidebarMode>("catalog")
    const [activeZone, setActiveZone] = React.useState<KitchenZone>("storage")
    const [activeCategory, setActiveCategory] = React.useState<CategoryTab>("base")
    const [lighting, setLighting] = React.useState<LightingMode>("daylight")
    const [currency, setCurrency] = React.useState<"MAD" | "EUR">("MAD")
    const [showBreakdownModal, setShowBreakdownModal] = React.useState<boolean>(false)

    const [roomConfig, setRoomConfig] = React.useState<RoomConfig>({
        shape: "L",
        widthCm: 420,
        depthCm: 360,
        heightCm: 270,
        wallColor: "#EAE6DF",
        floorType: "parquet",
        hasBackWindows: true,
        hasLeftWindow: true,
        includeRoomPrep: true,
    })

    const [placedItems, setPlacedItems] = React.useState<PlacedItem[]>([
        { instanceId: "item-island", moduleId: "island-monolith", materialId: "calacatta", x: 10, y: 0, z: 55, rotY: 0, isOpen: false },
        { instanceId: "item-tall-1", moduleId: "tall-oven-microwave", materialId: "noir-encre", x: -145, y: 0, z: -135, rotY: 0 },
        { instanceId: "item-base-cook", moduleId: "base-cooktop", materialId: "blanc-velours", x: -65, y: 0, z: -135, rotY: 0 },
        { instanceId: "item-base-sink", moduleId: "base-sink", materialId: "blanc-velours", x: 25, y: 0, z: -135, rotY: 0 },
        { instanceId: "item-base-3t", moduleId: "base-drawers-pullout", materialId: "noyer-fume", x: 105, y: 0, z: -135, rotY: 0 },
        { instanceId: "item-wall-1", moduleId: "wall-lift", materialId: "blanc-velours", x: -65, y: 140, z: -145, rotY: 0 },
        { instanceId: "item-wall-2", moduleId: "wall-open-shelf", materialId: "laiton-brosse", x: 25, y: 140, z: -150, rotY: 0 },
    ])

    const [selectedInstanceId, setSelectedInstanceId] = React.useState<string>("item-island")

    const [rotX, setRotX] = React.useState<number>(62)
    const [rotZ, setRotZ] = React.useState<number>(-22)
    const [zoom, setZoom] = React.useState<number>(1)
    const isDragging = React.useRef<boolean>(false)
    const lastMousePos = React.useRef<{ x: number; y: number }>({ x: 0, y: 0 })

    const onPointerDown = (e: React.PointerEvent) => {
        isDragging.current = true
        lastMousePos.current = { x: e.clientX, y: e.clientY }
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
    const onPointerMove = (e: React.PointerEvent) => {
        if (!isDragging.current) return
        const dx = e.clientX - lastMousePos.current.x
        const dy = e.clientY - lastMousePos.current.y
        lastMousePos.current = { x: e.clientX, y: e.clientY }
        setRotZ((prev) => prev - dx * 0.35)
        setRotX((prev) => Math.max(20, Math.min(84, prev - dy * 0.35)))
    }
    const onPointerUp = (e: React.PointerEvent) => {
        isDragging.current = false
        try {
            ;(e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId)
        } catch (_) {}
    }

    const resetCamera = () => {
        setRotX(62)
        setRotZ(-22)
        setZoom(1)
    }

    const setTopDown2D = () => {
        setRotX(5)
        setRotZ(0)
        setZoom(0.95)
    }

    const selectedItem = placedItems.find((item) => item.instanceId === selectedInstanceId)
    const selectedModule = selectedItem ? CATALOG_MODULES.find((m) => m.id === selectedItem.moduleId) : null
    const selectedMaterial = selectedItem ? FINISHES[selectedItem.materialId] || FINISHES["blanc-velours"] : null

    const calculateItemPrice = (item: PlacedItem): number => {
        const mod = CATALOG_MODULES.find((m) => m.id === item.moduleId)
        if (!mod) return 0
        const finish = FINISHES[item.materialId] || FINISHES["blanc-velours"]
        return Math.round(mod.basePriceMAD * finish.priceMultiplier)
    }

    const furnitureSubtotalMAD = React.useMemo(() => {
        return placedItems.reduce((acc, item) => acc + calculateItemPrice(item), 0)
    }, [placedItems])

    const roomAreaM2 = React.useMemo(() => {
        return Number(((roomConfig.widthCm / 100) * (roomConfig.depthCm / 100)).toFixed(1))
    }, [roomConfig.widthCm, roomConfig.depthCm])

    const roomPrepMAD = React.useMemo(() => {
        if (!roomConfig.includeRoomPrep) return 0
        const wallFactor = roomConfig.shape === "U" ? 1.35 : roomConfig.shape === "L" ? 1.15 : roomConfig.shape === "I" ? 1.0 : 0.85
        return Math.round(roomAreaM2 * 320 * wallFactor)
    }, [roomAreaM2, roomConfig.shape, roomConfig.includeRoomPrep])

    const installationMAD = React.useMemo(() => {
        return furnitureSubtotalMAD >= 30000 ? 0 : 3500
    }, [furnitureSubtotalMAD])

    const totalPriceMAD = furnitureSubtotalMAD + roomPrepMAD + installationMAD

    const formatPrice = (priceMAD: number) => {
        if (currency === "EUR") {
            const priceEUR = Math.round(priceMAD / 10.8)
            return priceEUR.toLocaleString("fr-FR") + " €"
        }
        return priceMAD.toLocaleString("fr-FR") + " MAD"
    }

    const handleDuplicate = () => {
        if (!selectedItem) return
        const newItem: PlacedItem = {
            ...selectedItem,
            instanceId: "item-" + Date.now(),
            x: Math.min(roomConfig.widthCm / 2 - 40, selectedItem.x + 65),
            z: selectedItem.z,
        }
        setPlacedItems((prev) => [...prev, newItem])
        setSelectedInstanceId(newItem.instanceId)
    }

    const handleDelete = (idToDelete?: string) => {
        const targetId = idToDelete || selectedInstanceId
        if (!targetId) return
        setPlacedItems((prev) => {
            const next = prev.filter((item) => item.instanceId !== targetId)
            if (selectedInstanceId === targetId) {
                setSelectedInstanceId(next[0]?.instanceId || "")
            }
            return next
        })
    }

    const handleToggleDrawer = () => {
        if (!selectedItem) return
        setPlacedItems((prev) =>
            prev.map((item) =>
                item.instanceId === selectedInstanceId ? { ...item, isOpen: !item.isOpen } : item
            )
        )
    }

    const handleChangeMaterial = (materialId: string) => {
        if (!selectedItem) return
        setPlacedItems((prev) =>
            prev.map((item) =>
                item.instanceId === selectedInstanceId ? { ...item, materialId } : item
            )
        )
    }

    const handleNudgeSelected = (dx: number, dz: number, dRot = 0) => {
        if (!selectedItem) return
        const halfW = roomConfig.widthCm / 2 - 20
        const halfD = roomConfig.depthCm / 2 - 20
        setPlacedItems((prev) =>
            prev.map((item) =>
                item.instanceId === selectedInstanceId
                    ? {
                          ...item,
                          x: Math.max(-halfW, Math.min(halfW, item.x + dx)),
                          z: Math.max(-halfD, Math.min(halfD, item.z + dz)),
                          rotY: (item.rotY + dRot) % 360,
                      }
                    : item
            )
        )
    }

    const handleAddModuleFromCatalog = (mod: FurnitureModule) => {
        const backZ = -roomConfig.depthCm / 2 + mod.depth / 2 + 4
        const offsetX = ((placedItems.length % 5) - 2) * 55
        const newItem: PlacedItem = {
            instanceId: "item-" + Date.now(),
            moduleId: mod.id,
            materialId: mod.defaultMaterial,
            x: mod.id === "island-monolith" ? 0 : offsetX,
            y: mod.category === "wall" ? 140 : 0,
            z: mod.id === "island-monolith" ? 45 : backZ,
            rotY: 0,
            isOpen: false,
        }
        setPlacedItems((prev) => [...prev, newItem])
        setSelectedInstanceId(newItem.instanceId)
    }

    const filteredCatalog = CATALOG_MODULES.filter(
        (m) =>
            m.category === activeCategory &&
            (activeZone === "materials" || m.zone === activeZone || activeZone === "storage")
    )

    const lightFilter = React.useMemo(() => {
        switch (lighting) {
            case "golden":
                return "sepia(0.22) contrast(1.06) brightness(1.03) saturate(1.18)"
            case "evening":
                return "contrast(1.18) brightness(0.84) saturate(1.08) hue-rotate(-6deg)"
            case "daylight":
            default:
                return "contrast(1.02) brightness(1.02) saturate(1.02)"
        }
    }, [lighting])

    const whatsappSummary = encodeURIComponent(
        `Bonjour Mosa Cucina, voici ma configuration de cuisine 3D :\n` +
            `- Pièce : ${roomConfig.widthCm} × ${roomConfig.depthCm} cm (H: ${roomConfig.heightCm} cm, Forme ${roomConfig.shape})\n` +
            `- Mobilier : ${placedItems.length} modules (${formatPrice(furnitureSubtotalMAD)})\n` +
            `- Prix Total Estimé : ${formatPrice(totalPriceMAD)}\n` +
            `Je souhaite recevoir les plans d'exécution et les échantillons de matière.`
    )

    const roomW = roomConfig.widthCm * PX_PER_CM
    const roomD = roomConfig.depthCm * PX_PER_CM
    const roomH = roomConfig.heightCm * PX_PER_CM
    const activeFloorObj = FLOOR_TYPES.find((f) => f.id === roomConfig.floorType) || FLOOR_TYPES[0]

    return (
        <div className="mkc-app-root" style={style}>
            <style dangerouslySetInnerHTML={{ __html: configCss }} />

            <header className="mkc-top-bar">
                <div className="mkc-brand-zone">
                    <a href="/mosa-website-v1/home" className="mkc-brand-logo">
                        <span className="mkc-logo-badge">MOSA</span>
                        <div className="mkc-logo-titles">
                            <strong>MOSA CUCINA</strong>
                            <small>CONFIGURATEUR 3D SUR-MESURE</small>
                        </div>
                    </a>
                </div>

                <nav className="mkc-nav-tabs" aria-label="Étapes du projet">
                    <button
                        type="button"
                        className={`mkc-nav-tab ${sidebarMode === "room" ? "is-active" : ""}`}
                        onClick={() => {
                            setActiveNavTab("raum")
                            setSidebarMode("room")
                        }}
                    >
                        📐 Votre Espace & Murs
                    </button>
                    <button
                        type="button"
                        className={`mkc-nav-tab ${sidebarMode === "catalog" && activeNavTab === "einrichtung" ? "is-active" : ""}`}
                        onClick={() => {
                            setActiveNavTab("einrichtung")
                            setSidebarMode("catalog")
                        }}
                    >
                        🏛️ Mobilier & Agencement 3D
                    </button>
                    <button
                        type="button"
                        className={`mkc-nav-tab ${showBreakdownModal ? "is-active" : ""}`}
                        onClick={() => setShowBreakdownModal(true)}
                    >
                        📋 Devis & Détails ({placedItems.length})
                    </button>
                    <a href="/mosa-website-v1/contact" className="mkc-nav-tab">
                        ✉️ Contact
                    </a>
                </nav>

                <div className="mkc-top-actions">
                    <div className="mkc-lighting-radios" title="Ambiance lumineuse">
                        <button
                            type="button"
                            className={`mkc-light-btn ${lighting === "daylight" ? "is-active" : ""}`}
                            onClick={() => setLighting("daylight")}
                        >
                            ☀️ Jour
                        </button>
                        <button
                            type="button"
                            className={`mkc-light-btn ${lighting === "golden" ? "is-active" : ""}`}
                            onClick={() => setLighting("golden")}
                        >
                            🌅 Doré
                        </button>
                        <button
                            type="button"
                            className={`mkc-light-btn ${lighting === "evening" ? "is-active" : ""}`}
                            onClick={() => setLighting("evening")}
                        >
                            🌙 Soir
                        </button>
                    </div>

                    <div className="mkc-currency-toggle">
                        <button
                            type="button"
                            className={`mkc-curr-btn ${currency === "MAD" ? "is-active" : ""}`}
                            onClick={() => setCurrency("MAD")}
                        >
                            MAD
                        </button>
                        <button
                            type="button"
                            className={`mkc-curr-btn ${currency === "EUR" ? "is-active" : ""}`}
                            onClick={() => setCurrency("EUR")}
                        >
                            EUR
                        </button>
                    </div>

                    <button
                        type="button"
                        className="mkc-price-pill"
                        onClick={() => setShowBreakdownModal(true)}
                        title="Cliquer pour ouvrir le devis détaillé"
                    >
                        <div className="mkc-price-col">
                            <span className="mkc-price-lbl">PRIX TOTAL DESIGN</span>
                            <strong className="mkc-price-num">{formatPrice(totalPriceMAD)}</strong>
                        </div>
                        <span className="mkc-price-btn-text">Devis →</span>
                    </button>
                </div>
            </header>

            <div className="mkc-sub-nav">
                <div className="mkc-zones-list">
                    <button
                        type="button"
                        className={`mkc-zone-btn ${sidebarMode === "room" ? "is-active" : ""}`}
                        onClick={() => setSidebarMode(sidebarMode === "room" ? "catalog" : "room")}
                    >
                        🧱 Murs & Dimensions ({roomConfig.widthCm}×{roomConfig.depthCm} cm)
                    </button>
                    <span className="mkc-sub-divider" />
                    <button
                        type="button"
                        className={`mkc-zone-btn ${sidebarMode === "catalog" && activeZone === "storage" ? "is-active" : ""}`}
                        onClick={() => {
                            setSidebarMode("catalog")
                            setActiveZone("storage")
                        }}
                    >
                        📦 Rangement
                    </button>
                    <button
                        type="button"
                        className={`mkc-zone-btn ${sidebarMode === "catalog" && activeZone === "cooking" ? "is-active" : ""}`}
                        onClick={() => {
                            setSidebarMode("catalog")
                            setActiveZone("cooking")
                        }}
                    >
                        🍳 Cuisson
                    </button>
                    <button
                        type="button"
                        className={`mkc-zone-btn ${sidebarMode === "catalog" && activeZone === "washing" ? "is-active" : ""}`}
                        onClick={() => {
                            setSidebarMode("catalog")
                            setActiveZone("washing")
                        }}
                    >
                        💧 Lavage
                    </button>
                    <button
                        type="button"
                        className={`mkc-zone-btn ${sidebarMode === "catalog" && activeZone === "cooling" ? "is-active" : ""}`}
                        onClick={() => {
                            setSidebarMode("catalog")
                            setActiveZone("cooling")
                        }}
                    >
                        ❄️ Froid
                    </button>
                </div>

                <div className="mkc-sub-cta">
                    <span className="mkc-live-breakdown-inline">
                        Mobilier: <strong>{formatPrice(furnitureSubtotalMAD)}</strong>
                        {roomConfig.includeRoomPrep && (
                            <> · Pièce ({roomAreaM2}m²): <strong>{formatPrice(roomPrepMAD)}</strong></>
                        )}
                    </span>
                    <button
                        type="button"
                        className="mkc-summary-cta"
                        onClick={() => setShowBreakdownModal(true)}
                    >
                        Voir le Devis ({placedItems.length}) ↗
                    </button>
                </div>
            </div>

            <div className="mkc-workspace-body">
                <aside className="mkc-catalog-sidebar">
                    <div className="mkc-sidebar-mode-switch">
                        <button
                            type="button"
                            className={`mkc-mode-btn ${sidebarMode === "catalog" ? "is-active" : ""}`}
                            onClick={() => setSidebarMode("catalog")}
                        >
                            🛋️ Mobilier ({placedItems.length})
                        </button>
                        <button
                            type="button"
                            className={`mkc-mode-btn ${sidebarMode === "room" ? "is-active" : ""}`}
                            onClick={() => setSidebarMode("room")}
                        >
                            📐 Murs & Pièce
                        </button>
                    </div>

                    {sidebarMode === "room" ? (
                        <div className="mkc-room-editor-panel">
                            <div className="mkc-re-section">
                                <span className="mkc-re-label">1. Configuration des Murs</span>
                                <div className="mkc-shape-grid">
                                    {ROOM_SHAPES.map((s) => (
                                        <button
                                            key={s.id}
                                            type="button"
                                            className={`mkc-shape-card ${roomConfig.shape === s.id ? "is-active" : ""}`}
                                            onClick={() => setRoomConfig((prev) => ({ ...prev, shape: s.id }))}
                                        >
                                            <strong>{s.label}</strong>
                                            <small>{s.desc}</small>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mkc-re-section">
                                <span className="mkc-re-label">2. Dimensions Flexibles de la Pièce</span>

                                <div className="mkc-slider-group">
                                    <div className="mkc-slider-head">
                                        <span>Largeur (Mur du fond)</span>
                                        <strong>{roomConfig.widthCm} cm</strong>
                                    </div>
                                    <input
                                        type="range"
                                        min={280}
                                        max={650}
                                        step={10}
                                        value={roomConfig.widthCm}
                                        onChange={(e) =>
                                            setRoomConfig((prev) => ({ ...prev, widthCm: Number(e.target.value) }))
                                        }
                                        className="mkc-range-input"
                                    />
                                </div>

                                <div className="mkc-slider-group">
                                    <div className="mkc-slider-head">
                                        <span>Profondeur (Murs latéraux)</span>
                                        <strong>{roomConfig.depthCm} cm</strong>
                                    </div>
                                    <input
                                        type="range"
                                        min={260}
                                        max={550}
                                        step={10}
                                        value={roomConfig.depthCm}
                                        onChange={(e) =>
                                            setRoomConfig((prev) => ({ ...prev, depthCm: Number(e.target.value) }))
                                        }
                                        className="mkc-range-input"
                                    />
                                </div>

                                <div className="mkc-slider-group">
                                    <div className="mkc-slider-head">
                                        <span>Hauteur sous plafond</span>
                                        <strong>{roomConfig.heightCm} cm</strong>
                                    </div>
                                    <input
                                        type="range"
                                        min={240}
                                        max={340}
                                        step={5}
                                        value={roomConfig.heightCm}
                                        onChange={(e) =>
                                            setRoomConfig((prev) => ({ ...prev, heightCm: Number(e.target.value) }))
                                        }
                                        className="mkc-range-input"
                                    />
                                </div>
                            </div>

                            <div className="mkc-re-section">
                                <span className="mkc-re-label">3. Ouvertures & Revêtements</span>
                                <label className="mkc-toggle-row">
                                    <span>Fenêtres sur mur principal</span>
                                    <input
                                        type="checkbox"
                                        checked={roomConfig.hasBackWindows}
                                        onChange={(e) =>
                                            setRoomConfig((prev) => ({ ...prev, hasBackWindows: e.target.checked }))
                                        }
                                    />
                                </label>
                                {(roomConfig.shape === "L" || roomConfig.shape === "U") && (
                                    <label className="mkc-toggle-row">
                                        <span>Fenêtre sur mur gauche</span>
                                        <input
                                            type="checkbox"
                                            checked={roomConfig.hasLeftWindow}
                                            onChange={(e) =>
                                                setRoomConfig((prev) => ({ ...prev, hasLeftWindow: e.target.checked }))
                                            }
                                        />
                                    </label>
                                )}
                                <label className="mkc-toggle-row">
                                    <span>Inclure préparation & sol ({roomAreaM2} m²)</span>
                                    <input
                                        type="checkbox"
                                        checked={roomConfig.includeRoomPrep}
                                        onChange={(e) =>
                                            setRoomConfig((prev) => ({ ...prev, includeRoomPrep: e.target.checked }))
                                        }
                                    />
                                </label>

                                <div className="mkc-swatch-row">
                                    <small>Teinte des Murs</small>
                                    <div className="mkc-swatches">
                                        {WALL_COLORS.map((wc) => (
                                            <button
                                                key={wc.id}
                                                type="button"
                                                title={wc.name}
                                                className={`mkc-swatch-dot ${roomConfig.wallColor === wc.id ? "is-active" : ""}`}
                                                style={{ backgroundColor: wc.swatch }}
                                                onClick={() => setRoomConfig((prev) => ({ ...prev, wallColor: wc.id }))}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="mkc-swatch-row">
                                    <small>Sol Architectural</small>
                                    <div className="mkc-floor-pills">
                                        {FLOOR_TYPES.map((ft) => (
                                            <button
                                                key={ft.id}
                                                type="button"
                                                className={`mkc-floor-pill ${roomConfig.floorType === ft.id ? "is-active" : ""}`}
                                                onClick={() => setRoomConfig((prev) => ({ ...prev, floorType: ft.id }))}
                                            >
                                                <span className="mkc-fp-dot" style={{ background: ft.bg }} />
                                                {ft.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mkc-sidebar-header">
                                <span className="mkc-sb-title">Catalogue des Caissons</span>
                                <span className="mkc-sb-count">{filteredCatalog.length} modules</span>
                            </div>

                            <div className="mkc-category-tabs">
                                <button
                                    type="button"
                                    className={`mkc-cat-tab ${activeCategory === "base" ? "is-active" : ""}`}
                                    onClick={() => setActiveCategory("base")}
                                >
                                    Meubles Bas
                                </button>
                                <button
                                    type="button"
                                    className={`mkc-cat-tab ${activeCategory === "tall" ? "is-active" : ""}`}
                                    onClick={() => setActiveCategory("tall")}
                                >
                                    Colonnes
                                </button>
                                <button
                                    type="button"
                                    className={`mkc-cat-tab ${activeCategory === "wall" ? "is-active" : ""}`}
                                    onClick={() => setActiveCategory("wall")}
                                >
                                    Meubles Hauts
                                </button>
                            </div>

                            <div className="mkc-modules-list">
                                {filteredCatalog.map((mod) => (
                                    <button
                                        key={mod.id}
                                        type="button"
                                        className="mkc-module-item"
                                        onClick={() => handleAddModuleFromCatalog(mod)}
                                        title="Cliquez pour ajouter ce meuble à la scène 3D"
                                    >
                                        <div className="mkc-mod-icon-frame">
                                            <span className="mkc-mod-icon">{mod.icon}</span>
                                        </div>
                                        <div className="mkc-mod-content">
                                            <strong className="mkc-mod-name">{mod.name}</strong>
                                            <span className="mkc-mod-dims">
                                                L: {mod.width} · H: {mod.height} · P: {mod.depth} cm
                                            </span>
                                            <div className="mkc-mod-footer">
                                                <span className="mkc-mod-price">{formatPrice(mod.basePriceMAD)}</span>
                                                <span className="mkc-add-btn">+ Ajouter 3D</span>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <div className="mkc-materials-selector-panel">
                                <span className="mkc-mat-panel-title">
                                    Finition ({selectedModule ? selectedModule.code : "Sélection"}) :
                                </span>
                                <div className="mkc-finishes-grid">
                                    {Object.values(FINISHES).map((finish) => {
                                        const isCur = selectedItem?.materialId === finish.id
                                        return (
                                            <button
                                                key={finish.id}
                                                type="button"
                                                className={`mkc-finish-chip ${isCur ? "is-active" : ""}`}
                                                onClick={() => handleChangeMaterial(finish.id)}
                                                title={`${finish.name} (${finish.category})`}
                                            >
                                                <span
                                                    className="mkc-fc-preview"
                                                    style={{ backgroundImage: `url(${finish.textureUrl})` }}
                                                />
                                                <div className="mkc-fc-text">
                                                    <strong>{finish.name}</strong>
                                                    <small>
                                                        {finish.priceMultiplier > 1
                                                            ? `+${Math.round((finish.priceMultiplier - 1) * 100)}%`
                                                            : "Inclus"}
                                                    </small>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </>
                    )}

                    <div className="mkc-sidebar-price-footer">
                        <div className="mkc-spf-row">
                            <span>Mobilier ({placedItems.length})</span>
                            <span>{formatPrice(furnitureSubtotalMAD)}</span>
                        </div>
                        {roomConfig.includeRoomPrep && (
                            <div className="mkc-spf-row">
                                <span>Pièce & Sol ({roomAreaM2} m²)</span>
                                <span>{formatPrice(roomPrepMAD)}</span>
                            </div>
                        )}
                        <div className="mkc-spf-row is-total">
                            <span>TOTAL DESIGN</span>
                            <strong>{formatPrice(totalPriceMAD)}</strong>
                        </div>
                    </div>
                </aside>

                <main
                    className="mkc-3d-viewport"
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                >
                    <div className="mkc-viewport-hud-top">
                        <button
                            type="button"
                            className="mkc-hud-chip"
                            onClick={(e) => {
                                e.stopPropagation()
                                setSidebarMode("room")
                            }}
                        >
                            📐 Pièce {roomConfig.shape} : <strong>{roomConfig.widthCm} × {roomConfig.depthCm} cm</strong> · H {roomConfig.heightCm} cm
                        </button>
                        <span className="mkc-hud-hint">🖱️ Glisser pour pivoter 360°</span>
                    </div>

                    <div className="mkc-view-tools-strip" onPointerDown={(e) => e.stopPropagation()}>
                        <button type="button" className="mkc-vt-btn" onClick={setTopDown2D} title="Vue Plan 2D">
                            2D
                        </button>
                        <button type="button" className="mkc-vt-btn" onClick={resetCamera} title="Vue 3D Perspective">
                            3D
                        </button>
                        <button
                            type="button"
                            className="mkc-vt-btn"
                            onClick={() => setZoom((z) => Math.min(1.5, z + 0.15))}
                            title="Zoom +"
                        >
                            +
                        </button>
                        <button
                            type="button"
                            className="mkc-vt-btn"
                            onClick={() => setZoom((z) => Math.max(0.65, z - 0.15))}
                            title="Zoom -"
                        >
                            −
                        </button>
                    </div>

                    <div className="mkc-room-lighting-overlay" style={{ filter: lightFilter }} />

                    <div className="mkc-3d-perspective-wrapper">
                        <div
                            className="mkc-3d-stage"
                            style={{
                                width: `${roomW}px`,
                                height: `${roomD}px`,
                                transform: `rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale3d(${zoom}, ${zoom}, ${zoom})`,
                            }}
                        >
                            <div
                                className={`mkc-room-floor floor-${roomConfig.floorType}`}
                                style={{
                                    width: `${roomW}px`,
                                    height: `${roomD}px`,
                                    backgroundColor: activeFloorObj.bg,
                                }}
                            >
                                <div className="mkc-floor-pattern" />
                                <div className="mkc-floor-ao" />
                                <div className="mkc-dim-label mkc-dim-w">{roomConfig.widthCm} cm</div>
                                <div className="mkc-dim-label mkc-dim-d">{roomConfig.depthCm} cm</div>
                            </div>

                            {roomConfig.shape !== "open" && (
                                <div
                                    className="mkc-wall mkc-back-wall"
                                    style={{
                                        width: `${roomW}px`,
                                        height: `${roomH}px`,
                                        backgroundColor: roomConfig.wallColor,
                                        transform: `rotateX(-90deg)`,
                                    }}
                                >
                                    {roomConfig.hasBackWindows && (
                                        <div className="mkc-back-windows-row">
                                            <div className="mkc-window-unit">
                                                <div className="mkc-win-glass" />
                                                <div className="mkc-win-cross" />
                                            </div>
                                            {roomConfig.widthCm >= 360 && (
                                                <div className="mkc-window-unit">
                                                    <div className="mkc-win-glass" />
                                                    <div className="mkc-win-cross" />
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    <div className="mkc-wall-plinth" />
                                </div>
                            )}

                            {(roomConfig.shape === "L" || roomConfig.shape === "U") && (
                                <div
                                    className="mkc-wall mkc-left-wall"
                                    style={{
                                        width: `${roomD}px`,
                                        height: `${roomH}px`,
                                        backgroundColor: roomConfig.wallColor,
                                        transform: `rotateZ(90deg) rotateX(-90deg)`,
                                    }}
                                >
                                    {roomConfig.hasLeftWindow && (
                                        <div className="mkc-window-unit mkc-win-side">
                                            <div className="mkc-win-glass" />
                                            <div className="mkc-win-cross" />
                                        </div>
                                    )}
                                    <div className="mkc-wall-plinth" />
                                </div>
                            )}

                            {roomConfig.shape === "U" && (
                                <div
                                    className="mkc-wall mkc-right-wall"
                                    style={{
                                        width: `${roomD}px`,
                                        height: `${roomH}px`,
                                        left: `${roomW}px`,
                                        backgroundColor: roomConfig.wallColor,
                                        transform: `rotateZ(90deg) rotateX(-90deg)`,
                                    }}
                                >
                                    <div className="mkc-wall-plinth" />
                                </div>
                            )}

                            <div
                                className="mkc-3d-plant"
                                style={{
                                    left: `${roomW * 0.08}px`,
                                    top: `${roomD * 0.72}px`,
                                }}
                            >
                                <div className="mkc-plant-pot-3d" />
                                <div className="mkc-plant-leaf-3d l1" />
                                <div className="mkc-plant-leaf-3d l2" />
                                <div className="mkc-plant-leaf-3d l3" />
                            </div>

                            {placedItems.map((item) => {
                                const mod = CATALOG_MODULES.find((m) => m.id === item.moduleId)
                                if (!mod) return null
                                const finish = FINISHES[item.materialId] || FINISHES["blanc-velours"]
                                const isSelected = item.instanceId === selectedInstanceId

                                const wPx = mod.width * PX_PER_CM
                                const dPx = mod.depth * PX_PER_CM
                                const hPx = mod.height * PX_PER_CM
                                const leftPx = roomW / 2 + item.x * PX_PER_CM - wPx / 2
                                const topPx = roomD / 2 + item.z * PX_PER_CM - dPx / 2
                                const elevPx = item.y * PX_PER_CM

                                return (
                                    <div
                                        key={item.instanceId}
                                        className={`mkc-3d-box-wrapper ${isSelected ? "is-selected" : ""}`}
                                        style={{
                                            left: `${leftPx}px`,
                                            top: `${topPx}px`,
                                            width: `${wPx}px`,
                                            height: `${dPx}px`,
                                            transform: `translateZ(${elevPx}px) rotateZ(${item.rotY}deg)`,
                                        }}
                                        onPointerDown={(e) => e.stopPropagation()}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setSelectedInstanceId(item.instanceId)
                                        }}
                                    >
                                        {isSelected && <div className="mkc-3d-selection-ring" />}

                                        <div
                                            className="mkc-box-face mkc-face-top"
                                            style={{
                                                width: `${wPx}px`,
                                                height: `${dPx}px`,
                                                transform: `translateZ(${hPx}px)`,
                                                backgroundColor:
                                                    mod.id === "island-monolith"
                                                        ? finish.color
                                                        : mod.category === "base"
                                                          ? "#232721"
                                                          : finish.color,
                                                backgroundImage:
                                                    mod.id === "island-monolith"
                                                        ? `url(${finish.textureUrl})`
                                                        : undefined,
                                            }}
                                        >
                                            {(mod.id === "island-monolith" || mod.id === "base-cooktop") && (
                                                <div className="mkc-top-cooktop">
                                                    <div className="mkc-burner b1" />
                                                    <div className="mkc-burner b2" />
                                                    <div className="mkc-steel-pot-top" />
                                                </div>
                                            )}
                                            {mod.id === "base-sink" && (
                                                <div className="mkc-top-sink">
                                                    <div className="mkc-sink-basin" />
                                                    <div className="mkc-sink-faucet" />
                                                </div>
                                            )}
                                            {mod.id === "island-monolith" && (
                                                <>
                                                    <div className="mkc-knife-block-top" />
                                                    <div className="mkc-fruit-bowl-top">
                                                        <span className="mkc-apple-dot a1" />
                                                        <span className="mkc-apple-dot a2" />
                                                    </div>
                                                </>
                                            )}
                                        </div>

                                        <div
                                            className="mkc-box-face mkc-face-front"
                                            style={{
                                                width: `${wPx}px`,
                                                height: `${hPx}px`,
                                                top: `${dPx}px`,
                                                backgroundColor: finish.color,
                                                borderColor: finish.accentColor,
                                                transform: `rotateX(-90deg)`,
                                            }}
                                        >
                                            {mod.id === "tall-oven-microwave" ? (
                                                <div className="mkc-front-oven-layout">
                                                    <div className="mkc-front-panel-door" />
                                                    <div className="mkc-front-oven-glass">
                                                        <div className="mkc-oven-bar" />
                                                        <span>200°C</span>
                                                    </div>
                                                    <div className="mkc-front-panel-door" />
                                                </div>
                                            ) : mod.id === "base-drawers-pullout" || mod.id === "island-monolith" ? (
                                                <div className="mkc-front-drawers-stack">
                                                    <div
                                                        className={`mkc-front-drawer ${item.isOpen ? "is-open" : ""}`}
                                                        style={{ backgroundColor: finish.color }}
                                                    >
                                                        <span className="mkc-handle-brass" />
                                                    </div>
                                                    <div className="mkc-front-drawer" style={{ backgroundColor: finish.color }}>
                                                        <span className="mkc-handle-brass" />
                                                    </div>
                                                    <div className="mkc-front-drawer" style={{ backgroundColor: finish.color }}>
                                                        <span className="mkc-handle-brass" />
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="mkc-front-double-doors">
                                                    <div className="mkc-door-leaf">
                                                        <span className="mkc-handle-vert" />
                                                    </div>
                                                    <div className="mkc-door-leaf">
                                                        <span className="mkc-handle-vert" />
                                                    </div>
                                                </div>
                                            )}
                                            {mod.category === "wall" && <div className="mkc-under-led" />}
                                        </div>

                                        <div
                                            className="mkc-box-face mkc-face-back"
                                            style={{
                                                width: `${wPx}px`,
                                                height: `${hPx}px`,
                                                top: `0px`,
                                                backgroundColor: finish.accentColor,
                                                transform: `rotateX(-90deg)`,
                                            }}
                                        />

                                        <div
                                            className="mkc-box-face mkc-face-left"
                                            style={{
                                                width: `${dPx}px`,
                                                height: `${hPx}px`,
                                                left: `0px`,
                                                top: `0px`,
                                                backgroundColor: finish.accentColor,
                                                transform: `rotateY(90deg)`,
                                            }}
                                        />

                                        <div
                                            className="mkc-box-face mkc-face-right"
                                            style={{
                                                width: `${dPx}px`,
                                                height: `${hPx}px`,
                                                left: `${wPx}px`,
                                                top: `0px`,
                                                backgroundColor: finish.color,
                                                transform: `rotateY(90deg)`,
                                            }}
                                        />
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {selectedModule && selectedItem && (
                        <div className="mkc-floating-context-bar" onPointerDown={(e) => e.stopPropagation()}>
                            <div className="mkc-cb-info">
                                <span className="mkc-cb-type">{selectedModule.name}</span>
                                <span className="mkc-cb-specs">
                                    {selectedModule.width}×{selectedModule.height}×{selectedModule.depth} cm · {selectedMaterial?.name}
                                </span>
                                <strong className="mkc-cb-price">{formatPrice(calculateItemPrice(selectedItem))}</strong>
                            </div>

                            <div className="mkc-cb-nudge">
                                <button type="button" className="mkc-nudge-btn" onClick={() => handleNudgeSelected(-20, 0)} title="Déplacer à gauche">←</button>
                                <button type="button" className="mkc-nudge-btn" onClick={() => handleNudgeSelected(0, -20)} title="Reculer vers le mur">↑</button>
                                <button type="button" className="mkc-nudge-btn" onClick={() => handleNudgeSelected(0, 20)} title="Avancer">↓</button>
                                <button type="button" className="mkc-nudge-btn" onClick={() => handleNudgeSelected(20, 0)} title="Déplacer à droite">→</button>
                                <button type="button" className="mkc-nudge-btn" onClick={() => handleNudgeSelected(0, 0, 90)} title="Pivoter 90°">↻</button>
                            </div>

                            <div className="mkc-cb-actions">
                                <button type="button" className="mkc-cb-btn" onClick={handleToggleDrawer} title="Ouvrir / Fermer tiroir">
                                    <span>📂</span>
                                    <span>Tiroir</span>
                                </button>
                                <button
                                    type="button"
                                    className="mkc-cb-btn"
                                    onClick={() => {
                                        const finishesKeys = Object.keys(FINISHES)
                                        const curIdx = finishesKeys.indexOf(selectedItem.materialId)
                                        const nextFin = finishesKeys[(curIdx + 1) % finishesKeys.length]
                                        handleChangeMaterial(nextFin)
                                    }}
                                    title="Changer la finition"
                                >
                                    <span>🎨</span>
                                    <span>Matière</span>
                                </button>
                                <button type="button" className="mkc-cb-btn" onClick={handleDuplicate} title="Dupliquer">
                                    <span>📋</span>
                                </button>
                                <button
                                    type="button"
                                    className="mkc-cb-btn mkc-btn-danger"
                                    onClick={() => handleDelete()}
                                    title="Supprimer"
                                >
                                    <span>🗑️</span>
                                </button>
                            </div>
                        </div>
                    )}

                    <a href="/mosa-website-v1/contact" className="mkc-floating-contact-btn">
                        ✉️ Rendez-vous Showroom
                    </a>
                </main>
            </div>

            {showBreakdownModal && (
                <div className="mkc-modal-backdrop" onClick={() => setShowBreakdownModal(false)}>
                    <div className="mkc-modal-card" onClick={(e) => e.stopPropagation()}>
                        <div className="mkc-modal-header">
                            <div>
                                <span className="mkc-modal-badge">DEVIS ESTIMATIF EN TEMPS RÉEL</span>
                                <h3 className="mkc-modal-title">
                                    Votre Cuisine ({roomConfig.widthCm} × {roomConfig.depthCm} cm · Forme {roomConfig.shape})
                                </h3>
                            </div>
                            <button type="button" className="mkc-modal-close" onClick={() => setShowBreakdownModal(false)}>
                                ×
                            </button>
                        </div>

                        <div className="mkc-modal-body">
                            <table className="mkc-devis-table">
                                <thead>
                                    <tr>
                                        <th>Module / Réf</th>
                                        <th>Dimensions</th>
                                        <th>Finition</th>
                                        <th style={{ textAlign: "right" }}>Prix</th>
                                        <th style={{ textAlign: "right" }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {placedItems.map((item, idx) => {
                                        const mod = CATALOG_MODULES.find((m) => m.id === item.moduleId)
                                        const finish = FINISHES[item.materialId] || FINISHES["blanc-velours"]
                                        const price = calculateItemPrice(item)
                                        return (
                                            <tr key={item.instanceId}>
                                                <td>
                                                    <strong>{mod?.name || "Module"}</strong>
                                                    <small className="mkc-item-ref">{mod?.code} · #{idx + 1}</small>
                                                </td>
                                                <td>{mod?.width} × {mod?.height} × {mod?.depth} cm</td>
                                                <td>
                                                    <span className="mkc-tbl-finish">
                                                        <span className="mkc-tf-dot" style={{ background: finish.color }} />
                                                        {finish.name}
                                                    </span>
                                                </td>
                                                <td style={{ textAlign: "right" }}>
                                                    <strong>{formatPrice(price)}</strong>
                                                </td>
                                                <td style={{ textAlign: "right" }}>
                                                    <button
                                                        type="button"
                                                        className="mkc-tbl-del-btn"
                                                        onClick={() => handleDelete(item.instanceId)}
                                                        title="Retirer du devis"
                                                    >
                                                        ✕
                                                    </button>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>

                            <div className="mkc-devis-summary-box">
                                <div className="mkc-sum-row">
                                    <span>Total Mobilier & Agencements ({placedItems.length} éléments) :</span>
                                    <strong>{formatPrice(furnitureSubtotalMAD)}</strong>
                                </div>
                                {roomConfig.includeRoomPrep && (
                                    <div className="mkc-sum-row">
                                        <span>Préparation Pièce & Revêtement ({roomAreaM2} m², murs {roomConfig.shape}) :</span>
                                        <strong>{formatPrice(roomPrepMAD)}</strong>
                                    </div>
                                )}
                                <div className="mkc-sum-row">
                                    <span>Quincaillerie Blumotion & Charnières Invisibles :</span>
                                    <strong style={{ color: "#7A9E58" }}>Inclus (Garantie 10 ans)</strong>
                                </div>
                                <div className="mkc-sum-row">
                                    <span>Livraison & Pose par Maîtres Menuisiers :</span>
                                    <strong>
                                        {installationMAD === 0 ? (
                                            <span style={{ color: "#7A9E58" }}>Offerte (&gt; 30 000 MAD)</span>
                                        ) : (
                                            formatPrice(installationMAD)
                                        )}
                                    </strong>
                                </div>
                                <div className="mkc-sum-row mkc-sum-total">
                                    <span>PRIX TOTAL ESTIMÉ (TTC) :</span>
                                    <strong className="mkc-grand-total">{formatPrice(totalPriceMAD)}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="mkc-modal-footer">
                            <a
                                href={`https://wa.me/212662585897?text=${whatsappSummary}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mkc-btn-whatsapp"
                            >
                                Envoyer mon Devis sur WhatsApp 💬
                            </a>
                            <button
                                type="button"
                                className="mkc-btn-validate"
                                onClick={() => {
                                    setShowBreakdownModal(false)
                                }}
                            >
                                Continuer la Conception ↗
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

addPropertyControls(MosaKitchen3DConfigurator, {
    title: {
        type: ControlType.String,
        title: "Titre du Configurateur",
        defaultValue: "Mosa Cucina — Configurateur 3D",
    },
})

const configCss = `
.mkc-app-root {
    --bg-dark: #0F120D;
    --bg-panel: #161A13;
    --bg-card: #1C2118;
    --ink: #F7F6F2;
    --ink-muted: #9E998E;
    --gold: #C49C62;
    --gold-bright: #E5BE7E;
    --accent-blue: #0E68C8;
    --border-line: rgba(255, 255, 255, 0.10);
    --border-subtle: rgba(255, 255, 255, 0.06);
    --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
    box-sizing: border-box;
    width: 100%;
    min-height: 100vh;
    background-color: var(--bg-dark);
    color: var(--ink);
    font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    display: flex;
    flex-direction: column;
    overflow: hidden;
}
.mkc-app-root * { box-sizing: border-box; }

.mkc-top-bar {
    height: 64px;
    background: rgba(22, 26, 19, 0.96);
    backdrop-filter: blur(16px);
    border-bottom: 1.5px solid var(--border-line);
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    z-index: 100;
}
.mkc-brand-zone { display: flex; align-items: center; gap: 14px; }
.mkc-brand-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: #FFFFFF; }
.mkc-logo-badge { padding: 5px 9px; background: var(--gold); color: #121510; font-size: 13px; font-weight: 900; letter-spacing: 0.12em; border-radius: 4px; }
.mkc-logo-titles { display: flex; flex-direction: column; }
.mkc-logo-titles strong { font-size: 13px; font-weight: 800; letter-spacing: 0.06em; }
.mkc-logo-titles small { font-size: 8px; font-weight: 700; letter-spacing: 0.14em; color: var(--gold); }

.mkc-nav-tabs { display: flex; align-items: center; gap: 6px; }
.mkc-nav-tab {
    padding: 7px 14px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 999px;
    color: var(--ink-muted);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
    transition: background-color 180ms ease, color 180ms ease, transform 160ms var(--ease-out);
}
.mkc-nav-tab:hover { color: #FFFFFF; background: rgba(255, 255, 255, 0.06); }
.mkc-nav-tab:active { transform: scale(0.97); }
.mkc-nav-tab.is-active { background: var(--accent-blue); color: #FFFFFF; box-shadow: 0 4px 14px rgba(14, 104, 200, 0.35); }

.mkc-top-actions { display: flex; align-items: center; gap: 10px; }
.mkc-lighting-radios { display: flex; background: rgba(0, 0, 0, 0.3); border: 1px solid var(--border-line); border-radius: 6px; padding: 2px; }
.mkc-light-btn {
    padding: 5px 8px;
    background: transparent;
    border: none;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 700;
    color: var(--ink-muted);
    cursor: pointer;
    transition: background-color 160ms ease, color 160ms ease;
}
.mkc-light-btn.is-active { background: rgba(255, 255, 255, 0.12); color: #FFFFFF; }

.mkc-currency-toggle { display: flex; border: 1px solid var(--border-line); border-radius: 6px; overflow: hidden; }
.mkc-curr-btn { padding: 5px 8px; background: transparent; border: none; font-size: 10px; font-weight: 800; color: var(--ink-muted); cursor: pointer; }
.mkc-curr-btn.is-active { background: var(--gold); color: #121510; }

.mkc-price-pill {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 14px;
    background: rgba(196, 156, 98, 0.16);
    border: 1.5px solid var(--gold);
    border-radius: 8px;
    cursor: pointer;
    color: #FFFFFF;
    transition: transform 180ms var(--ease-out), background-color 180ms ease, box-shadow 180ms ease;
}
.mkc-price-pill:hover { background: rgba(196, 156, 98, 0.26); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(196, 156, 98, 0.25); }
.mkc-price-pill:active { transform: scale(0.97); }
.mkc-price-col { display: flex; flex-direction: column; text-align: left; }
.mkc-price-lbl { font-size: 8.5px; font-weight: 800; letter-spacing: 0.12em; color: var(--gold); }
.mkc-price-num { font-family: 'Space Mono', monospace; font-size: 14.5px; font-weight: 800; color: #FFFFFF; }
.mkc-price-btn-text { font-size: 11px; font-weight: 700; color: var(--gold-bright); }

.mkc-sub-nav {
    height: 46px;
    background: #141811;
    border-bottom: 1.5px solid var(--border-line);
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    z-index: 90;
}
.mkc-zones-list { display: flex; align-items: center; gap: 6px; }
.mkc-sub-divider { width: 1px; height: 18px; background: var(--border-line); margin: 0 4px; }
.mkc-zone-btn {
    padding: 5px 12px;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 6px;
    color: var(--ink-muted);
    font-size: 11.5px;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 160ms ease, color 160ms ease;
}
.mkc-zone-btn:hover { color: #FFFFFF; background: rgba(255, 255, 255, 0.05); }
.mkc-zone-btn.is-active { background: var(--accent-blue); color: #FFFFFF; }

.mkc-sub-cta { display: flex; align-items: center; gap: 14px; }
.mkc-live-breakdown-inline { font-size: 11.5px; color: var(--ink-muted); }
.mkc-live-breakdown-inline strong { color: var(--gold-bright); font-family: 'Space Mono', monospace; }
.mkc-summary-cta {
    padding: 6px 12px;
    background: var(--accent-blue);
    color: #FFFFFF;
    border: none;
    border-radius: 6px;
    font-size: 11.5px;
    font-weight: 800;
    cursor: pointer;
    transition: opacity 160ms ease, transform 160ms var(--ease-out);
}
.mkc-summary-cta:hover { opacity: 0.92; }
.mkc-summary-cta:active { transform: scale(0.97); }

.mkc-workspace-body { flex-grow: 1; display: flex; position: relative; height: calc(100vh - 110px); overflow: hidden; }

.mkc-catalog-sidebar {
    width: 345px;
    background: var(--bg-panel);
    border-right: 1.5px solid var(--border-line);
    display: flex;
    flex-direction: column;
    z-index: 20;
    overflow-y: auto;
}
.mkc-sidebar-mode-switch {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    padding: 12px 16px 8px;
    border-bottom: 1px solid var(--border-subtle);
}
.mkc-mode-btn {
    padding: 8px 6px;
    border-radius: 7px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--border-line);
    color: var(--ink-muted);
    font-size: 11.5px;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
}
.mkc-mode-btn.is-active { background: rgba(196, 156, 98, 0.18); border-color: var(--gold); color: #FFFFFF; }

.mkc-room-editor-panel { padding: 14px 16px; display: flex; flex-direction: column; gap: 16px; flex-grow: 1; }
.mkc-re-section { display: flex; flex-direction: column; gap: 10px; padding-bottom: 12px; border-bottom: 1px solid var(--border-subtle); }
.mkc-re-label { font-size: 10.5px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); }

.mkc-shape-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.mkc-shape-card {
    padding: 9px 10px;
    background: var(--bg-card);
    border: 1.5px solid var(--border-line);
    border-radius: 8px;
    text-align: left;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 2px;
    color: #FFFFFF;
    transition: border-color 160ms ease, background-color 160ms ease, transform 140ms var(--ease-out);
}
.mkc-shape-card:active { transform: scale(0.97); }
.mkc-shape-card.is-active { border-color: var(--gold); background: rgba(196, 156, 98, 0.16); }
.mkc-shape-card strong { font-size: 11.5px; }
.mkc-shape-card small { font-size: 10px; color: var(--ink-muted); }

.mkc-slider-group { display: flex; flex-direction: column; gap: 4px; }
.mkc-slider-head { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--ink-muted); }
.mkc-slider-head strong { color: #FFFFFF; font-family: 'Space Mono', monospace; }
.mkc-range-input { width: 100%; accent-color: var(--gold); cursor: pointer; }

.mkc-toggle-row { display: flex; align-items: center; justify-content: space-between; font-size: 11.5px; color: #FFFFFF; cursor: pointer; padding: 3px 0; }
.mkc-toggle-row input { accent-color: var(--gold); width: 15px; height: 15px; cursor: pointer; }

.mkc-swatch-row { display: flex; flex-direction: column; gap: 6px; margin-top: 4px; }
.mkc-swatch-row small { font-size: 10.5px; color: var(--ink-muted); }
.mkc-swatches { display: flex; gap: 8px; }
.mkc-swatch-dot { width: 26px; height: 26px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.2); cursor: pointer; transition: transform 140ms var(--ease-out); }
.mkc-swatch-dot.is-active { border-color: var(--gold); transform: scale(1.12); box-shadow: 0 0 0 2px #161A13; }

.mkc-floor-pills { display: flex; flex-wrap: wrap; gap: 6px; }
.mkc-floor-pill {
    display: flex; align-items: center; gap: 6px;
    padding: 5px 9px; border-radius: 6px;
    background: var(--bg-card); border: 1px solid var(--border-line);
    color: var(--ink-muted); font-size: 10.5px; font-weight: 700; cursor: pointer;
}
.mkc-floor-pill.is-active { border-color: var(--gold); color: #FFFFFF; background: rgba(196, 156, 98, 0.15); }
.mkc-fp-dot { width: 10px; height: 10px; border-radius: 50%; }

.mkc-sidebar-header { padding: 12px 16px 8px; display: flex; align-items: center; justify-content: space-between; }
.mkc-sb-title { font-size: 11.5px; font-weight: 800; letter-spacing: 0.08em; color: #FFFFFF; text-transform: uppercase; }
.mkc-sb-count { font-family: 'Space Mono', monospace; font-size: 10px; color: var(--gold); }

.mkc-category-tabs { padding: 6px 16px 10px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.mkc-cat-tab {
    padding: 7px 4px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--border-line);
    border-radius: 6px;
    color: var(--ink-muted);
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 160ms ease, color 160ms ease;
}
.mkc-cat-tab.is-active { background: var(--accent-blue); border-color: var(--accent-blue); color: #FFFFFF; }

.mkc-modules-list { padding: 4px 16px 12px; display: flex; flex-direction: column; gap: 8px; flex-grow: 1; }
.mkc-module-item {
    width: 100%;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    background: var(--bg-card);
    border: 1.5px solid var(--border-line);
    border-radius: 10px;
    cursor: pointer;
    transition: border-color 180ms ease, transform 180ms var(--ease-out);
}
.mkc-module-item:hover { border-color: var(--gold); transform: translateY(-1px); }
.mkc-module-item:active { transform: scale(0.98); }
.mkc-mod-icon-frame {
    width: 40px; height: 40px;
    background: rgba(0, 0, 0, 0.3); border: 1px solid var(--border-line);
    border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0;
}
.mkc-mod-content { display: flex; flex-direction: column; flex-grow: 1; }
.mkc-mod-name { font-size: 12px; font-weight: 700; color: #FFFFFF; margin-bottom: 2px; }
.mkc-mod-dims { font-size: 10px; color: var(--ink-muted); margin-bottom: 5px; }
.mkc-mod-footer { display: flex; align-items: center; justify-content: space-between; }
.mkc-mod-price { font-family: 'Space Mono', monospace; font-size: 11.5px; font-weight: 800; color: var(--gold-bright); }
.mkc-add-btn { font-size: 10.5px; font-weight: 700; color: var(--accent-blue); }

.mkc-materials-selector-panel { padding: 12px 16px; border-top: 1px solid var(--border-line); background: rgba(18, 22, 16, 0.95); }
.mkc-mat-panel-title { font-size: 9.5px; font-weight: 800; letter-spacing: 0.1em; color: var(--gold); display: block; margin-bottom: 8px; text-transform: uppercase; }
.mkc-finishes-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.mkc-finish-chip {
    display: flex; align-items: center; gap: 7px; padding: 6px 7px;
    background: rgba(255, 255, 255, 0.04); border: 1.5px solid var(--border-line);
    border-radius: 7px; cursor: pointer; text-align: left;
    transition: border-color 160ms ease, background-color 160ms ease;
}
.mkc-finish-chip.is-active { border-color: var(--gold); background: rgba(196, 156, 98, 0.16); }
.mkc-fc-preview { width: 22px; height: 22px; border-radius: 4px; background-size: cover; background-position: center; flex-shrink: 0; }
.mkc-fc-text { display: flex; flex-direction: column; overflow: hidden; }
.mkc-fc-text strong { font-size: 10px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mkc-fc-text small { font-size: 8.5px; color: var(--ink-muted); }

.mkc-sidebar-price-footer {
    padding: 12px 16px;
    background: #10140E;
    border-top: 1.5px solid var(--border-line);
    display: flex;
    flex-direction: column;
    gap: 4px;
}
.mkc-spf-row { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-muted); }
.mkc-spf-row.is-total { margin-top: 4px; padding-top: 6px; border-top: 1px solid var(--border-subtle); font-size: 12.5px; color: #FFFFFF; font-weight: 800; }
.mkc-spf-row.is-total strong { color: var(--gold-bright); font-family: 'Space Mono', monospace; font-size: 14px; }

.mkc-3d-viewport {
    flex-grow: 1;
    position: relative;
    background: radial-gradient(circle at 50% 40%, #2D3229 0%, #161914 100%);
    overflow: hidden;
    cursor: grab;
    user-select: none;
    touch-action: none;
}
.mkc-3d-viewport:active { cursor: grabbing; }

.mkc-viewport-hud-top {
    position: absolute;
    top: 16px;
    left: 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 40;
}
.mkc-hud-chip {
    padding: 7px 12px;
    background: rgba(22, 26, 19, 0.88);
    backdrop-filter: blur(10px);
    border: 1px solid var(--border-line);
    border-radius: 8px;
    color: #FFFFFF;
    font-size: 11.5px;
    cursor: pointer;
    transition: border-color 160ms ease;
}
.mkc-hud-chip:hover { border-color: var(--gold); }
.mkc-hud-chip strong { color: var(--gold-bright); font-family: 'Space Mono', monospace; }
.mkc-hud-hint { font-size: 11px; color: var(--ink-muted); background: rgba(0,0,0,0.35); padding: 5px 10px; border-radius: 6px; pointer-events: none; }

.mkc-view-tools-strip { position: absolute; top: 16px; right: 20px; display: flex; flex-direction: column; gap: 6px; z-index: 50; }
.mkc-vt-btn {
    width: 36px; height: 36px; border-radius: 8px;
    background: rgba(22, 26, 19, 0.88); backdrop-filter: blur(10px);
    border: 1px solid var(--border-line); color: #FFFFFF; font-size: 12px; font-weight: 800; cursor: pointer;
    transition: background-color 160ms ease, color 160ms ease, transform 140ms var(--ease-out);
}
.mkc-vt-btn:hover { background: var(--gold); color: #121510; }
.mkc-vt-btn:active { transform: scale(0.95); }

.mkc-room-lighting-overlay { position: absolute; inset: 0; pointer-events: none; z-index: 2; transition: filter 400ms ease; }

.mkc-3d-perspective-wrapper {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    perspective: 1400px;
    pointer-events: none;
}
.mkc-3d-stage {
    position: relative;
    transform-style: preserve-3d;
    transition: transform 90ms ease-out, width 220ms var(--ease-out), height 220ms var(--ease-out);
    pointer-events: auto;
}

.mkc-room-floor {
    position: absolute;
    top: 0;
    left: 0;
    transform-style: preserve-3d;
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.65);
    border: 2px solid rgba(255, 255, 255, 0.14);
    transition: width 220ms var(--ease-out), height 220ms var(--ease-out), background-color 220ms ease;
}
.mkc-floor-pattern { position: absolute; inset: 0; pointer-events: none; }
.floor-parquet .mkc-floor-pattern {
    background: repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 2px, transparent 2px, transparent 52px);
}
.floor-terrazzo .mkc-floor-pattern {
    background-image: radial-gradient(rgba(80,75,68,0.22) 2px, transparent 2px), radial-gradient(rgba(180,145,100,0.25) 1.5px, transparent 1.5px);
    background-size: 28px 28px;
    background-position: 0 0, 14px 14px;
}
.floor-travertin .mkc-floor-pattern {
    background: repeating-linear-gradient(0deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 70px),
                repeating-linear-gradient(90deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 90px);
}
.mkc-floor-ao { position: absolute; inset: 0; box-shadow: inset 0 0 80px rgba(0,0,0,0.35); pointer-events: none; }

.mkc-dim-label {
    position: absolute;
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    font-weight: 800;
    color: #FFFFFF;
    background: rgba(15, 18, 13, 0.85);
    padding: 3px 8px;
    border-radius: 4px;
    border: 1px solid rgba(255,255,255,0.2);
    pointer-events: none;
}
.mkc-dim-w { bottom: -28px; left: 50%; transform: translateX(-50%); }
.mkc-dim-d { right: -64px; top: 50%; transform: translateY(-50%); }

.mkc-wall {
    position: absolute;
    top: 0;
    left: 0;
    transform-origin: top left;
    transform-style: preserve-3d;
    box-shadow: inset 0 -24px 50px rgba(0, 0, 0, 0.16);
    border: 1px solid rgba(0, 0, 0, 0.08);
    transition: width 220ms var(--ease-out), height 220ms var(--ease-out), background-color 220ms ease;
    pointer-events: none;
}
.mkc-wall-plinth { position: absolute; bottom: 0; left: 0; right: 0; height: 10px; background: rgba(0, 0, 0, 0.18); }

.mkc-back-windows-row { position: absolute; top: 22%; left: 50%; transform: translateX(-50%); display: flex; gap: 50px; }
.mkc-window-unit {
    width: 110px; height: 135px; background: #FFFFFF; border: 6px solid #F2F1EC;
    box-shadow: inset 0 0 18px rgba(0,0,0,0.12), 0 6px 20px rgba(0,0,0,0.12); position: relative;
}
.mkc-win-side { position: absolute; top: 22%; left: 38%; width: 100px; height: 130px; }
.mkc-win-glass { position: absolute; inset: 0; background: linear-gradient(135deg, #CBE5F5 0%, #FFFFFF 100%); }
.mkc-win-cross { position: absolute; top: 50%; left: 0; right: 0; height: 3px; background: #EFEFEF; }

.mkc-3d-plant { position: absolute; width: 44px; height: 44px; transform-style: preserve-3d; pointer-events: none; }
.mkc-plant-pot-3d { position: absolute; inset: 4px; border-radius: 50%; background: radial-gradient(circle, #EFECE6, #BDB7AC); transform: translateZ(18px); box-shadow: 0 10px 20px rgba(0,0,0,0.45); }
.mkc-plant-leaf-3d { position: absolute; width: 26px; height: 30px; background: #2E7D32; border-radius: 60% 60% 60% 0; }
.mkc-plant-leaf-3d.l1 { transform: translateZ(34px) translate(-6px, -6px) rotate(-30deg); }
.mkc-plant-leaf-3d.l2 { transform: translateZ(40px) translate(12px, -4px) rotate(35deg); }
.mkc-plant-leaf-3d.l3 { transform: translateZ(36px) translate(4px, 12px) rotate(120deg); }

.mkc-3d-box-wrapper {
    position: absolute;
    transform-style: preserve-3d;
    cursor: pointer;
    transition: left 180ms var(--ease-out), top 180ms var(--ease-out), transform 180ms var(--ease-out);
}
.mkc-3d-selection-ring {
    position: absolute; inset: -8px; border: 2px solid var(--gold-bright); border-radius: 6px;
    box-shadow: 0 0 18px rgba(229, 190, 126, 0.55); transform: translateZ(2px); pointer-events: none;
}
.mkc-box-face { position: absolute; transform-origin: top left; border: 1px solid rgba(0, 0, 0, 0.14); backface-visibility: visible; }
.mkc-face-top { background-size: cover; background-position: center; box-shadow: inset 0 0 16px rgba(0,0,0,0.12); }
.mkc-face-front { display: flex; flex-direction: column; overflow: hidden; }

.mkc-top-cooktop { position: absolute; top: 22%; left: 18%; width: 52px; height: 36px; background: #0B0E0A; border: 1.5px solid #384034; border-radius: 3px; }
.mkc-burner { position: absolute; width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.22); }
.mkc-burner.b1 { top: 8px; left: 8px; }
.mkc-burner.b2 { bottom: 8px; right: 8px; }
.mkc-steel-pot-top { position: absolute; top: 5px; left: 6px; width: 18px; height: 18px; border-radius: 50%; background: linear-gradient(135deg, #ECEFF1, #78909C); box-shadow: 0 3px 6px rgba(0,0,0,0.5); }

.mkc-top-sink { position: absolute; top: 18%; left: 22%; width: 48px; height: 34px; }
.mkc-sink-basin { width: 100%; height: 100%; background: #373A36; border: 2px solid #CFD8DC; border-radius: 3px; }
.mkc-sink-faucet { position: absolute; top: -6px; left: 20px; width: 8px; height: 14px; border-left: 3px solid #ECEFF1; border-top: 3px solid #ECEFF1; border-radius: 4px 0 0 0; }

.mkc-knife-block-top { position: absolute; top: 20%; right: 24%; width: 16px; height: 22px; background: #BFA074; border-radius: 2px; box-shadow: 0 3px 6px rgba(0,0,0,0.35); }
.mkc-fruit-bowl-top { position: absolute; bottom: 18%; right: 12%; width: 26px; height: 26px; border-radius: 50%; background: #E8DBC5; box-shadow: 0 4px 8px rgba(0,0,0,0.35); }
.mkc-apple-dot { position: absolute; width: 8px; height: 8px; border-radius: 50%; }
.mkc-apple-dot.a1 { background: #C62828; top: 5px; left: 5px; }
.mkc-apple-dot.a2 { background: #2E7D32; bottom: 6px; right: 5px; }

.mkc-front-oven-layout { display: flex; flex-direction: column; height: 100%; gap: 4px; padding: 4px; }
.mkc-front-panel-door { flex: 1; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); }
.mkc-front-oven-glass { height: 36%; background: #0D100C; border: 2px solid #90A4AE; border-radius: 2px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 5px; color: #81C784; font-family: 'Space Mono', monospace; font-size: 8px; }
.mkc-oven-bar { width: 70%; height: 3px; background: #E0E0E0; border-radius: 1px; }

.mkc-front-drawers-stack { display: flex; flex-direction: column; height: 100%; gap: 2px; padding: 3px; transform-style: preserve-3d; }
.mkc-front-drawer { flex: 1; border: 1px solid rgba(0,0,0,0.16); display: flex; align-items: flex-start; justify-content: center; padding-top: 5px; transition: transform 280ms var(--ease-out); }
.mkc-front-drawer.is-open { transform: translateZ(26px); box-shadow: 0 12px 24px rgba(0,0,0,0.55); }
.mkc-handle-brass { width: 28%; height: 3px; background: var(--gold); border-radius: 2px; }

.mkc-front-double-doors { display: flex; height: 100%; gap: 2px; padding: 3px; }
.mkc-door-leaf { flex: 1; border: 1px solid rgba(0,0,0,0.14); position: relative; }
.mkc-handle-vert { position: absolute; top: 10px; right: 5px; width: 3px; height: 16px; background: var(--gold); border-radius: 1px; }
.mkc-under-led { position: absolute; bottom: 0; left: 4px; right: 4px; height: 3px; background: #FFF2D6; box-shadow: 0 2px 10px rgba(255, 230, 160, 0.9); }

.mkc-floating-context-bar {
    position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
    background: rgba(22, 26, 19, 0.95); backdrop-filter: blur(18px);
    border: 1.5px solid var(--border-line); border-radius: 14px; padding: 12px 18px;
    display: flex; align-items: center; gap: 18px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55); z-index: 60;
    animation: mkcSlideUp 220ms var(--ease-out);
}
@keyframes mkcSlideUp {
    from { opacity: 0; transform: translate(-50%, 12px); }
    to { opacity: 1; transform: translate(-50%, 0); }
}
.mkc-cb-info { display: flex; flex-direction: column; min-width: 170px; }
.mkc-cb-type { font-size: 13px; font-weight: 800; color: #FFFFFF; }
.mkc-cb-specs { font-size: 10.5px; color: var(--ink-muted); }
.mkc-cb-price { font-family: 'Space Mono', monospace; font-size: 13px; color: var(--gold-bright); margin-top: 2px; }

.mkc-cb-nudge { display: flex; gap: 4px; border-left: 1px solid var(--border-line); border-right: 1px solid var(--border-line); padding: 0 12px; }
.mkc-nudge-btn {
    width: 28px; height: 28px; border-radius: 6px;
    background: rgba(255,255,255,0.06); border: 1px solid var(--border-line);
    color: #FFFFFF; font-size: 12px; cursor: pointer;
    transition: background-color 140ms ease, transform 140ms var(--ease-out);
}
.mkc-nudge-btn:hover { background: var(--gold); color: #121510; }
.mkc-nudge-btn:active { transform: scale(0.95); }

.mkc-cb-actions { display: flex; align-items: center; gap: 6px; }
.mkc-cb-btn {
    display: flex; align-items: center; gap: 5px; padding: 7px 11px;
    background: rgba(255, 255, 255, 0.06); border: 1px solid var(--border-line);
    border-radius: 8px; color: #FFFFFF; font-size: 11px; font-weight: 700; cursor: pointer;
    transition: background-color 160ms ease, transform 140ms var(--ease-out);
}
.mkc-cb-btn:hover { background: rgba(255, 255, 255, 0.14); }
.mkc-cb-btn:active { transform: scale(0.96); }
.mkc-btn-danger:hover { background: rgba(211, 47, 47, 0.3); border-color: #D32F2F; }

.mkc-floating-contact-btn {
    position: absolute; bottom: 20px; right: 20px; padding: 11px 18px;
    background: var(--accent-blue); color: #FFFFFF; text-decoration: none;
    font-size: 12px; font-weight: 800; border-radius: 999px;
    box-shadow: 0 8px 24px rgba(14, 104, 200, 0.4); z-index: 60;
    transition: transform 160ms var(--ease-out), box-shadow 160ms ease;
}
.mkc-floating-contact-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(14, 104, 200, 0.6); }

.mkc-modal-backdrop { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.78); backdrop-filter: blur(10px); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; }
.mkc-modal-card { background: #181C15; border: 1.5px solid var(--border-line); border-radius: 18px; width: min(100%, 840px); max-height: 90vh; overflow-y: auto; box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8); display: flex; flex-direction: column; animation: mkcModalIn 220ms var(--ease-out); }
@keyframes mkcModalIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
.mkc-modal-header { padding: 20px 24px; border-bottom: 1.5px solid var(--border-line); display: flex; justify-content: space-between; align-items: flex-start; }
.mkc-modal-badge { font-family: 'Space Mono', monospace; font-size: 9.5px; font-weight: 700; color: var(--gold); letter-spacing: 0.14em; }
.mkc-modal-title { font-size: 20px; font-weight: 800; color: #FFFFFF; margin: 4px 0 0; }
.mkc-modal-close { background: transparent; border: none; font-size: 24px; color: var(--ink-muted); cursor: pointer; }
.mkc-modal-close:hover { color: #FFFFFF; }

.mkc-modal-body { padding: 24px; flex-grow: 1; }
.mkc-devis-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
.mkc-devis-table th { text-align: left; padding: 10px; font-size: 10px; font-weight: 800; letter-spacing: 0.1em; color: var(--gold); text-transform: uppercase; border-bottom: 1.5px solid var(--border-line); }
.mkc-devis-table td { padding: 10px; font-size: 12px; color: #FFFFFF; border-bottom: 1px solid var(--border-subtle); }
.mkc-item-ref { display: block; font-size: 9.5px; color: var(--ink-muted); }
.mkc-tbl-finish { display: flex; align-items: center; gap: 8px; }
.mkc-tf-dot { width: 10px; height: 10px; border-radius: 50%; }
.mkc-tbl-del-btn { background: transparent; border: 1px solid var(--border-line); color: var(--ink-muted); border-radius: 4px; width: 24px; height: 24px; cursor: pointer; }
.mkc-tbl-del-btn:hover { background: rgba(211,47,47,0.3); color: #FFFFFF; border-color: #D32F2F; }

.mkc-devis-summary-box { background: #121510; border: 1px solid var(--border-line); border-radius: 12px; padding: 18px 20px; display: flex; flex-direction: column; gap: 8px; }
.mkc-sum-row { display: flex; align-items: center; justify-content: space-between; font-size: 12.5px; color: var(--ink-muted); }
.mkc-sum-row strong { color: #FFFFFF; }
.mkc-sum-total { padding-top: 10px; border-top: 1px solid var(--border-line); font-size: 14.5px; font-weight: 800; color: #FFFFFF; }
.mkc-grand-total { font-family: 'Space Mono', monospace; font-size: 19px; color: var(--gold-bright); }

.mkc-modal-footer { padding: 18px 24px; border-top: 1.5px solid var(--border-line); display: flex; align-items: center; justify-content: flex-end; gap: 12px; }
.mkc-btn-whatsapp { padding: 11px 18px; background: #25D366; color: #FFFFFF; text-decoration: none; font-size: 12px; font-weight: 800; border-radius: 8px; }
.mkc-btn-validate { padding: 11px 20px; background: var(--gold); color: #121510; border: none; font-size: 12px; font-weight: 800; border-radius: 8px; cursor: pointer; }

@media (max-width: 1024px) {
    .mkc-catalog-sidebar { width: 290px; }
    .mkc-nav-tabs { display: none; }
}
@media (max-width: 768px) {
    .mkc-workspace-body { flex-direction: column; height: auto; }
    .mkc-catalog-sidebar { width: 100%; max-height: 320px; }
    .mkc-3d-viewport { min-height: 480px; }
    .mkc-floating-context-bar { width: 92%; flex-wrap: wrap; gap: 10px; }
}
`
