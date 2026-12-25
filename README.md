# Chamara Subasinghe — Smart Portfolio (PWA + Spatial AR)

Modern static, dependency-free smart portfolio. The interface uses a responsive bento dashboard, blue/black/white identity, adaptive system/light/dark themes, guided visitor journeys, a command palette, local saved projects, side-by-side project comparison, installable/offline PWA configuration and the Spatial Lab. It uses HTML, CSS, JavaScript, an extracted portrait from the supplied CV, canvas motion graphics, interactive project search and filters, case-study dialogs, a light/dark switch, a print-ready résumé, and a local portfolio FAQ guide. All graphics and fonts work without external assets; no build step or private API credentials are required.

## GitHub Pages deployment

**Target identified in the supplied résumé:** `ChamaraKasun99/ChamaraSubasinghe`. Verify that you own or administer the target repository before replacing anything. Existing live site changes should be backed up first.

1. Sign in to the correct GitHub account and open or create the intended repository.
2. Upload the contents of this folder (not the folder itself) to the repository root. GitHub Free supports GitHub Pages from public repositories; do not include private data or source employer records. Preserve the `assets/` folder and `.nojekyll` file. If the repository already has a site, review changes on a branch before merging.
3. In Settings → Pages, choose deployment from a branch, select the intended default branch and `/ (root)`, then save. If Pages is already enabled from another branch or folder, publish to the configured source instead, or update the settings after checking existing deployment requirements.
4. Once GitHub completes deployment, open the URL displayed in Pages settings. For the identified existing repo, the expected project URL is `https://chamarakasun99.github.io/ChamaraSubasinghe/`; confirm that GitHub actually deploys it before sharing.

Optional local test: run `python -m http.server 8000` in this directory and visit `http://localhost:8000/`.

## Files
- `index.html` – main website
- `styles.css` – responsive UI, themes and motion
- `data.js` – editable portfolio content, all 25 projects, experience, education, certifications and community roles
- `app.js` – project search/filter, dialogs, canvas art, portfolio guide, mobile navigation, form composer
- `spatial.js` – CSS spatial viewer, local camera preview, WebXR hit-test and world-space AR panel rendering
- `smart.js` – local search and Ctrl/Cmd+K command palette, personalized routes, saved projects, comparisons, deep-link sharing, native install/online status
- `manifest.webmanifest` – installable PWA manifest with scoped start URL, icons and shortcuts
- `sw.js` – scoped service-worker offline cache (static assets and navigation fallback)
- `assets/icon-*.png` – original PWA icons, including maskable icon
- `tests/smart-test.cjs`, `tests/sw-test.cjs` – deterministic smart interactions and offline cache tests
- `tests/spatial-test.cjs` – mocked runtime test for mode switching and AR session lifecycle (`node tests/spatial-test.cjs`)
- `resume.html` – print-ready detailed résumé (use Print / Save PDF)
- `assets/chamara.png` – original portrait extracted from the supplied résumé
- `.nojekyll` – static Pages publishing

## Data and privacy notes
- Content is compiled from both uploaded PDFs; the newer career profile is used for current role and employment dates. The earlier CV described the Fadna role as Executive and gives a different banking internship date; current profile lists Assistant Manager from Dec 2026 and People's Bank Feb 2020–Jun 2021. Confirm dates before publication.
- The CV states a BSc degree classification and GPA, while the profile says academic requirements were completed with graduation awaited. Both are presented transparently. Project Management and ERP qualifications are described as listed in the two sources; verify formal qualification names and completion statuses.
- Reported outcomes (including 10% transport expense reduction and 63–70% to 78–85% forecast accuracy) come from the résumé, not an independent audit. Project graphics are conceptual, not live screenshots. For Fadna projects, specific technology stacks were not provided per project; they are not invented.
- Source-provided professional social links are included. Raw PDFs, phone numbers and third-party references' private contact details are excluded from this public-facing website; references are available upon request.
- The contact form opens a prefilled email draft. The local portfolio guide is rule-based; it does not pretend to be a real AI chatbot, collect information or require an API. Theme preference is stored locally only.
- If you add externally hosted project evidence, make sure the files do not expose confidential employer information and are intentionally public.

## Spatial and AR experience

Use the Spatial Lab and select any of the 25 documented projects.

- **Spatial viewer:** the default accessible, rotatable 3D-style project panel; supports drag, buttons and keyboard arrow keys. No sensor, browser permission or external API is needed.
- **Camera preview:** optional local rear-facing camera overlay, enabled only after clicking the control and granting browser camera permission. It is screen-space rather than world-tracked. Stop the camera with its visible control; camera tracks also stop on page hide or visibility loss.
- **Place in AR:** on a compatible device with immersive WebXR and hit-test support, start the session, move the device until a surface reticle appears, then tap to place a floating project panel. Tap another detected surface to move it. The AR session stores placement in its local reference space for the current session. DOM overlay controls permit selecting another project and closing where supported; otherwise use the device's native exit controls.
- Deploy to GitHub Pages with HTTPS before testing on a physical AR device. Browser/device support varies. Camera and WebXR may not be available from a downloaded HTML preview or an embedded viewer. The 3D viewer remains available.
- No real-world camera data is uploaded, recorded, transmitted or stored by this site. No external JavaScript libraries, API keys or paid services are required.
- The project graphics are conceptual representations and do not reproduce proprietary dashboards or expose business data.
- WebXR startup, hit-test rendering, placement, mode switching, camera stop and the session exit were exercised in a deterministic mock test. Hardware-based camera and WebXR behavior must still be tested on a supported device after hosting.

## Smart visitor experience

- **Guided paths:** choose Recruiter, Tech explorer, Business leader or Researcher for a relevant, source-based project shortlist.
- **Command search:** click Find anything or press Ctrl/Cmd+K. Search covers titles, project details, organizations, skill names and experience. Arrow keys and Enter navigate results; Escape closes the dialog. Search is a fast local token-based index, not a live language model.
- **Project discovery:** combine category, organization and keyword filters, save projects locally and compare two or three documented projects. Missing project technologies are explicitly marked as not supplied.
- **Sharing:** share the profile or a case study using the Web Share API when available, then clipboard/manual fallback. Share links work properly after hosting. A `?project=...` parameter opens a case study directly.
- **Adaptive accessibility:** system/light/dark display preference, keyboard navigation, accessible dialogs, reduced-motion preferences, mobile navigation, semantic labels and progressive enhancements. Native View Transitions are used when available; other browsers use normal updates.
- **PWA:** on HTTPS, the static service worker precaches the portfolio files after installation and provides offline navigation fallback. App installation depends on the browser/platform. From the browser menu, choose Install app/Add to Home Screen if available, or use the in-site Install app control. The separate single-file preview is not intended to install or serve a service worker.
- **No paid backend:** all UI features run locally in the browser; the contact form opens an email composer and does not submit to a server. No API keys, database, AI service, CDN, or third-party JavaScript dependencies. Browser support varies for optional AR, camera, PWA and share functionality.
- **Privacy:** saved projects and selected theme/path are stored in localStorage on the visitor's own device; no personal profile data is sent by these interactions. To reset saved projects, unsave them or clear the site's browser storage. Comparison selections are temporary for the current page.

## Test and update

```sh
node tests/smart-test.cjs
node tests/spatial-test.cjs
node tests/sw-test.cjs
python -m http.server 8000
```

The deterministic tests cover the smart route, search, organization filters, bookmarks, comparison, simulated AR session and cache behavior. For a real installation and camera/AR smoke test, open the deployed HTTPS Pages URL on your physical device. Hardware and platform-dependent features need real browser verification. For future source releases, increment the `CACHE` version in `sw.js` so old offline assets are evicted after reactivation.
