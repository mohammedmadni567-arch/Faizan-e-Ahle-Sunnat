// Faizan-e-Ahle Sunnat - Core App Logic (Phase 1)

let tasbihCount = parseInt(localStorage.getItem("faizan_tasbih") || "0", 10);

// 1. Navigation Switcher
function switchTab(tabName, btn) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("screen-" + tabName).classList.add("active");
  btn.classList.add("active");
}

// 2. Date & 5-Day Trial Tracker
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
  const badge = document.getElementById("trialBadge");
  badge.innerText = daysLeft > 0 ? `Trial: ${daysLeft} Din Baqi` : "Subscription Required";
}

// 3. Live GPS Location & Namaz Timings (Aladhan Hanafi API)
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
          .catch(() => { locText.innerText = "Offline Mode (Default Timings)"; });
      },
      () => { locText.innerText = "Jodhpur / India (Default Timings)"; }
    );
  } else {
    locText.innerText = "Default Hanafi Timings";
  }
}

// 4. Qibla Compass Callback (from MainActivity.kt)
window.onCompassUpdate = function (degree) {
  const needle = document.getElementById("compassNeedle");
  const degEl = document.getElementById("qiblaDeg");
  if (needle && degEl) {
    const qiblaAngle = 268;
    const rotate = qiblaAngle - degree;
    needle.style.transform = `rotate(${rotate}deg)`;
    degEl.innerText = `${degree}°`;
  }
};

// 5. Digital Tasbih with Native Vibration
function tapTasbih() {
  tasbihCount++;
  localStorage.setItem("faizan_tasbih", tasbihCount);
  document.getElementById("tasbihCount").innerText = tasbihCount;
  if (window.AndroidBridge && window.AndroidBridge.vibrate) {
    window.AndroidBridge.vibrate(35);
  }
}

function resetTasbih() {
  tasbihCount = 0;
  localStorage.setItem("faizan_tasbih", "0");
  document.getElementById("tasbihCount").innerText = "0";
}

// 6. Custom Azan Audio Picker (from Phone)
function pickCustomAzan() {
  if (window.AndroidBridge && window.AndroidBridge.pickAudioFile) {
    window.AndroidBridge.pickAudioFile();
  } else {
    alert("Yeh feature Android APK mein chalega.");
  }
}

window.onCustomAudioPicked = function (uri) {
  localStorage.setItem("faizan_custom_azan", uri);
  document.getElementById("selectedAudioText").innerText = "Custom Azan Audio Set Ho Gaya!";
};

// 7. Theme Switcher
function setTheme(theme) {
  document.body.className = theme === "royal" ? "" : "theme-" + theme;
  localStorage.setItem("faizan_theme", theme);
}

// 8. Secret Admin Panel Entry (PIN: 3130)
function openAdminPanel() {
  const pin = prompt("Admin PIN darj karein (Mohammad Madni Qadri):");
  if (pin === "3130") {
    alert("Welcome Admin Mohammad Madni Qadri!\nPhase 2 mein yahan Firebase Users, Trial Approve aur Students Score live dikhenge.");
  } else if (pin !== null) {
    alert("Galat PIN!");
  }
}

// Startup
window.onload = function () {
  const savedTheme = localStorage.getItem("faizan_theme");
  if (savedTheme) setTheme(savedTheme);
  document.getElementById("tasbihCount").innerText = tasbihCount;
  initTrialAndDate();
  loadNamazTimings();
};
