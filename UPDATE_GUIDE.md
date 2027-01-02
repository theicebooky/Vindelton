# Update the live Vindelton site

## Settings layout update

If the Account and Legal update is already deployed, replace `dist/app.js`,
`dist/accounts.js`, and `dist/styles.css` and push to the branch Cloudflare Pages
builds from. The public legal URLs are listed below.

## Account layout, favicon, and public legal pages

If the sign-in refresh is already deployed, copy these paths into your GitHub
repository and push to the branch Cloudflare Pages builds from.

- Replace `dist/index.html`, `dist/app.js`, `dist/accounts.js`, and `dist/styles.css`.
- Add `dist/favicon.png`, `dist/favicon.ico`, `dist/legal.css`,
  `dist/privacy/index.html`, and `dist/terms/index.html`.

There are no Supabase schema or email-template changes for this update. If you
have made other edits in GitHub, merge those edits before replacing a file.

Before publishing the legal drafts, verify the operator's legal name, address
and contact details required for your business and audience. Add them to the
pages as applicable. The draft uses `support@vindelton.com`. Set up and test that
mailbox or forwarding, or replace it with a public address you monitor. Confirm
your actual email provider, retention and backup practices, deletion process,
deployment geography, legal bases, and any analytics or other providers enabled
outside this source. Update the policy to match and have it reviewed for the
jurisdictions you serve.

After Cloudflare deploys, open these URLs in a private window. In
[Google Auth Platform → Branding](https://console.cloud.google.com/auth/branding),
paste the URLs into the corresponding fields.

| Google field | URL |
| --- | --- |
| Application home page | https://vindelton.com/ |
| Application privacy policy link | https://vindelton.com/privacy/ |
| Application terms of service link | https://vindelton.com/terms/ |

The homepage is the guest workspace. The legal links appear at the bottom of
that public view and in Settings. Verify ownership of `vindelton.com` in
Google Search Console if Google asks. Follow
[Google’s brand verification guide](https://developers.google.com/identity/verification/authentication-verification)
to submit. This update does not change Google OAuth redirect URLs or identity
linking configuration.

## Earlier authentication and notes update

This ZIP includes the sign-in layout refresh. If you already deployed the
six-digit-code and notes update, copy only `dist/accounts.js`, `dist/styles.css`,
`dist/google-g.png`, `dist/vendor/google-sans-latin-500.woff2`, and
`dist/vendor/google-sans-license.txt` to the same paths. A regular GitHub push
to your Cloudflare production branch deploys those design changes. Your existing
email templates and database can stay in place.

If you're deploying the six-digit-code and notes update for the first time,
follow the rest of this guide. Keep any changes you’ve since made in GitHub. Your Cloudflare build
settings, Supabase project, database records and Google OAuth client stay in
place. This release requires changes to two Supabase email templates and does
not add a database migration.

## Before publishing

1. In Supabase, open **Authentication → Sign In / Providers → Email**. Keep
   **Confirm email** on and check that **Email OTP length** is **6**. A template
   displays the token the provider generates, so the UI and provider length
   need to agree.
2. In **Authentication → Emails → Templates**, replace the **Confirm signup**
   body with the full contents of `supabase/templates/confirm-signup.html`.
   Use **Your Vindelton verification code** as the subject.
3. Replace the **Reset password** body with
   `supabase/templates/reset-password.html`. Use **Your Vindelton password reset
   code** as the subject. Both bodies should contain `{{ .Token }}`.
4. Confirm **Authentication → URL Configuration** still uses your actual site
   origin, such as `https://vindelton.com/`. Keep the active production address
   in the redirect allowlist for Google and older links.
5. Coordinate saving the two templates with the Cloudflare deployment. An old
   frontend that asks people to click a link would be confusing if the email
   has already switched to codes.

[Supabase email templates](https://supabase.com/docs/guides/auth/auth-email-templates) ·
[Email OTP length troubleshooting](https://github.com/supabase/agent-skills/issues/107)

## Send from @vindelton.com

- In your email provider, add and verify `vindelton.com` as a sending domain.
  Copy the exact DNS records it gives you into Cloudflare without replacing
  unrelated mail records.
- In **Supabase → Authentication → SMTP Settings**, use the provider’s SMTP
  host, port, login, and password. Set the sender name to **Vindelton** and,
  for example, the sender address to **no-reply@vindelton.com**. Keep SMTP
  credentials in Supabase.
- A sending address can send verification codes. If you also want a real inbox
  such as `support@vindelton.com`, set up a mailbox or inbound forwarding.

[Supabase custom SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp)

## Update GitHub and deploy

1. Compare the package with your existing repo. For the UI change, copy
   `dist/accounts.js`, `dist/app.js`, `dist/styles.css`,
   `dist/google-g.png`, and the two `google-sans` vendor files into the same paths. Keep your existing
   `dist/account-config.js` and production environment settings.
2. Optionally commit this guide and the two templates as source documentation.
   Leave the existing migration history alone.
3. Commit to your Cloudflare production branch. In Cloudflare Pages, confirm
   the new deployment succeeds and points to the right domain.
4. Test a new email account. Make sure the code arrives with six digits and that
   entering it shows **Email verified**, followed by username setup. Then test
   an incorrect password, **Forgot password?**, code resend, Google sign-in,
   and opening and saving a note. For the first test, also check the sender
   address in the actual message.

The separate offline preview simulates accounts and the code flow.
It has no connection to your live users or to email delivery.
