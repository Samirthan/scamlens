# Devpost form entries (copy and paste)

## Project name
ScamLens

## Elevator pitch
ScamLens checks suspicious SMS and WhatsApp messages in Sinhala, Tamil and English, explains the red flags in plain language, and tells users what to do next.

## Track
AI, Agentic Systems, Cybersecurity, and Dev Tools

## Built with (tags)
javascript, html5, css3, nodejs, regex, playwright, github, netlify

## "Try it out" links
- Live demo: [PASTE YOUR DEPLOYED URL]
- Code: [PASTE YOUR GITHUB REPO URL]

## Video demo link
[PASTE YOUR YOUTUBE/VIMEO URL] (see DEMO_SCRIPT.md)

---

## About the project (paste into the story box)

```markdown
## Inspiration
Scam messages in Sri Lanka are everywhere: fake parcel and customs notices, "verify your account" bank links, lottery prizes and WhatsApp job offers that pay thousands a day for liking videos. Most scam checkers only work well in English, but many of the people being targeted read Sinhala or Tamil. I wanted a tool that explains *why* a message is dangerous, in the language the person actually reads, instead of just saying "suspicious".

## What it does
Paste a message in Sinhala, Tamil or English and ScamLens returns:
- a **risk score** from 0 to 100 (low, medium or high)
- your message with the **red flags highlighted**
- a plain-language **explanation of each flag** in the reader's language
- the **links found**, marked suspicious or official
- **what to do next**, including how to report it to Sri Lanka CERT

The whole interface switches between English, සිංහල and தமிழ், and it automatically follows the language of the message you paste.

## How I built it
- **Detection engine (`rules.js`):** a rule-based engine written in plain JavaScript that runs in the browser and in Node. It combines keyword and pattern rules in three languages with URL analysis.
- **Message signals:** requests for an OTP/PIN/password, urgency, prize bait, account-suspension threats, fee requests, easy-money jobs, parcel/customs notices and "guaranteed" investments. Signals combine, so a parcel notice plus a fee request scores higher than either alone.
- **Link analysis:** URL shorteners, raw IP addresses, look-alike characters, unusual endings, and look-alike domains that imitate banks, telcos and couriers. Real official domains lower the score to cut false alarms.
- **Privacy by design:** everything runs client-side. No message ever leaves the device, and there is no server or database.
- **Testing:** a test runner with 15 synthetic messages (scams in three languages plus genuine messages) and unit checks. All pass.
- **Frontend:** a dependency-free HTML/CSS/JS app with light and dark mode and a mobile-friendly layout. The page is built with DOM text nodes, so pasted content can never inject markup.

## Challenges
- **Not flagging genuine messages.** A real bank SMS that says "Your OTP is 482913. Do not share it" contains the same words as a phishing message. I added negation handling in all three languages and only flag OTP requests when a request verb is present in English.
- **Sinhala and Tamil text matching.** Word boundaries do not work reliably for these scripts, so those rules use substring matching on word stems, and scripts are only scanned when they are present in the message.
- **Tuning scores.** I balanced the weights against the test set so scams land in "high", ambiguous messages in "medium" and genuine ones in "low".

## What I learned
Good scam detection is mostly about combinations of weak signals, and clear explanations matter as much as the verdict. A person who understands *why* something is a trick is protected from the next one too. I also learned how much care multilingual text handling needs.

## What's next
- Optional AI explanation layer for messages the rules cannot judge
- Support for transliterated Sinhala/Tamil (Singlish/Tanglish)
- A WhatsApp bot and an installable mobile app (PWA)
- Community-reported scam patterns
- Review of all translations by native speakers

*Built by J. Samirthan, Jasotharan Gaginth and Vidurshanan during GenHacks 2026.*
```

## Project media: suggested images (in /screenshots)
1. 1-home.png (landing page)
2. 2-english-bank-phishing.png
3. 3-sinhala-parcel-scam.png
4. 4-tamil-prize-scam.png
5. 5-genuine-message.png (shows it does not cry wolf)
