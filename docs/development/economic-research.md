# Economic Research — Development Checkpoint

Last updated: 2026-12-04. Owner: Economic Research Developer. This is a handoff, not a new development batch.

## Project Identity
- Repository: https://github.com/Johnson4208/CFA-Learning-Hub
- Production: https://johnson4208.github.io/CFA-Learning-Hub/ (master).
- Working branch: feature/economic-research. Work only in research/, module-specific assets/tests and this checkpoint. Shared index.html changes only for strictly necessary Research integration/cache version, using latest SHA.
- Do not edit CFA curriculum, Concept/Formula Library, Practice Quiz, Decision Lab, global navigation, shared storage, deployment or backup branches without explicit authorization. No force-push or destructive reset. Coordinate with other developers via GitHub and their own checkpoints.

## Development Objectives
- Independent bilingual (EN/VI) economics research library beyond CFA Economics: theory, mechanisms, quantitative interpretation, empirical evidence, applications, criticism, sources and related theories.
- Preserve accurate assumptions, distinguish causal evidence from association, model outputs from forecasts, historical facts from illustrative calculations, and source availability from full-text validation.
- Original 70-batch roadmap is finished in code; no automatic Batch 71. Remaining work is maintenance, verification or explicitly requested new scope.

## Current Architecture
- research/data.js: window.CFA_RESEARCH_DATA; categories, topics, Nobel awards, portrait manifest, historical source audit, crossTheory, realCases.
- research/formulas.js: curated LaTeX registry; 196 topic entries including four intentionally conceptual fallbacks (coase, commons, framing, subgame-perfect).
- research/research.js: isolated renderer (window.CFA_ECONOMIC_RESEARCH.render), bilingual article dialogs, category/search/compare, model sliders, Nobel view, case integration.
- research/research.css and research/architecture.svg: module styles/assets. research/nobel-reading.js: Nobel reading content.
- research/portraits.json and module portrait assets: license/credit/manifest hashes; eight local portraits.
- research/qa.test.cjs and research/browser-qa.cjs: logic/content and Chromium regression checks. Preserve the existing Decision Lab bridge; it opens related case lobby rather than auto-starting a session.
- Reading List localStorage key: cfa_research_saved_v1. Do not reset existing user data. Preserve existing IDs and bilingual pipe-delimited fields (avoid literal pipe inside a localized field).
- index.html loads Research assets lazily; final JS cache version 20261204-final70, data version 20261204-cases69.

## Design Decisions / User Feedback
- Keep the approved restrained research workspace and existing overall CFA design; no unrelated navigation edits or additional right rail.
- Search is inside the left category panel; do not duplicate search/filter toolbars. All topics shown upon first entry and when clearing search; no automatic arbitrary article.
- User chooses an article explicitly; modal reading, related theory navigation, bilingual content and independent reading area remain. Preserve compact, unobtrusive scrollbars and mobile layout.
- User wants substantial academic depth, practical examples, cross-theory comparisons and citations. Continue autonomously without repeating questions or previously completed batches. Stop the initial roadmap at Batch 70.

## Progress
Status: development roadmap 70/70 completed; final module logic and browser tests passed. Production deployment not confirmed.
- 196 topics, 10 categories (schools 11, micro 23, macro 25, finance 25, behavior 17, game 21, international 18, growth 19, institutions 10, methods 27).
- 34 interactive models (32 numeric, 2 custom charts); 196 formula registry entries; 34 model assumption/limitation diagnostics.
- 58 Nobel annual records (1969–2026 in dataset; count/coverage checks are not an independent verification of each award).
- 24 curated cross-theory comparisons across 45 topics; 24 empirical research protocols; 8 real-world case studies linked to 29 topics; 70 topics mapped to Decision Lab.
- 445 distinct URL strings counted by QA, including case sources; 254 supplementary reference entries. URL count is not proof of availability or academic validity.
- Batches 58–62: international economics, growth/development, institutions, econometrics, macro policy/business cycles.
- 63: academic and source audit; 64: mathematical benchmarks and defaults/fallback fixes; 65: slider lattice and joint scenario stress tests; 66: model assumptions and limitations; 67: cross-theory contrasts; 68: empirical protocols; 69: case studies; 70: final academic/logic/browser audit and scope clarification for historical source report.
- Historical source audit (2026-12-04 snapshot): 432 destinations, 310 reachable, 121 restricted/rate-limited, one network error, zero reported 404s; later additions not covered. Restricted/network sources and full-text review remain limitations.
- Cases: Great Depression, SVB, Asian crisis, New Jersey minimum wage, Sweden carbon tax, post-crisis money velocity, EU ETS, Hyderabad microcredit.
- Full Batch 70 CI run 47356045119, job 145120720456: research/qa.test.cjs PASS (31,849 assertions); 2,744 bilingual content render checks, 602 boundary cases, 89 benchmark values, 210 invariant checks, 7,207 individual slider settings, 4,096 joint scenarios, 18,653 stress checks, 30 custom-chart samples. Eight portrait files and hashes PASS. research/browser-qa.cjs PASS real Chromium 1440×900, 390×844, 320×700, including final interactions. Shared tests/mobile-layout.test.cjs PASS.
- Shared Navigation layout QA FAIL: tests/navigation-fit.browser.cjs, Vietnamese Library at 390px, rows=2 versus expected 1. Out of Research scope; do not weaken or bypass that test. Overall workflow failed despite Research tests passing.
- No independent full-text audit of every source, and no confirmation of public Pages deployment for Batch 70. Do not describe as a fully verified academic publication.

## Git Status
- Production baseline and latest verified Research release commit: 869fa889b304fc813961c35533c6dd1696a3a8da (master, Batch 70).
- Final audit CI: https://github.com/Johnson4208/CFA-Learning-Hub/actions/runs/47356045119
- Prior batch activation commits: 65 c217094f37e9983cfa79e91f65ff97551c30557f (tests only); 66 775bc2371ac108e73d6fc95e865a692d8f124ac4; 67 ed3b75b1ad694e4eeccf8e28223d89e7824893fb; 68 cfd92f607aa2950465fd6e50cc72a506ec0006be; 69 e2362f6933904012b60918a75042bdd939dc8cbb.
- Branch sync: PR #4 (master -> feature/economic-research, not production), merged as 1da9bc7d52888c7488e4ec7b0b534c8551fa9efd. Verified behind_by=0 before checkpoint creation; retained branch-only .github/workflows/economic-research-production-check.yml.
- That existing read-only verification workflow pins old release 88d66ab; it is not evidence of Batch 70 deployment. Do not merge it into production automatically.
- Additional concurrent sync: PR #5 merged as 94497f685b109cef7ebc9b0ddb0c4a11fbd28d05, incorporating master 17e33003a8b56f49c2453171ce0817c7c60920e8 (Curriculum Batch 98). The Research release remains Batch 70; no other module was edited by this checkpoint.
- No production merge or deployment was performed by this checkpoint. Latest checkpoint commit can be obtained from this file's Git history.

## Next Action / Acceptance
1. On resumption, read this file from feature/economic-research, compare current master with working branch, inspect recent PRs/commits and synchronize safely without losing branch work. Update this checkpoint after major changes.
2. Verify actual GitHub Pages deployment and asset versions against the current tested master; if blocked, report exact evidence. If updating module-only read-only verification workflow, avoid changing global deployment and use a current pinned release only after checking the actual current master.
3. Record unresolved shared navigation issue for the appropriate developer. Do not edit it as part of Research.
4. If needed, verify newly added URLs and award records against authoritative sources, distinguish full-text review from metadata/access and note unresolved sources. No invented source checks.
5. For any new Research changes: use feature/economic-research, verify logic and Chromium desktop/mobile, inspect changed paths, create/update PR, merge into master only when authorized and ready, and confirm public deployment separately.
6. Do not restart or extend the initial 70-batch roadmap without a new user request.

Coordination protocol: preserve all other developers' work; read latest SHA before writing, use non-destructive merges, and keep status distinctions (edited, committed, pushed, merged, deployed, verified).

## Maintenance — centered Research layout (2026-12-04)
- User approved removing the entire visible Economic Research hero and centering the workspace to match CFA Library/Practice Quiz. Max width 1240px, neutral gray/white cards, three desktop theory columns and one mobile column; sidebar search and category counts preserved, comparison moved to sidebar. No additional shortcut features added in this layout-only change.
- Working branch synchronized via PR #9 (master 453a73255aa09524b2bc9a5296e373ba3b93ac9d); UI commits 4f7af395, 9f308a60, aad029a4, e0bbecc7. Logic audit 31,849 assertions passed in mock render; new browser layout assertions added. Dedicated feature-only QA workflow added (3303d1ca), pending results at checkpoint. Production not yet verified. Keep branch-only workflows out of production integration.

- Release confirmation: feature-only CI run 47360663396 succeeded, including 31,849 assertions and real Chromium at 1440×900, 390×844, 320×700. Release-only PR #10 (feature/economic-research-centered-release -> master) merged as f99e03963ff15281a2950080cffce56718e4722b after checking exactly four changed files. No branch-only workflows or other modules merged. Master CI run 47361007785 in progress at verification; public URLs could not be accessed by the available web verifier, so deployment not yet confirmed. Working branch should be synchronized with current master on next maintenance.

## Maintenance — centered opening screen (2026-12-04)
- User requested a polished centered cold-load opening after refreshing the site and selecting Research. Implemented in the existing Research-only loader section of index.html, using self-contained styling so it works even before research.css arrives: white/gray theme, book/institution icon, bilingual status/caption and indeterminate loading bar, reduced-motion support. No artificial delay; markup is removed by the existing renderer on success. Existing cached re-entry behavior and load error handling preserved.
- Working branch sync PR #12 incorporated master 933957b5ec3878c9ba822fee00b2b6759179646d, merged e3fcc7069fe5d115ccbd548f770e47e7aac9b41f. Implementation f4c3aa0f and browser regression 572deaff. The latter intercepts the initial data request to assert actual visible loading state, horizontal/vertical centering and cleanup on desktop/mobile. Syntax and logic audit 31,849 assertions passed. Feature CI 47386020989 / 47386021198. Release-only PR #13 contains only index.html's loader and research/browser-qa.cjs; no production merge until Research browser QA passes.

- Release: feature CI 47386021198 passed all 31,849 assertions and real Chromium 1440×900, 390×844 and 320×700. PR #13 merged into master as 19f0d459fbc5f0a3a33758ec17daedd3025ca349; checked exactly two changed files with no intervening master changes at merge. Public Pages verification returned an access error, so actual deployment remains unconfirmed. Production CI at checkpoint: [{"id":47386298677,"name":"Navigation layout QA","status":"in_progress","conclusion":null}]. Sync working branch with latest master before next edit.
