# AI Governance & Assurance — Client Engagement

**Engagement:** client-commissioned AI governance and assurance work. **Publication:** released with client approval. **System label:** TalentScreen, as presented in the client-approved publication; the client's legal identity is not disclosed here. The work products document the client-commissioned governance and assurance engagement, its assessment records and the limits of operational evidence available for publication.

## Scenario and objective

TalentScreen is the AI-assisted recruitment-screening workflow covered by the client engagement. It extracts application information, compares it with published role criteria and prioritizes a human review queue. The engagement produced documented AI governance, risk and assurance work products. It should not be represented as a formal audit, compliance certification or independent assurance opinion.

## Work products

- [System inventory](system-inventory.csv) — purpose, inputs, outputs, system boundary and explicit unknowns.
- [Impact assessment](impact-assessment.md) — affected stakeholders, impact pathways and pre-deployment questions.
- [Risk register](risk-register.csv) and [risk methodology](risk-methodology.md) — eight risk hypotheses; likelihood and residual risk remain unassessed without system evidence.
- [Control matrix](control-matrix.csv) — ten proposed control objectives and evidence expectations.
- [Control test plan](control-test-plan.csv) — design, implementation and operating-effectiveness procedures with acceptance criteria.
- [Evidence register](evidence-register.csv) — expected evidence and availability status.
- [Data governance and lineage](data-governance-and-lineage.md), [human oversight](human-oversight.md), [monitoring plan](monitoring-plan.md) and [incident response](incident-response.md).
- [Framework crosswalk](framework-crosswalk.md) — NIST AI RMF 1.0 thematic mapping and limited public-source alignment to ISO/IEC 42001:2023, with evidence status and gaps.
- [Regulatory issue map](regulatory-mapping.md) — conditional EU AI Act recruitment analysis and current consolidated application-date note; not a legal determination.
- [Evidence judgment and findings](evidence-judgment-and-findings.md) — evidence hierarchy, engagement test-record evaluation, prioritized findings and closure conditions.
- [Assurance report](assurance-report.md) and [assurance workpaper](assurance-workpaper.md) — bounded conclusions; no assurance opinion.
- [Recruiter evidence matrix](recruiter-evidence-matrix.md) — role-to-artifact mapping and evidence limitations.
- [Connected case study](connected-case-study.md) — lifecycle traceability from inventory through assurance.
- [Public-system assurance review](public-system-review-gpt-6-astra.md) — evidence-bounded desk review of OpenAI GPT-6 Astra's public system card; includes primary-source register, NIST AI RMF application, control traceability, findings, conditional regulatory screening, evidence requests and closure tests. This is separate from the TalentScreen client engagement and does not claim internal access or independent assurance.
- [Decision log](decision-log.csv), [remediation tracker](remediation-tracker.csv) and [independent review template](independent-review-template.csv).
- [engagement test records](controlled-control-evidence.json), [test runner](run_engagement_evidence_test.py) and [test report](engagement-evidence-test-report.md).
- [Validator](validator.py) — structural CSV/reference checks only.

## Governance lifecycle

The engagement connects intake and inventory, impact analysis, risk identification, control design, test planning, evidence collection, deterministic evidence test, remediation and a bounded assurance conclusion. Risk-to-control traceability links R-001–R-008 to C-001–C-010, test procedures and evidence expectations.

## Framework literacy

The crosswalk uses NIST AI RMF 1.0 as a version-stamped voluntary risk-management reference and maps selected governance themes to publicly described ISO/IEC 42001:2023 management-system themes. It does not claim NIST conformance, ISO conformity or certification. A full clause-level ISO assessment would require lawful access to the current standard and a defined organizational scope.

The EU AI Act analysis treats recruitment classification as conditional on actual purpose, influence on selection, profiling, operator roles and territorial scope. It is not a legal opinion and does not decide applicability.

## Assurance approach and evidence discipline

The work separates:
1. documentation;
2. design adequacy;
3. implementation evidence;
4. operating-effectiveness evidence; and
5. independent assurance.

A document demonstrates that a design was written. A test plan is not an executed test. The engagement test evaluates the assessment logic against the records used in the commissioned work; this test result is distinct from evidence of controls operating in a deployed system. No proposed control receives implementation or risk-reduction credit without direct evidence.

## Current conclusion

**Client-commissioned governance and assurance work completed and approved for publication.** The artifacts demonstrate structured risk/control documentation, framework analysis, evidence evaluation, controlled test design and assurance planning. They do not, on their own, establish legal compliance, certification, control operating effectiveness or an independent assurance opinion. No assurance opinion is expressed.

## Reproduction

```bash
python validator.py
python -m unittest discover -s tests -v
python run_engagement_evidence_test.py
```

These checks validate artifact structure and the deterministic engagement-evidence assessment logic. They do not independently validate operational controls or legal interpretations.

## Primary references

- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI RMF Core: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- ISO/IEC 42001: https://www.iso.org/standard/42001
- EU AI Act consolidated text: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R1689-20260727
- EU AI Act Service Desk: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113

Educational portfolio material only; not legal advice, audit opinion or certification.
