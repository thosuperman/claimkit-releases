<p align="center"><img src="brand/claimkit-logo.png" alt="ClaimKit by HayAIX" width="420"></p>

# ClaimKit — releases, docs and tester kit

**Your private assistant for assets, documents, evidence and digital safety on a UGREEN NAS.**

This repository is where HayAIX publishes ClaimKit: downloads, documentation, the community tester kit and issue tracking. Website: **https://claimkit.hayaix.tech**

> **Status: 2.0.0 public beta, not yet verified on UGREEN hardware.** The package passes the official Uliya Skill Kit static checker and every operation it uses exists in capability catalog 2.2.0, but ClaimKit has **not yet run on a real UGREEN NAS**. [Help us test it](tester-kit/TESTING.md).

## Download

From the [latest release](https://github.com/thosuperman/claimkit-releases/releases/latest):

| File | What it is |
|---|---|
| `claimkit-skill-2.0.0-beta.zip` | The Uliya Skill package (one folder `claimkit/`: SKILL.md + Markdown references) |
| `claimkit-tester-kit-2.0.0-beta.zip` | Fictional test dataset, test script, answer key and feedback form |
| `claimkit_verify.py` | Check a ClaimKit claim folder against its SHA-256 manifest on any computer |
| `SHA256SUMS.txt` | Checksums of the files above |

Install: [docs/install.md](docs/install.md)

## What ClaimKit does

| Workflow | What you get |
|---|---|
| Claim pack | Evidence for a warranty, repair, return or insurance incident (damage, fire, flood, theft, loss) with conflicts, gaps and an integrity manifest |
| Asset register | Possessions linked to receipts, serials, photos and warranty end dates |
| Document radar | Important documents classified, upcoming renewals and expiries, duplicates and version changes |
| Emergency kit | The documents a household needs after a fire or flood, what is missing, and an offline copy |
| Exposure check | ID cards, payment cards and recovery codes in shared folders you name, reported masked |
| Memory keeper | Irreplaceable photos and recordings and whether a copy exists in folders you name |
| Purchase history | Receipts summarized by month and currency, duplicates and gaps |

Every value is labelled **Verified fact**, **AI interpretation**, **Conflict**, **Missing** or **Needs confirmation**. ClaimKit runs only through the NAS's own Uliya experts, makes no network calls, never deletes, and writes only with your yes plus your NAS's approval.

User guide: [English](skill/claimkit/references/user-guide.md) · [日本語](skill/claimkit/references/user-guide-ja.md) · [Tiếng Việt](skill/claimkit/references/user-guide-vi.md)

## Help test

Own a UGREEN NAS with Uliya? Run the [tester kit](tester-kit/TESTING.md) (about 60 minutes, fictional data only) and file a [compatibility report](https://github.com/thosuperman/claimkit-releases/issues/new?template=compatibility-report.md). Status: [docs/testing-status.md](docs/testing-status.md).

## Verify a claim folder

```bash
python3 tools/claimkit_verify.py "ClaimKit claim <item> <date>.md" path/to/claim-folder
```

## Privacy, security, license

[Privacy](docs/privacy.md) · [Security](SECURITY.md) · [Third-party and research sources](THIRD-PARTY.md) · [Changelog](CHANGELOG.md)

Free to use; all other rights reserved — see [LICENSE.md](LICENSE.md). ClaimKit is an independent product by **HayAIX**, not affiliated with, endorsed or certified by UGREEN. UGREEN, UGOS and Uliya are trademarks of their respective owners.
