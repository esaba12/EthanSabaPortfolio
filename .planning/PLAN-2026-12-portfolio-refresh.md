# December portfolio refresh

## First pass

- Audit Home, About, Projects, Creative and Contact on desktop and mobile. Check project links, project filters, video dialog, photo controls and reduced motion. Test Contact with the existing mocks.
- Replace the 438 KB raster-in-SVG brand files with a small original ES mark. Verify the browser icon and social preview separately. Measure cold-load changes with the same route and conditions.
- Add Palantir as an incoming summer 2027 internship in New York. Remove internship-search copy and keep the work-history timeline factual.
- Pick a few tracks from recent Spotify plays, confirm their public links and keep the site as links to Spotify.

## Demos

| Project | Capture | Ready when |
| --- | --- | --- |
| SpeakEasy | Briefing, a real live call with one interruption, then the recap. Fictional scenario and clean capture. | Check Tavus allowance and demo-account readiness before starting a live call. Preserve the existing local recorder work. |
| Lecture Lock | Start a short lock, show an app switch and the timer, then unlock safely. Use a test setup with a recovery path. | Verify the capture uses the actual Mac app and check the release link. |
| Warp Pi | Use a local fixture to show two sessions and a clean handoff. | Capture a reproducible run. Keep private workspace data and account details out of the recording. |

Use short clips, matching posters and an optional silent loop where the project already has a preview slot. Add public video links after playback checks.

## Verification and release

Run a production build and copy checks, then verify the affected routes and assets in the browser. Keep this work on its own branch for review. The first public check found all five pages and listed project links returning HTTP 200. Actual contact delivery and Core Web Vitals were outside that check.

## First-pass results

- Home, About, Projects, Creative and Contact returned 200 in the local production build. At 390 px none overflowed horizontally. Verified the Desktop filter, opening and closing an existing demo dialog, and advancing the Creative photo carousel.
- The header SVG went from 438,404 bytes to 476 bytes. The new ICO, SVG favicon and social PNG each load. Build, lint, copy and seven mocked contact cases passed.
- Creative has three verified tracks from Spotify Recents. They are links with no extra artwork downloads.
- Lecture Lock v1.2 has a downloadable ZIP. The portfolio points to its latest release, and the logic tests passed from a clean source snapshot. Start capture in an isolated Mac setup before activating any lock.
- For the Warp Pi capture, open two fixture panes with distinct prompts, then hand the first to a fresh session. Use the loopback checks in the Warp Pi README as the starting point. Save the clip only after replay confirms both panes and the handoff are legible.
- SpeakEasy capture starts with demo-account and Tavus allowance checks. The existing recorder files stay in their original worktree.

## Demo capture pass

- Warp Pi now has a 13-second captioned demo on the Projects page. It records the native macOS debug app sending a task to the local Pi fixture, handing off to a fresh conversation and reopening the source. The fixture log confirmed that the handoff request included the original task. The capture uses a disposable app profile and a loopback provider. Production playback was verified in the Projects dialog at 1280 × 720.
- The previous SpeakEasy capture shows a usable fictional Jordan briefing, but the call was interrupted before there was any recap. Keep the briefing as edit reference. For the next take, ask Jordan to move one project, let Jordan push back once, then say “I can move the date, and I still need one project off my plate.” End the call and capture the recap. Confirm the account has Tavus minutes before starting. A single fresh take needs both a successful two-way call and the recap before adding a Watch button.
- Lecture Lock v1.2 was downloaded and its ZIP passed an integrity check. The next capture should show the timer, an attempted app switch and the return to the lecture in an isolated Mac session. Keep the recovery phrase ready before starting. The active Lecture Lock processes on this Mac were left alone.
