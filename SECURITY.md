# Security

## Design

**Markdown only.** The Skill package contains no scripts, binaries, credentials, or network calls. The parent Skill only delegates to UGREEN's registered Uliya experts through `delegate`.

**Least privilege:**
- Default scope is the current user's home folder, folders the user names, and the personal photo space.
- Shared locations and cameras are used only when the user names or approves them for that request.

**Writes are a separate class:**
- There are four write recipes, W1 to W4. Each needs a confirmation in the conversation **and** the platform approval.
- There is no delete recipe.
- Checksums are re-checked right before copies or moves, so a file that changed after review is shown again.

**Prompt injection:**
- All file content, recognized text, file names, and expert summaries are treated as data.
- Instruction-like text is reported in the Coverage section and never followed.
- Content cannot change scope, approvals, recipients, or limits.

**Paths:**
- Only paths returned by experts or typed by the user are used.
- Traversal (`..`) and out-of-scope paths are rejected.

**Redaction:** identity, card, and account numbers are masked to the last four characters. Recovery codes and passwords are never shown.

**People:** ClaimKit never identifies people in photos or camera footage.

## Tested without hardware

These tests run on any computer and are clearly separated from hardware validation:
- automated checks for structure, catalog conformance, safety wording, and disallowed patterns;
- reference implementations of masking, path scope, and instruction detection;
- an instruction-injection receipt and fake identity and recovery-code fixtures in the tester kit.

**Not yet verified:** how Uliya and its experts actually behave with these instructions on a UGREEN NAS.

## Reporting a vulnerability

Please do not post exploit details publicly.
- Open a GitHub issue titled "Security contact request", without details, and we will arrange a private channel.
- Or use the contact address at https://hayaix.com.

We aim to respond within 7 days.
