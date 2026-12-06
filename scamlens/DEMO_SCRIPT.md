# 3-minute demo video script

Record your screen (OBS, Loom or the built-in recorder) with the app open. Upload to YouTube or Vimeo, turn embedding ON, and paste the link into Devpost. Keep it under 3:00.

## 0:00 - 0:20 The problem (talking, show landing page)
"Scam messages are everywhere in Sri Lanka: fake parcel notices, bank links, lottery prizes. But most scam checkers only work in English. I built ScamLens, which checks messages in Sinhala, Tamil and English, and explains why they are dangerous."

## 0:20 - 1:00 English bank phishing (click "Bank (EN)")
- Point at the score (100, high risk) and the highlighted message.
- "It spots the urgency, the account-suspension threat and the OTP request."
- Point at the link: "The key catch: this domain contains 'combank' but is not Commercial Bank's real website, and it ends in .top."
- Show "What to do".

## 1:00 - 1:40 Sinhala parcel scam (click "පාර්සල් (සිං)")
- "The interface switches to Sinhala automatically because the message is in Sinhala."
- "It flags the fake customs notice, the fee request, the pressure to act now, and the shortened link that hides the real address."

## 1:40 - 2:10 Tamil prize scam (click "பரிசு (த)")
- "Same for Tamil: a lottery prize that asks for your OTP. High risk, explained in Tamil."
- Optionally click the English button to show the language switch.

## 2:10 - 2:30 Genuine message (click "Genuine")
- "It does not cry wolf. A real Dialog bill reminder with the official dialog.lk link scores zero."
- Optional: paste a real OTP message with "Do not share" to show it is not flagged.

## 2:30 - 2:50 How it works (show README or code briefly)
- "It is a rule engine in plain JavaScript: keyword rules in three languages plus URL analysis. Everything runs in the browser, so no message ever leaves the device. I tested it with 15 synthetic messages and all pass."

## 2:50 - 3:00 Close
"ScamLens: scam protection in the language people actually read. Next: an AI explanation layer, a WhatsApp bot and more languages. Thank you."

## Tips
- Speak slowly, zoom the browser to 110-125% so text is readable.
- Do a dry run first. Show the app working in the first 30 seconds.
- Do not show real people's personal messages.
