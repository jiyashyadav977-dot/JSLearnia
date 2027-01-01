# Audio Lounge upload guide

## Recommended: upload through the Admin Area

After the Supabase setup is complete and your account has been granted admin access, sign in on the Audio Lounge page. The Admin Area lets you upload an audio file, optional thumbnail, and optional synced `.lrc` lyrics file. The track is saved in Supabase and becomes publicly listenable/downloadable. This is the easiest option and does not require editing JSON or committing audio files to GitHub.

## Optional: bundle files in the GitHub repository

Static tracks can still be added locally. Place files under `audio-lounge/` using these folders:

- `audio/music-songs/` — Music & Songs
- `audio/educational-songs/` — Educational Songs
- `audio/podcasts/` — Podcasts
- `thumbnails/` — JPG, PNG or WebP cover images
- `lyrics/` — timestamped `.lrc` files

Then add an entry to `tracks.json` (paths are relative to `audio-lounge/index.html`):

```json
{
  "tracks": [{
    "id": "song-001",
    "category": "music",
    "title": "Your Song Title",
    "artist": "Artist Name",
    "duration": "3:42",
    "audio": "audio/music-songs/your-song.mp3",
    "thumbnail": "thumbnails/your-song.jpg",
    "lyrics": "lyrics/your-song.lrc"
  }]
}
```

Allowed category values are `music`, `education`, and `podcasts`. GitHub Pages filenames are case-sensitive. Omit thumbnail or lyrics properties if not available.

## LRC format

```text
[00:00.00]First lyric line
[00:04.50]Second lyric line
[00:09.20]Third lyric line
```

Lyrics are highlighted and scrolled in sync with playback. Clicking a lyric line seeks to that timestamp.

## Public access

Audio, thumbnails and lyrics uploaded to Supabase use public read access. Comments require a signed-in account. Admin-only upload and moderation are enforced by Supabase Row Level Security; do not place a service-role key in the website.
