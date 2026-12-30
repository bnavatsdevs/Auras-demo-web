# Auras website

Home, Music, Artists, About, Studio, Community, Contact.

## Run
Open `index.html`, or `python3 -m http.server` (that server cannot seek audio; any normal web host can).

## Publish on GitHub Pages
Repository Settings > Pages > Deploy from a branch > `main` / root.

## Edit
- Content: `assets/js/data.js`
- Page text and layout: `build.py`, then `python3 build.py`

## Not final
- Audio is three synthesised demo loops.
- Artist names, photos, biographies, release date, social links, email and WhatsApp are placeholders.
- Forms validate but send nothing until `formEndpoint` is set. Add spam protection at that service; the hidden field alone is basic.
- Company copy is draft text and needs approval.
- Not included: privacy policy, submission terms, CMS, playlists, Spotify/YouTube embeds (only links).
- Set the live domain in Open Graph image URLs after deployment.
