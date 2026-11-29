# Capability mapping

**Source.** `data/capability-catalog.json` (catalog version 2.2.0) from Uliya Skill Kit 0.7.7.

**What the catalog contains.** 6 registered experts, 9 CLIs and 84 Actions. Every Action is recorded with runtime stability "unknown", and its permission and prerequisite fields are also "unknown".

**How ClaimKit treats them.** Each operation below is unverified until it is tested on UGREEN hardware. Each one has a fallback in [error-handling.md](error-handling.md).

The parent Skill only delegates. Each expert selects and runs its own CLI Action; ClaimKit never calls a CLI directly. The Actions listed are the ones each recipe is expected to use.

## Read recipes

| Recipe | Expert | CLI | Actions | Effect | Approval |
|---|---|---|---|---|---|
| R1 Find by name | `file-agent` | `file-workflow` | get-user-dir | read | none |
| R1 Find by name | `file-agent` | `ug-filesystem` | find, stat | read | none |
| R2 Find by content | `document-agent` | `ug-document` | qa (locate_content intent) | read | none |
| R3 Find photos | `photo-agent` | `ug-photo` | search-picture, search-screen | read | none |
| R4 Checksums and duplicates | `file-agent` | `ug-filesystem` | sha256sum | read | none |
| R4 Checksums and duplicates | `file-agent` | `ug-filemgr` | scan-dedupe | read | none |
| R5 Photo text and metadata | `photo-agent` | `ug-photo` | meta, vision-ocr | read | none |
| R6 Describe photos | `photo-agent` | `ug-photo` | vision-vlm | read | none |
| R7 Extract fields | `document-agent` | `ug-document` | extract | read | none |
| R8 Ask the documents | `document-agent` | `ug-document` | qa | read | none |
| R9 Camera events | `security-monitor-agent` | `ug-surveillance` | cameras, event-timeline, event-evidence | read | none |
| R10 Folder overview | `file-agent` | `ug-filesystem` | category, ls, get-dir-size | read | none |
| R11 Photo timeline | `photo-agent` | `ug-photo` | timeline-summary | read | none |
| R12 Read vault file | `file-agent` | `ug-filesystem` | cat | read | none |

## Write recipes

| Recipe | Expert | CLI | Actions | Effect | Approval |
|---|---|---|---|---|---|
| W1 Save new report | `knowledge-agent` | `ug-knowledge` | save-text | state-change | workflow |
| W2 Update register | `file-agent` | `ug-filesystem` | echo | state-change | gateway |
| W3 Folder and copies | `file-agent` | `file-workflow` | batch-transfer (copy) | state-change | workflow |
| W3 Folder and copies | `file-agent` | `ug-filesystem` | mkdir, cpmv (copy) | state-change | gateway |
| W4 Move selected files | `file-agent` | `file-workflow` | batch-move | state-change | workflow |
| W4 Move selected files | `file-agent` | `ug-filesystem` | cpmv (move) | state-change | gateway |

## Fallback operations

| Expert | CLI | Action | Effect | Approval | Used when |
|---|---|---|---|---|---|
| `knowledge-agent` | `ug-knowledge` | process-materials | read | none | A confirmed document cannot be read by `ug-document` |
| `document-agent` | `ug-document` | metadata | read | none | Checking whether a document is scanned or readable before extraction |
| `file-agent` | `ug-filemgr` | mediainfo | read | none | Photo metadata is missing from the photo index |
| `file-agent` | `ug-filesystem` | touch | state-change | gateway | save-text fails (W1 retry, only with the user's yes) |
| `photo-agent` | `ug-photo` | health | read | none | Diagnosing photo search failures |

## Deliberately not used

- **Deleting or restoring files:** `del`, `batch-del`, `restore`, `batch-restore`. ClaimKit never deletes.
- **Changing tags, timestamps or names:** `tag-*` writes, `chtimes`, `rename`.
- **Creating shared folders:** `share-mkdir`.
- **`file-workflow start` and `run`:** writes are explicit, per-recipe operations.
- **Album creation and timeline folders:** these change the photo library.
- **`ug-document translate` and `writing`:** these write draft files. Replies and reports are written by the parent in the user's language.
- **Face, plate and identity actions in `ug-surveillance`:** ClaimKit never identifies people.
- **`ug-video` and `ug-music`:** not related.
- **`ug-knowledge answer-official` and `audio-transcription`:** not needed for the current workflows.

## Not supported by the catalog, and therefore not offered

- ZIP or PDF export.
- Email, notifications, calendars, reminders or scheduled runs.
- Backup software status, cloud sync status, snapshots.
- Internet lookups of prices, warranties or products.
