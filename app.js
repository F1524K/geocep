const STORE_KEY = "geocep-suite-v2";
const LEGACY_KEY = "geocep-records-v1";
const DB_NAME = "geocep-db";
const DB_STORE = "state";

const ROCK_COLORS = {
  Kirectasi: "#f2c94c",
  Kumtasi: "#d86f45",
  Bazalt: "#434852",
  Seyl: "#4f8a8b",
  Granit: "#c68fb0",
  Mermer: "#dce7ea",
  Sist: "#7b70b7",
  Andezit: "#648a7a",
  Konglomera: "#a9784b"
};

const ROCK_LABELS = {
  Kirectasi: "Kireçtaşı",
  Kumtasi: "Kumtaşı",
  Bazalt: "Bazalt",
  Seyl: "Şeyl",
  Granit: "Granit",
  Mermer: "Mermer",
  Sist: "Şist",
  Andezit: "Andezit",
  Konglomera: "Konglomera"
};

const RISK_LABELS = {
  Dusuk: "Düşük",
  Orta: "Orta",
  Yuksek: "Yüksek"
};

const BASE_LAYERS = {
  osm: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    options: { maxZoom: 19, attribution: "&copy; OpenStreetMap" }
  },
  topo: {
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    options: { maxZoom: 17, attribution: "&copy; OpenTopoMap &copy; OpenStreetMap" }
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    options: { maxZoom: 19, attribution: "Tiles &copy; Esri" }
  }
};

const mineralCards = [
  { name: "Kuvars", color: "#d9dde0", detail: "Sertlik 7, camsi parlaklik, beyaz cizgi, asit tepkisi yok." },
  { name: "Kalsit", color: "#f0e4bb", detail: "HCl ile kopurur, sertlik 3, kirectasi ve mermerde yaygindir." },
  { name: "Feldispat", color: "#d7b2a4", detail: "Granitlerde yaygin, iki yonlu dilinim ve acik pembe/beyaz renk." },
  { name: "Mika", color: "#6b5a4a", detail: "Ince yapraklar halinde ayrilir, sist ve granitte gorulur." },
  { name: "Hematit", color: "#9d3c36", detail: "Kirmizi-kahverengi cizgi, demir oksit boyanmasi yapar." },
  { name: "Manyetit", color: "#2d3235", detail: "Guclu manyetiklik ve siyah cizgi ile ayirt edilir." },
  { name: "Olivin", color: "#8ca45a", detail: "Yesil tonlu, bazaltik kayaclarda gorulebilir." },
  { name: "Klorit", color: "#4c7b55", detail: "Yesil renkli, dusuk dereceli metamorfik kayaclarda yaygindir." }
];

const quizQuestions = [
  {
    question: "HCl damlatildiginda guclu kopuren kayac en olasi hangisidir?",
    options: ["Kirectasi", "Bazalt", "Granit", "Sist"],
    answer: "Kirectasi"
  },
  {
    question: "Dogrultu ve egim olcumu en cok hangi yapiyi tanimlamakta kullanilir?",
    options: ["Tabaka duzlemi", "Mineral sertligi", "Kayac rengi", "Fosil turu"],
    answer: "Tabaka duzlemi"
  },
  {
    question: "Gozenekli koyu renkli volkanik kayac icin en guclu aday nedir?",
    options: ["Bazalt", "Kumtasi", "Mermer", "Kirectasi"],
    answer: "Bazalt"
  },
  {
    question: "Kuzey Anadolu Fayi hangi tur tektonik yapinin ornegidir?",
    options: ["Dogrultu atimli fay", "Bindirme fayi", "Normal fay", "Uyumsuzluk"],
    answer: "Dogrultu atimli fay"
  }
];

function createId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `geocep-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function defaultState() {
  const project = "Ankara Kuzey Saha Calismasi";
  return {
    version: 3,
    updatedAt: new Date().toISOString(),
    projects: [project],
    activeProject: project,
    records: [
      {
        id: createId(),
        project,
        title: "Kuzey sirti mostra",
        rockType: "Kirectasi",
        lat: 39.92412,
        lng: 32.85143,
        strike: 48,
        dip: 22,
        risk: "Dusuk",
        sampleCode: "GC-001",
        fieldGrain: "Ince",
        fieldColor: "Acik gri",
        unitName: "Alt kirectasi uyesi",
        fossil: "Kalsit damarli",
        notes: "Acik renkli, ince tabakali, yer yer kalsit damarli seviye.",
        photo: "",
        audio: "",
        createdAt: new Date().toISOString()
      },
      {
        id: createId(),
        project,
        title: "Dere yatagi kesiti",
        rockType: "Kumtasi",
        lat: 39.91841,
        lng: 32.85872,
        strike: 72,
        dip: 31,
        risk: "Orta",
        sampleCode: "GC-002",
        fieldGrain: "Orta",
        fieldColor: "Kahverengi",
        unitName: "Kumlu seviye",
        fossil: "Fosil yok",
        notes: "Orta taneli kumtasi, capraz tabakalanma ve demir oksit boyanmasi belirgin.",
        photo: "",
        audio: "",
        createdAt: new Date().toISOString()
      },
      {
        id: createId(),
        project,
        title: "Tepe yolu bazalti",
        rockType: "Bazalt",
        lat: 39.92705,
        lng: 32.86218,
        strike: 18,
        dip: 9,
        risk: "Yuksek",
        sampleCode: "GC-003",
        fieldGrain: "Kristalli",
        fieldColor: "Koyu gri",
        unitName: "Volkanik akinti",
        fossil: "Fosil yok",
        notes: "Koyu renkli, yer yer gozenekli bazalt; blok dusmesi riski var.",
        photo: "",
        audio: "",
        createdAt: new Date().toISOString()
      }
    ],
    features: [
      {
        id: createId(),
        project,
        type: "fault",
        name: "Ana fay izi",
        points: [
          [39.929, 32.848],
          [39.923, 32.856],
          [39.916, 32.864]
        ],
        createdAt: new Date().toISOString()
      }
    ],
    strata: [
      { id: createId(), project, name: "Bazal konglomera", age: "Alt seviye", thickness: 18, lithology: "Konglomera", fossil: "Kotu boylanma" },
      { id: createId(), project, name: "Kumlu seviye", age: "Orta seviye", thickness: 32, lithology: "Kumtasi", fossil: "Capraz tabakalanma" },
      { id: createId(), project, name: "Kirectasi uyesi", age: "Ust seviye", thickness: 45, lithology: "Kirectasi", fossil: "Kalsit ve fosil kirintisi" }
    ],
    quizCorrect: 0
  };
}

function normalizeState(raw) {
  const fallback = defaultState();
  const next = raw && typeof raw === "object" ? raw : fallback;
  next.projects = Array.isArray(next.projects) && next.projects.length ? next.projects : fallback.projects;
  next.activeProject = next.projects.includes(next.activeProject) ? next.activeProject : next.projects[0];
  next.records = Array.isArray(next.records) ? next.records : [];
  next.features = Array.isArray(next.features) ? next.features : [];
  next.strata = Array.isArray(next.strata) ? next.strata : [];
  next.quizCorrect = Number(next.quizCorrect || 0);

  next.records = next.records.map((record) => ({
    ...record,
    id: record.id || createId(),
    project: record.project || next.activeProject,
    audio: record.audio || "",
    photo: record.photo || "",
    fieldGrain: record.fieldGrain || "",
    fieldColor: record.fieldColor || "",
    unitName: record.unitName || "",
    fossil: record.fossil || ""
  }));
  next.features = next.features.map((feature) => ({
    ...feature,
    id: feature.id || createId(),
    project: feature.project || next.activeProject,
    points: Array.isArray(feature.points) ? feature.points : []
  }));
  next.strata = next.strata.map((unit) => ({
    ...unit,
    id: unit.id || createId(),
    project: unit.project || next.activeProject,
    thickness: Number(unit.thickness || 1)
  }));

  return next;
}

function loadState() {
  const saved = localStorage.getItem(STORE_KEY);
  if (saved) {
    try {
      return normalizeState(JSON.parse(saved));
    } catch {
      return defaultState();
    }
  }

  const legacy = localStorage.getItem(LEGACY_KEY);
  if (legacy) {
    try {
      const migrated = defaultState();
      migrated.records = JSON.parse(legacy).map((record) => ({
        ...record,
        id: record.id || createId(),
        project: migrated.activeProject,
        risk: record.risk || "Dusuk"
      }));
      return normalizeState(migrated);
    } catch {
      return defaultState();
    }
  }

  return defaultState();
}

let state = loadState();
let db = null;
let map = null;
let baseTileLayer = null;
let markerLayer = null;
let featureLayer = null;
let draftLayer = null;
let drawMode = "select";
let draftPoints = [];
let selectedRecordId = null;
let selectedPhotoData = "";
let annotatedPhotoData = "";
let audioData = "";
let mediaRecorder = null;
let audioChunks = [];
let annotationImage = null;
let isDrawingAnnotation = false;
let quizIndex = 0;
let quizAnswered = false;
let lastIdentify = null;
let editingRecordId = null;
const recordFilters = {
  search: "",
  rock: "",
  risk: "",
  media: ""
};

const elements = {
  projectSelect: document.querySelector("#projectSelect"),
  projectName: document.querySelector("#projectName"),
  activeProjectName: document.querySelector("#activeProjectName"),
  launchActiveProject: document.querySelector("#launchActiveProject"),
  launchRecordCount: document.querySelector("#launchRecordCount"),
  launchRiskLevel: document.querySelector("#launchRiskLevel"),
  hudGps: document.querySelector("#hudGps"),
  hudSample: document.querySelector("#hudSample"),
  hudOffline: document.querySelector("#hudOffline"),
  storageStatus: document.querySelector("#storageStatus"),
  recordForm: document.querySelector("#recordForm"),
  recordFormMode: document.querySelector("#recordFormMode"),
  recordId: document.querySelector("#recordId"),
  submitRecord: document.querySelector("#submitRecord"),
  cancelEdit: document.querySelector("#cancelEdit"),
  recordSearch: document.querySelector("#recordSearch"),
  rockFilter: document.querySelector("#rockFilter"),
  riskFilter: document.querySelector("#riskFilter"),
  mediaFilter: document.querySelector("#mediaFilter"),
  recordList: document.querySelector("#recordList"),
  measurementTable: document.querySelector("#measurementTable"),
  identifyForm: document.querySelector("#identifyForm"),
  identifyResult: document.querySelector("#identifyResult"),
  mineralCards: document.querySelector("#mineralCards"),
  mineralSearch: document.querySelector("#mineralSearch"),
  reportContent: document.querySelector("#reportContent"),
  reportPaper: document.querySelector("#reportPaper"),
  toast: document.querySelector("#toast"),
  mapReadoutTitle: document.querySelector("#mapReadoutTitle"),
  mapReadoutText: document.querySelector("#mapReadoutText"),
  baseLayer: document.querySelector("#baseLayer"),
  featureList: document.querySelector("#featureList"),
  fallbackMap: document.querySelector("#fallbackMap"),
  osmMap: document.querySelector("#osmMap"),
  sectionCanvas: document.querySelector("#sectionCanvas"),
  strataCanvas: document.querySelector("#strataCanvas"),
  strataForm: document.querySelector("#strataForm"),
  strataList: document.querySelector("#strataList"),
  quizBox: document.querySelector("#quizBox"),
  quizScore: document.querySelector("#quizScore"),
  annotatorModal: document.querySelector("#annotatorModal"),
  annotatorCanvas: document.querySelector("#annotatorCanvas"),
  audioStatus: document.querySelector("#audioStatus"),
  statRecords: document.querySelector("#statRecords"),
  statSamples: document.querySelector("#statSamples"),
  statAvgDip: document.querySelector("#statAvgDip"),
  statFeatures: document.querySelector("#statFeatures"),
  statStrata: document.querySelector("#statStrata"),
  statRisk: document.querySelector("#statRisk"),
  exportAllJson: document.querySelector("#exportAllJson"),
  importJson: document.querySelector("#importJson"),
  importFile: document.querySelector("#importFile")
};

function recordsForProject() {
  return state.records.filter((record) => record.project === state.activeProject);
}

function rockLabel(value) {
  return ROCK_LABELS[value] || value || "-";
}

function riskLabel(value) {
  return RISK_LABELS[value] || value || "-";
}

function filteredRecordsForProject() {
  const term = recordFilters.search.trim().toLocaleLowerCase("tr-TR");
  return recordsForProject().filter((record) => {
    const text = [
      record.title,
      record.rockType,
      rockLabel(record.rockType),
      record.sampleCode,
      record.notes,
      record.unitName,
      record.fossil,
      record.fieldColor
    ].join(" ").toLocaleLowerCase("tr-TR");
    const matchesSearch = !term || text.includes(term);
    const matchesRock = !recordFilters.rock || record.rockType === recordFilters.rock;
    const matchesRisk = !recordFilters.risk || record.risk === recordFilters.risk;
    const matchesMedia = !recordFilters.media
      || (recordFilters.media === "photo" && Boolean(record.photo))
      || (recordFilters.media === "audio" && Boolean(record.audio));
    return matchesSearch && matchesRock && matchesRisk && matchesMedia;
  });
}

function featuresForProject() {
  return state.features.filter((feature) => feature.project === state.activeProject);
}

function strataForProject() {
  return state.strata.filter((unit) => unit.project === state.activeProject);
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2400);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function riskClass(risk) {
  if (risk === "Yuksek") return "risk-high";
  if (risk === "Orta") return "risk-mid";
  return "";
}

function saveState() {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
  saveStateToDb();
}

function initDb() {
  if (!("indexedDB" in window)) {
    elements.storageStatus.textContent = "Yerel kayit hazir";
    return;
  }

  const request = indexedDB.open(DB_NAME, 1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore(DB_STORE);
  };
  request.onsuccess = () => {
    db = request.result;
    elements.storageStatus.textContent = "IndexedDB + yerel kayit hazir";
    saveStateToDb();
  };
  request.onerror = () => {
    elements.storageStatus.textContent = "Yerel kayit hazir";
  };
}

function saveStateToDb() {
  if (!db) return;
  const tx = db.transaction(DB_STORE, "readwrite");
  tx.objectStore(DB_STORE).put(state, STORE_KEY);
}

function renderProjects() {
  elements.projectSelect.innerHTML = state.projects
    .map((project) => `<option value="${escapeHtml(project)}"${project === state.activeProject ? " selected" : ""}>${escapeHtml(project)}</option>`)
    .join("");
  elements.activeProjectName.textContent = state.activeProject;
}

function createProject() {
  const name = elements.projectName.value.trim();
  if (!name) {
    showToast("Proje adi yazin.");
    return;
  }
  if (!state.projects.includes(name)) {
    state.projects.push(name);
  }
  state.activeProject = name;
  elements.projectName.value = "";
  saveState();
  refresh();
  showToast("Proje eklendi.");
}

function renameProject() {
  const name = elements.projectName.value.trim();
  if (!name) {
    showToast("Yeni proje adini yazin.");
    return;
  }
  const oldName = state.activeProject;
  state.projects = state.projects.map((project) => (project === oldName ? name : project));
  state.records.forEach((record) => {
    if (record.project === oldName) record.project = name;
  });
  state.features.forEach((feature) => {
    if (feature.project === oldName) feature.project = name;
  });
  state.strata.forEach((unit) => {
    if (unit.project === oldName) unit.project = name;
  });
  state.activeProject = name;
  elements.projectName.value = "";
  saveState();
  refresh();
  showToast("Proje adi guncellendi.");
}

function deleteProject() {
  if (state.projects.length === 1) {
    showToast("Son proje silinemez.");
    return;
  }
  const project = state.activeProject;
  if (!confirm(`${project} projesi ve bu projedeki yerel kayitlar silinsin mi?`)) return;
  state.projects = state.projects.filter((item) => item !== project);
  state.records = state.records.filter((record) => record.project !== project);
  state.features = state.features.filter((feature) => feature.project !== project);
  state.strata = state.strata.filter((unit) => unit.project !== project);
  state.activeProject = state.projects[0];
  saveState();
  refresh();
  showToast("Proje silindi.");
}

function autoSampleCode() {
  const count = recordsForProject().length + 1;
  document.querySelector("#sampleCode").value = `GC-${String(count).padStart(3, "0")}`;
}

function fileToDataUrl(file) {
  return new Promise((resolve) => {
    if (!file) {
      resolve("");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

async function handleRecordSubmit(event) {
  event.preventDefault();
  const formData = new FormData(elements.recordForm);
  const existing = editingRecordId
    ? state.records.find((record) => record.id === editingRecordId)
    : null;
  let photoData = annotatedPhotoData;
  if (!photoData) {
    photoData = await fileToDataUrl(document.querySelector("#photo").files[0]);
  }
  if (!photoData && existing) photoData = existing.photo || "";

  const sampleCode = formData.get("sampleCode").trim() || existing?.sampleCode || `GC-${String(recordsForProject().length + 1).padStart(3, "0")}`;
  const record = {
    id: existing?.id || createId(),
    project: state.activeProject,
    title: formData.get("title").trim(),
    rockType: formData.get("rockType"),
    lat: Number(formData.get("lat")),
    lng: Number(formData.get("lng")),
    strike: Number(formData.get("strike")),
    dip: Number(formData.get("dip")),
    risk: formData.get("risk"),
    sampleCode,
    fieldGrain: formData.get("fieldGrain"),
    fieldColor: formData.get("fieldColor").trim(),
    unitName: formData.get("unitName").trim(),
    fossil: formData.get("fossil").trim(),
    notes: formData.get("notes").trim(),
    photo: photoData,
    audio: audioData || existing?.audio || "",
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  if (existing) {
    state.records = state.records.map((item) => (item.id === existing.id ? record : item));
  } else {
    state.records.unshift(record);
  }
  selectedRecordId = record.id;
  resetRecordForm(record);
  saveState();
  refresh();
  showToast(existing ? "Saha kaydı güncellendi." : "Saha kaydı eklendi.");
}

function resetRecordForm(record = null) {
  selectedPhotoData = "";
  annotatedPhotoData = "";
  audioData = "";
  editingRecordId = null;
  elements.recordForm.reset();
  elements.recordId.value = "";
  elements.recordFormMode.textContent = "Yeni saha kaydı";
  elements.submitRecord.textContent = "Kaydı Ekle";
  elements.cancelEdit.hidden = true;
  elements.audioStatus.textContent = "Sesli not yok";
  document.querySelector("#lat").value = record?.lat || 39.92077;
  document.querySelector("#lng").value = record?.lng || 32.85411;
}

function fillRecordForm(record) {
  editingRecordId = record.id;
  elements.recordId.value = record.id;
  document.querySelector("#title").value = record.title || "";
  document.querySelector("#rockType").value = record.rockType || "Kirectasi";
  document.querySelector("#lat").value = record.lat || "";
  document.querySelector("#lng").value = record.lng || "";
  document.querySelector("#strike").value = record.strike ?? 0;
  document.querySelector("#dip").value = record.dip ?? 0;
  document.querySelector("#risk").value = record.risk || "Dusuk";
  document.querySelector("#sampleCode").value = record.sampleCode || "";
  document.querySelector("#fieldGrain").value = record.fieldGrain || "Ince";
  document.querySelector("#fieldColor").value = record.fieldColor || "";
  document.querySelector("#unitName").value = record.unitName || "";
  document.querySelector("#fossil").value = record.fossil || "";
  document.querySelector("#notes").value = record.notes || "";
  document.querySelector("#photo").value = "";
  selectedPhotoData = record.photo || "";
  annotatedPhotoData = "";
  audioData = "";
  elements.audioStatus.textContent = record.audio ? "Mevcut sesli not korunacak" : "Sesli not yok";
  elements.recordFormMode.textContent = `${record.sampleCode || "Kayıt"} düzenleniyor`;
  elements.submitRecord.textContent = "Kaydı Güncelle";
  elements.cancelEdit.hidden = false;
  document.querySelector("#fieldbook").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderRecords() {
  const allRecords = recordsForProject();
  const records = filteredRecordsForProject();
  if (!allRecords.length) {
    elements.recordList.innerHTML = `<p class="empty-state">Bu projede kayıt yok.</p>`;
    return;
  }
  if (!records.length) {
    elements.recordList.innerHTML = `<p class="empty-state">Filtreyle eşleşen kayıt bulunamadı.</p>`;
    return;
  }

  elements.recordList.innerHTML = records
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((record) => {
      const photo = record.photo ? `<img class="record-photo" src="${record.photo}" alt="${escapeHtml(record.title)} fotografi">` : "";
      const audio = record.audio ? `<audio class="audio-player" src="${record.audio}" controls></audio>` : "";
      return `
        <article class="record-card" data-record-id="${record.id}">
          <header>
            <div>
              <strong>${escapeHtml(record.title)}</strong>
              <small>${formatDate(record.updatedAt || record.createdAt)}</small>
            </div>
            <div class="record-actions">
              <button class="ghost-action compact-action" type="button" data-edit="${record.id}">Düzenle</button>
              <button class="ghost-action compact-action" type="button" data-locate="${record.id}">Harita</button>
              <button class="danger-action compact-action" type="button" data-delete="${record.id}">Sil</button>
            </div>
          </header>
          ${photo}
          ${audio}
          <div class="badge-row">
            <span class="badge">${escapeHtml(rockLabel(record.rockType))}</span>
            <span class="badge">${record.strike}° / ${record.dip}°</span>
            <span class="badge ${riskClass(record.risk)}">${escapeHtml(riskLabel(record.risk))}</span>
            <span class="badge">${escapeHtml(record.sampleCode)}</span>
          </div>
          <p>${escapeHtml(record.notes || "Not eklenmedi.")}</p>
        </article>
      `;
    })
    .join("");
}

function renderMeasurementTable() {
  const rows = recordsForProject()
    .map((record) => `
      <tr>
        <td>${escapeHtml(record.sampleCode)}</td>
        <td>${escapeHtml(rockLabel(record.rockType))}</td>
        <td>${Number(record.strike || 0)}°</td>
        <td>${Number(record.dip || 0)}°</td>
        <td>${Number(record.lat).toFixed(5)}, ${Number(record.lng).toFixed(5)}</td>
        <td>${escapeHtml(riskLabel(record.risk))}</td>
      </tr>
    `)
    .join("");
  elements.measurementTable.innerHTML = rows || `<tr><td colspan="6">Ölçüm yok.</td></tr>`;
}

function updateRecordFilters() {
  recordFilters.search = elements.recordSearch.value || "";
  recordFilters.rock = elements.rockFilter.value || "";
  recordFilters.risk = elements.riskFilter.value || "";
  recordFilters.media = elements.mediaFilter.value || "";
  renderRecords();
}

function clearRecordFilters() {
  elements.recordSearch.value = "";
  elements.rockFilter.value = "";
  elements.riskFilter.value = "";
  elements.mediaFilter.value = "";
  updateRecordFilters();
}

function handleRecordListClick(event) {
  const editButton = event.target.closest("[data-edit]");
  if (editButton) {
    const record = state.records.find((item) => item.id === editButton.dataset.edit);
    if (record) fillRecordForm(record);
    return;
  }

  const deleteButton = event.target.closest("[data-delete]");
  if (deleteButton) {
    const id = deleteButton.dataset.delete;
    if (!confirm("Bu yerel saha kaydi silinsin mi?")) return;
    state.records = state.records.filter((record) => record.id !== id);
    if (selectedRecordId === id) selectedRecordId = null;
    if (editingRecordId === id) resetRecordForm();
    saveState();
    refresh();
    showToast("Kayıt silindi.");
    return;
  }

  const locateButton = event.target.closest("[data-locate]");
  const card = event.target.closest("[data-record-id]");
  const id = locateButton ? locateButton.dataset.locate : card?.dataset.recordId;
  if (!id) return;
  const record = state.records.find((item) => item.id === id);
  if (!record) return;
  selectedRecordId = record.id;
  updateMapReadout(record.title, `${rockLabel(record.rockType)} | ${record.sampleCode} | ${record.strike}°/${record.dip}° | Risk: ${riskLabel(record.risk)}`);
  renderMap();
  if (map) map.setView([record.lat, record.lng], 15);
  document.querySelector("#map").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateStats() {
  const records = recordsForProject();
  const features = featuresForProject();
  const strata = strataForProject();
  const samples = records.filter((record) => String(record.sampleCode || "").trim()).length;
  const avgDip = records.length
    ? Math.round(records.reduce((sum, record) => sum + Number(record.dip || 0), 0) / records.length)
    : 0;
  const riskScore = records.reduce((score, record) => {
    if (record.risk === "Yuksek") return score + 3;
    if (record.risk === "Orta") return score + 2;
    return score + 1;
  }, 0);
  const riskAverage = records.length ? riskScore / records.length : 1;

  elements.statRecords.textContent = records.length;
  elements.statSamples.textContent = samples;
  elements.statAvgDip.textContent = `${avgDip}°`;
  elements.statFeatures.textContent = features.length;
  elements.statStrata.textContent = strata.length;
  const riskValue = riskAverage >= 2.4 ? "Yuksek" : riskAverage >= 1.7 ? "Orta" : "Dusuk";
  elements.statRisk.textContent = riskLabel(riskValue);
  if (elements.launchActiveProject) elements.launchActiveProject.textContent = state.activeProject;
  if (elements.launchRecordCount) elements.launchRecordCount.textContent = records.length;
  if (elements.launchRiskLevel) elements.launchRiskLevel.textContent = riskLabel(riskValue);
  if (elements.hudSample) elements.hudSample.textContent = records[0]?.sampleCode || "-";
  if (elements.hudOffline) elements.hudOffline.textContent = "Aktif";
}

function initMap() {
  if (!window.L) {
    elements.osmMap.style.display = "none";
    elements.fallbackMap.style.display = "block";
    drawFallbackMap();
    return;
  }

  map = L.map("osmMap", { zoomControl: true }).setView([39.92077, 32.85411], 13);
  changeBaseLayer(elements.baseLayer.value || "osm");
  markerLayer = L.layerGroup().addTo(map);
  featureLayer = L.layerGroup().addTo(map);
  draftLayer = L.layerGroup().addTo(map);
  map.on("click", handleMapClick);
  renderMap();
}

function changeBaseLayer(layerKey) {
  if (!map) return;
  const layer = BASE_LAYERS[layerKey] || BASE_LAYERS.osm;
  if (baseTileLayer) map.removeLayer(baseTileLayer);
  baseTileLayer = L.tileLayer(layer.url, layer.options).addTo(map);
  updateMapReadout("Harita tabanı", `${elements.baseLayer.options[elements.baseLayer.selectedIndex]?.text || "Standart"} görünüm aktif.`);
}

function renderMap() {
  if (!map) {
    drawFallbackMap();
    return;
  }

  markerLayer.clearLayers();
  featureLayer.clearLayers();
  draftLayer.clearLayers();

  recordsForProject().forEach((record) => {
    const marker = L.circleMarker([record.lat, record.lng], {
      radius: selectedRecordId === record.id ? 11 : 8,
      color: selectedRecordId === record.id ? "#17201d" : "#ffffff",
      weight: selectedRecordId === record.id ? 4 : 2,
      fillColor: ROCK_COLORS[record.rockType] || "#4a8ca4",
      fillOpacity: 0.95
    }).addTo(markerLayer);
    marker.bindPopup(`<strong>${escapeHtml(record.sampleCode)}</strong><br>${escapeHtml(record.title)}<br>${escapeHtml(rockLabel(record.rockType))}`);
    marker.on("click", () => {
      selectedRecordId = record.id;
      updateMapReadout(record.title, `${rockLabel(record.rockType)} | ${record.sampleCode} | ${record.strike}°/${record.dip}° | Risk: ${riskLabel(record.risk)}`);
      renderMap();
    });
  });

  featuresForProject().forEach((feature) => {
    const points = feature.points.map(([lat, lng]) => [lat, lng]);
    const color = feature.type === "fault" ? "#a92d2d" : feature.type === "landslide" ? "#b75f3a" : "#426b4f";
    const layer = feature.type === "landslide"
      ? L.polygon(points, { color, fillColor: color, fillOpacity: 0.22, weight: 3 })
      : L.polyline(points, { color, weight: feature.type === "fault" ? 5 : 3, dashArray: feature.type === "fault" ? "10 8" : "" });
    layer.bindPopup(`<strong>${escapeHtml(feature.name)}</strong><br>${escapeHtml(feature.type)}`);
    layer.addTo(featureLayer);
  });

  if (draftPoints.length) {
    const points = draftPoints.map(([lat, lng]) => [lat, lng]);
    L.polyline(points, { color: "#17201d", weight: 3, dashArray: "6 6" }).addTo(draftLayer);
    points.forEach((point) => L.circleMarker(point, { radius: 4, color: "#17201d", fillOpacity: 1 }).addTo(draftLayer));
  }

  renderFeatureList();
}

function handleMapClick(event) {
  const { lat, lng } = event.latlng;
  if (drawMode === "select") return;

  if (drawMode === "sample") {
    document.querySelector("#lat").value = lat.toFixed(6);
    document.querySelector("#lng").value = lng.toFixed(6);
    updateMapReadout("Konum forma alindi", `${lat.toFixed(6)}, ${lng.toFixed(6)} noktasina yeni saha kaydi ekleyebilirsiniz.`);
    document.querySelector("#fieldbook").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  draftPoints.push([lat, lng]);
  updateMapReadout("Cizim taslagi", `${draftPoints.length} nokta eklendi. Bitirmek icin "Cizimi Bitir" dugmesine basin.`);
  renderMap();
}

function setMapTool(tool) {
  drawMode = tool;
  draftPoints = [];
  document.querySelectorAll("[data-map-tool]").forEach((button) => {
    button.classList.toggle("active", button.dataset.mapTool === tool);
  });
  updateMapReadout("Harita modu", tool === "select" ? "Secim modu aktif." : `${tool} modu aktif. Haritaya nokta ekleyin.`);
  renderMap();
}

function finishFeature() {
  if (!["fault", "boundary", "landslide"].includes(drawMode)) {
    showToast("Once fay, sinir veya heyelan modunu secin.");
    return;
  }
  const minimum = drawMode === "landslide" ? 3 : 2;
  if (draftPoints.length < minimum) {
    showToast(`Bu cizim icin en az ${minimum} nokta gerekir.`);
    return;
  }
  const labels = { fault: "Fay", boundary: "Birim siniri", landslide: "Heyelan alani" };
  state.features.push({
    id: createId(),
    project: state.activeProject,
    type: drawMode,
    name: `${labels[drawMode]} ${featuresForProject().length + 1}`,
    points: draftPoints.slice(),
    createdAt: new Date().toISOString()
  });
  draftPoints = [];
  saveState();
  refresh();
  showToast("Harita cizimi kaydedildi.");
}

function renderFeatureList() {
  const features = featuresForProject();
  elements.featureList.innerHTML = features.length
    ? features.map((feature) => `
        <div class="compact-item">
          <strong>${escapeHtml(feature.name)}</strong>
          <small>${escapeHtml(feature.type)} | ${feature.points.length} nokta</small>
        </div>
      `).join("")
    : `<p class="empty-state">Cizim yok.</p>`;
}

function updateMapReadout(title, text) {
  elements.mapReadoutTitle.textContent = title;
  elements.mapReadoutText.textContent = text;
}

function locateOnMap() {
  if (!navigator.geolocation) {
    showToast("Konum destegi yok.");
    return;
  }
  if (elements.hudGps) elements.hudGps.textContent = "Aranıyor";
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      const accuracy = Number(position.coords.accuracy || 0);
      document.querySelector("#lat").value = lat.toFixed(6);
      document.querySelector("#lng").value = lng.toFixed(6);
      if (map) map.setView([lat, lng], 16);
      updateMapReadout("GPS konumu", `${lat.toFixed(6)}, ${lng.toFixed(6)} forma işlendi. Hassasiyet yaklaşık ±${Math.round(accuracy)} m.`);
      if (elements.hudGps) elements.hudGps.textContent = `±${Math.round(accuracy)} m`;
      showToast("Konum alindi.");
    },
    () => {
      if (elements.hudGps) elements.hudGps.textContent = "Kapalı";
      showToast("Konum izni alinamadi.");
    }
  );
}

function drawFallbackMap() {
  const canvas = elements.fallbackMap;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const records = recordsForProject();
  const features = featuresForProject();
  ctx.clearRect(0, 0, width, height);

  drawUnit(ctx, "#e5d18c", [[0, 0], [490, 0], [410, 210], [80, 280], [0, 220]]);
  drawUnit(ctx, "#819b78", [[490, 0], [980, 0], [980, 240], [720, 220], [410, 210]]);
  drawUnit(ctx, "#c98355", [[80, 280], [410, 210], [720, 220], [650, 435], [210, 470]]);
  drawUnit(ctx, "#596771", [[0, 220], [80, 280], [210, 470], [0, 620]]);
  drawUnit(ctx, "#d7dce0", [[650, 435], [980, 240], [980, 620], [520, 620]]);
  drawUnit(ctx, "#9cb7c5", [[210, 470], [650, 435], [520, 620], [0, 620]]);

  const bounds = coordinateBounds(records, features);
  features.forEach((feature) => {
    ctx.save();
    ctx.strokeStyle = feature.type === "fault" ? "#a92d2d" : "#426b4f";
    ctx.fillStyle = "rgba(183, 95, 58, 0.22)";
    ctx.lineWidth = feature.type === "fault" ? 5 : 3;
    ctx.setLineDash(feature.type === "fault" ? [14, 10] : []);
    feature.points.forEach(([lat, lng], index) => {
      const point = projectPoint(lat, lng, bounds, width, height);
      if (index === 0) ctx.beginPath(), ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    if (feature.type === "landslide") ctx.closePath(), ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  records.forEach((record) => {
    const point = projectPoint(record.lat, record.lng, bounds, width, height);
    ctx.save();
    ctx.fillStyle = ROCK_COLORS[record.rockType] || "#4a8ca4";
    ctx.strokeStyle = selectedRecordId === record.id ? "#17201d" : "#ffffff";
    ctx.lineWidth = selectedRecordId === record.id ? 5 : 3;
    ctx.beginPath();
    ctx.arc(point.x, point.y, selectedRecordId === record.id ? 15 : 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#17201d";
    ctx.font = "700 12px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(record.sampleCode || "N", point.x, point.y - 20);
    ctx.restore();
  });
}

function drawUnit(ctx, color, points) {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 32, 29, 0.22)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function coordinateBounds(records, features) {
  const coords = records.map((record) => [record.lat, record.lng]);
  features.forEach((feature) => coords.push(...feature.points));
  if (!coords.length) {
    coords.push([39.91, 32.84], [39.93, 32.87]);
  }
  const lats = coords.map(([lat]) => lat);
  const lngs = coords.map(([, lng]) => lng);
  return {
    minLat: Math.min(...lats) - 0.002,
    maxLat: Math.max(...lats) + 0.002,
    minLng: Math.min(...lngs) - 0.002,
    maxLng: Math.max(...lngs) + 0.002
  };
}

function projectPoint(lat, lng, bounds, width, height) {
  const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng || 1)) * (width - 90) + 45;
  const y = height - (((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat || 1)) * (height - 90) + 45);
  return { x, y };
}

function exportGeoJson() {
  const features = [
    ...recordsForProject().map((record) => ({
      type: "Feature",
      properties: {
        kind: "sample",
        title: record.title,
        rockType: record.rockType,
        rockLabel: rockLabel(record.rockType),
        sampleCode: record.sampleCode,
        strike: record.strike,
        dip: record.dip,
        risk: record.risk,
        riskLabel: riskLabel(record.risk)
      },
      geometry: { type: "Point", coordinates: [record.lng, record.lat] }
    })),
    ...featuresForProject().map((feature) => ({
      type: "Feature",
      properties: { kind: feature.type, name: feature.name },
      geometry: {
        type: feature.type === "landslide" ? "Polygon" : "LineString",
        coordinates: feature.type === "landslide"
          ? [feature.points.map(([lat, lng]) => [lng, lat])]
          : feature.points.map(([lat, lng]) => [lng, lat])
      }
    }))
  ];
  downloadText("geocep-harita.geojson", JSON.stringify({ type: "FeatureCollection", features }, null, 2), "application/geo+json");
}

function exportKml() {
  const placemarks = recordsForProject().map((record) => `
    <Placemark>
      <name>${escapeXml(record.sampleCode)} - ${escapeXml(record.title)}</name>
      <description>${escapeXml(rockLabel(record.rockType))} | ${escapeXml(riskLabel(record.risk))}</description>
      <Point><coordinates>${record.lng},${record.lat},0</coordinates></Point>
    </Placemark>
  `).join("");
  const lines = featuresForProject().map((feature) => {
    const coords = feature.points.map(([lat, lng]) => `${lng},${lat},0`).join(" ");
    const geometry = feature.type === "landslide"
      ? `<Polygon><outerBoundaryIs><LinearRing><coordinates>${coords} ${coords.split(" ")[0]}</coordinates></LinearRing></outerBoundaryIs></Polygon>`
      : `<LineString><coordinates>${coords}</coordinates></LineString>`;
    return `<Placemark><name>${escapeXml(feature.name)}</name>${geometry}</Placemark>`;
  }).join("");
  downloadText("geocep-harita.kml", `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>GeoCep</name>${placemarks}${lines}</Document></kml>`, "application/vnd.google-earth.kml+xml");
}

function escapeXml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function downloadText(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportJson() {
  downloadText("geocep-proje-verisi.json", JSON.stringify({
    type: "geocep-project",
    version: 3,
    project: state.activeProject,
    records: recordsForProject(),
    features: featuresForProject(),
    strata: strataForProject()
  }, null, 2), "application/json");
}

function exportAllJson() {
  downloadText("geocep-tam-yedek.json", JSON.stringify({
    type: "geocep-backup",
    version: 3,
    exportedAt: new Date().toISOString(),
    state
  }, null, 2), "application/json");
}

function uniqueProjectName(baseName) {
  const clean = String(baseName || "Içe aktarılan proje").trim() || "Içe aktarılan proje";
  if (!state.projects.includes(clean)) return clean;
  let index = 2;
  while (state.projects.includes(`${clean} (${index})`)) index += 1;
  return `${clean} (${index})`;
}

function importProjectPayload(payload) {
  const projectName = uniqueProjectName(payload.project || payload.activeProject);
  const mapItem = (item) => ({
    ...item,
    id: createId(),
    project: projectName
  });
  state.projects.push(projectName);
  state.activeProject = projectName;
  state.records.push(...(Array.isArray(payload.records) ? payload.records.map(mapItem) : []));
  state.features.push(...(Array.isArray(payload.features) ? payload.features.map(mapItem) : []));
  state.strata.push(...(Array.isArray(payload.strata) ? payload.strata.map(mapItem) : []));
  saveState();
  refresh();
  showToast("Proje içe aktarıldı.");
}

function importBackupPayload(payload) {
  const importedState = payload.state || payload;
  if (!importedState || typeof importedState !== "object") {
    showToast("Yedek dosyası okunamadı.");
    return;
  }
  if (!confirm("Tam yedek mevcut yerel verinin üzerine yazsın mı?")) return;
  state = normalizeState(importedState);
  resetRecordForm();
  saveState();
  refresh();
  showToast("Tam yedek geri yüklendi.");
}

function importJsonFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      if (payload.type === "geocep-backup" || payload.state || payload.projects) {
        importBackupPayload(payload);
      } else if (payload.project && (payload.records || payload.features || payload.strata)) {
        importProjectPayload(payload);
      } else {
        showToast("GeoCep JSON yapısı tanınmadı.");
      }
    } catch {
      showToast("JSON dosyası okunamadı.");
    } finally {
      elements.importFile.value = "";
    }
  };
  reader.readAsText(file);
}

function exportCsv() {
  const rows = [["Kod", "Kayac", "Dogrultu", "Egim", "Enlem", "Boylam", "Risk"]];
  recordsForProject().forEach((record) => rows.push([
    record.sampleCode,
    rockLabel(record.rockType),
    record.strike,
    record.dip,
    record.lat,
    record.lng,
    riskLabel(record.risk)
  ]));
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  downloadText("geocep-olcumler.csv", csv, "text/csv;charset=utf-8");
}

async function handlePhotoChange() {
  selectedPhotoData = await fileToDataUrl(document.querySelector("#photo").files[0]);
  annotatedPhotoData = "";
  if (selectedPhotoData) showToast("Fotograf yuklendi. Isterseniz isaretleyebilirsiniz.");
}

function openAnnotator() {
  if (!selectedPhotoData) {
    showToast("Once fotograf secin.");
    return;
  }
  elements.annotatorModal.classList.add("open");
  elements.annotatorModal.setAttribute("aria-hidden", "false");
  annotationImage = new Image();
  annotationImage.onload = () => redrawAnnotationBase();
  annotationImage.src = selectedPhotoData;
}

function closeAnnotator() {
  elements.annotatorModal.classList.remove("open");
  elements.annotatorModal.setAttribute("aria-hidden", "true");
}

function redrawAnnotationBase() {
  const canvas = elements.annotatorCanvas;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#f7f8f4";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (!annotationImage) return;
  const scale = Math.min(canvas.width / annotationImage.width, canvas.height / annotationImage.height);
  const width = annotationImage.width * scale;
  const height = annotationImage.height * scale;
  const x = (canvas.width - width) / 2;
  const y = (canvas.height - height) / 2;
  ctx.drawImage(annotationImage, x, y, width, height);
}

function annotationPoint(event) {
  const rect = elements.annotatorCanvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * elements.annotatorCanvas.width,
    y: ((event.clientY - rect.top) / rect.height) * elements.annotatorCanvas.height
  };
}

function startAnnotationDraw(event) {
  isDrawingAnnotation = true;
  const point = annotationPoint(event);
  const ctx = elements.annotatorCanvas.getContext("2d");
  ctx.beginPath();
  ctx.moveTo(point.x, point.y);
}

function drawAnnotation(event) {
  if (!isDrawingAnnotation) return;
  const point = annotationPoint(event);
  const ctx = elements.annotatorCanvas.getContext("2d");
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#d53b2a";
  ctx.lineTo(point.x, point.y);
  ctx.stroke();
}

function stopAnnotationDraw() {
  isDrawingAnnotation = false;
}

function saveAnnotation() {
  annotatedPhotoData = elements.annotatorCanvas.toDataURL("image/png");
  closeAnnotator();
  showToast("Isaretli fotograf kaydedildi.");
}

async function startAudio() {
  if (!navigator.mediaDevices || !window.MediaRecorder) {
    showToast("Ses kaydi bu tarayicida desteklenmiyor.");
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = (event) => audioChunks.push(event.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: "audio/webm" });
      const reader = new FileReader();
      reader.onload = () => {
        audioData = reader.result;
        elements.audioStatus.textContent = "Sesli not hazir";
        showToast("Sesli not kaydedildi.");
      };
      reader.readAsDataURL(blob);
      stream.getTracks().forEach((track) => track.stop());
    };
    mediaRecorder.start();
    document.querySelector("#startAudio").disabled = true;
    document.querySelector("#stopAudio").disabled = false;
    elements.audioStatus.textContent = "Kayit aliniyor...";
  } catch {
    showToast("Mikrofon izni alinamadi.");
  }
}

function stopAudio() {
  if (!mediaRecorder || mediaRecorder.state !== "recording") return;
  mediaRecorder.stop();
  document.querySelector("#startAudio").disabled = false;
  document.querySelector("#stopAudio").disabled = true;
}

function identifyRock(event) {
  event.preventDefault();
  const grain = document.querySelector("#grain").value;
  const acid = document.querySelector("#acid").value;
  const texture = document.querySelector("#texture").value;
  const hardness = document.querySelector("#hardness").value;
  const colorCue = document.querySelector("#colorCue").value;
  const luster = document.querySelector("#luster").value;
  const streak = document.querySelector("#streak").value;
  const magnetism = document.querySelector("#magnetism").value;
  const scores = {
    Kirectasi: 0,
    Kumtasi: 0,
    Bazalt: 0,
    Seyl: 0,
    Granit: 0,
    Sist: 0,
    Andezit: 0,
    Konglomera: 0
  };
  const reasons = [];
  const add = (rock, score, reason) => {
    scores[rock] += score;
    reasons.push(reason);
  };

  if (acid === "strong") add("Kirectasi", 5, "Guclu asit tepkisi karbonatli kayaclari destekler.");
  if (acid === "weak") add("Kirectasi", 2, "Zayif asit tepkisi dolomitli/kirecli birimi dusundurur.");
  if (grain === "medium") add("Kumtasi", 3, "Orta tane boyu kumtasi icin kuvvetli belirtidir.");
  if (grain === "coarse") {
    add("Granit", 2, "Iri kristaller magmatik plütonik kayac ihtimalini artirir.");
    add("Konglomera", 2, "Iri kirintilar konglomera yorumunu destekler.");
  }
  if (grain === "fine") {
    add("Seyl", 3, "Ince taneli tabakali doku seyl icin tipiktir.");
    add("Kirectasi", 1, "Ince taneli karbonat seviyeleri de kirectasi olabilir.");
  }
  if (grain === "crystalline") {
    add("Bazalt", 2, "Kristalli/camsi doku volkanik kayac ihtimalini artirir.");
    add("Granit", 2, "Belirgin kristaller granit yorumunu da destekler.");
  }
  if (texture === "vesicular") add("Bazalt", 5, "Gozenekli doku gaz bosluklu volkanik kayaclar icin cok belirgindir.");
  if (texture === "foliated") add("Sist", 5, "Yapraklanma metamorfik sist icin ayirt edici bir belirtidir.");
  if (texture === "layered") {
    add("Seyl", 2, "Tabakalanma tortul kayaclari destekler.");
    add("Kumtasi", 1, "Tabakali kirintili doku kumtasinda yaygindir.");
  }
  if (texture === "clastic") {
    add("Kumtasi", 2, "Kirintili doku kumtasi ile uyumludur.");
    add("Konglomera", 2, "Iri kirintili doku konglomera ile uyumludur.");
  }
  if (texture === "massive") {
    add("Bazalt", 1, "Masif koyu doku bazaltla uyumlu olabilir.");
    add("Granit", 1, "Masif kristalli doku granitte gorulur.");
  }
  if (hardness === "hard") {
    add("Granit", 2, "Yuksek sertlik kuvars/feldispat iceren graniti destekler.");
    add("Bazalt", 1, "Bazalt genellikle sert ve dayaniklidir.");
  }
  if (hardness === "soft") add("Seyl", 2, "Dusuk sertlik ve kolay ayrilma seyl icin anlamlidir.");
  if (colorCue === "dark") {
    add("Bazalt", 2, "Koyu renk mafik mineral icerigini dusundurur.");
    add("Andezit", 1, "Orta-koyu renk andezitte de gorulebilir.");
  }
  if (colorCue === "light") {
    add("Kirectasi", 1, "Acik renk karbonatli veya felsik kayaclari destekler.");
    add("Granit", 1, "Acik renkli feldispat/kuvars zengin granit olabilir.");
  }
  if (colorCue === "red") add("Kumtasi", 1, "Kirmizi-kahverengi renk demir oksitli kumtasinda yaygindir.");
  if (colorCue === "green") add("Sist", 1, "Yesil tonlar kloritli metamorfik kayaclari dusundurur.");
  if (luster === "metallic" || magnetism === "strong") add("Bazalt", 1, "Metalik mineraller veya manyetiklik mafik minerallere isaret edebilir.");
  if (streak === "red") add("Kumtasi", 1, "Kirmizi cizgi hematitli demir oksit boyanmasini destekler.");

  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [winner, score] = ranked[0];
  const confidence = Math.min(96, Math.max(42, Math.round((score / 12) * 100)));
  const mineralHints = suggestMinerals({ acid, hardness, luster, streak, magnetism, colorCue });
  lastIdentify = { winner, confidence, reasons: reasons.slice(0, 5), mineralHints };

  elements.identifyResult.innerHTML = `
    <span class="result-icon">T</span>
    <h3>${escapeHtml(winner)}</h3>
    <p>Bu sonuc kesin tani degil; saha gozlemlerine gore en guclu adaydir.</p>
    <div class="confidence-bar" aria-label="Guven seviyesi"><span style="width: ${confidence}%"></span></div>
    <p><strong>Guven:</strong> %${confidence}</p>
    <h4>Neden?</h4>
    <ul>${lastIdentify.reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join("")}</ul>
    <h4>Mineral ipuclari</h4>
    <p>${escapeHtml(mineralHints.join(", "))}</p>
  `;
}

function suggestMinerals(input) {
  const hints = [];
  if (input.acid === "strong") hints.push("Kalsit");
  if (input.hardness === "hard" && input.luster === "glassy") hints.push("Kuvars");
  if (input.streak === "red") hints.push("Hematit");
  if (input.magnetism === "strong") hints.push("Manyetit");
  if (input.colorCue === "green") hints.push("Klorit / Olivin");
  if (!hints.length) hints.push("Kuvars", "Feldispat", "Mika kontrol edilmeli");
  return hints;
}

function renderMineralCards() {
  const query = elements.mineralSearch.value.trim().toLowerCase();
  const cards = mineralCards.filter((card) => !query || card.name.toLowerCase().includes(query) || card.detail.toLowerCase().includes(query));
  elements.mineralCards.innerHTML = cards.map((card) => `
    <article class="mineral-card">
      <span style="background:${card.color}"></span>
      <strong>${escapeHtml(card.name)}</strong>
      <p>${escapeHtml(card.detail)}</p>
    </article>
  `).join("");
}

function drawCrossSection() {
  const canvas = elements.sectionCanvas;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const records = recordsForProject().slice().sort((a, b) => a.lng - b.lng);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#e7f0ee";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#d9a441";
  ctx.beginPath();
  ctx.moveTo(0, height * 0.52);
  ctx.bezierCurveTo(width * 0.22, height * 0.35, width * 0.42, height * 0.58, width * 0.62, height * 0.45);
  ctx.bezierCurveTo(width * 0.78, height * 0.33, width * 0.92, height * 0.46, width, height * 0.38);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  const layers = [
    { color: "#b75f3a", y: 0.66 },
    { color: "#819b78", y: 0.78 },
    { color: "#596771", y: 0.9 }
  ];
  layers.forEach((layer, index) => {
    ctx.fillStyle = layer.color;
    ctx.beginPath();
    ctx.moveTo(0, height * layer.y);
    ctx.bezierCurveTo(width * 0.28, height * (layer.y - 0.08), width * 0.54, height * (layer.y + 0.05), width, height * (layer.y - 0.04));
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.font = "700 16px system-ui";
    ctx.fillText(["Kumtasi", "Seyl", "Bazalt"][index], 22, height * layer.y + 32);
  });

  ctx.strokeStyle = "#a92d2d";
  ctx.lineWidth = 5;
  ctx.setLineDash([16, 10]);
  ctx.beginPath();
  ctx.moveTo(width * 0.62, 28);
  ctx.lineTo(width * 0.48, height - 20);
  ctx.stroke();
  ctx.setLineDash([]);

  if (!records.length) {
    ctx.fillStyle = "#17201d";
    ctx.font = "700 18px system-ui";
    ctx.fillText("Kesit icin saha kaydi ekleyin.", 28, 44);
    return;
  }

  records.forEach((record, index) => {
    const x = 60 + (index / Math.max(records.length - 1, 1)) * (width - 120);
    const y = height * 0.32 + Math.sin(index * 1.7) * 38;
    ctx.fillStyle = ROCK_COLORS[record.rockType] || "#4a8ca4";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#17201d";
    ctx.lineWidth = 2;
    const dipLength = 36;
    const angle = (Number(record.dip || 0) / 90) * Math.PI * 0.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * dipLength, y + Math.sin(angle) * dipLength);
    ctx.stroke();
    ctx.fillStyle = "#17201d";
    ctx.font = "700 12px system-ui";
    ctx.fillText(record.sampleCode, x - 16, y - 18);
  });
}

function renderStrata() {
  const list = strataForProject();
  elements.strataList.innerHTML = list.length
    ? list.map((unit) => `
        <div class="compact-item">
          <strong>${escapeHtml(unit.name)}</strong>
          <small>${escapeHtml(unit.lithology)} | ${Number(unit.thickness)} m | ${escapeHtml(unit.age || "Yas yok")}</small>
        </div>
      `).join("")
    : `<p class="empty-state">Stratigrafik birim yok.</p>`;
  drawStrata();
}

function drawStrata() {
  const canvas = elements.strataCanvas;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const units = strataForProject();
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#f7f8f4";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#17201d";
  ctx.font = "800 18px system-ui";
  ctx.fillText("Stratigrafik Kolon", 24, 34);

  if (!units.length) {
    ctx.font = "700 15px system-ui";
    ctx.fillText("Birim ekleyin.", 24, 70);
    return;
  }

  const total = units.reduce((sum, unit) => sum + Number(unit.thickness || 1), 0);
  let y = height - 28;
  units.forEach((unit) => {
    const h = Math.max(34, (Number(unit.thickness || 1) / total) * (height - 92));
    y -= h;
    ctx.fillStyle = ROCK_COLORS[unit.lithology] || "#d9a441";
    ctx.fillRect(70, y, 170, h);
    ctx.strokeStyle = "#17201d";
    ctx.strokeRect(70, y, 170, h);
    drawLithologyPattern(ctx, unit.lithology, 70, y, 170, h);
    ctx.fillStyle = "#17201d";
    ctx.font = "700 13px system-ui";
    ctx.fillText(unit.name, 260, y + 20);
    ctx.font = "12px system-ui";
    ctx.fillText(`${unit.thickness} m | ${unit.age || "Yas yok"}`, 260, y + 38);
    if (unit.fossil) ctx.fillText(unit.fossil, 260, y + 56);
  });
}

function drawLithologyPattern(ctx, lithology, x, y, w, h) {
  ctx.save();
  ctx.strokeStyle = "rgba(23,32,29,0.28)";
  ctx.lineWidth = 1;
  if (lithology === "Kumtasi") {
    for (let yy = y + 10; yy < y + h; yy += 12) {
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x + w, yy + 5);
      ctx.stroke();
    }
  } else if (lithology === "Seyl") {
    for (let yy = y + 8; yy < y + h; yy += 8) {
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x + w, yy);
      ctx.stroke();
    }
  } else if (lithology === "Bazalt") {
    for (let xx = x + 12; xx < x + w; xx += 28) {
      ctx.beginPath();
      ctx.arc(xx, y + h / 2, 5, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (lithology === "Konglomera") {
    for (let xx = x + 14; xx < x + w; xx += 32) {
      ctx.beginPath();
      ctx.arc(xx, y + 18 + (xx % 3) * 11, 7, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function addStrata(event) {
  event.preventDefault();
  state.strata.push({
    id: createId(),
    project: state.activeProject,
    name: document.querySelector("#strataName").value.trim(),
    age: document.querySelector("#strataAge").value.trim(),
    thickness: Number(document.querySelector("#strataThickness").value || 1),
    lithology: document.querySelector("#strataLithology").value,
    fossil: document.querySelector("#strataFossil").value.trim()
  });
  elements.strataForm.reset();
  document.querySelector("#strataThickness").value = 25;
  saveState();
  refresh();
  showToast("Stratigrafik birim eklendi.");
}

function clearStrata() {
  if (!confirm("Bu projenin stratigrafik kolon verileri silinsin mi?")) return;
  state.strata = state.strata.filter((unit) => unit.project !== state.activeProject);
  saveState();
  refresh();
  showToast("Stratigrafi temizlendi.");
}

function renderQuiz() {
  const question = quizQuestions[quizIndex];
  elements.quizScore.textContent = `${state.quizCorrect} / ${quizQuestions.length}`;
  elements.quizBox.innerHTML = `
    <p><strong>${quizIndex + 1}. soru:</strong> ${escapeHtml(question.question)}</p>
    <div class="quiz-options">
      ${question.options.map((option) => `<button type="button" data-answer="${escapeHtml(option)}">${escapeHtml(option)}</button>`).join("")}
    </div>
    <div class="form-actions" style="margin-top: 12px;">
      <button class="ghost-action" type="button" id="nextQuiz">Sonraki Soru</button>
    </div>
  `;
  quizAnswered = false;
}

function handleQuizClick(event) {
  const answerButton = event.target.closest("[data-answer]");
  if (answerButton && !quizAnswered) {
    const question = quizQuestions[quizIndex];
    const answer = answerButton.dataset.answer;
    quizAnswered = true;
    document.querySelectorAll("[data-answer]").forEach((button) => {
      if (button.dataset.answer === question.answer) button.classList.add("correct");
      else if (button === answerButton) button.classList.add("wrong");
    });
    if (answer === question.answer) {
      state.quizCorrect += 1;
      saveState();
    }
    elements.quizScore.textContent = `${state.quizCorrect} / ${quizQuestions.length}`;
  }

  if (event.target.closest("#nextQuiz")) {
    quizIndex = (quizIndex + 1) % quizQuestions.length;
    if (quizIndex === 0) state.quizCorrect = 0;
    saveState();
    renderQuiz();
  }
}

function buildReportHtmlLegacy() {
  const records = recordsForProject();
  const features = featuresForProject();
  const strata = strataForProject();
  if (!records.length && !features.length && !strata.length) {
    return "<p>Bu proje icin henuz saha verisi yok.</p>";
  }

  const rockGroups = records.reduce((groups, record) => {
    groups[record.rockType] = (groups[record.rockType] || 0) + 1;
    return groups;
  }, {});
  const avgDip = records.length ? Math.round(records.reduce((sum, record) => sum + Number(record.dip || 0), 0) / records.length) : 0;
  const highRisk = records.filter((record) => record.risk === "Yuksek");
  const groupText = Object.entries(rockGroups).map(([rock, count]) => `${rock}: ${count}`).join(", ") || "Kayac dagilimi yok";
  const recordRows = records.map((record) => `
    <tr>
      <td>${escapeHtml(record.sampleCode)}</td>
      <td>${escapeHtml(record.rockType)}</td>
      <td>${record.strike}°/${record.dip}°</td>
      <td>${Number(record.lat).toFixed(5)}, ${Number(record.lng).toFixed(5)}</td>
      <td>${escapeHtml(record.risk)}</td>
    </tr>
  `).join("");
  const featureItems = features.map((feature) => `<li>${escapeHtml(feature.name)}: ${escapeHtml(feature.type)}, ${feature.points.length} nokta.</li>`).join("");
  const strataItems = strata.map((unit) => `<li>${escapeHtml(unit.name)}: ${escapeHtml(unit.lithology)}, ${unit.thickness} m, ${escapeHtml(unit.age || "yas yok")}.</li>`).join("");
  const identify = lastIdentify
    ? `<p><strong>Son tani onerisi:</strong> ${escapeHtml(lastIdentify.winner)} (%${lastIdentify.confidence}). Mineral ipuclari: ${escapeHtml(lastIdentify.mineralHints.join(", "))}.</p>`
    : "<p><strong>Son tani onerisi:</strong> Henuz analiz yapilmadi.</p>";

  return `
    <h4>1. Proje Bilgisi</h4>
    <p><strong>Proje:</strong> ${escapeHtml(state.activeProject)}<br><strong>Rapor tarihi:</strong> ${formatDate(new Date().toISOString())}<br><strong>Hazirlayan:</strong> Faik Can Kahya</p>
    <h4>2. Saha Ozeti</h4>
    <p><strong>Toplam kayit:</strong> ${records.length} | <strong>Ortalama egim:</strong> ${avgDip}° | <strong>Birim dagilimi:</strong> ${escapeHtml(groupText)}</p>
    <p><strong>Risk yorumu:</strong> ${highRisk.length ? `${highRisk.length} yuksek riskli nokta var: ${highRisk.map((record) => escapeHtml(record.title)).join(", ")}.` : "Yuksek riskli nokta kaydedilmedi."}</p>
    <h4>3. Olcum Tablosu</h4>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Kod</th><th>Kayac</th><th>Dogrultu/Egim</th><th>Konum</th><th>Risk</th></tr></thead>
        <tbody>${recordRows || `<tr><td colspan="5">Kayit yok.</td></tr>`}</tbody>
      </table>
    </div>
    <h4>4. Harita Cizimleri</h4>
    <ul>${featureItems || "<li>Cizim yok.</li>"}</ul>
    <h4>5. Stratigrafi</h4>
    <ul>${strataItems || "<li>Stratigrafik birim yok.</li>"}</ul>
    <h4>6. Kayaç Tani Yorumu</h4>
    ${identify}
    <h4>7. Sonuc ve Oneriler</h4>
    <p>Kayitlar arazi verisi olarak degerlendirilmelidir. Kritik riskli lokasyonlarda detayli muhendislik jeolojisi incelemesi, eklem/çatlak seti olcumu ve numune laboratuvar analizi onerilir.</p>
  `;
}

function buildReportHtml() {
  const records = recordsForProject();
  const features = featuresForProject();
  const strata = strataForProject();
  if (!records.length && !features.length && !strata.length) {
    return "<p>Bu proje için henüz saha verisi yok.</p>";
  }

  const rockGroups = records.reduce((groups, record) => {
    groups[record.rockType] = (groups[record.rockType] || 0) + 1;
    return groups;
  }, {});
  const avgDip = records.length ? Math.round(records.reduce((sum, record) => sum + Number(record.dip || 0), 0) / records.length) : 0;
  const highRisk = records.filter((record) => record.risk === "Yuksek");
  const groupText = Object.entries(rockGroups).map(([rock, count]) => `${rockLabel(rock)}: ${count}`).join(", ") || "Kayaç dağılımı yok";
  const photoCount = records.filter((record) => record.photo).length;
  const audioCount = records.filter((record) => record.audio).length;
  const recordRows = records.map((record) => `
    <tr>
      <td>${escapeHtml(record.sampleCode)}</td>
      <td>${escapeHtml(rockLabel(record.rockType))}</td>
      <td>${record.strike}°/${record.dip}°</td>
      <td>${Number(record.lat).toFixed(5)}, ${Number(record.lng).toFixed(5)}</td>
      <td>${escapeHtml(riskLabel(record.risk))}</td>
    </tr>
  `).join("");
  const featureItems = features.map((feature) => `<li>${escapeHtml(feature.name)}: ${escapeHtml(feature.type)}, ${feature.points.length} nokta.</li>`).join("");
  const strataItems = strata.map((unit) => `<li>${escapeHtml(unit.name)}: ${escapeHtml(rockLabel(unit.lithology))}, ${unit.thickness} m, ${escapeHtml(unit.age || "yaş yok")}.</li>`).join("");
  const identify = lastIdentify
    ? `<p><strong>Son tanı önerisi:</strong> ${escapeHtml(lastIdentify.winner)} (%${lastIdentify.confidence}). Mineral ipuçları: ${escapeHtml(lastIdentify.mineralHints.join(", "))}.</p>`
    : "<p><strong>Son tanı önerisi:</strong> Henüz analiz yapılmadı.</p>";

  return `
    <h4>1. Proje Bilgisi</h4>
    <p><strong>Proje:</strong> ${escapeHtml(state.activeProject)}<br><strong>Rapor tarihi:</strong> ${formatDate(new Date().toISOString())}<br><strong>Hazırlayan:</strong> Faik Can Kahya</p>
    <h4>2. Saha Özeti</h4>
    <p><strong>Toplam kayıt:</strong> ${records.length} | <strong>Ortalama eğim:</strong> ${avgDip}° | <strong>Birim dağılımı:</strong> ${escapeHtml(groupText)}</p>
    <p><strong>Risk yorumu:</strong> ${highRisk.length ? `${highRisk.length} yüksek riskli nokta var: ${highRisk.map((record) => escapeHtml(record.title)).join(", ")}.` : "Yüksek riskli nokta kaydedilmedi."}</p>
    <p><strong>Ek veri:</strong> ${photoCount} fotoğraflı kayıt, ${audioCount} sesli not.</p>
    <h4>3. Ölçüm Tablosu</h4>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Kod</th><th>Kayaç</th><th>Doğrultu/Eğim</th><th>Konum</th><th>Risk</th></tr></thead>
        <tbody>${recordRows || `<tr><td colspan="5">Kayıt yok.</td></tr>`}</tbody>
      </table>
    </div>
    <h4>4. Harita Çizimleri</h4>
    <ul>${featureItems || "<li>Çizim yok.</li>"}</ul>
    <h4>5. Stratigrafi</h4>
    <ul>${strataItems || "<li>Stratigrafik birim yok.</li>"}</ul>
    <h4>6. Kayaç Tanı Yorumu</h4>
    ${identify}
    <h4>7. Sonuç ve Öneriler</h4>
    <p>Kayıtlar arazi verisi olarak değerlendirilmelidir. Kritik riskli lokasyonlarda detaylı mühendislik jeolojisi incelemesi, eklem/çatlak seti ölçümü ve numune laboratuvar analizi önerilir.</p>
  `;
}

function generateReport(showMessage = true) {
  elements.reportContent.innerHTML = buildReportHtml();
  if (showMessage) showToast("Rapor olusturuldu.");
}

async function copyReport() {
  try {
    await navigator.clipboard.writeText(elements.reportPaper.innerText);
    showToast("Rapor panoya kopyalandi.");
  } catch {
    showToast("Kopyalama tarayici tarafindan engellendi.");
  }
}

function downloadDoc() {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>GeoCep Rapor</title></head><body>${elements.reportPaper.innerHTML}</body></html>`;
  downloadText("geocep-saha-raporu.doc", html, "application/msword;charset=utf-8");
}

function downloadHtmlReport() {
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>GeoCep Rapor</title><style>body{font-family:Arial,sans-serif;line-height:1.55}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:8px}</style></head><body>${elements.reportPaper.innerHTML}</body></html>`;
  downloadText("geocep-saha-raporu.html", html, "text/html;charset=utf-8");
}

function refresh() {
  renderProjects();
  updateStats();
  renderRecords();
  renderMeasurementTable();
  renderFeatureList();
  renderMap();
  drawCrossSection();
  renderStrata();
  generateReport(false);
}

function wireNavigation() {
  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(`#${button.dataset.scrollTarget}`).scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const sections = [...document.querySelectorAll("[data-section]")];
  const links = [...document.querySelectorAll("[data-section-link]")];
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.2, 0.6] }
  );
  sections.forEach((section) => observer.observe(section));
}

function registerPwa() {
  if (!("serviceWorker" in navigator)) {
    elements.storageStatus.textContent = "Yerel kayit hazir";
    return;
  }
  if (!location.protocol.startsWith("http")) {
    elements.storageStatus.textContent = "Yerel kayit hazir; PWA icin yerel sunucu ile acin";
    return;
  }
  navigator.serviceWorker.register("sw.js")
    .then(() => {
      elements.storageStatus.textContent = "PWA + IndexedDB hazir";
    })
    .catch(() => {
      elements.storageStatus.textContent = "IndexedDB + yerel kayit hazir";
    });
}

document.querySelector("#createProject").addEventListener("click", createProject);
document.querySelector("#renameProject").addEventListener("click", renameProject);
document.querySelector("#deleteProject").addEventListener("click", deleteProject);
elements.projectSelect.addEventListener("change", () => {
  state.activeProject = elements.projectSelect.value;
  selectedRecordId = null;
  draftPoints = [];
  resetRecordForm();
  saveState();
  refresh();
});

elements.recordForm.addEventListener("submit", handleRecordSubmit);
elements.recordList.addEventListener("click", handleRecordListClick);
elements.cancelEdit.addEventListener("click", () => resetRecordForm());
elements.recordSearch.addEventListener("input", updateRecordFilters);
elements.rockFilter.addEventListener("change", updateRecordFilters);
elements.riskFilter.addEventListener("change", updateRecordFilters);
elements.mediaFilter.addEventListener("change", updateRecordFilters);
document.querySelector("#clearFilters").addEventListener("click", clearRecordFilters);
document.querySelector("#autoCode").addEventListener("click", autoSampleCode);
document.querySelector("#photo").addEventListener("change", handlePhotoChange);
document.querySelector("#useLocation").addEventListener("click", locateOnMap);
document.querySelector("#clearRecords").addEventListener("click", () => {
  if (!confirm("Bu projenin yerel saha kayitlari silinsin mi?")) return;
  state.records = state.records.filter((record) => record.project !== state.activeProject);
  resetRecordForm();
  saveState();
  refresh();
  showToast("Kayıtlar temizlendi.");
});
document.querySelector("#exportJson").addEventListener("click", exportJson);
elements.exportAllJson.addEventListener("click", exportAllJson);
elements.importJson.addEventListener("click", () => elements.importFile.click());
elements.importFile.addEventListener("change", importJsonFile);
document.querySelector("#exportCsv").addEventListener("click", exportCsv);

document.querySelectorAll("[data-map-tool]").forEach((button) => {
  button.addEventListener("click", () => setMapTool(button.dataset.mapTool));
});
elements.baseLayer.addEventListener("change", () => changeBaseLayer(elements.baseLayer.value));
document.querySelector("#finishFeature").addEventListener("click", finishFeature);
document.querySelector("#clearDraft").addEventListener("click", () => {
  draftPoints = [];
  renderMap();
  showToast("Cizim taslagi temizlendi.");
});
document.querySelector("#locateOnMap").addEventListener("click", locateOnMap);
document.querySelector("#exportGeoJson").addEventListener("click", exportGeoJson);
document.querySelector("#exportKml").addEventListener("click", exportKml);

elements.identifyForm.addEventListener("submit", identifyRock);
elements.mineralSearch.addEventListener("input", renderMineralCards);

elements.strataForm.addEventListener("submit", addStrata);
document.querySelector("#clearStrata").addEventListener("click", clearStrata);
document.querySelector("#redrawSection").addEventListener("click", drawCrossSection);
elements.quizBox.addEventListener("click", handleQuizClick);

document.querySelector("#openAnnotator").addEventListener("click", openAnnotator);
document.querySelector("#closeAnnotator").addEventListener("click", closeAnnotator);
document.querySelector("#clearAnnotation").addEventListener("click", redrawAnnotationBase);
document.querySelector("#saveAnnotation").addEventListener("click", saveAnnotation);
elements.annotatorCanvas.addEventListener("pointerdown", startAnnotationDraw);
elements.annotatorCanvas.addEventListener("pointermove", drawAnnotation);
elements.annotatorCanvas.addEventListener("pointerup", stopAnnotationDraw);
elements.annotatorCanvas.addEventListener("pointerleave", stopAnnotationDraw);
document.querySelector("#startAudio").addEventListener("click", startAudio);
document.querySelector("#stopAudio").addEventListener("click", stopAudio);

document.querySelector("#generateReport").addEventListener("click", generateReport);
document.querySelector("#copyReport").addEventListener("click", copyReport);
document.querySelector("#printReport").addEventListener("click", () => window.print());
document.querySelector("#downloadDoc").addEventListener("click", downloadDoc);
document.querySelector("#downloadHtml").addEventListener("click", downloadHtmlReport);

window.addEventListener("resize", () => {
  if (map) map.invalidateSize();
  drawFallbackMap();
});

initDb();
wireNavigation();
renderMineralCards();
renderQuiz();
initMap();
refresh();
registerPwa();
