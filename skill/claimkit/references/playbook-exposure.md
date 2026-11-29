# Playbook: exposure check

Finds identity, payment, financial, and account-recovery documents in folders or photo spaces that other people may be able to open, and helps the user decide what to do. ClaimKit reports findings masked and never copies sensitive content into reports.

## Inputs

1. **The exact folders and shared photo spaces to check, named by the user.** This is the only workflow that reads shared locations, and only those named. Offer R10 first to list the shared folders the user can access, so the user can choose.
2. Optional: categories to check (default: all categories below).
3. Optional: a private destination folder for files the user later decides to move.

Before reading, say in one sentence what will be scanned and that findings will be masked. Wait for a yes.

## Categories and search terms

| Category | Name and content keywords | Photo content descriptions |
|---|---|---|
| Identity | passport, residence card, driving licence, ID card, my number, social security, birth certificate | passport page, identity card, driving licence |
| Payment cards | card, statement, CVV | payment card, credit card |
| Bank and finance | bank statement, account number, IBAN, tax return, payslip, salary | bank statement, payslip |
| Account recovery | recovery code, backup code, seed phrase, recovery key, 2FA, password | screenshot of codes, list of words, password list |
| Medical | medical, prescription, diagnosis, insurance card | insurance card, prescription |

These are search terms, not proof. A match is a candidate until a reading confirms the category.

## Steps

1. **Find candidates**: R1 and R2 over the named folders with the category keywords; R3 over the named photo spaces with the photo descriptions and with recognized text such as "passport", "card number", "recovery".
2. **Confirm category**: R5 on candidate photos and R8 (question type `extraction`, asking only "which of these categories does this document belong to, and which fields are present") on candidate documents. Ask experts to say only whether a field type is present (for example "16-digit card number present"), never to return the values.
3. **Classify** each finding:
   - Confirmed: the reading shows the category's field type.
   - Possible: only the file name or a photo description suggests it.
   - Not sensitive: the reading shows it is not in the category.
4. **Location risk**: a finding in a shared folder or shared photo space is "Shared location"; in a personal folder it is "Personal". ClaimKit cannot see per-user permissions; it reports the location type and suggests the user review the folder permissions in UGOS.
5. **Report**: render the exposure check in [report-formats.md](report-formats.md#exposure-check): masked findings (file name, folder, category, field types present, confidence), grouped by location, plus recommendations (move to a private folder, delete yourself if no longer needed, review sharing, rotate any exposed recovery codes or cards with the issuer).
6. **Optional remediation**, only if the user asks:
   - The user selects files one by one. ClaimKit lists them with destination, warns that moving can break links or shares others rely on, says how many approvals to expect, re-checks checksums (R4), then runs W4.
   - ClaimKit never deletes. If the user wants a file deleted, ClaimKit tells them to do it themselves in UGOS.
7. **Optional save**: W1 the masked report to a private folder the user names. Never save it to a shared folder.

## Rules

- Never print, quote, or save a full identity number, card number, account number, password, recovery code, or seed word. Write the field type and at most the last four characters of a number; for recovery codes and seed words write only the count ("a list of 12 words").
- If the user asks to see a value, tell them to open the file themselves.
- Finding a recovery code or password is reported as high priority, with the advice to change it with the service, because moving the file does not undo past exposure.
