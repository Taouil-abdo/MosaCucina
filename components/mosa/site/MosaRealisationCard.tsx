import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

export interface RealisationCardProps {
    image: string
    title: string
    category: "Cuisine" | "Dressing" | "Ameublement"
    materials: string
    city: string
    year: string
    shape: "arch" | "rectangle"
    aspectRatio: "4/3" | "3/4" | "4/5" | "16/9"
    styleBadge?: string
    onClick?: () => void
}

export default function RealisationCard(props: RealisationCardProps) {
    const {
        image = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        title = "Villa Anfa",
        category = "Cuisine",
        materials = "Noyer Canaletto & Marbre Calacatta Gold",
        city = "Casablanca",
        year = "2025",
        shape = "arch",
        aspectRatio = "4/3",
        styleBadge = "Chaleureux",
        onClick,
    } = props

    const [isHovered, setIsHovered] = React.useState(false)

    const shapeStyle: React.CSSProperties = shape === "arch"
        ? { borderTopLeftRadius: "100px", borderTopRightRadius: "100px" }
        : { borderRadius: "0px" }

    return (
        <div
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
                cursor: "pointer",
                fontFamily: "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
                color: "#241811",
                position: "relative",
            }}
        >
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: aspectRatio,
                    overflow: "hidden",
                    backgroundColor: "#EFE9DF",
                    ...shapeStyle,
                }}
            >
                <img
                    src={image}
                    alt={title}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transform: isHovered ? "scale(1.04)" : "scale(1)",
                        transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                />

                {/* Category & Style Badges */}
                <div
                    style={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        display: "flex",
                        gap: "6px",
                    }}
                >
                    <span
                        style={{
                            backgroundColor: "rgba(36, 24, 17, 0.85)",
                            backdropFilter: "blur(8px)",
                            color: "#F4EFE7",
                            padding: "4px 10px",
                            borderRadius: "999px",
                            fontSize: "10px",
                            fontWeight: 500,
                            letterSpacing: "0.14em",
                            textTransform: "uppercase",
                        }}
                    >
                        {category}
                    </span>
                    {styleBadge && (
                        <span
                            style={{
                                backgroundColor: "rgba(244, 239, 231, 0.9)",
                                backdropFilter: "blur(8px)",
                                color: "#6E4B32",
                                padding: "4px 8px",
                                borderRadius: "999px",
                                fontSize: "9px",
                                fontWeight: 500,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                            }}
                        >
                            {styleBadge}
                        </span>
                    )}
                </div>

                {/* Voir le projet ↗ Hover Badge */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 16,
                        right: 16,
                        backgroundColor: "#C4623B",
                        color: "#FFFFFF",
                        padding: "8px 14px",
                        borderRadius: "999px",
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? "translateY(0)" : "translateY(8px)",
                        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        boxShadow: "0 6px 16px rgba(196, 98, 59, 0.35)",
                    }}
                >
                    Voir le projet <span>↗</span>
                </div>
            </div>

            {/* Metadata Footer */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginTop: "14px",
                    borderBottom: "1px solid rgba(36, 24, 17, 0.12)",
                    paddingBottom: "10px",
                }}
            >
                <div>
                    <h3
                        style={{
                            fontFamily: "'Instrument Serif', Georgia, serif",
                            fontSize: "24px",
                            fontWeight: 400,
                            margin: 0,
                            lineHeight: 1.15,
                            color: isHovered ? "#6E4B32" : "#241811",
                            transition: "color 0.3s ease",
                        }}
                    >
                        {title}
                    </h3>
                    <p
                        style={{
                            fontSize: "12px",
                            color: "#6E4B32",
                            margin: "3px 0 0 0",
                            fontWeight: 400,
                        }}
                    >
                        {materials}
                    </p>
                </div>
                <div style={{ textAlign: "right" }}>
                    <span
                        style={{
                            fontSize: "11px",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            fontWeight: 600,
                            color: "rgba(36, 24, 17, 0.7)",
                        }}
                    >
                        {city}
                    </span>
                    <p
                        style={{
                            fontSize: "10px",
                            color: "#A49487",
                            margin: "2px 0 0 0",
                        }}
                    >
                        {year}
                    </p>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(RealisationCard, {
    image: {
        type: ControlType.Image,
        title: "Photo",
    },
    title: {
        type: ControlType.String,
        title: "Titre",
        defaultValue: "Villa Anfa",
    },
    category: {
        type: ControlType.Enum,
        title: "Catégorie",
        options: ["Cuisine", "Dressing", "Ameublement"],
        defaultValue: "Cuisine",
    },
    styleBadge: {
        type: ControlType.String,
        title: "Style",
        defaultValue: "Chaleureux",
    },
    materials: {
        type: ControlType.String,
        title: "Matériaux",
        defaultValue: "Noyer Canaletto & Marbre Calacatta Gold",
    },
    city: {
        type: ControlType.String,
        title: "Ville",
        defaultValue: "Casablanca",
    },
    year: {
        type: ControlType.String,
        title: "Année",
        defaultValue: "2025",
    },
    shape: {
        type: ControlType.Enum,
        title: "Forme",
        options: ["arch", "rectangle"],
        optionTitles: ["Arche Supérieure", "Rectangle Pur"],
        defaultValue: "arch",
    },
    aspectRatio: {
        type: ControlType.Enum,
        title: "Ratio",
        options: ["4/3", "3/4", "4/5", "16/9"],
        defaultValue: "4/3",
    },
})
