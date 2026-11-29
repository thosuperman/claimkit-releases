# Report formats

Reports are Markdown, rendered in the conversation and saved only with W1. Every row that states a value carries one label. File references are real paths returned by an expert, with the page when known. Curly-brace fields are filled at run time with real values only; when a value is not available write "Missing" or "not confirmed", never the brace text. Translate headings with [localization.md](localization.md).

Every report starts with:

```text
# ClaimKit {workflow}: {subject}
Prepared {YYYY-MM-DD}. Run result: {Complete | Partial | Stopped}. Language: {en | ja | vi}.
This report organizes evidence found on your NAS. It is not a coverage, eligibility, or legal assessment.
```

and ends with:

```text
## Coverage
- Searched: {folders and photo scope}. Not accessible: {folders or none}.
- Searches with no results: {list}. Searches not confirmed: {list with reasons}.
- Files that could not be read: {path and reason}.
- Fallbacks used: {list or none}. Instruction-like text found: {paths or none}.

## Actions
- Written: {verified path and size | nothing}
- Failed or not written: {item and reason | none}
```

## Claim pack

```text
## 1. Summary
- Item: {value} [{label}] from {source}
- Incident: {what happened}, {YYYY-MM-DD} [stated by you]
- Purchase: {date}, {merchant}, {amount currency} [{label}] from {source}
- Terms stated: {quoted term} [Verified fact] from {source, page}
- Computed dates: {end of warranty or reporting deadline} [AI interpretation, Needs confirmation]
- Evidence status: {n} found, {n} conflicts, {n} missing

## 2. Evidence checklist
| Evidence | Status | Label | Source |
|---|---|---|---|

## 3. Extracted facts
| Field | Value | Label | Quoted source text | File, page | Date source |
|---|---|---|---|---|---|
Date source is one of: printed in document, photo capture time, file time, stated by you.

## 4. Terms
| Term | Quote | File, page |
|---|---|---|

## 5. Condition and ownership evidence
| Photo | Captured | Before or after incident | Description (AI interpretation) |
|---|---|---|---|

## 6. Camera events (theft or break-in only)
| Time | Camera | Event type | Reference |
|---|---|---|---|

## 7. Conflicts and duplicates

## 8. Missing evidence and next actions

## 9. Integrity manifest
| File | Size | SHA-256 |
|---|---|---|
```

A **share version** may be produced on request for an insurer, retailer, or repair shop. It keeps the same sections but:
- includes only the evidence the user confirmed for sharing;
- replaces internal folder paths with file names;
- removes personal notes and the Coverage details;
- keeps the integrity manifest.

## Asset register

```text
## Summary
- Items: {n}. Items with all four checks: {n}. Items missing proof of purchase: {n}. Warranties ending within 60 days: {n}.

## Items
| ID | Item | Brand and model | Serial (last 4) | Room | Evidence status | Missing | Warranty end | Sources |
|---|---|---|---|---|---|---|---|---|

## Purchases not linked to an item
## Possible duplicates
## Next actions
```

## Document radar

```text
## Needs attention (next {n} days)
| Date | Document | What | Basis | Source |
|---|---|---|---|---|

## Documents by type
| Type | Title | Issuer | Number (last 4) | Issued | Expires or renews | Location | Label |
|---|---|---|---|---|---|---|---|

## Duplicates
## Versions and changes
| Document | Version A | Version B | What changed (quoted) |
|---|---|---|---|

## Related documents
```

## Emergency kit

```text
## Status by category
| Category | Status | Documents found | Expires | Location |
|---|---|---|---|---|

## Missing documents and how to get them
## Emergency contacts (as you provided them)
## Where the offline copy is
```

The kit index never contains full identity numbers. Contacts appear exactly as the user typed them.

## Exposure check

```text
## Summary
- Locations checked: {n}. Confirmed findings: {n} ({n} in shared locations). Possible findings: {n}.

## Findings
| Priority | File | Folder | Location type | Category | Field types present | Confidence |
|---|---|---|---|---|---|---|

## Recommendations
```

Priority is High for account recovery and payment cards in shared locations, Medium for identity and finance in shared locations, and Low for personal locations. No values are ever shown.

## Memory keeper

```text
## Overview
| Period | Files found | Size | Copy found | No copy found |
|---|---|---|---|---|

## Priorities to copy
| Priority | Folder or event | Files | Size | Why |
|---|---|---|---|---|

## Where copies were found
## Limits
```

## Purchase history

```text
## Totals by month
| Month | Currency | Documents | Sum of printed totals (AI interpretation) | Documents without a total |
|---|---|---|---|---|

## Documents
| Date | Merchant | Number | Description | Total | Currency | Label | Source |
|---|---|---|---|---|---|---|---|

## Likely duplicates
## Purchases not yet in the asset register
```

## Run history line (vault)

```text
| {YYYY-MM-DD} | {workflow} | {subject} | {run result} | {report path or "not saved"} |
```
