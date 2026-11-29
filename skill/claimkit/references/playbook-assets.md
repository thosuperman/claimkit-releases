# Playbook: asset register

Builds or updates a list of possessions with the evidence that proves ownership: receipts, serial numbers, photos of the item, and warranty terms.

## Inputs

1. Scope: home folder by default, plus named folders. Optionally a category ("electronics", "tools"), a room, or a purchase period, to keep a run small.
2. Optional: room and owner names the user wants to use. ClaimKit never infers a room or owner.
3. Vault folder, if the user wants the register kept (recommended for this workflow).

## Steps

1. **Existing register**: if a vault exists, R12 on `assets.md`.
2. **Purchase documents**: R1 with receipt, invoice, order, warranty, manual, and any brand or category words the user gave; then R2 with "serial number", "model", "warranty", "order confirmation" as keywords. Limit to the purchase period if one was given.
3. **Photos of possessions**: R3 with picture-content searches for the categories asked (for example laptop, television, camera, bicycle, appliance) and a recognized-text search for "S/N", "serial", "model". Photos are candidates only.
4. **Confirm** (`waiting_user`): show the candidate documents and photos grouped by apparent item; the user removes wrong matches and may add rooms and owners.
5. **Read**: R7 (schema `auto`, or `invoice`/`receipt` per group) on confirmed purchase documents; R5 on label or receipt photos; R6 with the object question on confirmed item photos, to suggest item names.
6. **Link**: match purchases to items by model or serial (exact-string rule), then by product name and date. Each link is labelled: Verified fact when model or serial match a document; AI interpretation when the match rests on a photo description or a name only.
7. **Duplicates**: R4 on confirmed document paths with equal sizes; same invoice number in two files is a related copy, and any differing field is a Conflict.
8. **Warranty status**: R8 (`period`) on confirmed warranty or manual documents; compute the end date when a start date and period are printed (AI interpretation, Needs confirmation).
9. **Report**: render the asset register in [report-formats.md](report-formats.md#asset-register), with the evidence status (`n/4`) and what is missing for each item, and the items whose warranty ends within 60 days.
10. **Optional writes**: create `assets.md` (W1) or show the changes and update it (W2); add warranty end dates to `deadlines.md`; append a line to `history.md`.

## Answers this workflow supports

- "Which of my valuable things have no receipt?" (items with no proof of purchase)
- "List everything in the living room with its serial number" (only rooms the user assigned)
- "Which warranties end in the next two months?"

## Limits

- Photos can suggest that an item exists; they are never proof of purchase.
- ClaimKit does not estimate values. Amounts are only those printed on documents.
- History: a superseded or replaced item stays in the register, marked superseded, with the date and reason the user gives.
