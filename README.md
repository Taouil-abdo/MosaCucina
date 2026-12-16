# Mosa Cucina

Code components for the Mosa Cucina site, built in Framer (project "TAM", live at https://tam-org.framer.ai/mosa-website/home).

## Folders

- `components/mosa`: the 56 components, the same files Framer uses. This is the only folder synced with Framer.
- `preview/`: a local preview, only for this computer. `preview/framer.ts` stands in for the `framer` package outside Framer. Never pull this folder into Framer.

## Run it locally

```
npm install
npm run dev
```

Then open http://localhost:5173. The page lists every site page (`/mosa-website/home`, `/mosa-website/services`, ...) and every component on its own (`/c/site/MosaHomeRoom`). Save a file in `components/mosa` and the browser reloads.

Which component sits on which page is written in `preview/routes.ts`, copied from the Framer project. If you place a component on a different page in Framer, update that file too.

## Keeping Framer and this folder in step

Framer is synced through the GitHub Link plugin, by hand, in both directions:

- **Framer to here:** in Framer, open GitHub Link, tick `components/mosa` and push. Then here: `git pull`.
- **Here to Framer:** commit and `git push`. Then in Framer, open GitHub Link, tick the changed files and pull.

Tick only `components/mosa` in the plugin: never `preview`, `package.json` or the other root files.

Pull before you start editing on either side, so the two copies don't drift apart.
