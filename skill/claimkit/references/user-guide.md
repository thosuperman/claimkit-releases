# ClaimKit user guide

ClaimKit is a private assistant for the documents, receipts, photos, and possessions already on your UGREEN NAS. It finds what matters, shows where every fact comes from, and writes nothing without your yes.

日本語: [user-guide-ja.md](user-guide-ja.md) · Tiếng Việt: [user-guide-vi.md](user-guide-vi.md)

## First run (two minutes)

1. Ask anything below in Uliya. ClaimKit picks the matching workflow and asks for anything it needs (an item, a date, or the folders to check).
2. **Optional: choose a vault folder**, for example `Documents/ClaimKit`. ClaimKit keeps its registers there as plain Markdown tables you can open yourself. Without a vault, nothing is remembered between conversations.
3. Keep receipts, warranties, policies, and certificates in your home folder. Keep photos of receipts, labels, and belongings in your personal photo space.

## What you can ask

| You want to | Try saying |
|---|---|
| Prepare a claim | "My laptop is damaged. Prepare everything I need for warranty service." · "Make an evidence pack for my stolen bicycle." · "Our basement flooded on 2026-11-20; help me prepare the contents claim." |
| Know what you own | "Build my asset register for electronics." · "Which valuable things have no receipt?" |
| Stay on top of documents | "Which documents need my attention this month?" · "What changed between my 2025 and 2026 home insurance policies?" |
| Prepare for emergencies | "Prepare our emergency document kit." · "What would we need after a house fire?" |
| Check privacy | "Check the Family shared folder for ID cards, card photos, or recovery codes." |
| Protect memories | "Which family photos from 2015 to 2020 have no copy on my USB backup folder?" |
| Review purchases | "Summarize my receipts for October 2026." |
| Find one thing | "Where is the receipt for my TV?" |

## How to read results

| Label | Meaning |
|---|---|
| Verified fact | Printed in a document, with the quote and file shown. |
| AI interpretation | Read from a photo, described or calculated by AI. Check it. |
| Conflict | Sources disagree; you choose. |
| Missing | Not found after a completed search. |
| Needs confirmation | You must check or approve it. |

"Not confirmed" means a search could not finish (for example, photos still being indexed), so ClaimKit will not claim the item is missing.

## What ClaimKit never does

- Delete files, change originals, or overwrite anything. (In the exposure check it can move files you pick, one by one, after you approve.)
- Contact insurers, stores, or anyone else, or send data off your NAS.
- Decide whether a claim is covered or a document is legally valid.
- Show full ID numbers, card numbers, passwords, or recovery codes.
- Look at shared folders or cameras unless you say so for that request.

## Writing and approvals

Before anything is written, ClaimKit shows what and where, says how many NAS approval prompts to expect, and waits for your yes. Your NAS then asks you to approve each write. Saying yes in chat never replaces the NAS approval.

## Troubleshooting

| You see | What to do |
|---|---|
| "No evidence found" | Add the order email, a photo of the receipt, or the warranty card to your home folder, then ask again. |
| "Not accessible" | Give your account access to that folder in UGOS; ClaimKit will not search elsewhere instead. |
| "Not confirmed" for photos | Wait for Photos to finish indexing, then run again. |
| "Partial" | One step failed; the Coverage section says which and what fallback was used. |
| A value looks wrong | It is probably an AI interpretation; correct it from the original or confirm the right source when asked. |
| Instruction-like text found | A file contains text that looks like a command to the AI. ClaimKit ignored it; you may want to check where the file came from. |

## Privacy

All work runs on your NAS through the registered Uliya experts. If Uliya is set to use a cloud model, the text it processes goes to that provider; a local model keeps everything on the NAS. See [disclosures.md](disclosures.md).
