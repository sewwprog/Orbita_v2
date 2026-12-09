# Orbit architecture

The checked-in root index.html is generated, self-contained output. Do not edit it directly.

## Source layout

- src/index.template.html — document structure, metadata and source placeholders.
- src/styles/base.css — legacy base and utility styles.
- src/styles/overrides.css — chart layout and components.
- src/styles/interface.css — inherited interface layout and responsive rules.
- src/styles/theme.css — shared design tokens and matte component theme.
- src/styles/dashboard.css — workspace navigation and responsive cards.
- src/styles/motion.css — finite animations and reduced-motion support.

Styles load in this order. Keep new visual decisions in theme.css, dashboard-specific layout in dashboard.css and motion in motion.css. Legacy layout rules remain for compatibility.
- src/runtime/vendor-react.js.part — existing bundled React 18.3.1 runtime and enclosing scope.
- src/runtime/board-state.js.part — board state, persistence, history and import/export logic.
- src/runtime/icons.js.part — optional icon font loader with SVG fallback.
- src/runtime/board-ui.js.part — legacy React UI, gestures and rendering.
- src/runtime/charts.js.part — chart validation, geometry, editor and export renderer.
- src/runtime/mount.js.part — application initialization and closure.
- src/pwa/bootstrap.js — viewport and service worker setup.

Runtime .js.part files are ordered fragments of the original shared lexical scope, not standalone ES modules. The first migration deliberately does not rename identifiers or change behavior. Future extraction of independent modules should be covered by regression tests.

## Development

Node 18+ is sufficient for the dependency-free build:
```sh
npm run build
npm run check:build
npm ci
npx playwright install chromium
npm test
```

Commit both the edited source and generated index.html. CI checks reproducibility and runs browser tests. When changing the deployed shell, update CACHE_NAME in sw.js. Preserve the existing IndexedDB name, object store, and deployment URL to retain local data.

## Next steps

Separate the board data model and storage from UI into independently testable modules, add multi-tab conflict detection and benchmark large boards. Keep local HTML and offline PWA compatibility.

## AI integration

`src/runtime/ai.js.part` handles direct OpenAI-compatible chat completions, strict graph validation, bounded layout and atomic undoable board insertion. `src/styles/ai.css` styles its dialog. Credentials are kept in tab memory only. No board content is sent. Remote providers must support browser CORS; localhost is allowed over HTTP. No server proxy is included.
