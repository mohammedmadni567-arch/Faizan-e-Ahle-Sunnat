// Faizan-e-Ahle Sunnat - Final Complete Edition (Developed by Mohammad Madni Qadri)

let tasbihCount = parseInt(localStorage.getItem("faizan_tasbih") || "0", 10);
let lifetimeTasbih = parseInt(localStorage.getItem("faizan_lifetime") || "0", 10);
let tasbihTarget = 33;
let currentTab = "home";
let allSurahsCache = [];
let examTimerInterval = null;
let currentExam = { name: "", subject: "", list: [], index: 0, score: 0, timeLeft: 300 };

const PARA_NAMES = [
  "1. Alif Laam Meem (الٓمٓ)", "2. Sayaqool (سَيَقُولُ)", "3. Tilkal Rusul (تِلْكَ الرُّسُلُ)",
  "4. Lan Tanaloo (لَنْ تَنَالُوا)", "5. Wal Mohsanat (وَالْمُحْصَنَاتُ)", "6. La Yuhibbullah (لَا يُحِبُّ اللَّهُ)",
  "7. Wa Iza Samiu (وَإِذَا سَمِعُوا)", "8. Wa Lau Annana (وَلَوْ أَنَّنَا)", "9. Qalal Malao (قَالَ الْمَلَأُ)",
  "10. Wa A'lamu (وَاعْلَمُوا)", "11. Yatazeroon (يَعْتَذِرُونَ)", "12. Wa Mamin Dabbah (وَمَا مِنْ دَابَّةٍ)",
  "13. Wa Ma Ubarrio (وَمَا أُبَرِّئُ)", "14. Rubama (رُبَمَا)", "15. Subhanallazi (سُبْحَانَ الَّذِي)",
  "16. Qal Alam (قَالَ أَلَمْ)", "17. Iqtaraba (اقْتَرَبَ)", "18. Qad Aflaha (قَدْ أَفْلَحَ)",
  "19. Wa Qalallazina (وَقَالَ الَّذِينَ)", "20. A'man Khalaq (أَمَّنْ خَلَقَ)", "21. Utlu Ma Uhiya (اتْلُ مَا أُوحِيَ)",
  "22. Wa Manyaqnut (وَمَنْ يَقْنُتْ)", "23. Wa Mali (وَمَا لِيَ)", "24. Faman Azlamu (فَمَنْ أَظْلَمُ)",
  "25. Ilaihi Yuraddu (إِلَيْهِ يُرَدُّ)", "26. Haa Meem (حم)", "27. Qala Fama Khatbukum (قَالَ فَمَا خَطْبُكُمْ)",
  "28. Qad Sami Allah (قَدْ سَمِعَ اللَّهُ)", "29. Tabarakallazi (تَبَارَكَ الَّذِي)", "30. Amma Yatasa'aloon (عَمَّ)"
];

// 1. MULTI-LANGUAGE
const translations = {
  hinglish: { appTitle: "Faizan-e-Ahle Sunnat", modulesTitle: "Mukammal Deeni Khazana", modQuran: "Quran Pak", modQaida: "Madani Qaida", modNaat: "Hadaeq-e-Bakhshish", modBooks: "Alahazrat Kitabein", modWazaif: "Wazaif & 99 Names", modMasail: "6 Kalime & Masail", namazTitle: "Namaz Timings", azanBtn: "Phone se Custom Azan Audio Lagayein", madrasaTitle: "Online Madrasa & Live Imtehaan", qiblaTitle: "Real Qibla Compass", qiblaHint: "Phone ko seedha rakhein aur laal teer ko upar milayein.", tasbihTitle: "Digital Tasbih", tapText: "YAHAN TAP KAREIN", aiTitle: "Faizan Deeni AI", navHome: "Home", navMadrasa: "Imtehaan", navQibla: "Qibla", navTasbih: "Tasbih", navAI: "Deeni AI" },
  hi: { appTitle: "फ़ैज़ान-ए-अहले सुन्नत", modulesTitle: "मुकम्मल दीनी ख़ज़ाना", modQuran: "क़ुरआन पाक", modQaida: "मदनी क़ायदा", modNaat: "हदाएक़े बख़्शिश", modBooks: "आला हज़रत की किताबें", modWazaif: "वज़ाइफ़ व 99 नाम", modMasail: "6 कलिमे व मसाइल", namazTitle: "नमाज़ का वक़्त", azanBtn: "फ़ोन से कस्टम अज़ान लगाएं", madrasaTitle: "ऑनलाइन मदरसा व इम्तिहान", qiblaTitle: "क़िबला कंपास", qiblaHint: "फ़ोन को सीधा रखें और लाल तीर को ऊपर मिलाएं।", tasbihTitle: "डिजिटल तस्बीह", tapText: "यहाँ टैप करें", aiTitle: "फ़ैज़ान दीनी AI", navHome: "होम", navMadrasa: "इम्तिहान", navQibla: "क़िबला", navTasbih: "तस्बीह", navAI: "दीनी AI" },
  ur: { appTitle: "فیضانِ اہلِ سنت", modulesTitle: "مکمل دینی خزانہ", modQuran: "قرآن پاک", modQaida: "مدنی قاعدہ", modNaat: "حدائقِ بخشش", modBooks: "اعلیٰ حضرت کی کتابیں", modWazaif: "وظائف و ۹۹ نام", modMasail: "۶ کلمے و مسائل", namazTitle: "اوقاتِ نماز", azanBtn: "فون سے اپنی اذان لگائیں", madrasaTitle: "آن لائن مدرسہ و امتحان", qiblaTitle: "قبلہ نما", qiblaHint: "فون کو سیدھا رکھیں اور سرخ تیر کو اوپر ملائیں۔", tasbihTitle: "ڈیجیٹل تسبیح", tapText: "یہاں ٹیپ کریں", aiTitle: "فیضان دینی AI", navHome: "ہوم", navMadrasa: "امتحان", navQibla: "قبلہ", navTasbih: "تسبیح", navAI: "دینی AI" },
  en: { appTitle: "Faizan-e-Ahle Sunnat", modulesTitle: "Complete Islamic Hub", modQuran: "Holy Quran", modQaida: "Madani Qaida", modNaat: "Hadaeq-e-Bakhshish", modBooks: "Alahazrat Books", modWazaif: "Wazaif & 99 Names", modMasail: "6 Kalimas & Masail", namazTitle: "Prayer Timings", azanBtn: "Set Custom Azan Audio", madrasaTitle: "Online Madrasa & Exam", qiblaTitle: "Real Qibla Compass", qiblaHint: "Hold phone flat and align red arrow upwards.", tasbihTitle: "Digital Tasbih", tapText: "TAP HERE", aiTitle: "Faizan Islamic AI", navHome: "Home", navMadrasa: "Exam", navQibla: "Qibla", navTasbih: "Tasbih", navAI: "Deeni AI" }
};

function changeLanguage(lang) {
  const dict = translations[lang] || translations.hinglish;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.innerText = dict[k];
  });
  localStorage.setItem("faizan_lang", lang);
}

// 2. NAVIGATION & ANDROID BACK BUTTON
function switchTab(tabName, btn) {
  currentTab = tabName;
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("screen-" + tabName).classList.add("active");
  if (btn) btn.classList.add("active");
  window.scrollTo(0, 0);
}

window.handleAndroidBack = function () {
  if (document.getElementById("moduleModal").classList.contains("open")) { closeModule(); return true; }
  if (currentTab !== "home") { switchTab("home", document.querySelector(".nav-btn")); return true; }
  return false;
};

// 3. CUSTOM + AUTO NAMAZ TIMINGS
function openCustomNamazModal() {
  document.getElementById("modalTitle").innerText = "Custom Namaz Timings Set Karein";
  document.getElementById("modalBody").innerHTML = `
    <div class="item-box">
      <p style="font-size:12px;color:var(--muted);margin-bottom:10px;">Apni masjid ke hisab se waqt likh kar save karein:</p>
      <label style="font-size:12px;">Fajr</label><input id="ed-fajr" class="input-box" value="${document.getElementById('time-fajr').innerText}">
      <label style="font-size:12px;">Dhuhr (Zohar)</label><input id="ed-dhuhr" class="input-box" value="${document.getElementById('time-dhuhr').innerText}">
      <label style="font-size:12px;">Asr (Hanafi)</label><input id="ed-asr" class="input-box" value="${document.getElementById('time-asr').innerText}">
      <label style="font-size:12px;">Maghrib</label><input id="ed-maghrib" class="input-box" value="${document.getElementById('time-maghrib').innerText}">
      <label style="font-size:12px;">Isha</label><input id="ed-isha" class="input-box" value="${document.getElementById('time-isha').innerText}">
      <button class="btn" onclick="saveCustomNamaz()">Save Custom Timings</button>
      <button class="btn btn-outline" onclick="resetAutoNamaz()">Wapas Auto / GPS Karein</button>
    </div>`;
  document.getElementById("moduleModal").classList.add("open");
}

function saveCustomNamaz() {
  const custom = {
    Fajr: document.getElementById("ed-fajr").value.trim(),
    Dhuhr: document.getElementById("ed-dhuhr").value.trim(),
    Asr: document.getElementById("ed-asr").value.trim(),
    Maghrib: document.getElementById("ed-maghrib").value.trim(),
    Isha: document.getElementById("ed-isha").value.trim()
  };
  localStorage.setItem("faizan_custom_namaz", JSON.stringify(custom));
  applyTimings({ data: { timings: custom } });
  document.getElementById("locationText").innerText = "Custom Masjid Timings Active";
  closeModule();
}

function resetAutoNamaz() { localStorage.removeItem("faizan_custom_namaz"); closeModule(); loadNamazTimings(); }

function loadNamazTimings() {
  const saved = localStorage.getItem("faizan_custom_namaz");
  if (saved) {
    applyTimings({ data: { timings: JSON.parse(saved) } });
    document.getElementById("locationText").innerText = "Custom Masjid Timings Active";
    return;
  }
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        document.getElementById("locationText").innerText = `Live GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`;
        fetch(`https://api.aladhan.com/v1/timings?latitude=${pos.coords.latitude}&longitude=${pos.coords.longitude}&method=1&school=1`)
          .then(r => r.json()).then(applyTimings).catch(() => loadCityTimings("Jodhpur"));
      },
      () => loadCityTimings("Jodhpur")
    );
  } else loadCityTimings("Jodhpur");
}

function loadCityTimings(city) {
  localStorage.removeItem("faizan_custom_namaz");
  if (city === "gps") { loadNamazTimings(); return; }
  document.getElementById("locationText").innerText = `${city}, India`;
  fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=India&method=1&school=1`)
    .then(r => r.json()).then(applyTimings).catch(() => {});
}

function applyTimings(data) {
  if (data && data.data && data.data.timings) {
    const t = data.data.timings;
    document.getElementById("time-fajr").innerText = t.Fajr;
    document.getElementById("time-dhuhr").innerText = t.Dhuhr;
    document.getElementById("time-asr").innerText = t.Asr;
    document.getElementById("time-maghrib").innerText = t.Maghrib;
    document.getElementById("time-isha").innerText = t.Isha;
  }
}

// 4. THUMB-FRIENDLY TASBIH (25+ PRESETS + UNLIMITED CUSTOM)
const TASBIH_PRESETS = [
  "33|SubhanAllah (سبحان اللہ)", "33|Alhamdulillah (الحمد للہ)", "34|Allahu Akbar (اللہ اکبر)",
  "100|Sallallahu Alaihi Wasallam (دُرود شریف)", "100|Astaghfirullah (استغفراللہ)",
  "100|La ilaha illallah (لا الہ الا اللہ)", "100|SubhanAllahi wa Bihamdihi",
  "100|SubhanAllahil Azeem", "100|La Hawla wa la Quwwata illa Billah",
  "100|Ayat-e-Karima (لا الہ الا انت سبحانک)", "100|Ya Hayyu Ya Qayyum (یا حی یا قیوم)",
  "100|HasbunAllahu wa Ni'mal Wakeel", "313|Ya Razzaqu (یا رزاق)",
  "111|Ya Salamu (یا سلام)", "129|Ya Latifu (یا لطیف)", "100|Ya Wahhabu (یا وہاب)",
  "70|Ya Fattahu (یا فتاح)", "100|Ya Rahmanu (یا رحمان)", "100|Ya Raheemu (یا رحیم)",
  "100|Ya Ghaffaru (یا غفار)", "100|Ya Shafi (یا شافی)", "100|Ya Kafi (یا کافی)",
  "100|Ya Hafeezu (یا حفیظ)", "100|Ya Mujeebu (یا مجیب)", "100|Ya Wadoodu (یا ودود)"
];

function initTasbihList() {
  const customList = JSON.parse(localStorage.getItem("faizan_custom_tasbihs") || "[]");
  const all = [...TASBIH_PRESETS, ...customList];
  document.getElementById("zikrSelect").innerHTML = all.map(item => {
    const p = item.split("|");
    return `<option value="${item}">${p[1]} (${p[0]})</option>`;
  }).join("");
}

function updateTasbihUI() {
  document.getElementById("tasbihCount").innerText = tasbihCount;
  document.getElementById("lifetimeTasbih").innerText = lifetimeTasbih;
  document.getElementById("tasbihTarget").innerText = `Target: ${tasbihTarget}`;
  document.getElementById("tasbihFill").style.width = Math.min((tasbihCount / tasbihTarget) * 100, 100) + "%";
}

function tapTasbih() {
  tasbihCount++; lifetimeTasbih++;
  localStorage.setItem("faizan_tasbih", tasbihCount);
  localStorage.setItem("faizan_lifetime", lifetimeTasbih);
  updateTasbihUI();
  if (window.AndroidBridge && window.AndroidBridge.vibrate) {
    window.AndroidBridge.vibrate(tasbihCount === tasbihTarget ? 140 : 28);
  }
}

function changeZikr() {
  const p = document.getElementById("zikrSelect").value.split("|");
  tasbihTarget = parseInt(p[0], 10) || 33;
  document.getElementById("activeZikrText").innerText = p[1];
  resetTasbih();
}

function resetTasbih() { tasbihCount = 0; localStorage.setItem("faizan_tasbih", "0"); updateTasbihUI(); }

function addCustomZikr() {
  const name = prompt("Naya Zikr / Wazifa ka naam likhein:");
  if (!name) return;
  const target = parseInt(prompt("Target ginti likhein (jaise 33, 100, 313):") || "100", 10);
  const entry = `${isNaN(target) ? 100 : target}|${name}`;
  const list = JSON.parse(localStorage.getItem("faizan_custom_tasbihs") || "[]");
  list.push(entry);
  localStorage.setItem("faizan_custom_tasbihs", JSON.stringify(list));
  initTasbihList();
  document.getElementById("zikrSelect").value = entry;
  changeZikr();
}

// 5. QIBLA COMPASS
window.onCompassUpdate = function (degree) {
  const needle = document.getElementById("compassNeedle");
  const degEl = document.getElementById("qiblaDeg");
  const statusEl = document.getElementById("qiblaStatus");
  if (needle && degEl) {
    const rotate = 268 - degree;
    needle.style.transform = `rotate(${rotate}deg)`;
    degEl.innerText = `${degree}°`;
    const diff = Math.abs(((rotate % 360) + 540) % 360 - 180);
    statusEl.innerText = diff > 170 ? "Qibla Sharif Bilkul Seedha Hai!" : "Laal teer ko upar ki taraf milayein";
  }
};

// 6. MODULES HUB
function openModule(type) {
  const modal = document.getElementById("moduleModal");
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");
  modal.classList.add("open");

  if (type === "quran") {
    title.innerText = "Quran Pak (30 Pare & 114 Surahs)";
    body.innerHTML = `
      <div class="tab-pills">
        <button class="pill-btn active" id="qTabPara" onclick="showQuranMode('para')">30 Pare (Juz)</button>
        <button class="pill-btn" id="qTabSurah" onclick="showQuranMode('surah')">114 Surahs</button>
      </div>
      <div id="quranContainer"></div>`;
    showQuranMode("para");
  } else if (type === "qaida") {
    title.innerText = "Madani Qaida (22 Sabaq • Sawal-Jawab)";
    renderQaida(body, 1);
  } else if (type === "naat") {
    title.innerText = "Hadaeq-e-Bakhshish & Naat";
    body.innerHTML = `<input id="naatSearch" class="input-box" placeholder="Naat search karein..." oninput="filterNaats()"><div id="naatArea"></div>`;
    drawNaats(NAAT_LIST);
  } else if (type === "books") {
    title.innerText = "Alahazrat & Ahle Sunnat Kitabein";
    body.innerHTML = BOOKS_LIST.map(b => `
      <div class="item-box">
        <strong style="color:var(--gold-light);font-size:15px;">${b.title}</strong>
        <div style="font-size:11px;color:var(--muted);margin:3px 0 6px;">Musannif: ${b.author}</div>
        <p style="font-size:13px;">${b.desc}</p>
        <a href="${b.url}" target="_blank" class="btn" style="display:block;text-align:center;text-decoration:none;margin-top:10px;">Mukammal Kitab Padhein</a>
      </div>`).join("");
  } else if (type === "wazaif") {
    title.innerText = "125+ Wazaif, Duain & 99 Names";
    const userWazaif = JSON.parse(localStorage.getItem("faizan_user_wazaif") || "[]");
    body.innerHTML = `
      <button class="btn" style="margin-bottom:12px;" onclick="addCustomWazifa()">+ Apna Naya Wazifa Save Karein</button>
      <div class="tab-pills">
        <button class="pill-btn active" onclick="showWazifaTab('all', this)">Sabhi Wazaif (125+)</button>
        <button class="pill-btn" onclick="showWazifaTab('asma', this)">99 Asma-ul-Husna</button>
        <button class="pill-btn" onclick="showWazifaTab('mine', this)">Mere Wazaif (${userWazaif.length})</button>
      </div>
      <div id="wazifaContent"></div>`;
    showWazifaTab("all");
  } else if (type === "masail") {
    title.innerText = "6 Kalime & Ahle Sunnat Masail";
    body.innerHTML = `
      <div class="item-box"><strong style="color:var(--gold-light);">1. Pehla Kalma (Tayyab)</strong><div class="arabic-txt">لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ</div></div>
      <div class="item-box"><strong style="color:var(--gold-light);">2. Doosra Kalma (Shahadat)</strong><div class="arabic-txt">أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ</div></div>
      <div class="item-box"><strong style="color:var(--gold-light);">3. Teesra Kalma (Tamjeed)</strong><div class="arabic-txt">سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ</div></div>
      <div class="item-box"><strong style="color:var(--gold-light);">4. Chautha Kalma (Tauheed)</strong><div class="arabic-txt">لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ</div></div>
      <div class="item-box"><strong style="color:var(--gold-light);">5. Paanchwa Kalma (Istighfar)</strong><div class="arabic-txt">أَسْتَغْفِرُ اللَّهَ رَبِّي مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمَدًا أَوْ خَطَأً</div></div>
      <div class="item-box"><strong style="color:var(--gold-light);">6. Chhata Kalma (Radd-e-Kufr)</strong><div class="arabic-txt">اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ بِهِ</div></div>
      <div class="item-box"><strong style="color:var(--gold-light);">Wazu ke 4 Farz:</strong><br>1) Chehra dhona, 2) Kohniyon samet haath dhona, 3) Chauthai sar ka masah, 4) Takhno samet paon dhona.</div>
      <div class="item-box"><strong style="color:var(--gold-light);">Ghusl ke 3 Farz:</strong><br>1) Kulli karna, 2) Naak mein paani chadhana, 3) Poore badan par paani bahana.</div>
      <div class="item-box"><strong style="color:var(--gold-light);">Namaz ki 6 Sharten:</strong><br>1) Taharat, 2) Satr-e-Aurat, 3) Istaqbal-e-Qibla, 4) Waqt, 5) Niyyat, 6) Takbeer-e-Tahrima.</div>`;
  }
}

function closeModule() { document.getElementById("moduleModal").classList.remove("open"); }

// 7. QURAN PAK (30 PARE + 114 SURAHS)
function showQuranMode(mode) {
  document.getElementById("qTabPara").classList.toggle("active", mode === "para");
  document.getElementById("qTabSurah").classList.toggle("active", mode === "surah");
  const cont = document.getElementById("quranContainer");

  if (mode === "para") {
    cont.innerHTML = PARA_NAMES.map((name, i) => `
      <div class="item-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="openPara(${i + 1}, '${name}')">
        <strong style="color:var(--gold-light);">Para ${name}</strong>
        <span style="font-size:12px;color:var(--muted);">Padhein →</span>
      </div>`).join("");
  } else {
    cont.innerHTML = `<input id="surahSearch" class="input-box" placeholder="Surah search karein..." oninput="filterSurahs()"><div id="surahListArea"><p style="text-align:center;">Load ho raha hai...</p></div>`;
    if (allSurahsCache.length > 0) drawSurahs(allSurahsCache);
    else fetch("https://api.alquran.cloud/v1/surah").then(r => r.json()).then(res => { allSurahsCache = res.data || []; drawSurahs(allSurahsCache); }).catch(() => { document.getElementById("surahListArea").innerHTML = `<div class="item-box">Internet on karein.</div>`; });
  }
}

function openPara(juzNum, title) {
  const cont = document.getElementById("quranContainer");
  cont.innerHTML = `<button class="btn btn-outline" style="margin-bottom:10px;" onclick="showQuranMode('para')">← Wapas 30 Pare par jayein</button><p style="text-align:center;color:var(--muted);">Para ${juzNum} load ho raha hai...</p>`;
  fetch(`https://api.alquran.cloud/v1/juz/${juzNum}/quran-uthmani`)
    .then(r => r.json())
    .then(res => {
      const ayahs = res.data.ayahs || [];
      let html = `<button class="btn btn-outline" style="margin-bottom:10px;" onclick="showQuranMode('para')">← Wapas 30 Pare</button><div class="item-box"><strong style="color:var(--gold-light);">${title}</strong><div class="arabic-txt">`;
      ayahs.forEach(a => { html += `${a.text} ۝ `; });
      html += `</div></div>`;
      cont.innerHTML = html;
    })
    .catch(() => { cont.innerHTML = `<button class="btn btn-outline" onclick="showQuranMode('para')">← Wapas</button><p style="color:#ff8080;margin-top:10px;">Internet connect karein Para load karne ke liye.</p>`; });
}

function drawSurahs(list) {
  const area = document.getElementById("surahListArea");
  if (!area) return;
  area.innerHTML = list.map(s => `<div class="item-box" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="openSurah(${s.number}, '${s.englishName.replace(/'/g,"")}')"><div><strong>${s.number}. ${s.englishName}</strong><br><small style="color:var(--muted);">${s.numberOfAyahs} Ayats</small></div><div class="arabic-txt" style="margin:0;font-size:22px;">${s.name}</div></div>`).join("");
}

function filterSurahs() {
  const q = (document.getElementById("surahSearch").value || "").toLowerCase();
  drawSurahs(allSurahsCache.filter(s => s.englishName.toLowerCase().includes(q) || s.number.toString() === q));
}

function openSurah(num, name) {
  const cont = document.getElementById("quranContainer");
  cont.innerHTML = `<button class="btn btn-outline" style="margin-bottom:10px;" onclick="showQuranMode('surah')">← Wapas 114 Surahs</button><p style="text-align:center;">Load ho raha hai...</p>`;
  const lang = localStorage.getItem("faizan_lang") || "hinglish";
  const ed = lang === "ur" ? "ur.jalandhry" : (lang === "en" ? "en.asad" : "hi.hindi");
  fetch(`https://api.alquran.cloud/v1/surah/${num}/editions/quran-uthmani,${ed}`).then(r => r.json()).then(res => {
    const ar = res.data[0].ayahs, tr = res.data[1].ayahs;
    let html = `<button class="btn btn-outline" style="margin-bottom:10px;" onclick="showQuranMode('surah')">← Wapas 114 Surahs</button>`;
    for (let i = 0; i < ar.length; i++) {
      html += `<div class="item-box"><small style="color:var(--gold);">Ayat ${ar[i].numberInSurah}</small><div class="arabic-txt">${ar[i].text}</div><div style="font-size:13px;color:var(--muted);">${tr[i].text}</div></div>`;
    }
    cont.innerHTML = html;
  }).catch(() => { cont.innerHTML = `<p style="color:#ff8080;">Internet connect karein.</p>`; });
}

// 8. 22 SABAQ MADANI QAIDA (CONNECTED TO qaida_wazaif.js)
function renderQaida(body, sabaq) {
  const db = window.QAIDA_22 || {};
  const lesson = db[sabaq] || db[1];
  if (!lesson) { body.innerHTML = "<p>qaida_wazaif.js load nahi hui.</p>"; return; }
  let pills = `<div class="tab-pills">`;
  for (let i = 1; i <= 22; i++) {
    if (db[i]) pills += `<button class="pill-btn ${sabaq===i?'active':''}" onclick="renderQaida(document.getElementById('modalBody'),${i})">${db[i].name}</button>`;
  }
  pills += `</div>`;
  const sqHtml = (lesson.sq || []).map(x => `<div style="margin-top:6px;"><strong>Sawal:</strong> ${x[0]}<br><span style="color:var(--gold-light);"><strong>Jawab:</strong> ${x[1]}</span></div>`).join("");
  body.innerHTML = `${pills}
    <div class="item-box" style="font-size:12px;"><strong style="color:var(--gold-light);">Qaida:</strong> ${lesson.rule}</div>
    <div class="qaida-board">${lesson.items.map(l => `<div class="qaida-tile ${l[2]}" onclick="speakWord('${l[1]}')">${l[0]}<small>${l[1]}</small></div>`).join("")}</div>
    <div class="item-box" style="margin-top:12px;font-size:13px;"><strong style="color:var(--gold-light);">Is Sabaq ke Sawal-Jawab:</strong>${sqHtml}</div>`;
}

function speakWord(word) {
  if (window.AndroidBridge && window.AndroidBridge.vibrate) window.AndroidBridge.vibrate(25);
  if (window.AndroidBridge && window.AndroidBridge.speak) window.AndroidBridge.speak(word);
  else if ("speechSynthesis" in window) { window.speechSynthesis.cancel(); const m = new SpeechSynthesisUtterance(word); m.lang = "hi-IN"; window.speechSynthesis.speak(m); }
}

// 9. 125+ SEARCHABLE WAZAIF (CONNECTED TO qaida_wazaif.js)
function showWazifaTab(tab, btn) {
  if (btn) { document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active")); btn.classList.add("active"); }
  const area = document.getElementById("wazifaContent");
  const all = window.WAZAIF_DB || [];
  const mine = JSON.parse(localStorage.getItem("faizan_user_wazaif") || "[]");
  if (tab === "mine") {
    area.innerHTML = mine.length === 0 ? `<div class="item-box">Abhi koi custom wazifa save nahi hai.</div>` : mine.map(w => `<div class="item-box"><strong style="color:var(--gold-light);">${w.title}</strong><p style="margin-top:6px;">${w.detail}</p></div>`).join("");
    return;
  }
  const list = tab === "asma" ? all.filter(w => w.cat === "99 Names") : all;
  area.innerHTML = `<input id="wSearch" class="input-box" placeholder="Wazifa search karein (Rizq, Shifa, Qarz, Shadi, Durood)..." oninput="filterWazaifList()">
    <div id="wListOut">${list.map(w => `<div class="item-box"><small style="color:var(--gold);">${w.cat}</small><br><strong style="color:var(--gold-light);">${w.title}</strong><div class="arabic-txt">${w.ar}</div><div style="font-size:13px;">${w.desc}</div></div>`).join("")}</div>`;
}

function filterWazaifList() {
  const q = (document.getElementById("wSearch").value || "").toLowerCase();
  const list = (window.WAZAIF_DB || []).filter(w => w.title.toLowerCase().includes(q) || w.desc.toLowerCase().includes(q) || w.cat.toLowerCase().includes(q));
  document.getElementById("wListOut").innerHTML = list.map(w => `<div class="item-box"><small style="color:var(--gold);">${w.cat}</small><br><strong style="color:var(--gold-light);">${w.title}</strong><div class="arabic-txt">${w.ar}</div><div style="font-size:13px;">${w.desc}</div></div>`).join("");
}

function addCustomWazifa() {
  const title = prompt("Wazifa ka naam likhein:"); if (!title) return;
  const detail = prompt("Wazifa ka tarika / dua likhein:") || "";
  const list = JSON.parse(localStorage.getItem("faizan_user_wazaif") || "[]");
  list.unshift({ title, detail }); localStorage.setItem("faizan_user_wazaif", JSON.stringify(list));
  openModule("wazaif");
}

// 10. NAAT & BOOKS DATA
const NAAT_LIST = [
  { title: "Mustafa Jaan-e-Rehmat Pe Lakhon Salam", poet: "Imam Ahmad Raza Khan (Alahazrat)", text: "मुस्तफ़ा जाने रहमत पे लाखों सलाम,\nशम्ए बज़्मे हिदायत पे लाखों सलाम।\n\nमेहरे चर्ख़े नुबुव्वत पे रौशन दुरूद,\nगुले बागे रिसालत पे लाखों सलाम।\n\nमुझसे ख़िदमत के क़ुदसी कहें हाँ रज़ा,\nमुस्तफ़ा जाने रहमत पे लाखों सलाम।" },
  { title: "Wah Kya Jood-o-Karam Hai Shah-e-Batha Tera", poet: "Imam Ahmad Raza Khan (Alahazrat)", text: "वाह क्या जूद-ओ-करम है शहे बतहा तेरा,\nनहीं सुनता ही नहीं माँगने वाला तेरा।\n\nमैं तो मालिक ही कहूँगा कि हो मालिक के हबीब,\nयानी महबूब-ओ-मुहिब में नहीं मेरा तेरा।" },
  { title: "Chamak Tujhse Paate Hain Sab Paane Wale", poet: "Imam Ahmad Raza Khan (Alahazrat)", text: "चमक तुझसे पाते हैं सब पाने वाले,\nमेरा दिल भी चमका दे चमकाने वाले।\n\nतू ज़िंदा है वल्लाह तू ज़िंदा है वल्लाह,\nमेरे चश्मे आलम से छुप जाने वाले।" },
  { title: "Sabse Aula O Aala Hamara Nabi", poet: "Imam Ahmad Raza Khan (Alahazrat)", text: "सबसे औला व आला हमारा नबी,\nसबसे बाला व वाला हमारा नबी।\n\nसारे अच्छों से अच्छा समझिए जिसे,\nहै उस अच्छे से अच्छा हमारा नबी।" },
  { title: "Subh-e-Taiba Mein Hui Bat'ta Hai Bara Noor Ka", poet: "Imam Ahmad Raza Khan (Alahazrat)", text: "सुब्हे तैबा में हुई बटता है बाड़ा नूर का,\nसदक़ा लेने नूर का आया है तारा नूर का।" },
  { title: "Ya Nabi Salam Alaika", poet: "Mashhoor Salam", text: "या नबी सलाम अलैका,\nया रसूल सलाम अलैका,\nया हबीब सलाम अलैका,\nसलवातुल्लाह अलैका।" }
];

const BOOKS_LIST = [
  { title: "1. Kanzul Iman (Tarjuma Quran)", author: "Imam Ahmad Raza Khan (Alahazrat)", desc: "Ahle Sunnat ka sabse motabar Tarjuma-e-Quran.", url: "https://archive.org/search?query=Kanzul+Iman" },
  { title: "2. Hadaeq-e-Bakhshish (Mukammal)", author: "Imam Ahmad Raza Khan (Alahazrat)", desc: "Alahazrat ke mukammal Naatiya kalaam ka majmua.", url: "https://archive.org/search?query=Hadaeq+e+Bakhshish" },
  { title: "3. Bahar-e-Shariat (20 Hisse)", author: "Mufti Amjad Ali Azami", desc: "Hanafi Fiqh aur tamam masail ka mukammal encyclopedia.", url: "https://archive.org/search?query=Bahar+e+Shariat" },
  { title: "4. Fatawa Razawiyya (30 Jildein)", author: "Imam Ahmad Raza Khan (Alahazrat)", desc: "Ahle Sunnat ke mukammal fatawa aur tehqeeqi rasail.", url: "https://archive.org/search?query=Fatawa+Razawiyya" },
  { title: "5. Tamheed-e-Iman", author: "Imam Ahmad Raza Khan (Alahazrat)", desc: "Iman ki hifazat aur Ishq-e-Rasool ﷺ par mashhoor kitab.", url: "https://archive.org/search?query=Tamheed+e+Iman" },
  { title: "6. Ahkam-e-Shariat", author: "Imam Ahmad Raza Khan (Alahazrat)", desc: "Zaroori deeni masail aur unke mukammal jawabat.", url: "https://archive.org/search?query=Ahkam+e+Shariat" },
  { title: "7. Qanoon-e-Shariat", author: "Allama Shamsuddin Ahmad Razawi", desc: "Namaz, Roza, Hajj, Zakat aur Aqaid seekhne ki aasan kitab.", url: "https://archive.org/search?query=Qanoon+e+Shariat" }
];

function drawNaats(list) {
  document.getElementById("naatArea").innerHTML = list.map((n, i) => `<div class="item-box"><strong style="color:var(--gold-light);">${i + 1}. ${n.title}</strong><div style="font-size:11px;color:var(--muted);margin-bottom:8px;">${n.poet}</div><div style="white-space:pre-line;">${n.text}</div></div>`).join("");
}
function filterNaats() {
  const q = (document.getElementById("naatSearch").value || "").toLowerCase();
  drawNaats(NAAT_LIST.filter(n => n.title.toLowerCase().includes(q) || n.text.toLowerCase().includes(q)));
}

// 11. EXAM & RESULT CARD
const EXAM_BANK = {
  namaz: [{ q: "Wazu mein kul kitne Farz hain?", opts: ["3", "4", "5", "6"], ans: 1 }, { q: "Ghusl mein kul kitne Farz hain?", opts: ["2", "3", "4", "5"], ans: 1 }, { q: "Namaz ki kitni Sharten hain?", opts: ["4", "5", "6", "8"], ans: 2 }],
  seerat: [{ q: "Huzoor ﷺ ki wiladat kis mahine mein hui?", opts: ["Ramzan", "Rabi-ul-Awwal", "Shaban", "Muharram"], ans: 1 }, { q: "Islam ke pehle Khalifa kaun hain?", opts: ["Hazrat Umar (RA)", "Hazrat Usman (RA)", "Hazrat Abu Bakr Siddiq (RA)", "Hazrat Ali (RA)"], ans: 2 }],
  quran: [{ q: "Quran Pak mein kul kitni Surahs hain?", opts: ["100", "110", "114", "120"], ans: 2 }, { q: "Quran Pak mein kul kitne Pare hain?", opts: ["20", "25", "30", "40"], ans: 2 }]
};

function startExam() {
  const name = document.getElementById("studentName").value.trim() || "Talib-e-Ilm";
  const subj = document.getElementById("examSubject").value;
  let pool = subj === "all" ? [...EXAM_BANK.namaz, ...EXAM_BANK.seerat, ...EXAM_BANK.quran] : [...EXAM_BANK[subj]];
  currentExam = { name, subject: document.getElementById("examSubject").selectedOptions[0].text, list: pool, index: 0, score: 0, timeLeft: 300 };
  document.getElementById("examSetupCard").style.display = "none";
  document.getElementById("examResultBox").style.display = "none";
  document.getElementById("examLiveCard").style.display = "block";
  clearInterval(examTimerInterval);
  examTimerInterval = setInterval(() => {
    currentExam.timeLeft--;
    document.getElementById("examTimer").innerText = `${String(Math.floor(currentExam.timeLeft/60)).padStart(2,"0")}:${String(currentExam.timeLeft%60).padStart(2,"0")}`;
    if (currentExam.timeLeft <= 0) finishExam();
  }, 1000);
  renderQuestion();
}
function renderQuestion() {
  const qObj = currentExam.list[currentExam.index];
  document.getElementById("examProgress").innerText = `Sawal ${currentExam.index + 1} / ${currentExam.list.length}`;
  document.getElementById("examQuestion").innerText = qObj.q;
  document.getElementById("examOptions").innerHTML = qObj.opts.map((o, i) => `<button class="exam-option" onclick="selectAnswer(${i}, this)">${o}</button>`).join("");
}
function selectAnswer(idx, btn) {
  const qObj = currentExam.list[currentExam.index], all = document.querySelectorAll(".exam-option");
  all.forEach(b => b.disabled = true);
  if (idx === qObj.ans) { btn.classList.add("correct"); currentExam.score++; } else { btn.classList.add("wrong"); all[qObj.ans].classList.add("correct"); }
  setTimeout(() => { currentExam.index++; if (currentExam.index < currentExam.list.length) renderQuestion(); else finishExam(); }, 700);
}
function finishExam() {
  clearInterval(examTimerInterval);
  document.getElementById("examLiveCard").style.display = "none";
  const total = currentExam.list.length, pct = Math.round((currentExam.score / total) * 100);
  const grade = pct >= 85 ? "MUMTAZ (A+)" : (pct >= 65 ? "JAYYID (A)" : (pct >= 40 ? "PASS (B)" : "MEHNAT ZAROORI HAI"));
  const dateStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const hist = JSON.parse(localStorage.getItem("faizan_results") || "[]");
  hist.unshift({ name: currentExam.name, score: `${currentExam.score}/${total}`, pct, grade, date: dateStr });
  localStorage.setItem("faizan_results", JSON.stringify(hist.slice(0, 20)));
  const box = document.getElementById("examResultBox"); box.style.display = "block";
  box.innerHTML = `<div class="result-card"><div style="font-size:11px;color:var(--gold-light);">FAIZAN-E-AHLE SUNNAT ONLINE MADRASA</div><h2 style="color:#fff;margin:6px 0;">OFFICIAL RESULT CARD</h2><div class="result-badge">${grade}</div><div style="text-align:left;margin:14px 0;font-size:13px;line-height:1.9;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:10px 0;"><div><strong>Student:</strong> ${currentExam.name}</div><div><strong>Subject:</strong> ${currentExam.subject}</div><div><strong>Score:</strong> ${currentExam.score}/${total} (${pct}%)</div><div><strong>Date:</strong> ${dateStr}</div></div><div style="font-size:11px;color:var(--gold-light);">Verified By: Mohammad Madni Qadri (Jodhpur)</div><button class="btn" style="margin-top:12px;" onclick="document.getElementById('examResultBox').style.display='none';document.getElementById('examSetupCard').style.display='block';">Naya Imtehaan Dein</button></div>`;
}

// 12. AI & SETTINGS
function quickAsk(q) { document.getElementById("aiInput").value = q; sendAI(); }
function sendAI() {
  const input = document.getElementById("aiInput"), text = input.value.trim(); if (!text) return;
  const box = document.getElementById("chatBox"); box.innerHTML += `<div class="msg msg-user">${text}</div>`; input.value = "";
  const q = text.toLowerCase();
  let reply = "JazakAllah! Aap Home par 30 Pare Quran Pak, 22 Sabaq Madani Qaida, Alahazrat ki Kitabein, Hadaeq-e-Bakhshish aur 125+ Wazaif dekh sakte hain.";
  if (q.includes("wazu")) reply = "<strong>Wazu ke 4 Farz:</strong> 1. Chehra dhona, 2. Kohniyon samet haath dhona, 3. Chauthai sar ka masah, 4. Takhno samet paon dhona.";
  else if (q.includes("ghusl")) reply = "<strong>Ghusl ke 3 Farz:</strong> 1. Kulli karna, 2. Naak mein paani chadhana, 3. Poore badan par paani bahana.";
  else if (q.includes("namaz")) reply = "<strong>Namaz ki 6 Sharten:</strong> Taharat, Satr-e-Aurat, Istaqbal-e-Qibla, Waqt, Niyyat, Takbeer-e-Tahrima.";
  else if (q.includes("rizq") || q.includes("wazifa")) reply = "<strong>Rizq ka Wazifa:</strong> Fajr ke baad 313 baar 'Ya Razzaqu' (11-11 baar Durood Sharif ke saath) padhein.";
  else if (q.includes("durood")) reply = "<strong>Durood Sharif:</strong> Ek baar Durood padhne par Allah 10 rehmatein nazil farmata hai.";
  setTimeout(() => { box.innerHTML += `<div class="msg msg-ai">${reply}</div>`; box.scrollTop = box.scrollHeight; }, 220);
}

function openSettingsModal() {
  document.getElementById("modalTitle").innerText = "Settings, Themes & Admin";
  document.getElementById("modalBody").innerHTML = `
    <div class="item-box"><strong style="color:var(--gold-light);">App Theme</strong><div class="grid-3" style="margin-top:8px;"><button class="btn" onclick="setTheme('royal')">Royal</button><button class="btn btn-outline" onclick="setTheme('dark')">Dark</button><button class="btn btn-outline" onclick="setTheme('light')">Light</button></div></div>
    <div class="item-box"><strong style="color:var(--gold-light);">Admin Panel</strong><button class="btn btn-outline" onclick="openAdminPanel()">Open Admin Panel (PIN)</button></div>
    <div class="item-box"><strong style="color:var(--gold-light);">Developer</strong><p style="font-size:13px;margin-top:6px;">Developed By: <strong>Mohammad Madni Qadri</strong><br>Jodhpur, Rajasthan • Dua ki Darkhwast</p></div>`;
  document.getElementById("moduleModal").classList.add("open");
}

function openAdminPanel() {
  const pin = prompt("Admin PIN darj karein:"); if (pin !== "3130") { if (pin !== null) alert("Galat PIN!"); return; }
  const res = JSON.parse(localStorage.getItem("faizan_results") || "[]");
  document.getElementById("modalTitle").innerText = "Admin — Mohammad Madni Qadri";
  document.getElementById("modalBody").innerHTML = `<div class="item-box"><strong>Total Exam Records: ${res.length}</strong><br><small>Total Lifetime Tasbih: ${lifetimeTasbih}</small></div>` +
    res.map(r => `<div class="item-box"><strong>${r.name}</strong> — ${r.score} (${r.pct}%) • ${r.grade}</div>`).join("");
}

function setTheme(t) { document.body.className = t === "royal" ? "" : "theme-" + t; localStorage.setItem("faizan_theme", t); }
function pickCustomAzan() { if (window.AndroidBridge && window.AndroidBridge.pickAudioFile) window.AndroidBridge.pickAudioFile(); }
window.onCustomAudioPicked = function (uri) { localStorage.setItem("faizan_custom_azan", uri); document.getElementById("selectedAudioText").innerText = "Custom Azan Audio Set Ho Gaya!"; };

// STARTUP
window.onload = function () {
  const t = localStorage.getItem("faizan_theme"); if (t) setTheme(t);
  const l = localStorage.getItem("faizan_lang") || "hinglish";
  document.getElementById("langSelect").value = l; changeLanguage(l);
  document.getElementById("todayDate").innerText = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" });
  initTasbihList();
  updateTasbihUI();
  loadNamazTimings();
};
