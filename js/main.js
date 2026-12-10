const UI_STRINGS = {
  en: {
    eyebrow: "A story left on the Moon &amp; Mars",
    title: 'Lost on Worlds: <span>Moon &amp; Mars</span>',
    intro: "Five instruments and spacecraft missions. Explore their history and discover why they were needed.",
    hint: "INTERACTIVE MAP · SELECT A DEVICE",
    back: "← Back to home",
    learnMore: "Learn more ↗",
    noPhoto: "Archival mission visualization",
    footer: "SSU PCTE BTNA : NASA Space Apps Challenge : Lost on Worlds",
    deviceWord: "DEVICE",
    btnLabel: "UA"
  },
  ua: {
    eyebrow: "Історія, залишена на Місяці та Марсі",
    title: 'Загублені на світах: <span>Місяць і Марс</span>',
    intro: "П’ять приладів та космічних місій. Дослідіть їхню історію та дізнайтеся, навіщо вони були створені.",
    hint: "ІНТЕРАКТИВНА КАРТА · ОБЕРІТЬ ПРИЛАД",
    back: "← На головну",
    learnMore: "Детальніше ↗",
    noPhoto: "Архівна візуалізація місії",
    footer: "SSU PCTE BTNA : NASA Space Apps Challenge : Lost on Worlds",
    deviceWord: "ПРИЛАД",
    btnLabel: "EN"
  }
};

let currentLang = localStorage.getItem("siteLang") || "en";
let activeDeviceIndex = null;

const mapSection = document.getElementById("map-section");
const detailPanel = document.getElementById("detail-panel");
const backButton = document.getElementById("back-button");
const langToggle = document.getElementById("lang-toggle");

const deviceCounter = document.getElementById("device-counter");
const deviceCategory = document.getElementById("device-category");
const deviceTitle = document.getElementById("device-title");
const deviceDescription = document.getElementById("device-description");
const deviceFacts = document.getElementById("device-facts");
const deviceImage = document.getElementById("device-image");
const photoPlaceholder = document.getElementById("photo-placeholder");

function renderDeviceDetails(index) {
  const item = DEVICES_DATA[index];
  if (!item) return;

  activeDeviceIndex = index;
  const content = item[currentLang] || item.en;
  const dict = UI_STRINGS[currentLang];

  deviceCounter.textContent = `${dict.deviceWord} ${item.id} / 0${DEVICES_DATA.length}`;
  deviceCategory.textContent = content.category;
  deviceTitle.textContent = content.title;

  deviceDescription.innerHTML = content.description
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  deviceFacts.innerHTML = content.facts
    .map(
      (fact) => `
      <div class="fact">
        <small>${fact.label}</small>
        <strong>${fact.value}</strong>
      </div>`
    )
    .join("");

  if (item.image) {
    deviceImage.hidden = false;
    photoPlaceholder.hidden = true;
    deviceImage.src = item.image;
    deviceImage.alt = content.title;
    deviceImage.onerror = () => {
      deviceImage.hidden = true;
      photoPlaceholder.hidden = false;
    };
  } else {
    deviceImage.hidden = true;
    photoPlaceholder.hidden = false;
  }

  detailPanel.hidden = false;
  detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function applyLanguage(lang) {
  const dict = UI_STRINGS[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".device-card").forEach((card, idx) => {
    const numSpan = card.querySelector(".device-number");
    const smallEl = card.querySelector("small");
    if (numSpan) numSpan.textContent = `${dict.deviceWord} 0${idx + 1}`;
    if (smallEl) smallEl.textContent = dict.learnMore;
  });

  if (langToggle) {
    langToggle.textContent = dict.btnLabel;
  }

  document.documentElement.lang = lang === "ua" ? "uk" : "en";

  if (activeDeviceIndex !== null && !detailPanel.hidden) {
    renderDeviceDetails(activeDeviceIndex);
  }
}

document.querySelectorAll(".device-card").forEach((button) => {
  button.addEventListener("click", () => {
    const idx = Number(button.getAttribute("data-device"));
    renderDeviceDetails(idx);
  });
});

if (backButton) {
  backButton.addEventListener("click", () => {
    detailPanel.hidden = true;
    activeDeviceIndex = null;
    mapSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ua" : "en";
    localStorage.setItem("siteLang", currentLang);
    applyLanguage(currentLang);
  });
}

applyLanguage(currentLang);
