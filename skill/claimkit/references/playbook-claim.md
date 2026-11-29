# Playbook: claim pack

Builds the evidence for one incident: warranty service, repair, return, or an insurance claim for accidental damage, fire, flood, theft, or loss.

## Inputs

1. Item or items: brand and model, or a description and nickname. For fire, flood, or theft with several items, accept a list; process at most 10 items per run and offer to continue.
2. Incident: what happened and when it happened or was noticed (approximate dates are accepted).
3. Claim type: warranty, repair, return, insurance damage, insurance fire, insurance flood, insurance theft, or insurance loss.
4. Optional: extra folders, the known location of a policy or warranty, the purchase store or approximate date, and for theft or break-in the cameras to check.

If an item cannot be identified even approximately, ask (`waiting_user`); never search with an empty description.

## Steps

1. **Find by name**: R1 with the brand, model, nickname, and the words receipt, invoice, order, warranty, manual, policy; file types documents and images. Keep the returned home path.
2. **Find by content**: R2 over the home path and named folders, with brand, model, serial (if known), and store as keywords. Run it even when step 1 found files.
3. **Find photos**: R3 with three searches: recognized text containing brand, model, or serial; picture content matching a receipt, order screen, warranty card, or product label for the item; capture dates from seven days before to seven days after the incident date. For fire, flood, or theft, add a fourth search: photos showing the item before the incident (picture content matching the item, any date before the incident).
4. **Camera evidence (theft or break-in only, optional)**: ask whether to check cameras. If yes, R9 from 12 hours before to 12 hours after the incident time (or the whole incident day if the time is unknown). Report events as AI interpretation; never identify people.
5. **Confirm candidates** (`waiting_user`): show four groups (proof of purchase, terms, label, condition or ownership photos), newest first, at most 20 per group, with the count of more. Mark same-name, same-size files as possible duplicates.
6. **Duplicates**: if two or more confirmed documents have the same size, R4 with their paths.
7. **Read photos**: R5 for confirmed receipt and label photos; R6 (condition question) for damage photos. These are separate delegations.
8. **Extract purchases**: R7 once per document group: `invoice`, `receipt`, `purchase_order`, or `auto`.
9. **Read terms**: R8 with question type `condition` on confirmed warranty, manual, or policy documents: coverage period and start, reporting or claim deadlines, required evidence, exclusions relevant to the incident type, and how to contact the warrantor or insurer as printed.
10. **Cross-check**: if two or more confirmed documents mention the item, R8 with question type `comparison` on product name, model, serial, purchase date, merchant, and amount. Then compare model and serial values (including photo text) yourself with the exact-string rule.
11. **Integrity manifest**: R4 with every confirmed evidence path. Keep path, size, and SHA-256 for the report.
12. **Report**: render the claim pack in [report-formats.md](report-formats.md#claim-pack) and show it.
13. **Optional writes** (each needs its own confirmation):
    - W1: save the report (and, if a vault exists, the manifest as a separate Markdown file) to the vault or a folder the user names, with the file name hint `ClaimKit claim {item} {YYYY-MM-DD}`.
    - W3: copy the confirmed evidence into a new folder `ClaimKit claim {item} {YYYY-MM-DD}` inside the folder the user approves.
    - If a vault exists, offer W2 to record the claim and any new evidence links in `assets.md` (see [vault-format.md](vault-format.md)).

## Expected evidence by claim type

| Evidence | Warranty | Repair | Return | Damage | Fire or flood | Theft | Loss |
|---|---|---|---|---|---|---|---|
| Proof of purchase | Required | Recommended | Required | Required | Required | Required | Required |
| Purchase date | Required | Recommended | Required | Required | Required | Required | Required |
| Model and serial | Required | Required | Recommended | Recommended | Recommended | Required | Required |
| Warranty or policy terms | Required | Optional | Optional | Required | Required | Required | Required |
| Condition photos after the incident | Recommended | Recommended | Optional | Required | Required | Not applicable | Not applicable |
| Photo showing ownership before the incident | Optional | Optional | Optional | Recommended | Required | Required | Recommended |
| Product label photo | Recommended | Recommended | Optional | Recommended | Optional | Recommended | Optional |
| Incident date | Required | Optional | Optional | Required | Required | Required | Required |
| Camera events around the incident | Not applicable | Not applicable | Not applicable | Optional | Optional | Recommended | Optional |

When a policy or warranty lists required evidence (step 9), use that list instead and cite it. This table is a generic checklist, not a statement of what any insurer requires.

## Notes

- Several items: run steps 1 to 3 once with all item keywords, then group candidates per item in step 5.
- A report that only lists missing evidence is a valid result.
- Never guess which photos show damage or ownership; the user decides in step 5.
