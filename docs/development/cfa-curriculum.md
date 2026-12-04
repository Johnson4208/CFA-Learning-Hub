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
