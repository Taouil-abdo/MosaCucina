// What each page of the live site shows, read from the Framer project.
// Paths match https://tam-org.framer.ai so the components' own links work here too.

export type Block = { file: string; props?: Record<string, unknown> }

const space = (view: string): Block[] => [{ file: "site/MosaClientSpace", props: { view } }]
const info = (page: string): Block[] => [{ file: "site/MosaInfoPages", props: { page } }]
const error = (code: string): Block[] => [{ file: "site/MosaErrorLuxury", props: { code } }]

export const ROUTES: Record<string, Block[]> = {
    "/mosa-website/home": [{ file: "site/MosaHomeRoom" }],
    "/mosa-website/services": [{ file: "site/MosaServicesKinetic" }],
    "/mosa-website/realisations": [{ file: "site/MosaRealisationsKinetic" }],
    "/mosa-website/a-propos": [{ file: "site/MosaAboutKinetic" }],
    "/mosa-website/contact": [{ file: "site/MosaContactKinetic" }],
    "/mosa-website/configurateur": [{ file: "site/MosaKitchenStudioPro" }],
    "/mosa-website/support": [...info("Support"), { file: "site/MosaTeamGroupe" }],
    "/mosa-website/confidentialite": info("Confidentialite"),
    "/mosa-website/mentions-legales": info("Mentions"),
    "/mosa-website/cookies": info("Cookies"),
    "/mosa-website/mon-espace": space("overview"),
    "/mosa-website/mon-espace/designs": space("designs"),
    "/mosa-website/mon-espace/design": space("design"),
    "/mosa-website/mon-espace/favoris": space("favorites"),
    "/mosa-website/mon-espace/visite": space("visit"),
    "/mosa-website/mon-espace/suivi": space("project"),
    "/mosa-website/mon-espace/demandes": space("requests"),
    "/mosa-website/mon-espace/profil": space("profile"),
    "/mosa-website/mon-espace/aide": space("help"),
    "/mosa-website/404": error("404"),
    "/mosa-website/502": error("502"),
    "/mosa-website/505": error("505"),
}
