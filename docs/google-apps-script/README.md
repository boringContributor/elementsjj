# Elements participation form: Google Apps Script integration draft

Do not deploy the site to main or enable real submissions until approved and privacy review is complete. Existing 123FormBuilder continues to serve the live site.

## Staging
- Use the provided Code.gs and appsscript.json in an isolated Apps Script project. All source is static, no credentials. Advanced Drive v3 and scope drive.file only.
- Run enableStagingOnly from editor. Deploy version as Web App executing as owner with anonymous access. Set PUBLIC_WAIVER_WEBHOOK at website build to its verified /exec URL; absent config keeps preview local with no submission.
- Only fixed synthetic DE adult / EN minor test fixtures are accepted. Test CAPTCHA uses Cloudflare official dummy keys. Test route generates PDF in memory, never archives or sends. Rate-limited to 20/hour; disable when not needed.
- Example fixture: TEST Mustermann, 01.01.1990 (adult) or 01.01.2015 (minor; legal representative TEST Elternteil); +49 151 23456789, synthetic@example.invalid, TESTSTRASSE 1, 93047 TESTORT; Regensburg, MMA, personal recommendation, referred by TEST Mitglied. Draw a test signature. No genuine personal information.

## Production prerequisites, not enabled by this draft
- Verify an appropriate organizational data processing agreement/contract, account, retention policy, and privacy disclosure for Google Apps Script, Drive, Gmail and Turnstile; avoid consumer-account processing of real participants' data without review. Resolve recipient and shared folder access. User approval before production.
- Create a **new free Cloudflare Turnstile widget** restricted to elementsjiujitsu.de and www.elementsjiujitsu.de. Real site key and secret (never in repository/client).
- Run createPrivateArchiveFolder in editor; after confirming folder permissions, move the empty folder into authorized Elements EOS section. Set Script Properties WAIVER_OWNER, WAIVER_ALLOWED_WRITERS (comma-separated authorized user addresses only), WAIVER_RECIPIENT (fixed approved business mailbox), WAIVER_SITE_KEY, WAIVER_TURNSTILE_SECRET, WAIVER_FOLDER_ID. The app rejects unexpected folder permissions. Keep credentials private. Never create link-sharing permissions.
- Only after approval set WAIVER_RELEASE_CONFIRMED=yes and WAIVER_MODE=live. Update the frontend endpoint env var and privacy/cookie wording after verifying the release. Test a controlled DE/EN submission including minors, receipt, PDF layout and errors before replacing old form.
- Mail automatically attaches the same archived PDF. Drive creation precedes send. A durable 14-day UUID+hash ledger limits duplicate/uncertain operations; any uncertain state requires manual verification by UUID, never automatic retry. Daily submission cap is 70. Consumer Gmail quota is shared with other scripts.
- Source: Code.gs bundles pinned libphonenumber-js/max (MIT, included license). Signature is serialized as bounded strokes then reconstructed server-side, not arbitrary supplied images. Don't log participant data or tokens.
