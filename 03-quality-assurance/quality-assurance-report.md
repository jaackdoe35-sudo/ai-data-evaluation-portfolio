# Annotation Quality Assurance Report

**Work type:** client-commissioned QA review of the Project 02 annotation deliverable.

**Dataset reviewed:** `02-data-annotation/annotated-dataset.csv`  
**Rows expected:** 50 engagement-prepared customer-style messages

## Structural checks

- Data rows: **50**
- Unique IDs: **50**
- Required fields populated: **50/50 rows**
- Intent labels used: **8**
- Sentiment labels used: **4**
- Duplicate message IDs: **0**

## Label distribution

### Intent
- `account_access`: 6
- `billing`: 9
- `cancellation`: 5
- `feedback`: 8
- `other`: 2
- `product_information`: 6
- `shipping`: 7
- `technical_support`: 7

### Sentiment
- `mixed`: 3
- `negative`: 20
- `neutral`: 21
- `positive`: 6

## Manual consistency review

The dataset was reviewed against the definitions in `annotation-guidelines.md`. During semantic review, A016 (changing the email address linked to a profile) was reclassified from `account_access` to `other`: it is a profile update, not a login or authentication issue, and the taxonomy has no dedicated profile-update label. The following boundary decisions were applied:

- Price, invoice, payment, and charge questions use `billing`.
- Login, password, and verification-code problems use `account_access`.
- Malfunction and error reports use `technical_support`.
- Delivery tracking and arrival questions use `shipping`.
- Clear praise plus criticism uses `mixed` sentiment.
- The row with an unspecified “message” and the profile-email change request are labeled `other`: the latter is a profile-update task, but this introductory taxonomy has no dedicated profile-update label.

## Limitations

This is a single-annotator QA review of the engagement-prepared dataset. The messages are customer-style examples, not real customer records. The structural counts can be checked mechanically, but the labels have not been independently adjudicated. No inter-annotator agreement score is claimed. A production workflow should add a second annotator, blinded review, adjudication of disagreements, and periodic guideline updates.

## QA outcome

The dataset contains 50 unique, fully populated rows with labels drawn from the documented schema. This establishes structural completeness, not proof that every subjective label is objectively correct.
