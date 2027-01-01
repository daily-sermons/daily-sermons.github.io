# Daily Sermon Listener

A free, private web app for following a daily plan of William Branham's recorded sermons and Bible reading. Tick each day, save your place, and write your own notes. It installs on a phone or computer and works offline; listening and opening PDFs need the internet.

This is a personal project. It is not an official app and is not connected with or endorsed by Voice of God Recordings, who own the recordings and sermon texts. The app contains no recordings or sermon texts. It holds titles, dates, places and lengths, and links to the published sermons.

## Privacy

There are no accounts, cookies or tracking. Ticks, notes and prayers are stored only in the browser on each person's device. People should save a backup file from time to time.

## Where it runs

https://daily-sermons.github.io/ is served by GitHub Pages from the main branch.

## Changing the app

There is no build step. After changing any file, also change the version in three places (`VERSION` at the top of `sw.js`, `V` at the top of `app.js`, and `data-v` at the top of `index.html`), or people who already use the app will not get the change.

| File | What it holds |
| --- | --- |
| `index.html`, `style.css`, `app.js` | The app |
| `store.js` | Saving on the device, and backup files |
| `sw.js` | Offline use and updates |
| `sermons.json` | The sermons, in plan order; `d` is the plan day |
| `bible.json` | The two Bible reading plans |

The Newsreader typeface is included under the SIL Open Font License (`fonts/LICENSE.txt`).
