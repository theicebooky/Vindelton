# Update the live Vindelton site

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
