# Playbook: memory keeper

Helps a household see which photos, videos, recordings, and scanned documents are likely irreplaceable, where duplicate copies already exist inside the folders the user names, and what to copy first.

## Inputs

1. The photo scope (personal photo space by default) and any media folders to include.
2. The folders the user considers copies, for example an external drive mounted on the NAS or a "Backup" folder. ClaimKit only knows about copies in folders the user names.
3. Optional: a period or event to focus on.

## Steps

1. **Overview**: R11 over the photo scope (year and month counts); R10 on named media folders for sizes.
2. **Likely irreplaceable**: R3 with picture-content searches for people, family events, handwriting, scanned prints, and certificates, and R1 for recordings and scans (file types audio, scanned PDF, image) with names like scan, voice, memo, interview. Downloaded or purchased media (film, music libraries) is lower priority; say so when it is recognizable from folder names.
3. **Confirm focus** (`waiting_user`): show the year and event groups found and let the user choose what matters most.
4. **Copies**: R4 with folder paths for the chosen source folders together with the named copy folders. A file has a copy when another file with the same checksum exists in a different named folder. Files with no matching checksum are "no copy found in the folders you named".
5. **Report**: render the memory keeper report in [report-formats.md](report-formats.md#memory-keeper): per period, the number of files, total size, files with a copy found, files with no copy found, and the top priorities (no copy found, people and events the user marked important, oldest first).
6. **Optional copy**: W3 to copy a chosen priority set into a new folder `ClaimKit preserved {YYYY-MM-DD}` inside a folder the user approves, ideally on another disk; afterwards R4 on the copies to confirm their checksums match the originals before reporting them as copied.
7. **Optional vault update**: record the run in `history.md`.

## Rules and limits

- ClaimKit cannot see backup software, cloud sync, snapshots, or RAID status. It never says a file is backed up or safe. It says "a copy was found in {folder}" or "no copy found in the folders you named".
- A copy on the same NAS does not protect against losing the NAS; say so whenever a named copy folder is on the same device.
- Photo search may miss photos that are not indexed yet; report counts as "found by search", not as totals of the library.
