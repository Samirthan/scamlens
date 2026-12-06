(function () {
  "use strict";

  /* ---------- UI text (English / Sinhala / Tamil) ---------- */
  const T = {
    en: {
      title: "Is this message a scam?",
      sub: "Paste an SMS or WhatsApp message in Sinhala, Tamil or English. ScamLens points out the red flags and tells you what to do.",
      placeholder: "Paste the suspicious message here...",
      check: "Check message",
      clear: "Clear",
      tryIt: "Try an example:",
      privacy: "Everything runs in your browser. Your message is never sent anywhere.",
      score: "Risk score",
      highlight: "Your message, highlighted",
      flags: "Red flags found",
      links: "Links found",
      advice: "What to do",
      noFlags: "No strong scam signs were found.",
      linkBad: "suspicious",
      linkOk: "official domain",
      foot: "ScamLens is a helper, not a guarantee. When in doubt, contact the organisation using the number on their official website or your card.",
      verdict: {
        high: "High risk: very likely a scam",
        medium: "Suspicious: be careful",
        low: "No strong scam signs found",
      },
      note: {
        high: "Do not click, reply or pay.",
        medium: "Some warning signs are present. Verify before acting.",
        low: "This does not prove it is safe. When in doubt, contact the sender through their official number.",
      },
      adviceList: [
        "Do not click any link or call back numbers in the message.",
        "Never share OTPs, PINs or passwords. Real banks never ask for them.",
        "Contact the organisation using the number on their official website or your card.",
        "If you already shared details or paid, tell your bank immediately and report it to Sri Lanka CERT (cert.gov.lk).",
      ],
    },
    si: {
      title: "මේ පණිවිඩය වංචාවක්ද?",
      sub: "සිංහල, දෙමළ හෝ ඉංග්‍රීසි SMS හෝ WhatsApp පණිවිඩයක් අලවන්න. ScamLens අවවාද ලකුණු පෙන්වා ඔබට කළ යුත්ත පවසයි.",
      placeholder: "සැක සහිත පණිවිඩය මෙතැන අලවන්න...",
      check: "පරීක්ෂා කරන්න",
      clear: "මකන්න",
      tryIt: "උදාහරණයක් උත්සාහ කරන්න:",
      privacy: "සියල්ල ඔබේ බ්‍රවුසරය තුළම සිදුවේ. ඔබේ පණිවිඩය වෙනත් තැනකට යවන්නේ නැත.",
      score: "අවදානම් ලකුණු",
      highlight: "උද්දීපනය කළ ඔබේ පණිවිඩය",
      flags: "හමු වූ අවවාද ලකුණු",
      links: "හමු වූ සබැඳි",
      advice: "කළ යුත්තේ",
      noFlags: "වංචා ලකුණු බලවත් ලෙස හමු නොවීය.",
      linkBad: "සැක සහිතයි",
      linkOk: "නිල වසම",
      foot: "ScamLens යනු උපකාරකයක් පමණි, සහතිකයක් නොවේ. සැක ඇත්නම් ආයතනයේ නිල වෙබ් අඩවියේ හෝ ඔබේ කාඩ්පතේ ඇති අංකයෙන් සම්බන්ධ වන්න.",
      verdict: {
        high: "ඉහළ අවදානම: වංචාවක් වීමට ඉඩ වැඩියි",
        medium: "සැක සහිතයි: පරෙස්සම් වන්න",
        low: "වංචා ලකුණු බලවත් ලෙස හමු නොවීය",
      },
      note: {
        high: "ක්ලික් නොකරන්න, පිළිතුරු නොදෙන්න, මුදල් නොගෙවන්න.",
        medium: "අවවාද ලකුණු කිහිපයක් තිබේ. ක්‍රියා කිරීමට පෙර තහවුරු කරගන්න.",
        low: "මෙය ආරක්ෂිත බව ඔප්පු නොකරයි. සැක ඇත්නම් එවූ ආයතනයේ නිල අංකයෙන් සම්බන්ධ වන්න.",
      },
      adviceList: [
        "පණිවිඩයේ ඇති කිසිදු සබැඳියක් ක්ලික් නොකරන්න, එහි ඇති අංකවලට ඇමතුම් නොදෙන්න.",
        "OTP, PIN හෝ මුරපද කිසිවිටක් බෙදා නොගන්න. සැබෑ බැංකු ඒවා ඉල්ලන්නේ නැත.",
        "ආයතනයේ නිල වෙබ් අඩවියේ හෝ ඔබේ කාඩ්පතේ ඇති අංකයෙන් සම්බන්ධ වන්න.",
        "ඔබ දැනටමත් තොරතුරු දුන්නේ හෝ මුදල් ගෙවූයේ නම්, වහාම ඔබේ බැංකුවට දැනුම් දී Sri Lanka CERT (cert.gov.lk) වෙත වාර්තා කරන්න.",
      ],
    },
    ta: {
      title: "இந்தச் செய்தி மோசடியா?",
      sub: "சிங்களம், தமிழ் அல்லது ஆங்கிலத்தில் உள்ள SMS அல்லது WhatsApp செய்தியை ஒட்டவும். ScamLens எச்சரிக்கை அறிகுறிகளைக் காட்டி என்ன செய்ய வேண்டும் என்று சொல்லும்.",
      placeholder: "சந்தேகத்திற்குரிய செய்தியை இங்கே ஒட்டவும்...",
      check: "சரிபார்",
      clear: "அழி",
      tryIt: "ஓர் எடுத்துக்காட்டை முயற்சிக்கவும்:",
      privacy: "அனைத்தும் உங்கள் உலாவியிலேயே நடைபெறுகிறது. உங்கள் செய்தி வேறெங்கும் அனுப்பப்படாது.",
      score: "ஆபத்து மதிப்பெண்",
      highlight: "முன்னிலைப்படுத்தப்பட்ட உங்கள் செய்தி",
      flags: "கண்டறியப்பட்ட எச்சரிக்கை அறிகுறிகள்",
      links: "கண்டறியப்பட்ட இணைப்புகள்",
      advice: "செய்ய வேண்டியவை",
      noFlags: "வலுவான மோசடி அறிகுறிகள் எதுவும் இல்லை.",
      linkBad: "சந்தேகத்திற்குரியது",
      linkOk: "அதிகாரப்பூர்வ டொமைன்",
      foot: "ScamLens ஒரு உதவியாளர் மட்டுமே, உத்தரவாதம் அல்ல. சந்தேகம் இருந்தால் நிறுவனத்தின் அதிகாரப்பூர்வ இணையதளத்தில் அல்லது உங்கள் அட்டையில் உள்ள எண்ணில் தொடர்பு கொள்ளுங்கள்.",
      verdict: {
        high: "அதிக ஆபத்து: மோசடியாக இருக்க வாய்ப்பு அதிகம்",
        medium: "சந்தேகத்திற்குரியது: கவனமாக இருங்கள்",
        low: "வலுவான மோசடி அறிகுறிகள் இல்லை",
      },
      note: {
        high: "கிளிக் செய்யாதீர்கள், பதிலளிக்காதீர்கள், பணம் செலுத்தாதீர்கள்.",
        medium: "சில எச்சரிக்கை அறிகுறிகள் உள்ளன. செயல்படும் முன் உறுதிசெய்யுங்கள்.",
        low: "இது பாதுகாப்பானது என்பதை நிரூபிக்காது. சந்தேகம் இருந்தால் அனுப்பியவரின் அதிகாரப்பூர்வ எண்ணில் தொடர்பு கொள்ளுங்கள்.",
      },
      adviceList: [
        "செய்தியில் உள்ள எந்த இணைப்பையும் கிளிக் செய்யாதீர்கள்; அதிலுள்ள எண்ணுக்கு அழைக்காதீர்கள்.",
        "OTP, PIN, கடவுச்சொல்லை யாரிடமும் பகிராதீர்கள். உண்மையான வங்கிகள் இவற்றைக் கேட்காது.",
        "நிறுவனத்தின் அதிகாரப்பூர்வ இணையதளத்தில் அல்லது உங்கள் அட்டையில் உள்ள எண்ணில் தொடர்பு கொள்ளுங்கள்.",
        "ஏற்கனவே விவரங்களைப் பகிர்ந்திருந்தாலோ பணம் செலுத்தியிருந்தாலோ, உடனே உங்கள் வங்கிக்குத் தெரிவித்து Sri Lanka CERT (cert.gov.lk)-க்கு புகாரளியுங்கள்.",
      ],
    },
  };

  const FLAGS = {
    credentials: {
      en: ["Asks for an OTP, PIN or password", "Real banks and companies never ask you to send an OTP, PIN or password."],
      si: ["OTP, PIN හෝ මුරපදය ඉල්ලීම", "සැබෑ බැංකු සහ ආයතන ඔබෙන් OTP, PIN හෝ මුරපදය කිසිවිටක් ඉල්ලන්නේ නැත."],
      ta: ["OTP, PIN அல்லது கடவுச்சொல் கேட்கிறது", "உண்மையான வங்கிகளும் நிறுவனங்களும் OTP, PIN அல்லது கடவுச்சொல்லை ஒருபோதும் கேட்காது."],
    },
    urgency: {
      en: ["Pressure to act immediately", "Scammers rush you so you do not stop to think."],
      si: ["වහාම ක්‍රියා කිරීමට පීඩනය", "ඔබ සිතා බැලීමට පෙර ක්‍රියා කරවීමට වංචාකරුවන් ඔබව ඉක්මන් කරවයි."],
      ta: ["உடனே செயல்பட அழுத்தம்", "நீங்கள் யோசிப்பதற்குள் செயல்பட வைக்க மோசடிக்காரர்கள் அவசரப்படுத்துகிறார்கள்."],
    },
    prize: {
      en: ["Too-good-to-be-true prize", "You cannot win a lottery you never entered."],
      si: ["ත්‍යාග / ජයග්‍රහණ ප්‍රලෝභනය", "ඔබ ඇතුළත් නොවූ ලොතරැයියක් ඔබට දිනිය නොහැක."],
      ta: ["பரிசு / வெற்றி ஆசை வார்த்தை", "நீங்கள் பங்கேற்காத லாட்டரியில் உங்களால் வெல்ல முடியாது."],
    },
    account: {
      en: ["Threat to block or suspend your account", "Fear of losing access is a common trick to make you click."],
      si: ["ගිණුම අවහිර කරන බවට තර්ජනය", "ගිණුමට ප්‍රවේශය අහිමි වේ යැයි බිය ගැන්වීම ක්ලික් කරවීමේ සුලභ උපායකි."],
      ta: ["கணக்கு முடக்கப்படும் என்ற அச்சுறுத்தல்", "அணுகலை இழப்பீர்கள் என்ற பயம் உங்களை கிளிக் செய்ய வைக்கும் பொதுவான தந்திரம்."],
    },
    payment: {
      en: ["Asks for a fee or payment", "Unexpected fees to 'release' something are a classic scam."],
      si: ["ගාස්තුවක් හෝ ගෙවීමක් ඉල්ලීම", "යම් දෙයක් 'නිදහස් කිරීමට' අනපේක්ෂිත ගාස්තු ඉල්ලීම සුලභ වංචාවකි."],
      ta: ["கட்டணம் அல்லது பணம் கேட்கிறது", "ஒன்றை 'விடுவிக்க' எதிர்பாராத கட்டணம் கேட்பது பிரபலமான மோசடி."],
    },
    job: {
      en: ["Easy-money job offer", "Real jobs do not pay large daily amounts for simple tasks like liking videos."],
      si: ["පහසු මුදල් ආදායම් රැකියා දැන්වීම", "සැබෑ රැකියා වීඩියෝ ලයික් කිරීම වැනි සරල දේට විශාල දෛනික මුදල් ගෙවන්නේ නැත."],
      ta: ["எளிதான வருமான வேலை வாய்ப்பு", "வீடியோக்களுக்கு லைக் போடுவது போன்ற எளிய வேலைகளுக்கு உண்மையான வேலைகள் பெரிய தொகை தராது."],
    },
    parcel: {
      en: ["Parcel or customs notice", "Check with the courier directly. Do not use links from unexpected messages."],
      si: ["පාර්සල් / රේගු දැන්වීමක්", "ප්‍රවාහන සමාගමෙන් කෙළින්ම විමසන්න. අනපේක්ෂිත පණිවිඩවල සබැඳි භාවිතා නොකරන්න."],
      ta: ["பார்சல் / சுங்க அறிவிப்பு", "கூரியர் நிறுவனத்திடம் நேரடியாக விசாரியுங்கள். எதிர்பாராத செய்தியில் உள்ள இணைப்புகளைப் பயன்படுத்தாதீர்கள்."],
    },
    invest: {
      en: ["Guaranteed investment returns", "Guaranteed profits do not exist. High returns always carry risk."],
      si: ["සහතික ලාභ ලබාදෙන ආයෝජන", "සහතික ලාභ නැත. ඉහළ ප්‍රතිලාභවලට සැමවිටම අවදානමක් ඇත."],
      ta: ["உத்தரவாத லாபம் தரும் முதலீடு", "உத்தரவாத லாபம் என்பது இல்லை. அதிக வருமானத்துடன் எப்போதும் ஆபத்தும் இருக்கும்."],
    },
    click: {
      en: ["Pushes you to click a link", "The message pushes you to open a link."],
      si: ["සබැඳියක් ක්ලික් කිරීමට යොමු කිරීම", "පණිවිඩය සබැඳියක් විවෘත කිරීමට ඔබව පොළඹවයි."],
      ta: ["இணைப்பை கிளிக் செய்ய தூண்டுகிறது", "இணைப்பைத் திறக்கும்படி செய்தி உங்களைத் தூண்டுகிறது."],
    },
    lookalike: {
      en: ["Link imitates a known brand", "The domain contains a known brand name but is not that brand's real website."],
      si: ["සබැඳිය ප්‍රසිද්ධ ආයතනයක් අනුකරණය කරයි", "වසමේ ප්‍රසිද්ධ ආයතනයක නමක් තිබුණත් එය එම ආයතනයේ සැබෑ වෙබ් අඩවිය නොවේ."],
      ta: ["இணைப்பு அறியப்பட்ட நிறுவனத்தைப் போல் நடிக்கிறது", "இந்த டொமைனில் அறியப்பட்ட நிறுவனத்தின் பெயர் இருந்தாலும் அது அந்நிறுவனத்தின் உண்மையான இணையதளம் அல்ல."],
    },
    shortener: {
      en: ["Shortened link hides the real address", "You cannot see where it really leads."],
      si: ["කෙටි කළ සබැඳිය සැබෑ ලිපිනය සඟවයි", "එය සැබෑවටම යොමු වන්නේ කොතැනටදැයි ඔබට නොපෙනේ."],
      ta: ["சுருக்கிய இணைப்பு உண்மையான முகவரியை மறைக்கிறது", "அது உண்மையில் எங்கு செல்கிறது என்பது உங்களுக்குத் தெரியாது."],
    },
    tld: {
      en: ["Unusual link ending", ""],
      si: ["අසාමාන්‍ය සබැඳි අගය", ""],
      ta: ["வழக்கத்திற்கு மாறான இணைப்பு முடிவு", ""],
    },
    ip: {
      en: ["Link uses a raw IP address", ""],
      si: ["සබැඳිය IP ලිපිනයක් භාවිතා කරයි", ""],
      ta: ["இணைப்பு IP முகவரியைப் பயன்படுத்துகிறது", ""],
    },
    punycode: {
      en: ["Link uses look-alike characters", ""],
      si: ["සබැඳිය සමාන පෙනුමැති අකුරු භාවිතා කරයි", ""],
      ta: ["இணைப்பு ஒத்த தோற்ற எழுத்துக்களைப் பயன்படுத்துகிறது", ""],
    },
    http: {
      en: ["Link is not encrypted (http)", ""],
      si: ["සබැඳිය සංකේතනය වී නැත (http)", ""],
      ta: ["இணைப்பு குறியாக்கம் செய்யப்படவில்லை (http)", ""],
    },
    structure: {
      en: ["Too many hyphens or subdomains", ""],
      si: ["ඉතා වැඩි ඉරි හෝ උප වසම්", ""],
      ta: ["அதிக ஹைபன் அல்லது துணை டொமைன்கள்", ""],
    },
  };

  const SAMPLES = [
    { label: "Bank (EN)", text: "URGENT: Your Commercial Bank account will be suspended in 24 hours. Verify now: http://combank-secure-login.top/verify and enter your OTP." },
    { label: "පාර්සල් (සිං)", text: "ඔබේ පාර්සලය රේගුවේ රඳවා ඇත. වහාම රු. 350 ක ගාස්තුවක් ගෙවන්න: http://bit.ly/3xYzAbc" },
    { label: "பரிசு (த)", text: "வாழ்த்துக்கள்! நீங்கள் ரூ. 5,000,000 லாட்டரி பரிசு வென்றுள்ளீர்கள். உடனடியாக உங்கள் OTP ஐ அனுப்பி கீழே உள்ள இணைப்பை கிளிக் செய்யுங்கள்: http://claim-prize.xyz" },
    { label: "Genuine", text: "Your Dialog bill of Rs. 1,250 is due on 15 Dec. Pay via the MyDialog app or visit https://www.dialog.lk" },
  ];

  /* ---------- state + helpers ---------- */
  const $ = (id) => document.getElementById(id);
  let lang = "en";
  let userChose = false;
  let lastResult = null;
  let lastText = "";

  function severity(w) {
    return w >= 25 ? "high" : w >= 15 ? "med" : "low";
  }

  function setText() {
    const t = T[lang];
    document.documentElement.lang = lang;
    $("t-title").textContent = t.title;
    $("t-sub").textContent = t.sub;
    $("msg").placeholder = t.placeholder;
    $("check").textContent = t.check;
    $("clear").textContent = t.clear;
    $("t-try").textContent = t.tryIt;
    $("t-privacy").textContent = t.privacy;
    $("t-score").textContent = t.score;
    $("t-highlight").textContent = t.highlight;
    $("t-flags").textContent = t.flags;
    $("t-links").textContent = t.links;
    $("t-advice").textContent = t.advice;
    $("t-foot").textContent = t.foot;
    document.querySelectorAll(".lang").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    if (lastResult) render(lastResult, lastText);
  }

  function render(r, text) {
    const t = T[lang];
    const res = $("result");
    res.classList.remove("hidden", "level-high", "level-medium", "level-low");
    res.classList.add("level-" + r.level);
    $("meter").style.setProperty("--p", r.score);
    $("meter-num").textContent = r.score;
    $("verdict").textContent = t.verdict[r.level];
    $("verdict-note").textContent = t.note[r.level];

    // highlighted message (built with DOM nodes, never innerHTML)
    const box = $("highlighted");
    box.textContent = "";
    let pos = 0;
    for (const g of r.ranges) {
      if (g.start > pos) box.appendChild(document.createTextNode(text.slice(pos, g.start)));
      const m = document.createElement("mark");
      if (g.id === "link" || g.id === "linkok") m.className = g.id;
      m.textContent = text.slice(g.start, g.end);
      const info = FLAGS[g.id];
      if (info) m.title = info[lang][0];
      box.appendChild(m);
      pos = g.end;
    }
    if (pos < text.length) box.appendChild(document.createTextNode(text.slice(pos)));

    // flags (dedupe by id)
    const ul = $("flags");
    ul.textContent = "";
    const seen = new Set();
    const shown = r.flags.filter((f) => FLAGS[f.id] && !seen.has(f.id) && seen.add(f.id));
    shown.sort((a, b) => b.weight - a.weight);
    if (!shown.length) {
      const li = document.createElement("li");
      li.className = "sev-low";
      li.textContent = t.noFlags;
      ul.appendChild(li);
    }
    for (const f of shown) {
      const li = document.createElement("li");
      li.className = "sev-" + severity(f.weight);
      const strong = document.createElement("strong");
      strong.textContent = FLAGS[f.id][lang][0];
      li.appendChild(strong);
      if (FLAGS[f.id][lang][1]) {
        const why = document.createElement("span");
        why.className = "why";
        why.textContent = FLAGS[f.id][lang][1];
        li.appendChild(why);
      }
      ul.appendChild(li);
    }

    // links
    $("links-wrap").classList.toggle("hidden", !r.urls.length);
    const lu = $("links");
    lu.textContent = "";
    for (const u of r.urls) {
      const li = document.createElement("li");
      li.textContent = u.raw;
      const tag = document.createElement("span");
      const bad = u.flags.length > 0;
      tag.className = "tag " + (bad ? "bad" : "good");
      tag.textContent = bad ? t.linkBad : u.official ? t.linkOk : "OK";
      li.appendChild(tag);
      lu.appendChild(li);
    }

    // advice
    $("advice-wrap").classList.toggle("hidden", r.level === "low");
    const ol = $("advice");
    ol.textContent = "";
    for (const a of t.adviceList) {
      const li = document.createElement("li");
      li.textContent = a;
      ol.appendChild(li);
    }
  }

  function run() {
    const text = $("msg").value;
    if (!text.trim()) return;
    const r = window.ScamLens.analyse(text);
    lastResult = r;
    lastText = text;
    if (!userChose) lang = r.lang;
    setText();
    $("result").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ---------- wiring ---------- */
  document.querySelectorAll(".lang").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      userChose = true;
      setText();
    })
  );
  $("check").addEventListener("click", run);
  $("clear").addEventListener("click", () => {
    $("msg").value = "";
    lastResult = null;
    $("result").classList.add("hidden");
    $("msg").focus();
  });
  $("msg").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") run();
  });
  const sampleBox = $("samples");
  SAMPLES.forEach((s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sample";
    b.textContent = s.label;
    b.addEventListener("click", () => {
      $("msg").value = s.text;
      run();
    });
    sampleBox.appendChild(b);
  });

  setText();
})();
