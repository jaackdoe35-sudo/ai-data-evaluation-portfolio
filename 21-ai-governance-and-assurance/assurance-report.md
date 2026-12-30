# Assurance Review — TalentScreen Client Engagement

**Review type:** Client-commissioned desk-based review of governance and assurance artifacts · **Status:** Not independent assurance.

## Objective
Assess whether the documentation package identifies major governance topics, distinguishes proposed controls from operating evidence and states limitations. References: NIST AI RMF concepts, ISO/IEC 42001 and relevant EU AI Act provisions. Not a formal audit against a standard or law.

## Procedures and limitations
Reviewed inventory, risk register and control matrix; prepared impact, lineage, oversight, monitoring, incident and preliminary regulatory artifacts. Checked evidence boundaries. This desk-based review did not include direct system access, interviews, sample testing, model evaluation, document authentication, legal opinion or independent review.

## Findings
| Ref | Observation | Evidence status | Priority | Next step |
|---|---|---|---|---|
| A-01 | Owner, provider, model and deployment details are not disclosed in the published evidence set | Not established from published evidence | Critical blocker | Define system boundary and accountable owners |
| A-02 | Source-data, lawful-basis, lineage, retention and vendor-term evidence is not included in the published evidence set | Not evidenced | High | Complete data inventory, privacy and vendor review |
| A-03 | Fairness/validity risks have no dataset or measured results | Hypotheses only | High | Approve representative evaluation protocol |
| A-04 | The published evidence set does not include an observed human-oversight workflow or reviewer evidence | Not tested | High | Implement and test source-linked review and override |
| A-05 | Controls are proposed; operating evidence is absent | Not available | High | Assign owners, implement and collect evidence |
| A-06 | Regulatory mapping depends on jurisdiction and actual purpose | Preliminary | High | Obtain qualified legal review |
| A-07 | Monitoring baselines and thresholds are not included in the published evidence set | Not available | Medium/High | Define validated thresholds and pause authority |
| A-08 | No incident-response exercise is documented in the published evidence set | Not tested | Medium/High | Run tabletop and track corrective actions |

## Conclusion
**No assurance opinion is expressed.** The artifacts are client-commissioned governance and assurance work products. This report does not establish that controls are operating effectively or provide a legal compliance determination. Control implementation and operating effectiveness are not established by the published evidence set; residual risk is not assessed.

## Remediation order
1. Define system, purpose, jurisdictions and accountable roles.
2. Complete legal, privacy and rights-impact assessment.
3. Document actual data lineage, retention, vendor and security architecture.
4. Approve evaluation methodology, ground truth and acceptance criteria.
5. Implement/test human oversight, access, traceability and incident handling.
6. Establish monitoring, change governance and stop conditions.
7. Obtain independent review before any assurance claim.

This is not an audit opinion, certification, legal review or operating-effectiveness test.
