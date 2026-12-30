# Evidence Judgment and Assurance Findings — TalentScreen

**Case:** GOV-001 TalentScreen client engagement  
**Assessment date:** 9 November 2026  
**Assessment type:** client-commissioned, desk-based governance and assurance assessment with an engagement evidence test  
**Status:** no independent assurance opinion; no direct operational testing of the deployed system is represented in this workpaper.

## 1. Scope and evidence reviewed

The review considered the system inventory, impact assessment, risk register and methodology, control matrix, control test plan, evidence register, engagement test records and test runner/report, connected case study, regulatory map, monitoring and incident-response design artifacts.

The public evidence set for this workpaper did not include a deployed model, applicant-level records, production operating logs or an independent reviewer. The assessment records and test execution form part of the client-commissioned work. Their results must not be represented as observations from a live production system.

## 2. Assurance questions and evidence levels

The assessment distinguishes five separate questions:

| Evidence level | Question | What can support it | Current TalentScreen position |
|---|---|---|---|
| 1. Documentation | Is a policy, process, control or test described? | Authored document, register, procedure or design | Demonstrated for selected governance topics |
| 2. Design adequacy | Would the proposed design address the stated risk if implemented? | Traceable risk-control rationale, criteria, walkthrough and challenge | Partially reasoned in the artifacts; not independently validated |
| 3. Implementation | Does the control exist in the actual system and organization? | Approved configuration, contract, workflow, access record, named owner, direct observation | Not evidenced in the published client evidence set |
| 4. Operating effectiveness | Did the control operate consistently over a defined period and population? | Complete population, sampling rationale, source records, reperformance, exceptions and period | Not tested; an operating population was not included in the published evidence set |
| 5. Independent assurance | Has a suitably independent reviewer assessed sufficient reliable evidence? | Independent workpapers, reviewer identity/competence, review trail and conclusion | Not performed; blank review template only |

A test plan is not a test result. A engagement test is not, by itself, an implementation or operating-effectiveness test. A client-engagement document can evidence that documentation was produced, but not that an organization approved or followed it.

## 3. Client-engagement evidence test — separate from operating-effectiveness assurance

The test runner evaluates the engagement's JSON assessment records against ten control predicates defined for the commissioned work. The test records include the expected outcomes used to check the assessment logic.

| Control | Engagement test result | What the engagement test demonstrates | What it does not demonstrate |
|---|---|---|---|
| C-001 Accountability | Fail | The evaluator flags an unapproved inventory and missing accountable owner in the engagement test records | The published evidence set does not include an approved live inventory or verified owner record |
| C-002 Impact assessment | Partial | The evaluator detects a missing applicant challenge/correction route | No operational applicant process observation is included in the published evidence set |
| C-003 Data governance | Pass | The supplied engagement test records satisfy the limited data-governance predicate | No live data-flow, lineage or retention-configuration evidence is included in the published evidence set |
| C-004 Risk management | Fail | The evaluator detects incomplete risk ownership and treatment approval in the engagement test records | No verified risk-owner or approval record is included in the published evidence set |
| C-005 Human oversight | Fail | The engagement test records a reviewer missing one of four material errors in the engagement test records | No live recruiter workflow or deployed interface test is included in the published evidence set |
| C-006 Accuracy/robustness | Fail | The engagement test's 91% aggregate accuracy, absent pre-registered thresholds and subgroup results, fails the exercise predicate | The 91% value is a value recorded for the engagement test; it is not a model result or benchmark |
| C-007 Transparency/documentation | Pass | The engagement test records satisfy the limited documentation predicate | Approved notice and user-facing behavior evidence is not included in the published evidence set |
| C-008 Logging/traceability | Partial | Four of twenty engagement test log records omit model version | No production-log or retention-control evidence is included in the published evidence set |
| C-009 Security/incident response | Partial | The engagement test records 5/5 controlled access-test attempts blocked but no incident tabletop | The engagement test does not establish that a live access test or production security control was executed |
| C-010 Monitoring/change | Partial | The engagement test records an alert but no pause decision or revalidation | Live telemetry, incident and change-process evidence is not included in the published evidence set |

**Engagement test totals:** 2 Pass, 4 Partial, 4 Fail. These are classifications produced by the client-engagement assessment. The script's reproducibility shows that the evaluator applies its programmed predicates consistently to the assessment records; it does not independently validate the underlying operational environment or the adequacy of the predicates.

## 4. Evidence-quality assessment

Each evidence item should be judged against the following dimensions:

- **Relevance:** directly supports the control assertion or risk decision.
- **Attribution:** source, creator, owner and creation context are identifiable.
- **Completeness:** full record and relevant exceptions are available.
- **Currency:** applies to the correct system version, period and use context.
- **Integrity:** protected against unauthorized alteration; provenance can be checked.
- **Independence:** corroborated or generated independently where the assertion requires it.
- **Population and sampling:** population is defined, sample selection is justified and results can be reperformed.
- **Traceability:** evidence links to the risk, control, test step, finding and closure condition.

The engagement artifacts are attributable to their preparer; they are not independent assurance evidence. The engagement test records have documented test provenance and are not production records. No evidence item supports an assertion that a TalentScreen control is implemented or operating effectively.

## 5. Findings and priorities

Priority labels below are practical workpaper priorities, not formal audit ratings or measured residual-risk scores.

| ID | Category | Evidence-based conclusion | Evidence pointer | Priority | Closure evidence |
|---|---|---|---|---|---|
| F-01 | Scope and accountability | Actual system boundary, provider, model, jurisdiction and accountable owner are unknown by design | system-inventory.csv; evidence-register.csv | Critical blocker | Approved inventory, intended-use statement, provider/model details, jurisdiction and named owner |
| F-02 | Regulatory applicability | The EU AI Act issue map is conditional; territorial scope, provider/deployer roles and material influence are not established | regulatory-mapping.md; system-inventory.csv | High | Fact-specific legal applicability/classification determination and dated obligations register |
| F-03 | Risk assessment | Eight risk hypotheses are documented, but likelihood, impact magnitude and residual risk are not rated | risk-register.csv; risk-methodology.md | High | System-specific evidence, approved risk criteria, scoring rationale and risk-owner decisions |
| F-04 | Control design | Ten proposed control objectives and test specifications exist; design adequacy has not been independently challenged against an actual workflow | control-matrix.csv; control-test-plan.csv | High | Documented design walkthrough, workflow trace and independent challenge |
| F-05 | Implementation | The published evidence set does not demonstrate implementation; control statuses remain proposed or unavailable | evidence-register.csv | High | Actual configurations, approvals, contracts, access records and direct observation |
| F-06 | Operating effectiveness | A defined operating population, period, sample or reperformance evidence is not included in the published workpapers | control-test-plan.csv; evidence-register.csv | High | Defined period/population, sampling rationale, source records, reperformance and exception analysis |
| F-07 | Fairness and validity | TalentScreen model/version, dataset, ground truth, subgroup-result and measured-outcome evidence is not included in the published material | impact-assessment.md; TP-006 | High | Representative and lawful evaluation design, subgroup analysis, uncertainty, adjudication and documented limitations |
| F-08 | Human oversight | Oversight is a design proposal; an observed recruiter workflow, training, override or escalation evidence is not included in the published material | human-oversight.md; TP-005 | High | Observed workflow, competence/training records, engagement test error checks and sampled override/escalation records |
| F-09 | Monitoring and incident response | Plans exist but telemetry, incident-tabletop, pause-decision and recovery evidence is not included in the published material | monitoring-plan.md; incident-response.md | Moderate/High | Approved metrics and thresholds, actual monitoring records, tabletop results, decision authority and closure |
| F-10 | Independent review | No independent review has been completed; the template is blank | independent-review-template.csv | Moderate | Separate reviewer completes the template, records evidence pointers, disagreements and adjudication |

## 6. Bounded conclusion

**Conclusion: client-commissioned governance and assurance work, including an engagement evidence test, has been completed. This workpaper does not express an independent assurance opinion or establish operating effectiveness.**

The client engagement demonstrates the ability to organize an AI use case, identify plausible risk pathways, formulate proposed controls, design tests, classify the engagement's assessment records, document gaps and specify closure evidence. It does not establish that a control is implemented or effective, that the system is fair or lawful, that regulatory obligations are met, or that residual risk is acceptable. No assurance opinion is expressed.

## 7. Smallest evidence requests for a real assessment

1. **Scope pack:** approved purpose, system boundary, model/provider/version, deployment geography, data categories and accountable owner.
2. **Decision-process pack:** actual workflow, recruiter authority, affected-person notice, correction/appeal route and human-oversight records.
3. **Data and model pack:** data lineage, retention/deletion settings, representative evaluation protocol, raw outputs, subgroup results and limitations.
4. **Control pack:** approved control design, configuration evidence, named owners and relevant supplier/contract records.
5. **Operating pack:** defined population/period, samples, logs, incidents, monitoring results, overrides, exceptions and revalidation.
6. **Legal and independent review:** qualified jurisdiction-specific legal analysis and a genuinely separate reviewer where required.

## 8. Closure discipline

A finding closes only when the specified evidence is received, its provenance and completeness are checked, the relevant test is performed, exceptions are resolved or formally accepted by an authorized owner, and the closure decision is recorded. A planned action, policy draft or successful engagement test is not closure evidence.
