# Playbook: purchase history

Summarizes receipts and invoices for a period, links purchases to the asset register, and finds duplicates and gaps. It is for personal administration, not accounting or tax advice.

## Inputs

1. Period (for example "2026", "last 3 months", "October 2026").
2. Scope: home folder plus named folders, and optionally receipt photos in the personal photo space.
3. Optional: merchants or categories of interest.

## Steps

1. **Find**: R1 with receipt, invoice, order, bill, statement and merchant names; R2 with "total", "invoice", "receipt", "order number" and the period's month names or dates; R3 with recognized text "total" or "receipt" and capture dates inside the period.
2. **Confirm** (`waiting_user`) if more than 40 candidates: let the user exclude folders, merchants, or file types.
3. **Extract**: R7 with schema `receipt` or `invoice` per group; R5 for receipt photos. Keep only documents dated inside the period.
4. **Duplicates**: R4 on paths with equal sizes. Different files with the same merchant, number, date, and total are "likely duplicate" (Needs confirmation); never drop one silently.
5. **Summarize**: per month and per currency, the number of documents and the sum of printed totals. Sums are AI interpretation (computed). Documents without a readable total are counted separately ("3 receipts without a readable total"), never as zero. Never convert currencies.
6. **Link to assets**: if a vault exists, R12 on `assets.md`; mark purchases that match a registered item by model or serial, and list purchases of durable goods (as printed on the receipt) that are not in the register yet.
7. **Report**: render purchase history in [report-formats.md](report-formats.md#purchase-history).
8. **Optional writes**: W1 to save the report, and W1 to save a CSV version (`ClaimKit purchases {period}.csv`) with columns date, merchant, document number, description, total, currency, source path. Offer W2 to add new items to `assets.md`.

## Limits

- Categories are only those printed or given by the user; ClaimKit does not infer spending categories.
- Card numbers appear only as the last four digits.
