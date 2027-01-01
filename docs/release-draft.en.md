# 📌 Release Preparation Draft

[日本語](release-draft.md) | [English](release-draft.en.md)

Draft preparation notes for the next update to the Aurora Sauce Language official site. The Japanese [release-draft.md](release-draft.md) is canonical. This file is not a publication; tagging, releasing, and production deployment occur only after approval.

| Item | Details |
| --- | --- |
| Scope | Site-only patch `2.71.1`; the latest published core release tracked is `v2.71.3` |
| Change list source | Site SemVer in [CHANGELOG.md](../CHANGELOG.md) |
| Deploy trigger | Merging to `main` triggers the production Vercel deployment |
| Guardrail | Site `2.71.1` does not change core versions, binaries, or download URLs. Keep site-displayed core version and links aligned with published `v2.71.3`, and note that external Homebrew tap / Scoop bucket repositories are unpublished. |

## Before / After

| Area | Before | After |
| --- | --- | --- |
| Sample list | Selecting an item changed the editor but left the previous sample's output visible. | Selecting an item runs that sample, matching the sample chips. |
| Reset | Restored the selected sample's code but left output from manually edited code. | Re-runs the restored sample so code and output agree. |
