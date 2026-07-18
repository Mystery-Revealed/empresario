# Empresario

**Source:** [github.com/Mystery-Revealed/empresario](https://github.com/Mystery-Revealed/empresario) — not yet deployed to Render.

A solo, class-wide Texas History management game for **Unit 3 — the Mexican National Era**.
Everyone in the class plays **Stephen F. Austin**, the "great in-betweener," from **1821 to 1835**.

> Your father's dying dream is now yours: permission to settle three hundred families in
> Mexican Texas. Choose your colonists, keep faith with two peoples at once, and try to
> hold the middle ground as the storm you can see coming rolls in anyway.

- **TEKS:** 7.2E (Moses & Stephen F. Austin, Mexican settlement), 7.2F (settlement purposes), 7.3A (the chain of events toward revolution)
- **Shape:** 6 chapters × 2 graded decisions = **12 graded actions**; three meters — 🏡 **Colony**, 🤝 **Standing** (trust with Mexico), ⚖️ **Order** — all start at 50.
- **The honest design:** accurate play *still* ends with Austin jailed and Texas at war. **Standing takes unavoidable scripted hits** in the late chapters (the Law of April 6, 1830; the 1832 tension; the 1834 arrest) that good play softens but cannot stop. The middle ground vanishes — and the debrief explains that Austin's patience is exactly what bought Texas the twelve years it needed to become strong enough to stand. There is **no early-fail**; the meters just fall.
- **Sensitivity:** the slavery workarounds are named plainly (Chapter 3 and the debrief). Austin's colony grew cotton with enslaved labor and bent Mexican law to keep it; the game grades *knowing* what he did while the feedback names the harm and never celebrates it. Tejano allies (Erasmo Seguín) are named; Tejano vaqueros appear at work in the colony art.

Built on the shared Texas History game engine (Pattern A): server-authoritative Node + Express + Socket.IO, a React 18 + Vite thin client, one Render web service, and a live **Teacher Command Center** reporting one class-wide accuracy group. All session state lives in server memory — no database. See `D:\Texas History\Common_Build_Standards.md`.

## Run it locally

```bash
npm install          # cascades to server/ and client/ via postinstall (exFAT-safe, no workspaces)
npm run build        # builds the React client into client/dist
npm start            # node server/src/index.js — serves the built client + sockets on :4720
```

Then open:
- **Students:** <http://localhost:4720/>
- **Teacher Command Center:** <http://localhost:4720/#teacher> (create a session, share the 6-digit code)

For client hot-reload during development, run the server (`npm start`) and, in another terminal, `npm run dev:client` (Vite on :5175, proxying sockets to :4720).

```bash
npm test             # server test suite (content bank, balance, lifecycle, sensitivity, scoring)
```

## Deploy (Render) & embed (Wix)

- Already pushed to [github.com/Mystery-Revealed/empresario](https://github.com/Mystery-Revealed/empresario) (`master`). **Render deploy is still pending.**
- Render → New Blueprint Instance → connect the repo above. `render.yaml` is included: `buildCommand: npm install && npm run build`, `startCommand: node server/src/index.js`. Render sets `PORT`.
- In Wix: **Add → Embed Code → Embed a Site**, paste the Render HTTPS URL (~1000×720). Put the `#teacher` route on a **password-protected** Wix page; the in-app 4-digit PIN is a second layer.

## Layout

```
server/src/games/empresario.js   the game: 6 chapters, the answer key (verdicts/effects/feedback), the debrief
server/src/games/_stepGame.js    the shared step-game factory (createStepGame)
server/src/GameManager.js        sessions, roster, class accuracy, PDF data — engine (unchanged)
client/src/components/student/    Datapad (title/how/join), MatchView, ResultScreen
client/src/components/shared/     ColonyPanel (the colony-status SVG scene), MetersBar
client/src/components/teacher/    CommandCenter (code, approval, roster, PDF, end-session)
client/public/assets/images/      8 Higgsfield illustrations (title + 6 chapters + ending)
```

*Made for 7th Grade Texas History · TEKS 7.2E, 7.2F, 7.3A.*
