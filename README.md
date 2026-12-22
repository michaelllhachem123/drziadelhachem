# Dr. Ziad El Hachem: clinic website

Live at https://www.drziadelhachem.com. A static site in English, French and Arabic, hosted on Vercel.
Every push to `main` goes live. No database, no sign-in, no cookies.

## Change something

1. Edit a file in `src/`, never the finished `.html` files.
2. Run `python3 src/build.py` (nothing to install).
3. Commit and push everything.

| What | Where |
|---|---|
| Any wording, in all three languages | `src/content.py` |
| Health tips | `posts` in `src/content.py` |
| Clinic hours | `hr.am`, `hr.pm` in `src/content.py`, `hours()` and `openingHours` in `src/build.py`, `HOURS` in `js/site.js` |
| Public holidays | `HOLIDAYS` in `js/site.js` |
| Colors and layout | `src/site.css` |
| Growth page: ages, advice, heights, sources | `STAGES` and `SOURCES` at the end of `src/content.py` |
| The growing child | 16 still pictures in `assets/grow/`, made by `src/stills.py`; `js/grow.js` fades between them and draws the meter |
| Line drawings | `src/art.py` |
| Photo of Dr. Ziad alone | save as `assets/dr-ziad.jpg` (portrait shape); it then appears at the top of the About page |
| Clinic photos | `assets/photos/`, order in `GALLERY` in `src/build.py` |

## Good to know

- **Feedback:** the form writes the visitor's message into WhatsApp, addressed to the secretary. The visitor presses send. Nothing is stored on the site.
- **Old addresses:** `about.html`, `updates.html`, `contact.html` and `feedback.html` still open the right pages, so a printed QR code keeps working.
- **Photos with children:** only with the parents' permission, and with no patient papers in view. To take one off the site, remove its number from `GALLERY` and delete the file.
- **Waiting for Dr. Ziad:** his years of experience. They were on the old site and are left out until he confirms them.
- **Growth advice:** written from WHO, CDC and American Academy of Pediatrics pages, all linked on the page. It went live on 22 December 2026 at Michael's request, before Dr. Ziad had read it, so nothing on the site may say he wrote or reviewed it. There is no vaccine calendar, because no current official Lebanese one was found.
- **Growing child:** an invented boy and girl, never a patient. Visitors who ask for less motion get no fade.
- **Fonts:** El Messiri and Readex Pro, both under the SIL Open Font License, served from `assets/fonts`.
