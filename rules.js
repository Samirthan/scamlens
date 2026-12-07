/*
 * ScamLens detection engine.
 * Rule-based, runs entirely client-side (browser) or in Node for tests.
 * Covers English, Sinhala and Tamil scam patterns plus URL analysis.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ScamLens = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* ---------- keyword rules ---------- */

  // Latin-script rules use regexes. Sinhala/Tamil use plain substrings
  // (word boundaries are unreliable for those scripts).
  const CATEGORIES = {
    urgency: {
      weight: 15,
      en: [
        /\b(urgent(ly)?|immediately|right away|act now|final notice|last chance|asap|limited time)\b/gi,
        /\bwithin \d+\s*(hours?|hrs?|minutes?|mins?)\b/gi,
        /\bexpires? (today|soon|tonight)\b/gi,
      ],
      si: ["හදිසි", "වහාම", "දැන්ම", "අවසන් අවස්ථාව", "පැය 24", "පැය 12"],
      ta: ["அவசர", "உடனடியாக", "இப்போதே", "கடைசி வாய்ப்பு", "24 மணி"],
    },
    prize: {
      weight: 25,
      en: [
        /\b(congratulations|you (have )?won|you are (a )?winner|lucky (draw|winner)|lottery|jackpot)\b/gi,
        /\b(claim your (prize|reward|gift)|free (gift|iphone|data|airtime))\b/gi,
      ],
      si: ["සුබ පැතුම්", "ජයග්‍රහණය", "ත්‍යාගය", "ත්‍යාග", "ලොතරැයි", "වාසනාවන්ත"],
      ta: ["வாழ்த்துக்கள்", "பரிசு", "லாட்டரி", "அதிர்ஷ்ட", "வெற்றி பெற்ற", "வென்றுள்ள"],
    },
    credentials: {
      weight: 35,
      // English: only when a request verb sits next to the secret
      en: [
        /\b(send|share|reply|enter|provide|give|submit|confirm|verify|update|type)\b[^.\n]{0,40}\b(otp|pin|password|cvv|card number|verification code|login details|security code)\b/gi,
        /\b(otp|pin|password|cvv|verification code|security code)\b[^.\n]{0,25}\b(to (verify|confirm|unlock|activate)|required|needed)\b/gi,
      ],
      si: ["OTP", "මුරපදය", "රහස් අංකය", "PIN", "CVV"],
      ta: ["OTP", "கடவுச்சொல்", "ரகசிய எண்", "PIN", "CVV"],
    },
    account: {
      weight: 25,
      en: [
        /\b(suspend(ed|ion)?|deactivat(ed|ion)|will be (blocked|closed|terminated|disabled|suspended|deactivated))\b/gi,
        /\b(account|card|sim|number|wallet)\b[^.\n]{0,30}\b(locked|blocked|limited|restricted|expired?|compromised)\b/gi,
        /\bunusual (activity|sign[- ]?in|login)\b/gi,
      ],
      si: ["අත්හිටුවා", "අත්හිටුවනු", "අවහිර", "සීමා කර", "ගිණුම අක්‍රිය"],
      ta: ["முடக்க", "இடைநிறுத்த", "தடை செய்ய", "கணக்கு செயலிழ"],
    },
    payment: {
      weight: 20,
      en: [
        /\b(processing|clearance|registration|delivery|handling|release|customs|admin|activation|redelivery) (fee|charge|duty|tax)s?\b/gi,
        /\bpay(ment)? (now|immediately|today|within)\b/gi,
        /\b(send money|advance payment|western union|bank transfer|top[- ]?up)\b/gi,
        /\bdeposit\b[^.\n]{0,25}\b(rs\.?|lkr|usd|\$|\d)/gi,
      ],
      si: ["ගාස්තු", "ගෙවන්න", "තැන්පත් කරන්න", "මුදල් එවන්න"],
      ta: ["கட்டணம்", "செலுத்த", "பணம் அனுப்ப", "வைப்பு"],
    },
    job: {
      weight: 25,
      en: [
        /\bwork from home\b/gi,
        /\b(earn|income|salary)\b[^\n]{0,35}\b(per|a|each|every) (day|week|hour)\b/gi,
        /\b(no experience|part[- ]time job|data entry job|lik(e|ing) (and )?(subscrib(e|ing)|videos?)|telegram (group|channel) job)\b/gi,
        /\bhiring (now|urgently)\b/gi,
      ],
      si: ["ගෙදර සිට", "දිනකට රු", "දිනකට රුපියල්", "පහසු ආදායම", "අමතර ආදායම", "අත්දැකීම් අවශ්‍ය නැත"],
      ta: ["வீட்டிலிருந்து", "தினமும் ரூ", "எளிதான வருமானம்", "கூடுதல் வருமானம்", "அனுபவம் தேவையில்லை"],
    },
    parcel: {
      weight: 15,
      en: [
        /\b(parcel|package|shipment|courier|customs|undelivered|delivery (failed|attempt|notice))\b/gi,
      ],
      si: ["පාර්සල", "රේගු", "බෙදාහැරීම"],
      ta: ["பார்சல்", "சுங்க", "டெலிவரி"],
    },
    invest: {
      weight: 30,
      en: [
        /\b(guaranteed (returns?|profits?|income)|double your money|risk[- ]free|100% profit|forex signals?|bitcoin|crypto(currency)?|usdt)\b/gi,
      ],
      si: ["සහතික ලාභ", "මුදල් දෙගුණ", "ක්‍රිප්ටෝ", "බිට්කොයින්"],
      ta: ["உத்தரவாத லாபம்", "பணம் இரட்டிப்பு", "கிரிப்டோ", "பிட்காயின்"],
    },
  };

  // Words that, near a credential keyword, mean "do NOT share" (a legit warning).
  const NEGATION = {
    en: /\b(do not|don'?t|dont|never|not)\b[^.\n]{0,25}$/i,
    si: ["නොගන්න", "නොදෙන්න", "නොකරන්න", "කිසිවෙකුට", "කිසිවකුට"],
    ta: ["வேண்டாம்", "யாருடனும்", "பகிர வேண்டாம்"],
  };

  // Click-pressure phrases (only counted when a link is present)
  const CLICK = {
    weight: 8,
    en: [/\b(click|tap|open|visit|log ?in|sign in)\b[^.\n]{0,30}\b(link|below|here|now|url|website)\b/gi, /\b(verify|update|confirm|claim)\b[^.\n]{0,15}\bnow\b/gi],
    si: ["ක්ලික්", "පහත සබැඳිය", "පහත ලින්ක්", "ලින්ක් එක"],
    ta: ["கிளிக்", "கீழே உள்ள இணைப்பை", "கீழுள்ள இணைப்பு", "இணைப்பை"],
  };

  /* ---------- URL analysis ---------- */

  const SHORTENERS = new Set([
    "bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly", "rb.gy", "is.gd",
    "shorturl.at", "ow.ly", "buff.ly", "tiny.cc", "rebrand.ly", "s.id", "t.ly",
  ]);
  const SUSPICIOUS_TLDS = new Set([
    "xyz", "top", "click", "icu", "buzz", "cfd", "sbs", "live", "vip", "work",
    "link", "site", "online", "shop", "monster", "rest", "gq", "tk", "ml", "cf",
  ]);
  const SECOND_LEVEL = new Set([
    "com.lk", "gov.lk", "org.lk", "net.lk", "edu.lk", "ac.lk", "co.uk", "com.au",
  ]);

  // Illustrative list of well-known brands and their official domains.
  // `exact` tokens must equal a whole label/part; others match as substrings.
  const BRANDS = [
    { tokens: ["combank", "commercialbank"], official: ["combank.lk", "combank.net"] },
    { tokens: ["boc", "bankofceylon"], exact: ["boc"], official: ["boc.lk"] },
    { tokens: ["peoplesbank"], official: ["peoplesbank.lk"] },
    { tokens: ["sampath"], official: ["sampath.lk"] },
    { tokens: ["hnb"], exact: ["hnb"], official: ["hnb.net", "hnb.lk"] },
    { tokens: ["seylan"], official: ["seylan.lk"] },
    { tokens: ["ndbbank"], official: ["ndbbank.com"] },
    { tokens: ["nationstrust"], official: ["nationstrust.com"] },
    { tokens: ["dialog"], official: ["dialog.lk"] },
    { tokens: ["mobitel", "sltmobitel"], official: ["mobitel.lk", "slt.lk", "sltmobitel.lk"] },
    { tokens: ["slt"], exact: ["slt"], official: ["slt.lk", "sltmobitel.lk"] },
    { tokens: ["hutch"], official: ["hutch.lk"] },
    { tokens: ["airtel"], official: ["airtel.lk"] },
    { tokens: ["leco"], exact: ["leco"], official: ["leco.lk"] },
    { tokens: ["ceb"], exact: ["ceb"], official: ["ceb.lk"] },
    { tokens: ["customs"], exact: ["customs"], official: ["customs.gov.lk"] },
    { tokens: ["ird"], exact: ["ird"], official: ["ird.gov.lk"] },
    { tokens: ["paypal"], official: ["paypal.com"] },
    { tokens: ["facebook"], official: ["facebook.com"] },
    { tokens: ["whatsapp"], official: ["whatsapp.com", "wa.me"] },
    { tokens: ["dhl"], exact: ["dhl"], official: ["dhl.com"] },
    { tokens: ["fedex"], official: ["fedex.com"] },
    { tokens: ["amazon"], official: ["amazon.com"] },
    { tokens: ["apple"], exact: ["apple"], official: ["apple.com"] },
    { tokens: ["microsoft"], official: ["microsoft.com"] },
    { tokens: ["netflix"], official: ["netflix.com"] },
  ];

  const URL_RE = new RegExp(
    "(?:https?:\\/\\/|www\\.)[^\\s<>\"')\\]]+|" +
      "\\b[a-z0-9-]+(?:\\.[a-z0-9-]+)*\\.(?:com|net|org|lk|xyz|top|click|icu|buzz|cfd|sbs|live|vip|work|info|link|site|online|shop|me|ly|gl|co|id|cc|tk|ml|gq|cf)\\b(?:\\/[^\\s<>\"')\\]]*)?",
    "gi"
  );

  function registeredDomain(host) {
    const labels = host.split(".").filter(Boolean);
    if (labels.length <= 2) return labels.join(".");
    const lastTwo = labels.slice(-2).join(".");
    if (SECOND_LEVEL.has(lastTwo)) return labels.slice(-3).join(".");
    return lastTwo;
  }

  function parseUrl(raw) {
    let text = raw.replace(/[.,;:!?]+$/, "");
    const hasHttp = /^http:\/\//i.test(text);
    const withScheme = /^https?:\/\//i.test(text) ? text : "http://" + text;
    let host = "";
    try {
      host = new URL(withScheme).hostname.toLowerCase();
    } catch (e) {
      return null;
    }
    host = host.replace(/^www\./, "");
    return { raw: text, host, domain: registeredDomain(host), insecure: hasHttp };
  }

  function brandMatch(host) {
    const parts = host.split(/[.\-]/).filter(Boolean);
    const compact = host.replace(/[.\-]/g, "");
    for (const b of BRANDS) {
      const exact = new Set(b.exact || []);
      for (const t of b.tokens) {
        const hit = exact.has(t) ? parts.includes(t) : compact.includes(t);
        if (hit) return b;
      }
    }
    return null;
  }

  function analyseUrl(u) {
    const flags = [];
    const tld = u.host.split(".").pop();
    const labels = u.host.split(".");
    let official = false;

    if (SHORTENERS.has(u.domain)) flags.push({ id: "shortener", weight: 15 });
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(u.host)) flags.push({ id: "ip", weight: 25 });
    if (u.host.includes("xn--")) flags.push({ id: "punycode", weight: 25 });
    if (SUSPICIOUS_TLDS.has(tld)) flags.push({ id: "tld", weight: 12 });
    if (u.insecure) flags.push({ id: "http", weight: 5 });
    if ((u.host.match(/-/g) || []).length >= 2 || labels.length >= 5)
      flags.push({ id: "structure", weight: 8 });

    const brand = brandMatch(u.host);
    if (brand) {
      if (brand.official.includes(u.domain)) official = true;
      else flags.push({ id: "lookalike", weight: 35 });
    }
    return { flags, official };
  }

  /* ---------- helpers ---------- */

  function detectLanguage(text) {
    const si = (text.match(/[඀-෿]/g) || []).length;
    const ta = (text.match(/[஀-௿]/g) || []).length;
    const la = (text.match(/[A-Za-z]/g) || []).length;
    if (si === 0 && ta === 0) return "en";
    if (si >= ta && si >= la * 0.3) return "si";
    if (ta > si && ta >= la * 0.3) return "ta";
    return si >= ta ? "si" : "ta";
  }

  function negated(text, start, end) {
    const before = text.slice(Math.max(0, start - 40), start);
    const around = text.slice(Math.max(0, start - 40), Math.min(text.length, end + 40));
    if (NEGATION.en.test(before)) return true;
    return NEGATION.si.some((w) => around.includes(w)) || NEGATION.ta.some((w) => around.includes(w));
  }

  function collectMatches(text, lowered, rules) {
    const out = [];
    for (const re of rules.en || []) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(text))) {
        out.push({ start: m.index, end: m.index + m[0].length });
        if (m[0].length === 0) re.lastIndex++;
      }
    }
    const scripts = [];
    if (/[\u0D80-\u0DFF]/.test(text)) scripts.push(rules.si);
    if (/[\u0B80-\u0BFF]/.test(text)) scripts.push(rules.ta);
    for (const list of scripts) {
      for (const w of list || []) {
        const needle = /^[A-Z0-9 ]+$/.test(w) ? w : w.toLowerCase();
        const hay = /^[A-Z0-9 ]+$/.test(w) ? text.toUpperCase() : lowered;
        let i = hay.indexOf(needle);
        while (i !== -1) {
          out.push({ start: i, end: i + needle.length });
          i = hay.indexOf(needle, i + needle.length);
        }
      }
    }
    return out;
  }

  /* ---------- main entry ---------- */

  function analyse(input) {
    const text = String(input || "").normalize("NFC");
    const lowered = text.toLowerCase();
    const lang = detectLanguage(text);
    const flags = [];
    const ranges = [];
    let score = 0;

    // URLs
    const urls = [];
    URL_RE.lastIndex = 0;
    let um;
    while ((um = URL_RE.exec(text))) {
      const parsed = parseUrl(um[0]);
      if (!parsed) continue;
      const a = analyseUrl(parsed);
      urls.push({ ...parsed, official: a.official, flags: a.flags.map((f) => f.id) });
      ranges.push({ start: um.index, end: um.index + parsed.raw.length, id: a.flags.length ? "link" : "linkok" });
      for (const f of a.flags) {
        if (!flags.some((x) => x.id === f.id && x.url === parsed.raw))
          flags.push({ id: f.id, kind: "url", url: parsed.raw, weight: f.weight });
      }
    }
    const hasUrl = urls.length > 0;

    // Keyword categories
    const hits = new Set();
    for (const [id, rules] of Object.entries(CATEGORIES)) {
      let matches = collectMatches(text, lowered, rules);
      if (id === "credentials") matches = matches.filter((m) => !negated(text, m.start, m.end));
      if (matches.length) {
        hits.add(id);
        // Several distinct hits in one category is a stronger signal
        const weight = rules.weight + (matches.length >= 3 ? 10 : 0);
        flags.push({ id, kind: "text", weight, count: matches.length });
        matches.forEach((m) => ranges.push({ ...m, id }));
      }
    }
    if (hasUrl) {
      const cm = collectMatches(text, lowered, CLICK);
      if (cm.length) {
        hits.add("click");
        flags.push({ id: "click", kind: "text", weight: CLICK.weight, count: cm.length });
        cm.forEach((m) => ranges.push({ ...m, id: "click" }));
      }
    }

    score = flags.reduce((s, f) => s + f.weight, 0);

    // Combination bonuses
    const bonus = [];
    if (hasUrl && hits.has("credentials")) bonus.push(10);
    if (hasUrl && hits.has("account")) bonus.push(10);
    if (hasUrl && hits.has("job")) bonus.push(10);
    if (hits.has("parcel") && hits.has("payment")) bonus.push(10);
    if (hits.has("prize") && (hits.has("payment") || hits.has("credentials"))) bonus.push(10);
    score += bonus.reduce((a, b) => a + b, 0);

    // Official, non-suspicious links reduce false alarms
    const allOfficial = hasUrl && urls.every((u) => u.official && u.flags.length === 0);
    if (allOfficial) score -= 10;

    score = Math.max(0, Math.min(100, score));
    const level = score >= 55 ? "high" : score >= 25 ? "medium" : "low";

    return {
      score,
      level,
      lang,
      flags,
      urls,
      ranges: extendToLetterEnd(mergeRanges(ranges), text),
      hasUrl,
    };
  }

  // Never end a highlight in the middle of a Sinhala/Tamil letter:
  // pull in any following combining vowel signs or marks.
  function extendToLetterEnd(ranges, text) {
    const mark = /^[஀-௿඀-෿]$/u;
    const combining = /\p{M}/u;
    for (const r of ranges) {
      while (r.end < text.length && combining.test(text[r.end]) && mark.test(text[r.end])) r.end++;
    }
    return ranges;
  }

  // Resolve overlapping highlight ranges (earlier start wins, link beats text)
  function mergeRanges(ranges) {
    const sorted = ranges.slice().sort((a, b) => a.start - b.start || b.end - a.end);
    const out = [];
    for (const r of sorted) {
      const last = out[out.length - 1];
      if (last && r.start < last.end) {
        if (r.end > last.end && r.id === last.id) last.end = r.end;
        continue;
      }
      out.push({ ...r });
    }
    return out;
  }

  return { analyse, detectLanguage, registeredDomain, parseUrl };
});
