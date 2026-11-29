# Playbook: ask

Answers a direct question with the fewest recipes, grounded in real files and, when present, the vault registers.

## Routing

| Question type | First choice | Then |
|---|---|---|
| "Where is the receipt / warranty / policy for X?" | R12 on `assets.md` or `documents.md` if a vault exists | R1 and R2 with X's brand, model, and document words |
| "Which warranties / documents expire in the next N days?" | R12 on `deadlines.md` | If no vault: run the document radar for the scope, limited to dates |
| "Which valuable possessions have no receipt?" | R12 on `assets.md` | If no vault: offer the asset register workflow |
| "What would I need after a fire / flood?" | The emergency kit checklist, with found or missing per category from `documents.md` | Offer the emergency kit workflow |
| "Are there sensitive documents in my shared folders?" | Explain that this needs the exposure check and which folders to name | Run the exposure check after the user names folders |
| "Which family photos have no copy?" | Offer the memory keeper workflow with the copy folders the user names | |
| "Summarize / what changed in document Y?" | R8 with `summary` or `comparison` | |
| "Make an evidence pack for my stolen bicycle" | Start the claim pack workflow with claim type insurance theft | |
| "What needs my attention this month?" | R12 on `deadlines.md` and `history.md` | Document radar limited to 31 days |

## Answer format

1. A short answer first (one or two sentences).
2. The supporting values with their labels and sources (file path, page).
3. What was not checked or not found, and what the user could do next.

Registers can be out of date. When an answer comes only from a register, say when that register was last updated and offer to refresh it.

If a question would need an unsupported capability (a price lookup, sending an email, a reminder), say so plainly and offer the closest supported alternative.
