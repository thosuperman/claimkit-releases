# Vault format

The vault is an optional folder the user chooses, for example `home/Documents/ClaimKit`. It lets ClaimKit remember results between conversations without any database or service: everything is plain Markdown the user can open, edit, back up, or delete.

ClaimKit never creates the vault on its own. When a workflow would benefit from it, ClaimKit offers it once, names the folder, and creates files only with W1 after the user confirms. Later updates use W2 and always show what changes first.

## Files

| File | Written by | Purpose |
|---|---|---|
| `assets.md` | Asset register, claim pack | Possessions and their evidence |
| `documents.md` | Document radar, emergency kit | Important documents and their key dates |
| `deadlines.md` | Document radar, asset register | Dates that need attention, newest calculation first |
| `history.md` | All workflows | One line per completed run, with the run result and report path |
| `reports/` | All workflows | Saved reports, one file per run (W1 file name hints include the date) |

## Table layouts

Each register is a Markdown heading plus one table. Keep column order; leave a cell empty when unknown and never write a guess.

`assets.md`

| ID | Item | Brand | Model | Serial (last 4) | Room | Category | Owner | Purchase date | Merchant | Amount | Receipt | Photo | Warranty end | Evidence status | Sources | Updated |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|

- ID: `A` plus a running number (`A001`), never reused.
- Serial: last four characters only; the full value stays in the source file.
- Room, Category, Owner: only what the user states.
- Receipt, Photo: `yes` with a path in Sources, or empty.
- Warranty end: computed dates carry `(AI)`.
- Evidence status: the count of the four ownership checks present: proof of purchase, model or serial, photo of the item, warranty or policy terms. Write it as `3/4` and list what is missing in the report, not as a score.

`documents.md`

| ID | Title | Type | Issuer | Number (last 4) | Issued | Expires or renews | Location | Duplicate of | Sources | Updated |
|---|---|---|---|---|---|---|---|---|---|---|

`deadlines.md`

| Date | What | Kind | Source | Basis | Status |
|---|---|---|---|---|---|

- Kind: warranty end, policy renewal, contract end, document expiry, return window, claim reporting deadline.
- Basis: `printed` (a date in the document) or `computed (AI)` with the rule used.
- Status: open, done (user said so), or superseded.

`history.md`

| Date | Workflow | Subject | Run result | Report |
|---|---|---|---|---|

## Rules

- Read a register with R12 before updating it; never update from memory.
- Merge, do not duplicate: match rows by serial (exact-string rule), then by document number, then by the same source path. If two rows may describe the same thing, ask the user.
- Never delete a row; mark superseded rows instead.
- Mask sensitive values exactly as in the evidence rules.
- If a register cannot be read or parsed, stop updating it and tell the user; offer to save the new rows as a new file instead.
