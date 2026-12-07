# ScamLens

Check suspicious SMS and WhatsApp messages in **Sinhala, Tamil and English**. ScamLens highlights the red flags, explains each one in plain language, and tells you what to do next.

Everything runs in the browser. Messages are never sent to a server.

Demo video: [demo/demo.mp4](demo/demo.mp4)

Built for GenHacks 2026 (track: AI, Agentic Systems, Cybersecurity, and Dev Tools).

## Why

Scam messages (fake parcel notices, bank "verification" links, lottery prizes, easy-money job offers) are an everyday problem in Sri Lanka, but most scam checkers only work well in English. ScamLens explains *why* a message is dangerous in the language the reader actually uses.

## What it checks

**Message content** (Sinhala, Tamil, English keyword and pattern rules)
- Requests for an OTP, PIN or password (ignores genuine "do not share your OTP" warnings)
- Pressure and urgency
- Prize and lottery bait
- Threats to block or suspend an account
- Fee and payment requests
- Easy-money job offers
- Parcel and customs notices
- "Guaranteed" investment returns

**Links**
- URL shorteners, raw IP addresses, look-alike (punycode) characters
- Unusual endings (.top, .xyz, ...), too many hyphens or subdomains, plain http
- Look-alike domains that imitate a known brand (banks, telcos, couriers) but are not the brand's real domain
- Official domains lower the score to reduce false alarms

Each message gets a 0-100 risk score (low / medium / high), a highlighted copy of the message, the flags found, and a short action list that includes reporting to Sri Lanka CERT.

## Run it

No build step and no dependencies.

```bash
# open index.html in a browser, or serve the folder:
python3 -m http.server 8000     # then visit http://localhost:8000
```

## Test it

```bash
node tests/test.js
```

Runs unit checks plus 15 synthetic messages (scams in three languages and genuine messages) from `tests/samples.json`.

## Deploy (free)

- **GitHub Pages:** push this folder to a repo, then Settings > Pages > deploy from the `main` branch root.
- **Netlify Drop:** drag the folder onto https://app.netlify.com/drop.

## Project layout

| File | Purpose |
|---|---|
| `rules.js` | Detection engine (runs in browser and Node) |
| `app.js`, `index.html`, `style.css` | Trilingual web interface |
| `tests/` | Test runner and synthetic sample messages |

## How scoring works

Each signal has a weight (for example OTP request 35, look-alike domain 35, urgency 15). Several hits in one category add a bonus, and combinations (such as a parcel notice plus a fee, or a prize plus an OTP request) add more. Score 55+ is high, 25-54 is medium. The weights live at the top of `rules.js` and are easy to tune.

## Limitations (honest)

- It is a rule-based helper, not a guarantee. A low score does not prove a message is safe.
- Sinhala and Tamil coverage is keyword-based, so unusual spellings, transliterated "Singlish/Tanglish" and new scam wording can be missed.
- The brand list is illustrative and should be verified and extended before real-world use.
- UI translations should be reviewed by native speakers.
- Tests use synthetic messages only; no real people's messages are collected or stored.

## Roadmap

- Optional AI explanation layer for messages the rules cannot judge
- Transliterated Sinhala/Tamil support
- WhatsApp bot and mobile-friendly install (PWA)
- Community-reported scam patterns

## Team

- J. Samirthan
- Jasotharan Gaginth
- Vidurshanan

## License

MIT
