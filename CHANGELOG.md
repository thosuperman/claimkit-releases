# Changelog

## 2.0.0-beta.1 (2026-11-29)

ClaimKit becomes an independent product by HayAIX. This is the first public beta, and it has not yet been verified on UGREEN hardware.

**New:**
- One assistant with seven workflows: claim pack, asset register, document radar, emergency kit, exposure check, memory keeper, purchase history. It also answers direct questions.
- A recipe architecture: 12 read recipes and 4 write recipes, shared by every workflow.
- An optional vault: plain Markdown registers for assets, documents, deadlines, and run history.
- Claim packs now cover fire, flood, theft, and loss, with an incident-date rule for ownership evidence, read-only camera events for theft, and a SHA-256 integrity manifest.
- `tools/claimkit_verify.py`, which checks a claim folder against its manifest on any computer.
- Replies and reports in English, Japanese, and Vietnamese; user guides in all three languages.
- Safety rules for prompt injection, path scope, and redaction.
- An expanded tester kit, with security fixtures and a machine-readable answer key.
- A 60-test automated suite.

**Changed:**
- Updated for Uliya Skill Kit 0.7.7 and capability catalog 2.2.0:
  - Content search now uses `ug-document qa`, because `ug-knowledge collect-evidence` was removed.
  - Cross-document checks use `qa` comparison, because `reconcile` is specific to contract-versus-invoice amounts.
  - Delegation results follow the kit's new rules: waiting states are interruptions, and "partial" is a workflow assessment, not a state.
- The Skill name changed from `claimkit-evidence-builder` to `claimkit`.

**Removed:**
- Nothing that users relied on. The 1.x claim workflow is now the claim pack playbook.

## 1.0.0 (2026-11-29, not released)

A SkillHub-ready copy of the hackathon version. It was superseded by 2.0.0 before release.

## 0.1.0 (2026-11-09)

The UGREEN AI NAS Hackathon 2026 Round 1 submission (`claimkit-evidence-builder`), a warranty and damage claim evidence builder. It was not selected as a finalist. The original files are preserved in the hackathon workspace.
