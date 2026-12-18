# How the agent posts

**Current setup (since 2026-12-18): YouTube only.** Ansh decided to leave Instagram auto-posting for
now (`IG_ACCESS_TOKEN` is empty). Each run: skip post.mjs for Instagram, upload the Short to YouTube
through YouTube Studio (below), write `instagram: not connected (video in output/ for manual posting)`
in notes.md, and set `status: posted <date>` once YouTube is up. If a token is ever added to `.env`,
go back to posting both.

`node agent/post.mjs agent/drafts/<folder>` posts an approved draft to:

- **Instagram** through the official API (`IG_ACCESS_TOKEN` + `IG_USER_ID` in the root `.env`).
  Meta app "Bazaar Buzz Poster" (business portfolio "Bazaar Buzz"), Unified login, a system-user
  token that never expires.
- **YouTube** through the YouTube Data API if `YT_CLIENT_ID`, `YT_CLIENT_SECRET` and
  `YT_REFRESH_TOKEN` are set (see `agent/youtube.mjs`). Not set up yet, so YouTube uses the
  browser route below.

Each platform's result is written into the draft's `notes.md` as `instagram: <link>` /
`youtube: <link>`, so running it again only retries what failed.

## YouTube through YouTube Studio (built-in browser), until the API is connected

The built-in browser is signed in to the channel **Bazaar Buzz | Share Market**
(`studio.youtube.com/channel/UCEXfTHoycfOWcBkY9bYBsQw`). Use `--only instagram` with post.mjs,
then upload the Short like this (it worked on 2026-12-17):

1. Push the video to GitHub first (post.mjs already did, it's in `output/<id>.mp4`).
2. Navigate to `https://studio.youtube.com/channel/UCEXfTHoycfOWcBkY9bYBsQw/videos/upload?d=ud`.
3. In the page, with javascript: `fetch('https://raw.githubusercontent.com/Anshloya/bazaar-buzz-reel-agent/main/output/<id>.mp4')`,
   wrap the blob in a `File`, put it in a `DataTransfer`, assign it to
   `input[type=file][name=Filedata]` and dispatch `change`.
4. Title and description: the two `ytcp-uploads-dialog #textbox[contenteditable=true]` boxes.
   Set them with `el.focus(); document.execCommand('selectAll'); document.execCommand('delete');
   document.execCommand('insertText', false, text)`. Don't type into them: hashtag suggestions
   swallow the keystrokes. Title = the caption's first line + ` #Shorts` (max 100 chars).
   Description = the rest of the caption, the disclaimer, "AI-generated voice.", "Instagram: @bazaaar.buzz", hashtags.
5. Click the radio buttons `VIDEO_MADE_FOR_KIDS_NOT_MFK`, `VIDEO_PAID_PRODUCT_PLACEMENT_NO` and
   **`VIDEO_HAS_ALTERED_CONTENT_YES`** (AI voice label) (open `#toggle-button` "Show more" first).
6. Click `#next-button` 3 times, click the `PUBLIC` radio, then `#done-button`.
7. Read the `youtube.com/shorts/...` link from the "Video published" dialog and write it into
   notes.md as `youtube: <link>` and into `agent/log.md`.

Instagram's website can't be automated the same way (its security policy blocks loading the
file into the page), which is why Instagram goes through the API.
