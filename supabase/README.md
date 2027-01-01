# JSLearnia Audio Lounge — Supabase setup

1. Open the Supabase project SQL Editor and run `schema.sql`. This creates the track and comment tables, public-read Storage buckets, and admin-only write policies.
2. Open the deployed JSLearnia Audio Lounge page and create an account using your own email address. Confirm the email if Supabase asks you to.
3. In the SQL Editor, replace `YOUR-EMAIL-ADDRESS` in the final commented SQL statement with the same email and run that `insert` statement. This grants admin access to that one account. Do not grant admin access to anyone else.
4. Sign out and sign in again. The Admin Area should appear, allowing audio, thumbnail and LRC uploads.

The browser uses the project URL and Supabase publishable key in `audio-lounge/supabase-config.js`. Publishable keys are intended for browser use; never add a secret/service-role key to this repository.

## Access model
- Anyone can read and download tracks, thumbnails and lyrics.
- Only signed-in users can post comments and replies.
- Users can delete their own comments/replies. The configured admin can delete any comment and publish tracks.
- GitHub Pages serves the static site; Supabase provides database, authentication and file storage.

## Notes
- Configure Supabase Auth → URL Configuration with your GitHub Pages site URL as the Site URL and add the Audio Lounge URL to Redirect URLs.
- Email confirmation behavior is controlled in Supabase Auth settings.
- The publishable key is not a password. Do not share database passwords or secret/service-role keys.
