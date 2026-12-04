# CFA Curriculum development checkpoint

Updated: 4 December 2026. Role: CFA Curriculum Developer.

## Project Identity

Repository: Johnson4208/CFA-Learning-Hub. Production: master. Working branch: feature/cfa-curriculum, initialized from cfd92f607aa2950465fd6e50cc72a506ec0006be after reading current GitHub branches and open PRs (none at initialization).

Own scope: CFA I–III lessons, formulas, concepts, course practice questions and original instructional cases. Economic Research belongs to its developer on feature/economic-research; Decision Lab belongs to its developer on feature/decision-lab. Do not edit research/, decision-lab assets, their checkpoints or backup branches. Shared index/navigation/state/CSS/deployment edits must be minimal and based on the latest version. Do not take over other modules even to repair their tests.

## Development Objectives

Continue the existing full CFA I–III roadmap rather than restarting. Deep bilingual VI/EN teaching, properly rendered mathematics with defined variables and examples, original cases/questions, inline concept lookup and honest coverage assessment. Lesson completion and internal coverage counters are not exam readiness or independent academic validation.

## Current Architecture

- course-textbook.js owns legacy chapters and the MathML equation renderer; core-depth.js supplies seminars.
- curriculum/registry.js and additive curriculum/*.js modules supply dedicated lessons, concepts, formulas and practice; scripts/export-coverage.cjs exports internal outcome mapping.
- deep-course.js renders the course modal; concept-depth.js, inline-concepts.js, concept-library.js and formula-library*.js support lookup and formulas.
- Root-level supplemental update scripts load before deep-course.js; formula attachments run before Formula Library initialization when needed.
- Preserve existing IDs, section indices used by assessments, local notes, highlights, per-language drafts and completion state. Never reset shared browser storage.
- Production now includes independently updated Research and Decision Lab. Read current index and module boundaries before integration.

## Design Decisions

Keep the established unified design, centered course modal and clickable unit selection. Preserve VI/EN toggle, inline highlighted keywords/concept lookup and Quick Access. Do not restore the Download button or change global navigation/layout for a content batch. User wants readable mathematical notation, clear variable definitions and realistic application; avoid unstructured keyword lists or accordion-style lesson selection.

## Progress

Detailed historical record: CURRICULUM-ROADMAP.md. Latest completed CFA batch: 97, production commit f0e0eeae3ecbc88d83650b58b21b4c206706abfd. Later independent master commits are preserved in the current base.

- Batch 92: selected Quant errata/convention clarification and grouped-radical MathML repair; nine sections, five cases, eighteen questions.
- Batch 93: FSA deferred-tax evidence; two sections/cases and six questions.
- Batches 94–95: independent out-of-scope valuation work was selectively reverted by 76a6914. Backup remains backup/valuation-batches-94-95 at b1106a2559fbca8bcb01801a410e3482ddb56a4c. Do not restore it automatically.
- Batch 96: Ethics mandate and program-confidentiality decisions; two sections/cases and six questions.
- Batch 97: Economics/Corporate cash timing, inventory and fiscal inference; three sections/cases and nine questions, seven numerical.

Latest CFA verification before this protocol checkpoint: 56 Node test files passed, reproducible coverage export and six bilingual lesson renders for Batch 97. Pages deployment succeeded and published supplement/index/source ledger bytes matched the tested versions. No full browser/mobile or academic certification was claimed.

Dedicated internal inventory at Batch 97: 67 modules, 216 original outcome paraphrases and 1450 dedicated-module questions; supplementary legacy-lesson questions are counted separately. No claim of full CFA I–III completion.

Earlier Research QA failed formula rational-expectations en, which blocked its combined navigation workflow. Other developers have since changed Research; recheck current status before reporting that failure as current. Never claim this curriculum developer fixed it.

## Git Status and Coordination

This checkpoint is the first adoption of the user's master coordination protocol. Before this instruction, authorized CFA batches were integrated directly on master with SHA leases. From now on develop on feature/cfa-curriculum, commit/push only own files, and integrate via PR against fresh master. Do not force push or destructively reset divergent work. Use safe merges when branch history diverges.

This initialization changes documentation only. The checkpoint will be pushed on the dedicated branch and proposed through a PR; it does not itself change production lessons or deployment. Exact checkpoint commit/PR status must be read from GitHub rather than inferred from this text.

## Next Action

Next content batch: 98, scoped after fresh source/commit review. Continue the remaining cross-topic errata/year-delta checklist before dedicated Level II/III mapping and depth. Read existing source-review JSON ledgers in curriculum/ to avoid repeating completed work. Outstanding items include the externally linked Quant Modeling Asset Prices replacement and recorded source ambiguities, remaining cross-topic checks, Level II/III dedicated coverage, PSM, timed mocks, narrow-device QA and independent academic validation.

Expected files: an appropriately named curriculum-only supplement/test/source ledger, this checkpoint and minimal index insertion only if required. Acceptance: verify primary sources and arithmetic, bilingual lesson rendering, retained learning state, precise file allowlist, current branch/master integration and actual deployment status. Do not expand into Research or Decision Lab.

## User Feedback

User's latest clarification: keep the assigned role and operate in sync with the other chatbots. Coordination uses GitHub branches, commits, PRs and separate checkpoints, not assumptions about another chatbot's uncommitted work. Read branch/master heads and recent PRs before every batch and again before integration. Preserve all independent changes; do not overwrite from chat history. Report code/commit/push/merge/deploy/public verification as distinct states. Update only this module's checkpoint after each important batch.

## Batch 98 checkpoint · 4 December 2026

- Refreshed branches/PRs and synchronized feature/cfa-curriculum with master e2362f6933904012b60918a75042bdd939dc8cbb using a non-destructive merge. Preserves the checkpoint commit6332504 and all new Research cases. PR#3 is reused and retitled around the final batch.
- Added fixed-income-execution-update.js, its source-review JSON and regression test; the only shared-index edit is its one script tag before deep-course.js. No Research, Decision Lab, global styling or state changes. Valuation94–95 remain reverted.
- Two bilingual explanatory sections, two fictional cases and seven questions (six numerical) added to existing structures-yields. Buying at ask versus selling at bid, clean versus full cash, midpoint/executable-size distinction, coupon frequency, par scaling and stated day-count conditions are explicit. Quote case yields purchase200800, resale199600, spread loss1200, mid reference200200 and budget shortfall300. Coupon case yields period60, AI15 and full2035. These are original numbers, not official exhibit reproduction.
- The book-p372 official errata quote ambiguity remains pending; consistent fictional quotes are not a claim to resolve the official source. SOA and Schwab primary background are explicitly labeled as background, not CFA endorsement. No new official module, outcome, library formula or concept counted.
- Validation:57 CFA Node test files, reproducible coverage export, six independent answers, AI cancellation across notionals, midpoint/budget differences, coupon scaling, two VI/EN lesson renders and legacy note/draft/completion preservation. No additional browser/mobile certification or independent academic review claimed.
- Git/publication state at checkpoint: implementation prepared on feature/cfa-curriculum for PR#3; merge/deployment must be verified from GitHub. Expected allowlist: this checkpoint, index.html, fixed-income-execution-update.js, curriculum/fixed-income-execution-review-2027.json, tests/fixed-income-execution-update.test.cjs. No production deployment is implied by this file alone.
- Next content batch99: reconcile the remaining review inventory and source ambiguities before starting dedicated LevelII/III mapping/depth. Avoid repeated re-teaching of completed foundations; retain explicit unresolved-source statuses. Run current shared/research checks read-only when relevant and report scope-specific failures without modifying other modules.

- Pre-integration refresh: master advanced to24a49a4213a668a694a611d7b1f362b504f32fc5 during development; safely merged the independent Research updates. Protected-path diff against this refreshed master is empty.

### Batch 98 verified release state

- Content head:1ca1ee744b0dea8c2d9aec564fa2d9a1208d0d24 on feature/cfa-curriculum. PR#3 merged successfully; production merge17e33003a8b56f49c2453171ce0817c7c60920e8 has the exact tested tree. Pages run47356611746 completed successfully. Public index, new supplement/source ledger, Research JS/CSS and Decision Lab JS bytes matched local tested files after deployment.
- Baseline master869fa88 Navigation layout QA run47356045119 failed its navigation-fit.browser.cjs step before this content integration; do not confuse that shared browser limitation with the passing57-file CFA suite or passing Research data QA. This batch makes no claim to repair that baseline UI issue.
- This release-state documentation is pushed on the CFA feature branch for recovery and the next PR; it does not require or imply another website deployment. Next batch remains99. Read fresh GitHub refs and create/update the next PR because PR#3 is now closed/merged.

## Batch 99 · consolidated review register · 4 December 2026

- Refreshed branch list and synchronized master ff9746b7fc9b37761fab5eae3d07eff518c2537c, preserving independent Decision Lab depth work and its checkpoint. PR#3 is already merged; use a new PR for this batch.
- Added curriculum/review-plan-2027.json as the explicit source/coverage backlog. scripts/export-review-status.cjs reproducibly generates curriculum/review-status-2027.json and docs/development/cfa-review-status.md. All ten core topic areas are represented; 67 dedicated LevelI modules/216 original internal outcome paraphrases are distinguished from retained legacy Quant/FSA/Ethics teaching. No independently reviewed outcome is claimed. Eleven work items remain open with concrete next actions and evidence paths.
- Previously obscured source limits are now in one register: external Quant replacement, drift wording, the uninspected FI inserted graphic, FI quote inconsistency, full legacy/year reconciliation, dedicated II/III mapping, PSM, timed assessments, academic review and responsive interaction QA. Selected errata applications are not silently upgraded to exhaustive source verification. No item is closed simply because an original case is correct.
- Official LevelII/III parent pages and errata index inspected. The linked2027 LevelII media65186 and LevelIII media63216/63221/63226 targets could not be retrieved; the register records this exact access limit instead of claiming their LOS were mapped. No official LOS copied. Outstanding source issues do not require repeatedly postponing every independent LevelII development task.
- No lesson, index, global state, CSS, Research or Decision Lab changes. This is a review/traceability batch, not new academic teaching or exam certification. Validate reproducibility with node scripts/export-review-status.cjs --check and the existing coverage exporter; check scoped file list before integration.
- Next Batch100: dedicated LevelII Quantitative source mapping and regression/model-diagnostic cases, with declared limits if the current outline remains inaccessible. Preserve existing I content and legacy IDs; do not count supplementary II tags as full dedicated II coverage. Keep LevelIII common core and pathways separate and avoid triple counting common material.
- Publication state at checkpoint: prepared on feature/cfa-curriculum; commit/PR/merge/deploy states must be verified from GitHub. Expected own-file scope: this checkpoint, review-plan JSON, generated review-status JSON/Markdown, and exporter script. No runtime/browser certification is implied by this documentation batch.

### Batch 99 verified release state

- Content/tooling head91e16ff94310567617a7e11a5a9ace2ddf280675; PR#7 merged at fa08b49438a730c10ca553969d78ec3e0e2b308a. The merge tree exactly matches the tested tree. Pages run47358074979 completed successfully; public review-plan JSON, generated review-status JSON and review-status Markdown bytes matched local output.
- All57 CFA test files passed; read-only Research data QA and reproducibility checks passed. No runtime lesson/UI change was made. This release-state checkpoint is pushed on the CFA feature branch for recovery and the next PR; it does not imply a second deployment.
- Batch100 is the next task: begin dedicated LevelII Quantitative mapping/model-diagnostic cases with explicit source limits. Eleven registered items remain open; the review register is not a claim that all errata or all levels are complete. PR#7 is closed/merged, so use a new PR for subsequent changes.

## Batch 100 · Level II multiple-regression development · 4 December 2026

- Refreshed master and branch checkpoint before edits. Production basefa08b49438a730c10ca553969d78ec3e0e2b308a; own feature release checkpointce042a5 retained via non-destructive merge. Scope stays CFA Curriculum; no Research, Decision Lab or backup changes.
- Added one separate LevelII development unit under Quantitative: l2-multiple-regression-foundations. Six bilingual explanations, six MathML formulas with variables/examples/limits, three original worked cases and twelve questions (eight numerical). Explains conditional coefficient units, error versus residual, exogeneity/inference assumptions, fit versus prediction, overall/nested F and model-use diagnostics. No current-year official module/outcome credit is claimed.
- Primary2026 CFA refresher pages read for multiple regression, fit and misspecification. They are explicitly labeled background, not current2027 scope verification. Source/development inventory is curriculum/level2-quantitative-development.json. Review plan/status now records one development lesson while retaining the open official mapping item; the separate LevelI inventory remains67 modules/216 paraphrases.
- Original anchor: predicted return points .5+1.2×2−.3×1=2.6. Intercept model n40,k2,SSE50,SST200 yields df37,R².75,adjustedR².7364864865,SEE1.1624763874,overallF55.5 df(2,37); nested restrictedSSE60,q1 gives partialF7.4 df(1,37). No significance conclusion without a chosen testing rule. The validation memo case separates robust inference from point-in-time leakage repairs.
- Integration uses the existing additional-unit hook and reading/quiz renderer; no change to the LevelI registry. New Formula Library rows attach before index initialization. Two small deep-course metadata expressions now honor explicit unit levels while preserving old fallback behavior. The overall course map still shares I/II units; title clearly marks this unit LevelII, and lookup metadata is II-only. Do not claim a complete level-filtering redesign.
- Verification:58 CFA test files, eight independently recomputed answers, an independent two-regressor OLS normal-equation fixture, residual orthogonality, fit/df/nested F, six rendered formulas, two bilingual lesson renders, idempotence and retained note/draft/completion state. Reproducible coverage/review exports checked. No additional browser/mobile or independent academic certification.
- Next Batch101: verify current official scope and deepen functional form, robust-versus-classical inference and diagnostic trade-offs using comparative cases. Keep source ambiguities visible and do not count official2027 LOS before verifying the outline. Read GitHub for current PR/commit/merge/deployment status; this checkpoint records preparation, not proof of deployment.

### Batch 100 verified release state

- Content headc8d8fcacc6150f296fdf9dcdf02c2b3cc8752ef6; PR#8 merged at453a73255aa09524b2bc9a5296e373ba3b93ac9d. Production merge tree matches the tested tree. Pages run47360041519 succeeded; public index, deep-course.js, new lesson/development ledger, review status and protected Research/Decision Lab JS bytes matched local files.
- All58 CFA tests and read-only Research data QA passed; coverage/review exports reproduced. No browser/mobile certification is claimed; shared Navigation QA run47360043442 was still running at the last check and must be read from GitHub before reporting its result.
- This release-state checkpoint is pushed on the CFA feature branch for recovery/next PR, not as a second website deployment. Next batch101 remains current-source verification and deeper comparative regression diagnostics. The new lesson is original LevelII development, not verified2027 official outcome coverage. PR#8 is merged/closed; use a new PR for further work.

## Batch 101 · Level II comparative regression diagnostics · 5 December 2026

- Synced current master f99e03963ff15281a2950080cffce56718e4722b into feature/cfa-curriculum non-destructively; retained the centered Research release from PR10 and the own Batch100 release checkpoint. No Research, Decision Lab or backup-branch edits. Shared index change is solely the curriculum lesson cache key.
- Expanded the existing original LevelII regression lesson by six bilingual sections, five defined/example-backed MathML formulas, four comparative worked cases and twelve questions (eight numerical). Cumulative lesson:12 sections,11 formulas,7 cases,24 questions including16 numerical. Covers HC versus classical covariance, HC versus HAC, collinearity/VIF, log retransformation, indicator interactions, influence and an approval memo. Alternative plans include defensible trade-offs and require validation evidence rather than a cartoon wrong answer.
- Original numerical anchors: classical statistic3 versus HC2 under supplied cutoff2.1; auxiliary R²0.9 gives VIF10; log-level0.08 gives exact8.3287068%; normal log-error variance0.08 and median100 give arithmetic mean104.0810774; indicator interaction gives group slope1.5, prediction6.5 and gap4 at X3. The cutoff is supplied for teaching, not a universal robust reference value. Robust SE can rise or fall; independent covariance fixtures test both directions. Mean retransformation explicitly requires the stated distribution/variance assumptions.
- Rechecked official LevelII parent/2027 outline link; media/65186/edit retrieval still fails. Opened 2026 CFA misspecification/extensions background, official statsmodels HC/HAC documentation and Penn State transformation notes. This is development teaching, not verified2027 LOS credit or a complete LevelII course. No change to67 LevelI dedicated modules/216 internal outcome mappings or eleven open review items.
- Validation: all59 CFA Node test files passed, coverage/review exports reproduced, read-only Research QA passed, bilingual full-lesson renders and retained note/draft/completion state checked. Fresh remote/head/PR checks, SHA-leased publication and deployed-byte verification remain release steps. Existing master Navigation layout QA run47361007785 fails at tests/navigation-fit.browser.cjs; mobile-layout, Research data and Research browser steps passed in that run. No claim of new browser/mobile certification or independent academic review.
- Next Batch102: influence analysis and logistic probability/odds interpretation using original comparative cases, retaining the current-source mapping gate. Publication/merge/deployment facts must be appended after verification; this section alone does not prove deployment.

### Batch 101 verified release state

- Content head157bbf6f3e3689854a2c35e98dcbb0c07457bf4f; PR#11 merged at933957b5ec3878c9ba822fee00b2b6759179646d. Merge, feature and tested trees match0f8e60ee02ef29e577e7a3d2d40366d8a2fe983d. Pages run47373852743 completed successfully; production index, regression lesson, LevelII development/review-status JSON and selected protected Research/Decision Lab JS bytes matched the tested local files.
- All59 CFA test files and read-only Research data QA passed; coverage/review exports reproduce. Current Navigation layout QA run47373856544 remained in progress at last check; the existing master baseline run47361007785 failed at navigation-fit.browser.cjs. No new interactive browser/mobile certification or independent academic validation is claimed.
- This release-state checkpoint is pushed to feature/cfa-curriculum for recovery and the next PR; it does not imply a separate master deployment. PR#11 is merged/closed. Next Batch102 remains LevelII influence/logistic probability and odds cases, with current-year official scope verification still open. The whole CFA course is not declared complete.

## Batch 102 · Level II influence and logistic decision development · 5 December 2026

- Refreshed master933957b5ec3878c9ba822fee00b2b6759179646d and merged it non-destructively into feature/cfa-curriculum, retaining the Batch101 release checkpoint. Checked live branches/open PRs; no open PR at the start. Research, Decision Lab and backup branches remain outside this batch; the shared index only adds the curriculum lesson script and its formula-attachment call.
- Added a separate original LevelII unit after regression: l2-influence-logistic-decisions. Eight bilingual sections, eight MathML formula rows with defined variables/examples/limits, four comparative cases and twelve questions including eight numerical. Covers OLS leverage/internal versus external studentization/Cook sensitivity, logistic target/horizon and MLE, odds/probability/OR, calibrated cost thresholds, rare events, untouched tests and separation. No automatic exclusion based on Cook or causal claims from logistic slopes. The existing regression lesson/content IDs and state are retained.
- Original anchors: simple-regression leverage0.6; internal residual2.5819888975 and OLS Cook1.4814814815 for e6,s3,h0.4,P3. Baseline p0.2 implies odds0.25; OR2 gives p1/3 rather than0.4. CFP2/CFN18, zero correct-action cost and no capacity constraint give threshold0.1, flag loss1.7 versus no-flag2.7 at calibrated p0.15. Untouched fictional test TP12/FP28/FN8/TN952 gives accuracy0.964, recall0.6, precision0.3 and loss200 versus baseline360 despite baseline accuracy0.98. These are simulation loss units, not realized investment returns.
- Retrieved primary CFA2026 extensions, statsmodels OLS influence/logistic CDF and scikit-learn threshold guidance. Penn State primary notes read in indexed search results; direct opens failed. Rechecked official2027 LevelII link: media/65186/edit remains inaccessible through retrieval. No verified2027 outcome credit is claimed. Separate lesson/source ledger: curriculum/level2-logistic-development.json. Combined two development lessons:20 sections,19 formulas,11 cases,36 questions including24 numerical; LevelI inventory stays67/216 and eleven open review items remain open.
- Targeted verification passed: eight independently recalculated numerical answers in both languages; all-observation Cook deletion-refit identity on an independent OLS fixture; leverage trace; logistic odds identity at five baselines and Bernoulli intercept-MLE score; threshold loss comparisons, confusion matrix identities, eight rendered MathML formulas, bilingual full-lesson renders, II-only lookup metadata, idempotence, old-lesson and note/draft/progress preservation. All60 CFA Node tests passed on the integrated PR13 master base; coverage/review exports reproduced and read-only Research data QA passed. After clarifying conditional independence and financial-versus-statistical leverage in prose, the targeted numeric/render/state test also passed again. Release verification is recorded below when complete. No browser/mobile or independent academic certification is claimed. Existing master Navigation run47373856544 failed at navigation-fit.browser.cjs before this batch; no navigation/CSS changes are included.
- Next Batch103: original LevelII time-series development with stationarity, trend and forecasting diagnostics. Keep official-source mapping pending until the actual current-year outline is verified. This preparation entry is not a deployment claim; append actual content/PR/merge/Pages evidence after release.

- Concurrent-source sync: while testing, master advanced via Research PR13 to19f0d45. Committed curriculum work, merged that master safely, and verified that reversing only the two curriculum integration additions reproduces the latest master index byte-for-byte. Research opening UI/browser QA is preserved without edits. Full validation is repeated on this final integrated base before publication.

### Batch 102 verified release state

- Content head995a3abc561c313cce782b22085cc83e6e0f940b; PR#14 merged atf1fc0a3320b494b3a3646c258c9e1cb56a595a3c. Merge, feature and tested trees match0ab249c9b4f6b18bfca30684ad0118ed0d9ad28d. Pages run47387271159 completed successfully. Public index, new influence/logistic lesson, its source/development ledger and review-status JSON bytes matched local output. Selected protected Research/Decision Lab JS bytes also matched; the Research PR13 opening remains intact.
- All60 CFA Node tests passed on the merged source base; targeted test reran after final terminology prose clarification. Coverage/review exports and read-only Research QA passed. Navigation QA run47387272370 remained in progress at last check; known baseline47373856544 failed at navigation-fit.browser.cjs. No claim of new interactive browser/mobile QA or independent academic validation.
- Release checkpoint is pushed on feature/cfa-curriculum for recovery/next PR, not a separate master deployment. PR#14 is merged/closed. Next Batch103: original LevelII time-series development, stationarity/trends and forecasting diagnostics, with current-year official mapping still pending. Whole-course completion is not claimed.

## Batch 103 · Organize Library resources and topic assessments · 5 December 2026

- User requested organizing the accumulated audit/assessment blocks shown above courses. Synced masterf1fc0a3 into own feature branch without discarding the Batch102 release checkpoint. No Research, Decision Lab or backup edits.
- Library now presents the roadmap and courses with a compact two-button resource bar. Exam blueprint and curriculum coverage/source links open in a centered native dialog with separate tabs, close/backdrop/Escape behavior and focus return. Audit no longer embeds Quant/Ethics question banks. Related-lesson actions dismiss the resource dialog so the course reader is accessible.
- Practice Quiz retains lesson review, level practice and Decision Lab; adds Topic assessments with Quant/Ethics selection and only the chosen topic rendered. Original30 Quant,33 Ethics and9 separately scored GIPS questions, outcome links, grading/reset handlers remain unchanged. Attempts retain their DOM nodes when switching topics/modes in the current session. No claim of new cross-reload persistence; existing lesson/note/progress storage untouched. LevelII/III do not show LevelI cumulative tests.
- Validation: existing60 CFA Node test files passed; new study-organization test passed for Library routing, audit/form separation, retained quiz routes, attempt-node identity and level boundaries (61 files total). Read-only Research QA and reproducible review export passed. Live preview checks confirmed Vietnamese resource popup, close/focus return, assessment selection and English translation. Responsive CSS added, but no separate device-size certification; existing navigation-fit browser failure remains open. No lesson/question data modified.
- Next Batch104 resumes the previously planned LevelII time-series work; this user-requested organization batch does not expand curriculum scope. Release facts follow after actual PR/merge/Pages verification.

### Batch 103 verified release state

- Content headd175b776b59912fad3e0a813345948cfaec3ed23; PR15 merged atd0271139b4b3ac9e1820c36e991121b0581082da. Tested/feature/merge trees match7a89d713b8bd13be933b3536828385e74af484bc. Pages run47391728684 succeeded. Public index, deep-course, audit renderer and new JS/CSS bytes match local files; selected protected Research/Decision Lab JS bytes also match.
- Browser verified the live Library resource bar followed directly by course cards using ?v=20261205-organize103 (plain-URL browser initially served cached previous markup). Preview verified VI dialog/close/focus, topic selection and EN translation. Existing60 tests and new organization test passed; Research data/review export passed. Full navigation/device QA is still a separate open item, not certified by these scoped checks.
- This release checkpoint is pushed to the CFA feature branch for recovery/next PR; it is not a second website deployment. Next Batch104 resumes LevelII time-series development. Original assessment data/grading and saved lesson/note/progress schemas were retained.

## Batch 104 · Correct course placement and lesson quiz integration · 5 December 2026

- User clarified that additions belong within existing course tiles, not a new standalone resource bar. Synced masterd027113 and retained own release checkpoint. Removed the Study resources bar and its separate dialog; course-specific guidance, competency/outcome references, sources and lesson links now appear inside the existing reader via Course sources & outcomes. Quant guidance shows Quant items, rather than an all-course audit dump. Foundations retain their existing tiles and lesson structure.
- Course cards, completion totals, sidebar, mobile picker and previous/next now filter explicit unit levels while preserving underlying unit IDs and numeric indexes. LevelII regression/logistic units stay in Quantitative LevelII; LevelI official modules do not appear as LevelII lessons. Extra development lessons are labeled Deep lessons, not Official2027 modules. Saved notes/drafts/completion keys and Quick Access IDs remain unchanged.
- Practice Quiz lesson review now discovers valid textbook practice banks by course/unit and level, excluding duplicate dedicated registry modules. Lesson banks have grading, explanations, reset and in-session answer state. Original Quant/Ethics/GIPS cumulative assessments remain in the existing quiz feature. Lesson footer links directly to that lesson's quiz. No question, formula or source data edited; Research/Decision Lab code unchanged.
- Validation:61 CFA Node tests executed; textbook render test was updated to select each unit's supported level rather than opening every course in LevelI, and then passed, along with targeted L2 and organization tests. Added explicit assertions excluding LevelII unit titles from LevelI navigation. Existing numeric/state/render checks remain. Read-only Research QA and review export reproduced. Preview confirmed no resource bar, course-local Quant sources/competencies, LevelI Quant5 units and logistic lesson bank/grade0of12 in Practice Quiz. Preview's missing ignored regression symlink was corrected; production script references were unchanged. Full device/navigation QA remains open.
- Next Batch105 resumes planned time-series content. This is a placement correction within the existing scope, not a new teaching batch. Record actual PR/merge/deployment below after release.

### Batch 104 verified release state

- Content head8ab1cfa6452dfb6f6665e03f744e96e629266cc5; PR16 merged ata1295a7c50364ad197e7f6652ce2c1d8f98fd3fd. Merge, feature and local validated tree match816413f1b27144b212c975faa212e44f38328fc7. Pages run47395081858 succeeded. Public index, deep-course and organizer JS/CSS bytes match local files; protected Research/Decision Lab samples match.
- Live production browser at ?v=20261205-place104 confirmed Quantitative LevelII seven visible units, both regression/logistic entries under Deep lessons, opening the regression lesson, and its Practice this lesson button. Preview confirmed course-local guidance/source view and logistic quiz grade0/12. No standalone resource bar/dialog remains. Dedicated module lesson links use existing module practice rather than the textbook-bank route.
- 61 tests executed with all failures repaired and targeted tests passing afterward; level-specific rendering and preserved IDs/state are checked. Read-only Research QA/review export passed. Full responsive/navigation and independent academic review remain open. This checkpoint is feature-only recovery metadata, not another master deployment. NextBatch105 remains time-series development.
