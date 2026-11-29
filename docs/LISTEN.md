# Listen tab: Mandate Weekly

A public audio show at `/listen`: about twenty minutes every Sunday on what changed in cities across the
English-speaking world, plus one deep dive. Each episode page has a chapter list, the transcript and
every source.

## How an episode gets made

1. A scheduled Claude task (`k-municipal-weekly`, Sundays 8:00 on Deven's Mac) researches the week,
   writes the script and renders the audio with Kokoro, an open-source local voice model. The setup
   lives in `~/Documents/Claude/mandate-k-monitors/` (`audio/render_audio.py`, `audio/voices.conf`).
2. It writes an episode folder, `briefings/episodes/YYYY-MM-DD-<slug>/`, holding `episode.json`,
   `script.txt`, `script.chapters.json` and `audio.m4a`.
3. It imports the episode into the **local** database for preview:
   `npm run briefing:import -w server -- <episode folder>`.
4. **Publishing to production is a separate, deliberate step** taken only with the founder's OK. Run
   the same import with `DATABASE_URL` set to the production database. Add `--status draft` to load an
   episode without showing it.

## Storage

Audio is stored in the `Briefing` row (`bytea`, AAC at 48 kbps, about 7 MB for twenty minutes), so the
site needs no separate file host. List endpoints never select the audio column. If the table grows
past a few hundred megabytes, move audio to object storage and keep only a URL in the row.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | /api/v1/briefings | Published episodes, newest first, without audio |
| GET | /api/v1/briefings/:slug | One published episode with transcript |
| GET | /api/v1/briefings/:slug/audio | Audio, with HTTP Range support for seeking and iOS playback |

Drafts return 404 everywhere.

## Editorial rules

- Nonpartisan: arguments on more than one side, no endorsements.
- Every claim links to a source on the episode page. Text is summarized, never copied.
- Public figures only, in their public roles.
- The page says plainly that voices are synthetic and research is AI-assisted.
