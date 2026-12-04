# Decision Lab development checkpoint

Updated: 2026-12-04. Module: Decision Lab. Branch: feature/decision-lab. Production: master.
Scope: decision-lab*.js, decision-lab*.css, related case assets, this checkpoint. Do not modify navigation, curriculum, research/, shared index or other modules without explicit coordination.

## User-approved design
White background, charcoal/gray borders and existing typeface. Professional compact financial UI. Executive Debrief contains Final Metrics with real changes from baseline, Executive Profile, expandable Decision Timeline with selected-choice rationale and alternatives. Preserve progress and saved runs. No new navigation.

## Depth requirements
User tested Case 02 and objected to conspicuously correct answers, simplistic distractors, and questions that do not require comparing actual plans. Use credible alternatives of comparable specificity, quantitative worksheets, scenario analysis, conditional trade-offs, and explanations after commitment. Do not equate a round-level rating with a globally optimal game path.

## Current batch
- Case 02 Asteron / The Capacity Bet: neutralized wording and varied option order in all 8 rounds, retained choice IDs and existing simulation effects.
- Round 2: required investment memo with full/phase-1 capital costs, five-year incremental FCF scenarios, probability-weighted and downside NPV, chosen proposal and written rationale.
- Round 3: required funding sensitivity memo, WACC stress 10% to 11.5% as separate assumption from borrowing cost; base/expected NPV and losses.
- Answers displayed only after choice; calculation feedback has $2M tolerance, written rationale saved but not automatically graded. Existing saved runs remain valid; new required worksheets affect future visits to those rounds. Existing historical decision title/reason preserved.
- Shared game engine supports optional round.analysisPlan, with localStorage record under analysisPlans and history snapshot. Other cases have no worksheet yet.
- Supplemental FCF and probabilities are illustrative educational assumptions, calibrated to original base NPVs ($52M/$65M). They are not the existing state engine's cash-flow ledger. Do not claim project NPV is actual cash or that the global optimal path was solved.
- Tests: loaded all 20 cases; simulated one route per case (160 rounds); verified worksheet gate, correct and incorrect calculation feedback, case completion and review markup. Browser and mobile visual QA not performed.
- Latest code commit before checkpoint: 09f93d142db64b938cf77940c8f14a3a12dbc7c7. Base used: 869fa889b304fc813961c35533c6dd1696a3a8da. Check actual GitHub state before next batch.

## Next actions
1. Upgrade Case 02 rounds 4–8: coherent borrowing/interest/coverage and liquidity scenarios, segment demand update, equipment delay incremental cost-benefit, disclosure memo and final capital-allocation assessment.
2. Replace static STRONG/WEAK ratings with state- and assumption-dependent evaluation where justified, and make outcomes consistent with calculations. Keep options credible and avoid answer-order patterns.
3. Test alternative branches, save/resume and actual desktop/mobile rendering. Then apply the approach to remaining cases in batches, without changing curriculum/navigation.
4. Verify deployment independently from merge.
