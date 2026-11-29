# Playbook: document radar

Finds and classifies important documents in the folders the user authorizes, lists dates that need attention, and shows duplicates and differences between versions.

## Inputs

1. Scope: home folder by default, plus named folders. Large folders: process at most 60 documents per run (the R2 limit) and offer to continue with the next folder.
2. Look-ahead window for deadlines: default 60 days.
3. Optional: document types of interest (insurance, contracts, warranties, identity, tax, property, vehicle, medical, education, utilities).

## Steps

1. **Overview**: R10 on the scope to see folder sizes and where documents live.
2. **Candidates**: R1 with type keywords (policy, contract, agreement, certificate, warranty, invoice, receipt, statement, passport, licence, deed, lease, registration) and document file types; R2 with "expires", "valid until", "renewal", "term", "due date", "expiry" as keywords.
3. **Confirm** (`waiting_user`) when more than 30 candidates were found: let the user exclude folders or types before reading in detail.
4. **Classify and extract**: R7 with schema `auto` on the candidates (in groups of at most 20). Use the printed document type when present; otherwise classify by content and label the class AI interpretation.
5. **Dates**: R8 with question type `period` on documents that have validity, renewal, notice, or reporting terms. Keep printed dates as Verified facts; computed dates (for example "12 months from purchase") as AI interpretation, Needs confirmation.
6. **Duplicates**: R4 with folder paths for exact duplicates; documents with the same document number but different checksums are versions.
7. **Versions** (only when the user asks, or when versions were found): R8 with question type `comparison` on the two or three versions; report what changed with quotes.
8. **Related documents**: group documents that share a document number, policy number, model, serial, or counterparty name (exact-string rule for numbers).
9. **Report**: render the document radar in [report-formats.md](report-formats.md#document-radar): attention list (dates inside the window, soonest first), classified inventory by type, duplicates, versions, and related groups.
10. **Optional writes**: create or update `documents.md` and `deadlines.md` in the vault (W1 or W2); save the report (W1).

## Answers this workflow supports

- "Which documents need my attention this month?"
- "Where is the latest version of my lease, and what changed?"
- "Summarize my home insurance policy" (R8 `summary`, with quotes)
- "Find everything related to policy HX-1234" (masked in the answer)

## Limits

- Summaries quote the documents; they are not legal advice.
- No reminders are scheduled. The user can ask again or open `deadlines.md`.
