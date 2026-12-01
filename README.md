# CFA Learning Hub

Existing bilingual Vietnamese–English independent CFA study platform, published from `master` at https://johnson4208.github.io/CFA-Learning-Hub/.

The project targets the **2027** curriculum. Original lessons, examples and assessments supplement the official curriculum, errata, practice and mandatory Practical Skills Modules. Content development and internal mapping do not certify exam readiness or CFA Institute endorsement.

## Current state and continuation

Read `CURRICULUM-ROADMAP.md` and `curriculum-audit-data.js` before editing. The latest checkpoint is Batch 49: all 12 dedicated 2027 Level I Equity modules are developed with 37 internally mapped outcome paraphrases, after the original five overview units. This is content development, not independent academic validation or exam-readiness certification. The next subject is Fixed Income. Economics and Corporate Finance checkpoints precede this release; dedicated Level II/III development and independent academic validation remain. The latest ledger entry controls the next task.

## Architecture

Buildless HTML/CSS/JavaScript; no backend or credentials. `index.html` loads the current workspace. `course-textbook.js` holds bilingual chapters and original questions; `deep-course.js` renders courses and the lesson modal. `concept-depth.js`, inline-concept files, Formula Library, Practice Quiz, Decision Lab and note/highlight tools extend the workspace. New modules can be added through `curriculum/registry.js` without changing existing lesson identifiers. `notebook.html` and older application files remain for compatibility.

Preserve the existing theme, navigation, VI/EN switching, mobile layout and all stored notes, drafts, highlights, preferences and progress. Existing browser storage keys include `cfanotes_clean_v1` and the legacy notebook's `cfa-notes-v2`; do not clear or rename them. Data stays in the browser; there is no automatic cross-device synchronization.

## Develop and validate

Serve the repository root using an HTTP static server. GitHub Pages deploys the repository root from `master`; relative paths must work under `/CFA-Learning-Hub/`.

Run `node --test tests/*.test.cjs`. New content needs bilingual/schema and cross-link checks, independently calculated numerical examples, and browser checks on desktop and mobile. Passing code checks is separate from academic validation. Check the current 2027 outline and applicable errata; label prior-year reference readings and advanced extensions explicitly.

See the development ledger for checks actually executed and remaining gaps. Keep useful atomic commits and never force-push or overwrite unrelated updates.
