A+ PREP LAB 2.1 — V15 (220-1201 / 220-1202)
Design and progress update • November 30, 2026

QUICK START — WINDOWS / MAC
1. Download the standalone HTML or extract the ZIP into a permanent folder such as Documents/Aplus-Prep.
2. Open index.html (or the standalone HTML) in Chrome or Edge. On Windows, right-click > Open with > Google Chrome / Microsoft Edge if needed.
3. Check the navigation area for “Autosave on · this browser”. This is a storage availability check, not a guarantee against future browser data deletion.
4. Start a practice session. Answer a few questions, use Save & exit, then close and reopen the same file in the same browser profile. Check the dashboard and Resume session to verify local persistence.
5. Keep the HTML in the same location and use the same browser profile. Do not use Incognito or rely on the ChatGPT preview. File URL storage behavior varies by browser.
6. After every study day, use Progress & backup > Export progress. Save the dated JSON to a private folder (or personal cloud storage). Import progress restores compatible history, notes, bookmarks, exam history and unfinished sessions. Import replaces current progress; it does not merge. Timed mock exams retain their original deadline even if closed or transferred. Study mode is untimed.
7. To move devices or upgrade, export on the old version first, then import in the new version. Do not publish your personal progress JSON. There is no automatic cloud sync.

FREE HOSTING — GITHUB PAGES
1. Create a public repository, e.g. aplus-prep, at https://github.com/new.
2. Extract this ZIP. Upload ONLY these five website files to the repository root: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png. Commit to main. Source folder, README and progress JSON are not needed.
3. Settings > Pages > Build and deployment > Source: Deploy from a branch > main / (root) > Save.
4. Once deployed, open the URL shown in Settings > Pages (normally https://USERNAME.github.io/aplus-prep/). Bookmark it.
5. Import your local backup there. The hosted site has separate browser storage from the downloaded file; devices and browser profiles also have separate storage.
6. On iPhone open the hosted site in Safari > Share > Add to Home Screen > Open as Web App if offered > Add. Open that icon and import your JSON backup if necessary. On supported desktop browsers, use Install app if offered.
7. Offline access via service worker is designed to work after a successful online visit. Test it by going offline and reopening. The standalone HTML is an offline alternative.
Official guides: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site and https://docs.github.com/en/pages/quickstart

STUDY ROUTINE
Start Core 1. Select Study mode, choose an objective/domain, and use 25-question sessions. Review every option explanation. Mix scenarios and PBQs, use adaptive and missed-item review, and consult lessons and references. Use timed forms 1–4 when ready. Save form 5 for fresh-family readiness. Target 85–90% on unfamiliar items as a heuristic, not an official passing threshold. Then repeat for Core 2.

WHAT CHANGED
Same exact embedded bank as 2.0 (1,633 items, 61 PBQs, 10 mock exams, 63 lessons, 656 flashcards). Responsive desktop sidebar, scrollable mobile navigation, clearer progress cards, prominent resume button, readable question panels, dark theme refinements, visible storage status, dated backups, validated compatible session restoration. Existing local storage key preserved. Original 2.0 unaffected.

TESTS / LIMITATIONS
Chromium in-page tests passed for design, mobile width, quiz feedback, partial-credit PBQs, backups and active session restoration, timer and results, notes, planner, flashcards and glossary. Direct file navigation was blocked by the test environment; localStorage was simulated. Actual browser persistence, hosted PWA caching, and real iPhone installation require user verification. This is independent original practice, not actual exam content or a guarantee of passing. No question content changed in 2.1. Earlier limitations are documented in source/README-v2.txt. No site has been publicly deployed.
