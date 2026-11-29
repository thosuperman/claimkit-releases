# Error handling and fallbacks

## General rules

- **When to fall back.** Only after the primary delegation returns `failed`, or reports the operation as unsupported or unavailable.
- **Fallback limit.** Run each fallback once. If it also fails, mark the affected result Missing (not confirmed), with the recipe and reason, and continue the independent steps.
- **Recording.** Record every fallback in the Coverage section.
- **Retries:**
  - Never retry a failing delegation more than once.
  - Never retry a write or a cancelled delegation automatically.
  - Before offering a write retry, say that it could create a second copy.
- **Scope.** Never replace the scope the user approved with a wider one.
- **Missing values.** If a value a later step needs was not returned, stop that branch and say which value is missing.

## Fallbacks by recipe

| Recipe | Problem | Fallback |
|---|---|---|
| R1 | Home folder cannot be resolved | Ask the user (`waiting_user`) which folder to use, then repeat R1 for that folder only. |
| R1, R10 | Folder not readable | List it as "not accessible". Tell the user that access is granted in UGOS. Never search another folder instead. |
| R2 | Content search fails | Continue with R1 and R3 candidates. Note in Coverage that documents were not searched by content, and invite the user to point to missed files at confirmation. |
| R3 | Photo search fails, or returns nothing while R1 found images | Photos may not be indexed yet. Use R1 image paths as candidates and read them with R5. Optionally run the photo `health` check and report its result. Results from photo search only are "not confirmed", never Missing. |
| R4 | Checksums or duplicate groups not returned | Treat same-name, same-size files as possible duplicates and mark them Needs confirmation. In a claim pack, report the integrity manifest as incomplete. |
| R5 | Text recognition fails for an image | Mark that image unreadable. If it was the only source for a value, mark that value Missing (unreadable) and suggest a clearer photo. |
| R6 | Image description fails | List the photos with capture times only, and mark the description Missing. The photos remain evidence. |
| R7 | Extraction fails, or a document has no text layer | R8 with the `extraction` type on that file only. If that also fails, ask `knowledge-agent` to read and extract that one supplied file. If the document is still unreadable, mark its fields Missing (unreadable). |
| R8 | Question cannot be answered | Write "not stated" for terms. If the documents could not be read, write "not confirmed". Never substitute typical durations or limits. |
| R9 | Camera events unavailable, or no cameras | Say that camera evidence was not available. The claim pack continues without it. |
| R11 | Timeline summary fails | Use R3 date-range searches per year instead, and note the change in Coverage. |
| R12 | Register missing or unreadable | Say so. Do not update it. Offer to save new rows as a new file with W1. |
| W1 | save-text fails | Check whether the failure shows a file was written. With the user's yes, retry once through `file-agent`, creating a new file in the same approved folder. Otherwise keep the text in the conversation. |
| W2 | Register write fails | Keep the current register unchanged. Offer to save the updated version as a new file with W1. |
| W3 | Folder creation fails | Report it. Do not copy anywhere else. |
| W3 | Some copies fail | Report each file as copied, skipped or failed. Never delete partial copies. |
| W4 | Some moves fail | Report each file as moved, skipped or failed. Never retry automatically. Tell the user where each file is now. |

## Data quality situations

| Situation | What ClaimKit does |
|---|---|
| Duplicates | Identical checksums count once. Same document number with different checksums means versions or related copies; any differing field is a Conflict. |
| Inconsistent information | Show every value with its source. Ask the user only when the conflict changes a result: identity, date, amount, or which item. |
| Incomplete reading | Report the pages or files that were not read. A partial reading never becomes complete in a summary. |
| Several candidate items, for example two laptops | Ask which one before reading in detail. |
| Approximate dates | Use the documented window: ±7 days for incident photos, the whole day for camera events. Say so in Coverage. |
| Large scopes | Respect the per-recipe limits: 100 name matches, 60 documents per content search, 20 documents per extraction group. Offer to continue with the next batch. |
