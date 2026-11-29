# About, license, and disclosures

## Product

ClaimKit 2.0.0 beta, published by **HayAIX** (Independent Software & AI Studio, Japan). Website: https://claimkit.hayaix.tech

## Source and originality

- **Original work.** ClaimKit and every file in this package were written by its publisher. No text, prompts, workflows, or code were copied or adapted from any other Skill, repository, or publication.
- **History.** ClaimKit was first written in November 2026 for the UGREEN AI NAS Hackathon 2026, where it was not selected as a finalist. It was then expanded and redesigned as an independent product.
- **Market research.** Public descriptions of other hackathon entries were read as market research only.
- **No official endorsement.** ClaimKit is not made, certified, endorsed, or tested by UGREEN. UGREEN, UGOS, and Uliya are trademarks of their respective owners, and are named here only to describe compatibility targets.

## License

Copyright 2026 HayAIX. All rights reserved, except as granted below.

**Free use.** You may install and use ClaimKit free of charge, for personal or internal business use on devices you own or administer.

**Not allowed without written permission from HayAIX:**
- redistributing ClaimKit;
- selling ClaimKit;
- sublicensing ClaimKit;
- republishing ClaimKit, whether modified or unmodified;
- offering ClaimKit as part of a paid product or service.

**No warranty.** ClaimKit is provided "as is". HayAIX is not liable for any decision made using its output, including insurance, warranty, legal, or financial decisions.

## Third-party components and open source libraries

None. The package contains only original Markdown files. It bundles no libraries, fonts, images, datasets, models, or code.

## Platform capabilities used

At run time, ClaimKit delegates to these registered UGREEN Uliya experts:
- `file-agent`
- `knowledge-agent`
- `photo-agent`
- `document-agent`
- `security-monitor-agent`, optional, read-only camera events for theft claims

These experts use the UGOS CLI capabilities published in the Uliya Skill Kit 0.7.7 capability catalog (version 2.2.0). None of them are redistributed in this package.

## External services and data flows

None. ClaimKit makes no network calls of its own and sends no data off the NAS.

Model inference happens wherever the NAS owner has configured Uliya; the local model is recommended. If the owner has configured a cloud model in Uliya, that provider's terms apply to the text Uliya sends.

## Permissions and data access

**Reads, by default:**
- the current user's home folder;
- folders the user names;
- the current user's personal photo space.

**Reads, only when the user asks:**
- shared folders and shared photo spaces they name, in the exposure check;
- camera events around a theft or break-in, in the claim pack.

**Writes**, only after the user's confirmation and the platform approval:
- new reports;
- new folders with copies;
- ClaimKit's own register files in the vault folder the user chose;
- moving files the user selects one by one, in the exposure check only.

**Never:**
- deletes, renames, tags, or overwrites files;
- changes timestamps;
- identifies people.

## Compatibility and verification status

- **Requires:** a UGREEN NAS with Uliya.
- **Checked against:** the Uliya Skill Development Standard and catalog 2.2.0. Every operation used exists in that catalog under the expert named.
- **Hardware status:** **not yet verified on UGREEN hardware**. The catalog marks the runtime stability of every capability as "unknown". Each recipe has a documented fallback in [error-handling.md](error-handling.md).

## AI tools used during development

Claude (Anthropic), through Claude Code, was used to:
- research public documentation and market information;
- draft and revise the Skill text and documentation;
- build the test suite;
- run the static checks.

HayAIX reviewed all content and is responsible for it.

## Credentials and personal data

The package contains no credentials, API keys, tokens, or real personal data. All names, products, and values in the examples are fictional.

## Support

Report issues at https://github.com/thosuperman/claimkit-releases/issues.
