import * as React from "react"
import { createRoot } from "react-dom/client"
import { defaultProps } from "framer"
import { ROUTES, type Block } from "./routes"

// Every Mosa component, loaded only when a page needs it.
const modules = import.meta.glob("../components/mosa/**/*.tsx")
const fileKey = (path: string) => path.replace("../components/mosa/", "").replace(/\.tsx$/, "")
const FILES = Object.fromEntries(Object.entries(modules).map(([p, load]) => [fileKey(p), load]))

function Piece({ block }: { block: Block }) {
    const [Comp, setComp] = React.useState<React.ComponentType<any> | null>(null)
    const [error, setError] = React.useState<string | null>(null)

    React.useEffect(() => {
        const load = FILES[block.file]
        if (!load) return setError(`No file components/mosa/${block.file}.tsx`)
        load()
            .then((m: any) => setComp(() => m.default))
            .catch((e) => setError(String(e?.stack || e)))
    }, [block.file])

    if (error) return <pre style={errorStyle}>{error}</pre>
    if (!Comp) return null
    const props = { ...defaultProps(Comp), ...block.props, style: { width: "100%" } }
    return <Comp {...props} />
}

function Index() {
    const files = Object.keys(FILES).sort()
    return (
        <main style={indexStyle}>
            <h1 style={{ fontWeight: 500, fontSize: 28, margin: "0 0 4px" }}>Mosa Cucina, local preview</h1>
            <p style={{ color: "#6b6a5e", margin: "0 0 32px" }}>Edit a file in components/mosa and the page reloads.</p>
            <h2 style={h2Style}>Site pages</h2>
            <ul style={listStyle}>
                {Object.keys(ROUTES).map((path) => (
                    <li key={path}>
                        <a href={path}>{path}</a>
                    </li>
                ))}
            </ul>
            <h2 style={h2Style}>Every component on its own</h2>
            <ul style={listStyle}>
                {files.map((f) => (
                    <li key={f}>
                        <a href={`/c/${f}`}>{f}</a>
                    </li>
                ))}
            </ul>
        </main>
    )
}

function App() {
    const path = window.location.pathname.replace(/\/+$/, "") || "/"
    if (path === "/") return <Index />
    if (path === "/mosa-website") return <Page blocks={ROUTES["/mosa-website/home"]} />
    if (path.startsWith("/c/")) return <Page blocks={[{ file: decodeURIComponent(path.slice(3)) }]} />
    return <Page blocks={ROUTES[path] ?? ROUTES["/mosa-website/404"]} />
}

function Page({ blocks }: { blocks: Block[] }) {
    return (
        <>
            {blocks.map((b, i) => (
                <Piece key={b.file + i} block={b} />
            ))}
        </>
    )
}

const indexStyle: React.CSSProperties = { maxWidth: 760, margin: "0 auto", padding: "56px 24px", fontFamily: "system-ui, sans-serif", color: "#2b2a22", lineHeight: 1.6 }
const h2Style: React.CSSProperties = { fontSize: 15, fontWeight: 600, margin: "28px 0 8px" }
const listStyle: React.CSSProperties = { margin: 0, paddingLeft: 18 }
const errorStyle: React.CSSProperties = { padding: 24, color: "#a1271b", whiteSpace: "pre-wrap", fontSize: 13 }

createRoot(document.getElementById("root")!).render(<App />)
