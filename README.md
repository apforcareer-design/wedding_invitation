# Wedding invitation — quick edits

Open `script.js` and edit the `WEDDING` object at the top. Edit secondBride and secondGroom to change the second couple. Keep the date in `YYYY-MM-DDTHH:MM:SS` form, for example `2027-02-14T17:00:00`.

## Add your own media

Put the files beside `index.html`, then enter their filenames in `script.js`:

- `coverPhoto`: cover photograph
- `music`: MP3, OGG, MPEG audio, or WAV file; it starts only after the visitor taps the sound control

The supplied wedding-audio.mpeg file is already included and configured for playback. Leave a photo field blank to use the included remote editorial photo fallback. Your chosen images should be appropriately sized WebP or JPEG files for quick loading. 

## Personalize sharing previews

Edit the `og:title`, `og:description`, and `og:image` meta tags in `index.html` so WhatsApp and other social apps can show the right preview. Set `og:image` to an absolute, publicly accessible image URL; social preview crawlers cannot read local image files. After publishing changes, some apps may keep a cached preview for a while.

To publish, upload the website files (`index.html`, `style.css`, `script.js`) and any local photos/music to the same folder on your static hosting service. The map button, date, time, venue, countdown, title, footer, and share text are also edited in the `WEDDING` object.







