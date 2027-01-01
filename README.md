# Deploy Vindelton

Vindelton opens directly into the workspace. Visitors can use it as guests. Their
draft stays in their current browser. After creating an account, they can copy
that draft into an empty account from Overview or Settings.

| Service | What it does |
| --- | --- |
| GitHub | Keeps the website source and the database setup instructions in version control. |
| Cloudflare Pages | Publishes the website and rebuilds it when you push to `main`. |
| Supabase | Verifies sign-ins and stores each account’s private workspace in Postgres. |
| Email provider | Delivers Supabase’s verification and password-reset emails. |

A future mobile app can sign users in through the same Supabase project and read
or write their workspace through the same API. See [backend notes](supabase/README.md).

## 1. Put the code on GitHub

Extract the ZIP. The repository root should contain `README.md`, `dist`, `scripts`,
`supabase`, and `.gitignore`. Keep those folders and filenames as provided.

**With GitHub Desktop:** choose **File → Add local repository** and select the
extracted folder. If prompted, choose **create a repository** in that folder.
Commit the files, select **Publish repository**, and keep the repository private.
Use `main` as the production branch. [GitHub Desktop walkthrough](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop)

You can also use Git. Create an empty private repository on GitHub without an
initial README, then run these commands in the extracted folder. Replace
`YOUR-NAME` and `vindelton` if you use a different repository name.

```sh
git init
git add .
git commit -m "Add Vindelton"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/vindelton.git
git push -u origin main
```

## 2. Publish a guest preview on Cloudflare Pages

In Cloudflare, go to **Workers & Pages** and create a **Pages** project by
importing an existing Git repository. Authorize the GitHub connection and select
your Vindelton repository. Use these build settings.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Production branch | `main` |
| Root directory | Leave blank, or use the repository root |
| Build command | `node scripts/build-pages.mjs` |
| Build output directory | `build` |

Deploy first with both Supabase variables empty. Cloudflare gives you an address
such as `https://vindelton.pages.dev/`. This is a guest-only public preview
unless you put it behind a separate access gate. Use this exact URL in the
next steps. [Cloudflare Pages walkthrough](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)

## 3. Create the Vindelton database in Supabase

Create a dedicated Supabase project for Vindelton. Save the database password
in your password manager. With Node.js 20 or later installed, open a terminal
in the repository and run the following. Replace `YOUR-PROJECT-REF` with the
project reference from your Supabase dashboard.

```sh
npx supabase login
npx supabase link --project-ref YOUR-PROJECT-REF
npx supabase db push
```

Check that the linked project is Vindelton before approving the migration. The
migration creates the profile table, private workspace table, and versioned save
function. It records the schema change in Supabase’s migration history.
[Supabase migration walkthrough](https://supabase.com/docs/guides/deployment/database-migrations)

GitHub stores the migration file, while Supabase holds the actual database.
A GitHub push deploys the site through Cloudflare. For a later schema change,
commit a new migration and run `npx supabase db push` against the linked
project. You can add a separate CI job for that later. Keep live data, database
passwords, Supabase secret keys, and backups outside the repository.

## 4. Set up email verification and password reset

In **Supabase → Authentication**:

1. Under URL configuration, set the **Site URL** to the actual Cloudflare
   address, including the trailing slash. Add that exact URL to the redirect
   allowlist. For a custom domain later, update these settings before switching.
2. Enable the email/password provider, allow new registrations, and turn on
   **Confirm email**. Leave the default confirmation and recovery templates
   in place for the first test.
3. Configure custom SMTP using an email provider and a verified sending
   address. Supabase’s built-in email service is for limited testing and
   generally only sends to authorized project team addresses.
4. Test verification and reset links with an address you control. Open each
   link in the same browser profile where you first requested it, so it has
   the sign-in verifier.

Email/password users can request a password-change link from Account Settings.
Google-only users manage their Google password through Google.
[Supabase SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp) · [Email templates](https://supabase.com/docs/guides/auth/auth-email-templates)

## 5. Enable Google sign-in and linking

1. In Supabase, open the Google provider settings and copy the displayed
   **Callback URL**. It usually ends in `/auth/v1/callback`.
2. In [Google Auth Platform](https://console.cloud.google.com/auth/overview),
   set up the consent screen and create a **Web application** OAuth client.
   Use your Cloudflare origin (for example `https://vindelton.pages.dev`)
   under **Authorized JavaScript origins**. Paste the Supabase callback URL
   under **Authorized redirect URIs**. These are two different addresses.
3. Enter the Google client ID and secret in the Supabase Google provider
   settings and enable the provider. Enable **manual linking** in Supabase Auth
   for the **Connect Google** action in Account Settings.
4. If your Google app is in testing, add your tester addresses. Complete the
   Google publishing requirements that apply to your app before inviting
   general users.

The website requests the basic Google sign-in profile. It does not ask for
Gmail or Drive access. [Google sign-in guide](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) · [Account linking guide](https://supabase.com/docs/guides/auth/auth-identity-linking)

## 6. Activate accounts on Cloudflare

Find the **Project URL** and the **publishable** API key in Supabase. Under
your Cloudflare Pages project’s production **Variables and Secrets**, set:

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | `https://YOUR-PROJECT-REF.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | The key beginning with `sb_publishable_` |

Redeploy from `main`. The build generates browser configuration and restricts
browser API calls to your configured Supabase origin. Use the publishable key
here. The secret and service-role keys, Google client secret, and SMTP password
belong in their provider settings. [Supabase API keys](https://supabase.com/docs/guides/api/api-keys)

## 7. Verify the launch with test accounts

- Open the Pages address in a fresh browser profile and create a guest task.
  Register via email, confirm the address, choose a permanent username and an
  editable nickname, then select **Import browser draft**.
- Edit the nickname in Settings and check the Overview greeting. Sign out and
  sign back in from another browser to check the cloud workspace.
- Verify account isolation with a second account. Its workspace should open
  independently. Test Google sign-in, **Connect Google**, and a password reset.
- Try a returning guest in the same browser and at the same address. Guest
  drafts are tied to the browser and site address. Work already stored at the
  private ChatGPT Sites address does not appear automatically on Pages.

## Local preview

Run `node scripts/build-pages.mjs` and then
`python -m http.server 8000 --directory build`. Open
`http://localhost:8000/`. This is a guest-only preview unless you set the two
Supabase variables before building. Any local account testing requires an
allowlisted local redirect address.

## Files

- `dist/` holds the website, including the calendar and account UI.
- `scripts/build-pages.mjs` produces the deployable `build/` folder.
- `supabase/migrations/` holds the database schema and account access rules.
- Third-party licenses ship alongside their bundled assets in `dist/`.



Production site: https://vindelton.com/
