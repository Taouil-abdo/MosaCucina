import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { fileURLToPath } from "node:url"

// The components import from "framer". Outside Framer that package is replaced
// by preview/framer.ts, which provides the three things they use.
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            framer: fileURLToPath(new URL("./preview/framer.ts", import.meta.url)),
        },
    },
    server: { port: 5173, open: false },
})
