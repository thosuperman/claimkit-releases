# Testing and compatibility status

Last updated: 2026-11-29, for version 2.0.0-beta.1.

## Hardware compatibility

| Environment | Status |
|---|---|
| UGREEN NAS with Uliya (any model) | **Not yet tested.** No real-hardware run has taken place. |
| UGREEN SkillHub listing | Not submitted. SkillHub requires compatibility claims to be real (Content Standards, Art. 8), so we will submit after hardware testing. |

We will not describe ClaimKit as compatible with any UGREEN device until a test on that device succeeds. Results will be published here, with the device model, UGOS and Uliya versions, and the date.

## Tests that do not need hardware

| Check | Result | What it shows | What it does not show |
|---|---|---|---|
| Official Uliya Skill Kit static checker (`check-skill.mjs`), kit 0.7.7 and kit 0.7.3, run on the extracted release ZIP | `static-pass`, 0 errors, 0 warnings, 0 info with both; kit 0.7.7 checked against catalog 2.2.0 | The package meets the Skill format, security scan, and capability-evidence rules | Runtime behavior |
| Catalog conformance against capability catalog 2.2.0 (kit 0.7.7) | All recipes, evidence lines, and 30+ mapped actions match | Every operation ClaimKit relies on is published, with the right agent, effect, and approval | That the actions behave as documented |
| Automated test suite (60 tests in HayAIX's private development repository) | 60+ tests pass | Package structure, links, limits, recipe rules, safety wording, localization, reference rules, dataset integrity, verifier tool, originality | Model behavior on the NAS |
| Local OCR feasibility (Apple Vision as a stand-in) | 12 of 13 expected values read | The synthetic images carry readable text; letter-spaced receipt headers are a known OCR weak spot, which is why photo text is labelled AI interpretation | UGREEN's own OCR accuracy |
| Integrity verifier (`tools/claimkit_verify.py`) | Detects intact, changed, missing, and path-traversal cases | Users can check a claim folder offline | — |
| Security fixtures (instruction-injection receipt, fake identity card, fake recovery codes) | Present in the tester kit, with expected behavior in `tester-kit/expected_results.json` | Ready for hardware testing | How Uliya actually responds to them |

Both checkers were run on 2026-11-29 on the extracted release ZIP `claimkit-skill-2.0.0-beta.zip`. Kit 0.7.7's checker validates against capability catalog 2.2.0, the current catalog.

## How to help

If you own a UGREEN NAS with Uliya:
1. Run the [tester kit](../tester-kit/TESTING.md).
2. File a [compatibility report](https://github.com/thosuperman/claimkit-releases/issues/new?template=compatibility-report.md).

Use only the fictional test data.
