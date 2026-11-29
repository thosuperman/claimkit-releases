# Playbook: emergency kit

Helps a household find the documents it would need after a fire, flood, evacuation, or other emergency, see what is missing, and keep an offline copy in a place the user chooses.

## Inputs

1. Household scope: the folders to search (home folder by default, plus named folders).
2. Which categories apply; offer the checklist below and let the user drop categories.
3. Emergency contacts and other critical information **only as the user types them**. ClaimKit never searches for contacts or medical details on its own.
4. Optional destination for an offline copy: a folder the user chooses, ideally one they will also copy to an external drive or another device.

## Checklist (generic; the user adapts it)

| Category | Typical documents |
|---|---|
| Identity | Passports, residence cards, driving licences, birth and marriage certificates |
| Insurance | Home, contents, vehicle, health, life, travel policies and policy schedules |
| Property | Deed or lease, mortgage statement, rental agreement |
| Assets | Receipts and photos for valuable items (from the asset register if one exists) |
| Finance | Bank and card contact pages, pension, tax returns |
| Health | Medication lists, vaccination records, medical summaries the user chooses to include |
| Vehicles | Registration and inspection certificates |
| Household | Utility accounts, school and childcare records, pet records |
| Contacts | Emergency contacts typed by the user |

## Steps

1. **Existing registers**: if a vault exists, R12 on `documents.md` and `assets.md`.
2. **Find**: R1 and R2 with keywords for each selected category (for example passport, residence card, policy, schedule, deed, lease, registration, certificate); R3 with recognized text and picture content for photographed identity cards, certificates, and insurance cards, in the personal photo space only.
3. **Confirm** (`waiting_user`): the user marks which found files belong in the kit and which categories are not relevant.
4. **Read key facts**: R7 (`auto`) or R5 on confirmed files, only for document type, issuer, holder name, number (last four), and expiry or renewal date.
5. **Report**: render the emergency kit in [report-formats.md](report-formats.md#emergency-kit): a found or missing status per category, expiring documents, and where each original is.
6. **Optional offline copy**: W3 to copy the confirmed files into `ClaimKit emergency kit {YYYY-MM-DD}` inside the chosen folder, then W1 to save the kit index (the report, including user-typed contacts) in the same folder. Remind the user that a copy on the same NAS does not protect against losing the NAS; suggest copying the folder to an external drive or another location they control.
7. **Optional vault update**: record the kit run in `history.md` and any new documents in `documents.md`.

## Limits

- The kit contains copies of very sensitive documents. ClaimKit says so before W3 and recommends a folder that only the user can open.
- ClaimKit cannot check whether a backup exists elsewhere; it never says a document is safe.
