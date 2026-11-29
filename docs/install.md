# Installing ClaimKit

## Requirements

- A UGREEN NAS that supports **Uliya**, with Uliya enabled.
- The UGOS Pro version that your device's Uliya documentation requires for third-party Skills.
- Nothing to buy. ClaimKit needs no account, API key, or online service.

## Option A: UGREEN SkillHub (planned)

SkillHub requires that a Skill claiming UGREEN compatibility actually installs and runs (SkillHub Content Standards, Art. 8). ClaimKit will be submitted to SkillHub after hardware testing. When it is listed:

1. Open the ClaimKit page on https://skills.ugreen.com.
2. Copy the installation token.
3. Paste the token into Uliya, or use one-click install if your device offers it.

## Option B: package from GitHub (public beta)

1. Download `claimkit-skill-2.0.0-beta.zip` from https://github.com/thosuperman/claimkit-releases/releases.
2. Optionally, check the SHA-256 listed in the release notes:
   ```bash
   shasum -a 256 claimkit-skill-2.0.0-beta.zip
   ```
3. Install the package in Uliya using the method UGREEN documents for adding Skills on your device. The ZIP contains one folder, `claimkit/`, with `SKILL.md` and `references/`, following the Uliya Skill Development Standard.

> At the time of writing, UGREEN's public documentation describes installing Skills from SkillHub, and does not describe installing a package file directly. If your Uliya version offers no way to add a Skill package, please tell us in a [compatibility report](https://github.com/thosuperman/claimkit-releases/issues/new?template=compatibility-report.md). We are asking UGREEN how independent developers can test before listing.

## First use

1. Open Uliya and ask, for example:
   - "Which documents need my attention this month?"
   - "Prepare an evidence pack for my damaged laptop."
2. Optionally choose a vault folder, for example `Documents/ClaimKit`, when ClaimKit offers it.
3. Read the [user guide](../skill/claimkit/references/user-guide.md) for all workflows.

## Uninstall

Remove ClaimKit from Uliya's **Tools** page. ClaimKit leaves behind only what you approved:
- reports;
- copied folders;
- the vault folder.

These are ordinary files you can keep or delete.

## Updating

Install the newer package the same way. Vault registers are plain Markdown and are kept across versions.
