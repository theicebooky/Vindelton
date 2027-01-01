# Vindelton backend

Supabase Auth identifies users with an internal account ID. Postgres row-level
security limits profile and workspace reads to that ID. The username can be
set once and must be globally unique. Nickname updates have separate column
permissions.

The browser and future mobile clients can use the same API:

- Use the Supabase project URL and publishable key with Supabase Auth.
- Read the signed-in account’s profile from `vindelton_profiles`.
- Read `revision` and `snapshot` from `vindelton_workspaces`.
- Save via `vindelton_save_workspace(expected_revision, new_snapshot)`. For
  an empty workspace use revision 0. A successful call returns the new revision.
  A null result signals a conflicting edit. Reload or resolve the edits before
  writing again.
- A v1 snapshot is `{version: 1, workspace, photos}`. The current format
  includes the full workspace and its pictures, so sync and backup include them.
  A future API version can migrate images to object storage and split records
  into tables without changing the sign-in identity.

Keep database changes in ordered migrations. If moving providers, plan to move
account identities along with workspace data. A schema migration alone cannot
restore accounts or their workspaces. The [deployment guide](../README.md)
covers the initial migration and auth setup.
