// Faizan-e-Ahle Sunnat - Version 2.0 (Animations, Multi-Language, Modules & Deeni AI)

let tasbihCount = parseInt(localStorage.getItem("faizan_tasbih") || "0", 10);
let tasbihTarget = 33;

// 1. Multi-Language Dictionary
const translations = {
  hinglish: {
    appTitle: "Faizan-e-Ahle Sunnat",
    heroSub: "Aaj ke Namaz Timings (Hanafi)",
    namazTitle: "Namaz Timings",
    azanBtn: "Phone se Custom Azan Lagayein",
    modulesTitle: "Deeni Modules",
    modQuran: "Quran Pak",
    modQaida: "Madani Qaida",
    modNaat: "Hindi Naat",
    modMasail: "Masail & Waqiat",
    qiblaTitle: "Real Qibla Compass",
    qiblaHint: "Phone ko seedha rakhein aur laal teer ko Qibla ki taraf milayein.",
    tasbihTitle: "Digital Tasbih",
    tapText: "TAP KAREIN",
    resetBtn: "Reset Counter",
    aiTitle: "Faizan Deeni AI",
    themeTitle: "Theme Badlein",
    aboutTitle: "About App & Developer",
    navNamaz: "Namaz",
    navQibla: "Qibla",
    navTasbih: "Tasbih",
    navAI: "Deeni AI",
    navMore: "More"
  },
  hi: {
    appTitle: "फ़ैज़ान-ए-अहले सुन्नत",
    heroSub: "आज के नमाज़ का वक़्त (हनफ़ी)",
    namazTitle: "नमाज़ का वक़्त",
    azanBtn: "फ़ोन से कस्टम अज़ान लगाएं",
    modulesTitle: "दीनी मॉड्यूल",
    modQuran: "क़ुरआन पाक",
    modQaida: "मदनी क़ायदा",
    modNaat: "हिंदी नात",
    modMasail: "मसाइल और वाक़ियात",
    qiblaTitle: "क़िबला कंपास",
    qiblaHint: "फ़ोन को सीधा रखें और लाल तीर को क़िबला की तरफ़ मिलाएं।",
    tasbihTitle: "डिजिटल तस्बीह",
    tapText: "टैप करें",
    resetBtn: "रीसेट करें",
    aiTitle: "फ़ैज़ान दीनी AI",
    themeTitle: "थीम बदलें",
    aboutTitle: "ऐप और डेवलपर के बारे में",
    navNamaz: "नमाज़",
    navQibla: "क़िबला",
    navTasbih: "तस्बीह",
    navAI: "दीनी AI",
    navMore: "अन्य"
  },
  ur: {
    appTitle: "فیضانِ اہلِ سنت",
    heroSub: "آج کے اوقاتِ نماز (حنفی)",
    namazTitle: "اوقاتِ نماز",
    azanBtn: "فون سے اپنی اذان لگائیں",
    modulesTitle: "دینی ماڈیولز",
    modQuran: "قرآن پاک",
    modQaida: "مدنی قاعدہ",
    modNaat: "نعت شریف",
    modMasail: "مسائل و واقعات",
    qiblaTitle: "قبلہ نما",
    qiblaHint: "فون کو سیدھا رکھیں اور سرخ تیر کو قبلہ کی طرف ملائیں۔",
    tasbihTitle: "ڈیجیٹل تسبیح",
    tapText: "ٹیپ کریں",
    resetBtn: "ری سیٹ",
    aiTitle: "فیضان دینی AI",
    themeTitle: "تھیم تبدیل کریں",
    aboutTitle: "ایپ اور ڈویلپر",
    navNamaz: "نماز",
    navQibla: "قبلہ",
    navTasbih: "تسبیح",
    navAI: "دینی AI",
    navMore: "مزید"
  },
  en: {
    appTitle: "Faizan-e-Ahle Sunnat",
    heroSub: "Today's Prayer Timings (Hanafi)",
    namazTitle: "Prayer Timings",
    azanBtn: "Set Custom Azan Audio",
    modulesTitle: "Islamic Modules",
    modQuran: "Holy Quran",
    modQaida: "Madani Qaida",
    modNaat: "Naat Library",
    modMasail: "Masail & Stories",
    qiblaTitle: "Real Qibla Compass",
    qiblaHint: "Hold your phone flat and align the red arrow towards Qibla.",
    tasbihTitle: "Digital Tasbih",
    tapText: "TAP HERE",
    resetBtn: "Reset Counter",
    aiTitle: "Faizan Islamic AI",
    themeTitle: "Change Theme",
    aboutTitle: "About App & Developer",
    navNamaz: "Namaz",
    navQibla: "Qibla",
    navTasbih: "Tasbih",
    navAI: "AI Guide",
    navMore: "More"
  }
};

function changeLanguage(lang) {
  const dict = translations[lang] || translations.hinglish;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerText = dict[key];
  });
  localStorage.setItem("faizan_lang", lang);
}

// 2. Navigation Switcher
function switchTab(tabName, btn) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("screen-" + tabName).classList.add("active");
  btn.classList.add("active");
}

// 3. Date & Trial Tracker
function initTrialAndDate() {
  const today = new Date();
  document.getElementById("todayDate").innerText = today.toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });

  let start = localStorage.getItem("faizan_trial_start");
  if (!start) {
    start = Date.now().toString();
    localStorage.setItem("faizan_trial_start", start);
  }
  const daysPassed = Math.floor((Date.now() - parseInt(start, 10)) / (1000 * 60 * 60 * 24));
  const daysLeft = Math.max(0, 5 - daysPassed);
  document.getElementById("trialBadge").innerText =
    daysLeft > 0 ? `Trial: ${daysLeft} Din Baqi` : "Subscription Required";
}

// 4. Live GPS & Namaz Timings
function loadNamazTimings() {
  const locText = document.getElementById("locationText");
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        locText.innerText = `GPS Active (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
        fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=1&school=1`)
          .then(res => res.json())
          .then(data => {
            if (data && data.data && data.data.timings) {
              const t = data.data.timings;
              document.getElementById("time-fajr").innerText = t.Fajr;
              document.getElementById("time-dhuhr").innerText = t.Dhuhr;
              document.getElementById("time-asr").innerText = t.Asr;
              document.getElementById("time-maghrib").innerText = t.Maghrib;
              document.getElementById("time-isha").innerText = t.Isha;
            }
          })
          .catch(() => { locText.innerText = "Jodhpur / India (Offline)"; });
      },
      () => { locText.innerText = "Jodhpur / India (Default)"; }
    );
  }
}

// 5. Qibla Compass
window.onCompassUpdate = function (degree) {
  const needle = document.getElementById("compassNeedle");
  const degEl = document.getElementById("qiblaDeg");
  const statusEl = document.getElementById("qiblaStatus");
  if (needle && degEl) {
    const qiblaAngle = 268;
    const rotate = qiblaAngle - degree;
    needle.style.transform = `rotate(${rotate}deg)`;
    degEl.innerText = `${degree}°`;
    const diff = Math.abs(((rotate % 360) + 540) % 360 - 180);
    if (diff > 170) {
      statusEl.innerText = "✅ Qibla Sharif Bilkul Seedha Hai!";
    } else {
      statusEl.innerText = "Laal teer ko upar ki taraf milayein";
    }
  }
};

// 6. Animated Digital Tasbih
function updateTasbihUI() {
  document.getElementById("tasbihCount").innerText = tasbihCount;
  document.getElementById("tasbihTarget").innerText = `Target: ${tasbihTarget}`;
  const circle = document.getElementById("tasbihProgress");
  if (circle) {
    const progress = Math.min(tasbihCount / tasbihTarget, 1);
    circle.style.strokeDashoffset = 565 - 565 * progress;
  }
}

function tapTasbih() {
  tasbihCount++;
  localStorage.setItem("faizan_tasbih", tasbihCount);
  updateTasbihUI();
  if (window.AndroidBridge && window.AndroidBridge.vibrate) {
    window.AndroidBridge.vibrate(tasbihCount === tasbihTarget ? 120 : 35);
  }
}

function changeZikr() {
  const sel = document.getElementById("zikrSelect");
  tasbihTarget = parseInt(sel.value, 10) || 33;
  resetTasbih();
}

function resetTasbih() {
  tasbihCount = 0;
  localStorage.setItem("faizan_tasbih", "0");
  updateTasbihUI();
}

// 7. Interactive Deeni Modules
function openModule(type) {
  const modal = document.getElementById("moduleModal");
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");

  if (type === "quran") {
    title.innerText = "📖 Quran Pak (Short Surahs)";
    body.innerHTML = `
      <div class="content-item">
        <strong>Surah Al-Fatiha</strong><br>
        <div style="font-size:20px;text-align:right;color:var(--gold-light);margin:8px 0;">
          الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ
        </div>
        <small style="color:var(--muted);">Tarjuma: Sab khoobiyan Allah ke liye hain jo tamam jahanon ka Malik hai...</small>
      </div>
      <div class="content-item">
        <strong>Surah Al-Ikhlas</strong><br>
        <div style="font-size:20px;text-align:right;color:var(--gold-light);margin:8px 0;">
          قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ
        </div>
        <small style="color:var(--muted);">Tarjuma: Tum farmao wo Allah ek hai, Allah be-niyaz hai...</small>
      </div>`;
  } else if (type === "qaida") {
    title.innerText = "🔊 Madani Qaida (Tap-to-Speak)";
    const letters = [
      ["ا", "Alif"], ["ب", "Baa"], ["ت", "Taa"], ["ث", "Saa"],
      ["ج", "Jeem"], ["ح", "Haa"], ["خ", "Khaa"], ["د", "Daal"],
      ["ذ", "Zaal"], ["ر", "Raa"], ["ز", "Zaa"], ["س", "Seen"],
      ["ش", "Sheen"], ["ص", "Saad"], ["ض", "Daad"], ["ط", "Taa"],
      ["ظ", "Zaa"], ["ع", "Ain"], ["غ", "Ghain"], ["ف", "Faa"],
      ["ق", "Qaaf"], ["ك", "Kaaf"], ["ل", "Laam"], ["م", "Meem"],
      ["ن", "Noon"], ["و", "Waaw"], ["ه", "Haa"], ["ي", "Yaa"]
    ];
    body.innerHTML = `<p style="font-size:12px;color:var(--muted);margin-bottom:10px;">Kisi bhi harf par tap karein aur awaaz sunein:</p>
      <div class="qaida-grid">` +
      letters.map(l => `<div class="qaida-tile" onclick="speakWord('${l[1]}')">${l[0]}<small>${l[1]}</small></div>`).join("") +
      `</div>`;
  } else if (type === "naat") {
    title.innerText = "🌙 Hindi Naat (Hadaeq-e-Bakhshish)";
    body.innerHTML = `
      <div class="content-item">
        <strong>मुस्तफ़ा जाने रहमत पे लाखों सलाम</strong><br><br>
        मुस्तफ़ा जाने रहमत पे लाखों सलाम,<br>
        शम्ए बज़्मे हिदायत पे लाखों सलाम।<br><br>
        मेहरे चर्ख़े नुबुव्वत पे रौशन दुरूद,<br>
        गुले बागे रिसालत पे लाखों सलाम।
      </div>
      <div class="content-item">
        <strong>या नबी सलाम अलैका</strong><br><br>
        या नबी सलाम अलैका,<br>
        या रसूल सलाम अलैका,<br>
        या हबीब सलाम अलैका,<br>
        सलवातुल्लाह अलैका।
      </div>`;
  } else if (type === "masail") {
    title.innerText = "📚 Ahle Sunnat Masail & Waqiat";
    body.innerHTML = `
      <div class="content-item">
        <strong>1. Wazu ke 4 Farz:</strong><br>
        1) Poora chehra dhona.<br>
        2) Dono haath kohniyon samet dhona.<br>
        3) Chauthai (1/4) sar ka masah karna.<br>
        4) Dono paon takhno samet dhona.
      </div>
      <div class="content-item">
        <strong>2. Ghusl ke 3 Farz:</strong><br>
        1) Kulli karna (gale tak paani pahunchana).<br>
        2) Naak mein narm haddi tak paani chadhana.<br>
        3) Poore badan par is tarah paani bahana ki ek baal barabar jagah bhi sukhi na rahe.
      </div>`;
  }

  modal.classList.add("open");
}

function closeModule() {
  document.getElementById("moduleModal").classList.remove("open");
}

function speakWord(word) {
  if (window.AndroidBridge && window.AndroidBridge.vibrate) {
    window.AndroidBridge.vibrate(25);
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(word);
    msg.lang = "en-IN";
    msg.rate = 0.85;
    window.speechSynthesis.speak(msg);
  }
}

// 8. Deeni AI Assistant
function quickAsk(q) {
  document.getElementById("aiInput").value = q;
  sendAI();
}

function sendAI() {
  const input = document.getElementById("aiInput");
  const text = input.value.trim();
  if (!text) return;

  const box = document.getElementById("chatBox");
  box.innerHTML += `<div class="msg msg-user">${text}</div>`;
  input.value = "";

  const q = text.toLowerCase();
  let reply = "JazakAllah! Is sawal ka mukammal jawab jald hi Online Madrasa update mein joda jayega. Abhi aap mujhse Wazu, Ghusl, Namaz, Roza, Zakat ya Durood ke baare mein pooch sakte hain.";

  if (q.includes("wazu") || q.includes("wudu")) {
    reply = "<strong>Wazu ke 4 Farz hain:</strong><br>1. Poora chehra dhona<br>2. Dono haath kohniyon samet dhona<br>3. Chauthai sar ka masah karna<br>4. Dono paon takhno samet dhona.";
  } else if (q.includes("ghusl") || q.includes("nahana")) {
    reply = "<strong>Ghusl ke 3 Farz hain:</strong><br>1. Kulli karna<br>2. Naak mein narm haddi tak paani chadhana<br>3. Poore jism par paani bahana ki ek baal barabar jagah bhi sukhi na rahe.";
  } else if (q.includes("namaz") || q.includes("shart")) {
    reply = "<strong>Namaz ki 6 Sharten hain:</strong><br>1. Taharat (Paaki)<br>2. Satr-e-Aurat<br>3. Istaqbal-e-Qibla<br>4. Waqt hona<br>5. Niyyat karna<br>6. Takbeer-e-Tahrima.";
  } else if (q.includes("durood") || q.includes("darood")) {
    reply = "<strong>Durood Sharif ki Fazilat:</strong><br>Huzoor ﷺ ne farmaya: Jo mujh par ek martaba Durood padhta hai, Allah Ta'ala us par 10 rehmatein nazil farmata hai, 10 gunah maaf karta hai aur 10 darje buland farmata hai.";
  } else if (q.includes("roza")) {
    reply = "<strong>Roza:</strong> Subah Sadiq se Suraj doobne tak Allah ki raza ke liye khane, peene aur jima se ruke rehna Roza kehlata hai. Sehri khana sunnat hai.";
  } else if (q.includes("salam") || q.includes("hello") || q.includes("hi")) {
    reply = "Wa Alaikum Assalam wa Rahmatullahi wa Barakatuh! Bataiye main aapki kya deeni madad kar sakta hoon?";
  }

  setTimeout(() => {
    box.innerHTML += `<div class="msg msg-ai">${reply}</div>`;
    box.scrollTop = box.scrollHeight;
  }, 350);
}

// 9. Custom Azan, Theme & Admin
function pickCustomAzan() {
  if (window.AndroidBridge && window.AndroidBridge.pickAudioFile) {
    window.AndroidBridge.pickAudioFile();
  }
}

window.onCustomAudioPicked = function (uri) {
  localStorage.setItem("faizan_custom_azan", uri);
  document.getElementById("selectedAudioText").innerText = "✅ Custom Azan Audio Set Ho Gaya!";
};

function setTheme(theme) {
  document.body.className = theme === "royal" ? "" : "theme-" + theme;
  localStorage.setItem("faizan_theme", theme);
}

function openAdminPanel() {
  const pin = prompt("Admin PIN darj karein (Mohammad Madni Qadri):");
  if (pin === "3130") {
    alert("Welcome Admin Mohammad Madni Qadri!\nVersion 2.0 Active.");
  } else if (pin !== null) {
    alert("Galat PIN!");
  }
}

// Startup
window.onload = function () {
  const savedTheme = localStorage.getItem("faizan_theme");
  if (savedTheme) setTheme(savedTheme);

  const savedLang = localStorage.getItem("faizan_lang") || "hinglish";
  document.getElementById("langSelect").value = savedLang;
  changeLanguage(savedLang);

  updateTasbihUI();
  initTrialAndDate();
  loadNamazTimings();
};
