/**
 * Biblia Viviente
 * Modern Bible Reader — Multiversión & IndexedDB
 * Optimized for iOS Safari & Android
 * Audio por versículo: Web Speech API (español)
 */

/* Icons: Font Awesome Free 6.5.1 (Fonticons, Inc.), CC BY 4.0. https://fontawesome.com/license/free */
const BV_ICONS={"arrow-left":["0 0 448 512","M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.2 288 416 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-306.7 0L214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"],"arrow-right":["0 0 448 512","M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"],"book-open":["0 0 576 512","M249.6 471.5c10.8 3.8 22.4-4.1 22.4-15.5V78.6c0-4.2-1.6-8.4-5-11C247.4 52 202.4 32 144 32C93.5 32 46.3 45.3 18.1 56.1C6.8 60.5 0 71.7 0 83.8V454.1c0 11.9 12.8 20.2 24.1 16.5C55.6 460.1 105.5 448 144 448c33.9 0 79 14 105.6 23.5zm76.8 0C353 462 398.1 448 432 448c38.5 0 88.4 12.1 119.9 22.6c11.3 3.8 24.1-4.6 24.1-16.5V83.8c0-12.1-6.8-23.3-18.1-27.6C529.7 45.3 482.5 32 432 32c-58.4 0-103.4 20-123 35.6c-3.3 2.6-5 6.8-5 11V456c0 11.4 11.7 19.3 22.4 15.5z"],"bookmark":["0 0 384 512","M0 48V487.7C0 501.1 10.9 512 24.3 512c5 0 9.9-1.5 14-4.4L192 400 345.7 507.6c4.1 2.9 9 4.4 14 4.4c13.4 0 24.3-10.9 24.3-24.3V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48z"],"chevron-left":["0 0 320 512","M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"],"chevron-right":["0 0 320 512","M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"],"clock":["0 0 512 512","M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"],"clock-rotate-left":["0 0 512 512","M75 75L41 41C25.9 25.9 0 36.6 0 57.9V168c0 13.3 10.7 24 24 24H134.1c21.4 0 32.1-25.9 17-41l-30.8-30.8C155 85.5 203 64 256 64c106 0 192 86 192 192s-86 192-192 192c-40.8 0-78.6-12.7-109.7-34.4c-14.5-10.1-34.4-6.6-44.6 7.9s-6.6 34.4 7.9 44.6C151.2 495 201.7 512 256 512c141.4 0 256-114.6 256-256S397.4 0 256 0C185.3 0 121.3 28.7 75 75zm181 53c-13.3 0-24 10.7-24 24V256c0 6.4 2.5 12.5 7 17l72 72c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-65-65V152c0-13.3-10.7-24-24-24z"],"copy":["0 0 448 512","M208 0H332.1c12.7 0 24.9 5.1 33.9 14.1l67.9 67.9c9 9 14.1 21.2 14.1 33.9V336c0 26.5-21.5 48-48 48H208c-26.5 0-48-21.5-48-48V48c0-26.5 21.5-48 48-48zM48 128h80v64H64V448H256V416h64v48c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V176c0-26.5 21.5-48 48-48z"],"highlighter":["0 0 576 512","M315 315l158.4-215L444.1 70.6 229 229 315 315zm-187 5l0 0V248.3c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0c11.4 0 22.4 4.5 30.5 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5c0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5H224l-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l63-63 70.6 70.6-31 31c-4.5 4.5-10.6 7-17 7H24c-13.3 0-24-10.7-24-24v-4.7c0-6.4 2.5-12.5 7-17z"],"magnifying-glass":["0 0 512 512","M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"],"moon":["0 0 384 512","M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6c-96.9 0-175.5-78.8-175.5-176c0-65.8 36-123.1 89.3-153.3c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"],"pause":["0 0 320 512","M48 64C21.5 64 0 85.5 0 112V400c0 26.5 21.5 48 48 48H80c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H48zm192 0c-26.5 0-48 21.5-48 48V400c0 26.5 21.5 48 48 48h32c26.5 0 48-21.5 48-48V112c0-26.5-21.5-48-48-48H240z"],"play":["0 0 384 512","M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z"],"rss":["0 0 448 512","M0 64C0 46.3 14.3 32 32 32c229.8 0 416 186.2 416 416c0 17.7-14.3 32-32 32s-32-14.3-32-32C384 253.6 226.4 96 32 96C14.3 96 0 81.7 0 64zM0 416a64 64 0 1 1 128 0A64 64 0 1 1 0 416zM32 160c159.1 0 288 128.9 288 288c0 17.7-14.3 32-32 32s-32-14.3-32-32c0-123.7-100.3-224-224-224c-17.7 0-32-14.3-32-32s14.3-32 32-32z"],"share-nodes":["0 0 448 512","M352 224c53 0 96-43 96-96s-43-96-96-96s-96 43-96 96c0 4 .2 8 .7 11.9l-94.1 47C145.4 170.2 121.9 160 96 160c-53 0-96 43-96 96s43 96 96 96c25.9 0 49.4-10.2 66.6-26.9l94.1 47c-.5 3.9-.7 7.8-.7 11.9c0 53 43 96 96 96s96-43 96-96s-43-96-96-96c-25.9 0-49.4 10.2-66.6 26.9l-94.1-47c.5-3.9 .7-7.8 .7-11.9s-.2-8-.7-11.9l94.1-47C302.6 213.8 326.1 224 352 224z"],"stop":["0 0 384 512","M0 128C0 92.7 28.7 64 64 64H320c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z"],"sun":["0 0 512 512","M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"],"volume-high":["0 0 640 512","M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"],"xmark":["0 0 384 512","M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"]};
function bvIcon(name, className) {
  const spec = BV_ICONS[name];
  if (!spec) return '';
  const cls = className ? 'icon ' + className : 'icon';
  return '<svg class="' + cls + '" viewBox="' + spec[0] + '" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + spec[1] + '"></path></svg>';
}
window.bvIcon = bvIcon;


const BOOK_NAMES_ES = [
  "Génesis", "Éxodo", "Levítico", "Números", "Deuteronomio", "Josué", "Jueces", "Rut", "1 Samuel", "2 Samuel",
  "1 Reyes", "2 Reyes", "1 Crónicas", "2 Crónicas", "Esdras", "Nehemías", "Ester", "Job", "Salmos", "Proverbios",
  "Eclesiastés", "Cantares", "Isaías", "Jeremías", "Lamentaciones", "Ezequiel", "Daniel", "Oseas", "Joel", "Amós",
  "Abdías", "Jonás", "Miqueas", "Nahúm", "Habacuc", "Sofonías", "Hageo", "Zacarías", "Malaquías",
  "Mateo", "Marcos", "Lucas", "Juan", "Hechos", "Romanos", "1 Corintios", "2 Corintios", "Gálatas", "Efesios",
  "Filipenses", "Colosenses", "1 Tesalonicenses", "2 Tesalonicenses", "1 Timoteo", "2 Timoteo", "Tito", "Filemón",
  "Hebreos", "Santiago", "1 Pedro", "2 Pedro", "1 Juan", "2 Juan", "3 Juan", "Judas", "Apocalipsis"
];

const STATE = {
  bible: null,
  currentVersion: 'rvr1909',
  currentBook: null,
  currentChapter: null,
  view: 'books',
  testamentFilter: 'all',
  searchQuery: '',
  fontSizeScale: 100,
  lineSpacing: 'relaxed',
  selectedVerses: new Set(),
  highlights: JSON.parse(localStorage.getItem('bv-highlights') || '{}'),
  bookmarks: JSON.parse(localStorage.getItem('bv-bookmarks') || '[]'),
  history: JSON.parse(localStorage.getItem('bv-history') || 'null')
};

/* ========== Audio por versículo (Web Speech API) ========== */
const AUDIO = {
  speaking: false,
  paused: false,
  queueIndex: -1,
  queueList: [],
  preferredVoice: null
};

function getSpanishVoice() {
  const voices = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  if (!voices.length) return null;
  return voices.find(v => /es(-|_)?(PE|MX|ES|US|AR|CO)/i.test(v.lang))
    || voices.find(v => /^es/i.test(v.lang))
    || voices.find(v => /spanish|español/i.test(v.name))
    || null;
}

function stopAudio() {
  if (window.speechSynthesis) speechSynthesis.cancel();
  AUDIO.speaking = false;
  AUDIO.paused = false;
  AUDIO.queueIndex = -1;
  AUDIO.queueList = [];
  document.querySelectorAll('.verse.speaking').forEach(el => el.classList.remove('speaking'));
  updateAudioButtonUI(false);
}

function updateAudioButtonUI(isPlaying) {
  const btn = document.getElementById('btn-audio');
  if (!btn) return;
  if (isPlaying) {
    btn.innerHTML = bvIcon('stop') + '<span>Detener</span>';
    btn.classList.add('is-playing');
  } else {
    btn.innerHTML = bvIcon('volume-high') + '<span>Escuchar</span>';
    btn.classList.remove('is-playing');
  }
}

function speakText(text, onEnd) {
  if (!window.speechSynthesis) {
    alert('Tu navegador no soporta lectura en voz alta.');
    if (onEnd) onEnd();
    return;
  }
  speechSynthesis.cancel();
  if (typeof pauseChapterAudio === 'function') pauseChapterAudio();
  if (window.BibliaPodcast && window.BibliaPodcast.pause) window.BibliaPodcast.pause();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-ES';
  u.rate = 0.95;
  u.pitch = 1;
  const voice = AUDIO.preferredVoice || getSpanishVoice();
  if (voice) {
    AUDIO.preferredVoice = voice;
    u.voice = voice;
    u.lang = voice.lang || 'es-ES';
  }
  u.onend = () => { if (onEnd) onEnd(); };
  u.onerror = () => { if (onEnd) onEnd(); };
  speechSynthesis.speak(u);
}

function speakVerse(verseNumber, text) {
  stopAudio();
  const el = document.querySelector(`.verse[data-verse="${verseNumber}"]`);
  if (el) el.classList.add('speaking');
  AUDIO.speaking = true;
  updateAudioButtonUI(true);
  speakText(text, () => {
    if (el) el.classList.remove('speaking');
    AUDIO.speaking = false;
    updateAudioButtonUI(false);
  });
}

function speakChapterVerses(verses) {
  if (!verses || !verses.length) return;
  stopAudio();
  AUDIO.queueList = verses.map(v => ({ number: v.number, text: v.text }));
  AUDIO.queueIndex = 0;
  AUDIO.speaking = true;
  updateAudioButtonUI(true);

  function playNext() {
    if (AUDIO.queueIndex < 0 || AUDIO.queueIndex >= AUDIO.queueList.length) {
      stopAudio();
      return;
    }
    document.querySelectorAll('.verse.speaking').forEach(el => el.classList.remove('speaking'));
    const item = AUDIO.queueList[AUDIO.queueIndex];
    const el = document.querySelector(`.verse[data-verse="${item.number}"]`);
    if (el) {
      el.classList.add('speaking');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    speakText(item.text, () => {
      AUDIO.queueIndex += 1;
      if (AUDIO.queueIndex < AUDIO.queueList.length) playNext();
      else stopAudio();
    });
  }
  playNext();
}

function toggleChapterAudio() {
  if (AUDIO.speaking) {
    stopAudio();
    return;
  }
  if (!STATE.currentChapter || !STATE.currentChapter.verses) return;
  speakChapterVerses(STATE.currentChapter.verses);
}

function speakSelectedVerses() {
  if (!STATE.currentBook || !STATE.currentChapter) return;
  const verses = [];
  [...STATE.selectedVerses].forEach(key => {
    const parts = key.split('-');
    const vNum = parseInt(parts[2], 10);
    const v = STATE.currentChapter.verses.find(x => x.number === vNum);
    if (v) verses.push(v);
  });
  verses.sort((a, b) => a.number - b.number);
  if (verses.length === 0) return;
  speakChapterVerses(verses);
}

if (window.speechSynthesis) {
  speechSynthesis.onvoiceschanged = () => { AUDIO.preferredVoice = getSpanishVoice(); };
  AUDIO.preferredVoice = getSpanishVoice();
}

/* ========== Audio grabado por capítulo (HTML5) ==========
 * Ruta: audio/<version>/<libro-2d>/<capitulo-3d>.mp3
 * Ejemplo: audio/nvi/63/001.mp3  (2 Juan 1, audio NVI)
 * La carpeta de audio la elige AUDIO_CONFIG.version (por defecto nvi),
 * no el selector de texto (STATE.currentVersion).
 * Sidecar opcional con tiempos por versículo: .../003.json
 * { "verses": [{ "number": 1, "start": 0.0, "end": 4.2 }] }
 * Para alojar fuera del repo, cambia AUDIO_CONFIG.baseUrl
 * a una URL absoluta (Archive.org, GitHub Releases, etc.).
 */
const AUDIO_CONFIG = {
  baseUrl: 'audio',
  // Carpeta de audio independiente del texto (el selector de versión no la cambia).
  version: 'nvi',
  versionFolders: {
    rvr1909: 'rvr1909',
    Spanish1960Bible: 'rvr1960',
    SpanishRVR1960Bible: 'rvr1960',
    SpanishNVIBible: 'nvi',
    nvi: 'nvi',
    SpanishTLABible: 'tla',
    SpanishLBLABible: 'lbla'
  }
};

const AUDIO_VERSION_STORAGE = 'bv-audio-version';

function resolveAudioVersion(key) {
  const raw = String(key || AUDIO_CONFIG.version || 'nvi');
  return AUDIO_CONFIG.versionFolders[raw] || raw || 'nvi';
}

function currentAudioVersion() {
  return resolveAudioVersion(AUDIO_CONFIG.version);
}

function setAudioVersion(versionKey) {
  AUDIO_CONFIG.version = resolveAudioVersion(versionKey);
  try { localStorage.setItem(AUDIO_VERSION_STORAGE, AUDIO_CONFIG.version); } catch (err) { /* ignore */ }
  const sel = document.getElementById('select-audio-version');
  if (sel && sel.value !== AUDIO_CONFIG.version) sel.value = AUDIO_CONFIG.version;
  if (STATE.view === 'verses' && STATE.currentBook && STATE.currentChapter) {
    syncChapterAudio(STATE.currentBook, STATE.currentChapter);
  }
}

function initAudioVersion() {
  let saved = null;
  try { saved = localStorage.getItem(AUDIO_VERSION_STORAGE); } catch (err) { saved = null; }
  AUDIO_CONFIG.version = resolveAudioVersion(saved || AUDIO_CONFIG.version || 'nvi');
  const sel = document.getElementById('select-audio-version');
  if (sel) sel.value = AUDIO_CONFIG.version;
}

const CHAPTER_AUDIO = {
  cues: [],
  token: 0,
  seeking: false,
  eventsBound: false,
  pendingSrc: '',
  pendingCues: ''
};

function padBook(n) { return String(n).padStart(2, '0'); }
function padChapter(n) { return String(n).padStart(3, '0'); }

function chapterAudioPaths(version, bookNum, chapNum) {
  const base = String(AUDIO_CONFIG.baseUrl || 'audio').replace(/\/$/, '');
  const book = padBook(bookNum);
  const chap = padChapter(chapNum);
  return {
    mp3: `${base}/${version}/${book}/${chap}.mp3`,
    cues: `${base}/${version}/${book}/${chap}.json`
  };
}

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const s = Math.floor(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

function hideChapterAudioPlayer() {
  const player = document.getElementById('chapter-audio-player');
  const audio = document.getElementById('chapter-audio');
  if (audio) {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }
  CHAPTER_AUDIO.cues = [];
  clearVerseAudioSync();
  if (player) {
    player.hidden = true;
    player.classList.add('hidden');
  }
  updateChapterAudioPlayUI(false);
}

function updateChapterAudioPlayUI(isPlaying) {
  const btn = document.getElementById('btn-chapter-audio-play');
  if (!btn) return;
  btn.innerHTML = bvIcon(isPlaying ? 'pause' : 'play');
  btn.setAttribute('aria-label', isPlaying ? 'Pausar audio del capítulo' : 'Reproducir audio del capítulo');
}

function pauseChapterAudio() {
  const audio = document.getElementById('chapter-audio');
  if (audio && !audio.paused) audio.pause();
  updateChapterAudioPlayUI(false);
}

function clearVerseAudioSync() {
  document.querySelectorAll('.verse.audio-synced').forEach(el => el.classList.remove('audio-synced'));
}

function syncVerseHighlight(currentTime) {
  if (!CHAPTER_AUDIO.cues.length) return;
  const cue = CHAPTER_AUDIO.cues.find(c => {
    const start = Number(c.start);
    const end = Number(c.end);
    return currentTime >= start && (Number.isFinite(end) ? currentTime < end : true);
  });
  document.querySelectorAll('.verse.audio-synced').forEach(el => el.classList.remove('audio-synced'));
  if (!cue) return;
  const el = document.querySelector(`.verse[data-verse="${cue.number}"]`);
  if (el) {
    el.classList.add('audio-synced');
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

async function checkAudioAvailable(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (res.ok) return true;
    if (res.status === 405 || res.status === 501) return null;
    return false;
  } catch (err) {
    return null;
  }
}

async function loadCueSheet(url, token) {
  try {
    const res = await fetch(url);
    if (!res.ok || token !== CHAPTER_AUDIO.token) return;
    const data = await res.json();
    const verses = Array.isArray(data) ? data : (data.verses || []);
    CHAPTER_AUDIO.cues = verses.filter(v => v && Number.isFinite(Number(v.number)) && Number.isFinite(Number(v.start)));
  } catch (err) {
    CHAPTER_AUDIO.cues = [];
  }
}

function showChapterAudioPlayer() {
  const player = document.getElementById('chapter-audio-player');
  if (!player) return;
  player.hidden = false;
  player.classList.remove('hidden');
}

function chapterAudioSrcMatches(audio, rel) {
  const attr = audio.getAttribute('src');
  if (!attr || !rel) return false;
  try {
    return new URL(attr, location.href).href === new URL(rel, location.href).href;
  } catch (err) {
    return false;
  }
}

async function syncChapterAudio(book, chapter) {
  const audio = document.getElementById('chapter-audio');
  if (!audio || !book || !chapter) {
    hideChapterAudioPlayer();
    return;
  }
  const token = ++CHAPTER_AUDIO.token;
  CHAPTER_AUDIO.pendingSrc = '';
  CHAPTER_AUDIO.pendingCues = '';
  hideChapterAudioPlayer();
  const version = currentAudioVersion();
  const paths = chapterAudioPaths(version, book.number, chapter.number);
  const available = await checkAudioAvailable(paths.mp3);
  if (token !== CHAPTER_AUDIO.token) return;
  // HEAD only tells us the file exists. The bytes wait until play.
  if (available === false) return;
  CHAPTER_AUDIO.pendingSrc = paths.mp3;
  CHAPTER_AUDIO.pendingCues = paths.cues;
  showChapterAudioPlayer();
}

function bindChapterAudioEvents() {
  if (CHAPTER_AUDIO.eventsBound) return;
  const audio = document.getElementById('chapter-audio');
  const playBtn = document.getElementById('btn-chapter-audio-play');
  const seek = document.getElementById('chapter-audio-seek');
  const currentEl = document.getElementById('chapter-audio-current');
  const durationEl = document.getElementById('chapter-audio-duration');
  if (!audio) return;
  CHAPTER_AUDIO.eventsBound = true;

  const refreshTimes = () => {
    if (currentEl) currentEl.textContent = formatAudioTime(audio.currentTime);
    if (durationEl) durationEl.textContent = formatAudioTime(audio.duration);
    if (seek && !CHAPTER_AUDIO.seeking && Number.isFinite(audio.duration)) {
      seek.max = audio.duration;
      seek.value = audio.currentTime;
    }
  };

  audio.addEventListener('play', () => {
    stopAudio();
    updateChapterAudioPlayUI(true);
  });
  audio.addEventListener('pause', () => updateChapterAudioPlayUI(false));
  audio.addEventListener('ended', () => {
    updateChapterAudioPlayUI(false);
    clearVerseAudioSync();
  });
  audio.addEventListener('timeupdate', () => {
    refreshTimes();
    syncVerseHighlight(audio.currentTime);
  });
  audio.addEventListener('loadedmetadata', refreshTimes);
  audio.addEventListener('error', () => {
    if (!audio.getAttribute('src')) return;
    if (!CHAPTER_AUDIO.pendingSrc || !chapterAudioSrcMatches(audio, CHAPTER_AUDIO.pendingSrc)) return;
    CHAPTER_AUDIO.pendingSrc = '';
    hideChapterAudioPlayer();
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      const pending = CHAPTER_AUDIO.pendingSrc;
      if (!pending && !audio.getAttribute('src')) return;
      if (audio.paused) {
        stopAudio();
        if (window.BibliaPodcast && window.BibliaPodcast.pause) window.BibliaPodcast.pause();
        if (pending && !chapterAudioSrcMatches(audio, pending)) {
          audio.preload = 'none';
          audio.src = pending;
          if (CHAPTER_AUDIO.pendingCues) loadCueSheet(CHAPTER_AUDIO.pendingCues, CHAPTER_AUDIO.token);
        }
        const played = audio.play();
        if (played && typeof played.catch === 'function') played.catch(() => updateChapterAudioPlayUI(false));
      } else {
        audio.pause();
      }
    });
  }
  if (seek) {
    seek.addEventListener('input', () => {
      CHAPTER_AUDIO.seeking = true;
      if (currentEl) currentEl.textContent = formatAudioTime(Number(seek.value));
    });
    seek.addEventListener('change', () => {
      audio.currentTime = Number(seek.value) || 0;
      CHAPTER_AUDIO.seeking = false;
    });
  }
  const audioVersionSel = document.getElementById('select-audio-version');
  if (audioVersionSel) {
    audioVersionSel.addEventListener('change', (e) => setAudioVersion(e.target.value));
  }
}


const DOM = {
  loading: document.getElementById('loading'),
  headerTitle: document.getElementById('header-title'),
  currentReferenceBadge: document.getElementById('current-reference-badge'),
  selectVersion: document.getElementById('select-version'),
  btnBack: document.getElementById('btn-back'),
  btnTheme: document.getElementById('btn-theme'),
  btnSearchGlobal: document.getElementById('btn-search-global'),
  btnFontSettings: document.getElementById('btn-font-settings'),
  popoverFont: document.getElementById('popover-font'),
  fontDecrease: document.getElementById('font-decrease'),
  fontIncrease: document.getElementById('font-increase'),
  fontSizeDisplay: document.getElementById('font-size-display'),
  btnBookmarks: document.getElementById('btn-bookmarks'),
  viewBooks: document.getElementById('view-books'),
  viewChapters: document.getElementById('view-chapters'),
  viewVerses: document.getElementById('view-verses'),
  continueReadingCard: document.getElementById('continue-reading-card'),
  continueTitle: document.getElementById('continue-title'),
  searchBooks: document.getElementById('search-books'),
  countOt: document.getElementById('count-ot'),
  countNt: document.getElementById('count-nt'),
  booksGrid: document.getElementById('books-grid'),
  chaptersGrid: document.getElementById('chapters-grid'),
  versesChapterTitle: document.getElementById('verses-chapter-title'),
  versesContainer: document.getElementById('verses-content'),
  readingProgress: document.getElementById('reading-progress'),
  btnPrev: document.getElementById('btn-prev-chapter'),
  btnNext: document.getElementById('btn-next-chapter'),
  btnChapterPicker: document.getElementById('btn-chapter-picker'),
  verseFloatingBar: document.getElementById('verse-floating-bar'),
  actionCopy: document.getElementById('action-copy'),
  actionHighlight: document.getElementById('action-highlight'),
  actionShare: document.getElementById('action-share'),
  modalSearch: document.getElementById('modal-search'),
  searchInput: document.getElementById('search-input'),
  closeSearch: document.getElementById('close-search'),
  searchResults: document.getElementById('search-results'),
  modalBookmarks: document.getElementById('modal-bookmarks'),
  closeBookmarks: document.getElementById('close-bookmarks'),
  bookmarksList: document.getElementById('bookmarks-list'),
  footerVersion: document.getElementById('footer-version'),
  chapterAudioPlayer: document.getElementById('chapter-audio-player'),
  chapterAudio: document.getElementById('chapter-audio'),
  btnChapterAudioPlay: document.getElementById('btn-chapter-audio-play'),
  chapterAudioSeek: document.getElementById('chapter-audio-seek')
};

const DB_NAME = 'BibliaVivienteDB';
const DB_STORE = 'versions';

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
  });
}

async function getCachedVersion(versionKey) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, 'readonly');
      const req = tx.objectStore(DB_STORE).get(versionKey);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (e) { return null; }
}

async function cacheVersion(versionKey, data) {
  try {
    const db = await openDB();
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put(data, versionKey);
  } catch (e) { console.error('Error caching version', e); }
}

function parseBebliaXML(xmlText, translationName) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
  const bookNodes = xmlDoc.querySelectorAll('book, BIBLEBOOK');
  const books = [];
  bookNodes.forEach((bNode, bIdx) => {
    const bNum = parseInt(bNode.getAttribute('number') || bNode.getAttribute('bnumber') || (bIdx + 1));
    const bName = BOOK_NAMES_ES[bNum - 1] || bNode.getAttribute('name') || `Libro ${bNum}`;
    const chapterNodes = bNode.querySelectorAll('chapter, CHAPTER');
    const chapters = [];
    chapterNodes.forEach((cNode, cIdx) => {
      const cNum = parseInt(cNode.getAttribute('number') || cNode.getAttribute('cnumber') || (cIdx + 1));
      const verseNodes = cNode.querySelectorAll('verse, VERS');
      const verses = [];
      verseNodes.forEach((vNode, vIdx) => {
        const vNum = parseInt(vNode.getAttribute('number') || vNode.getAttribute('vnumber') || (vIdx + 1));
        verses.push({ number: vNum, text: vNode.textContent.trim() });
      });
      if (verses.length > 0) chapters.push({ number: cNum, verses });
    });
    if (chapters.length > 0) books.push({ number: bNum, name: bName, chapters });
  });
  return { translation: translationName, abbreviation: translationName.toUpperCase(), books };
}

function bibleHasVerses(bible) {
  const chapter = bible && bible.books && bible.books[0] && bible.books[0].chapters && bible.books[0].chapters[0];
  return !!(chapter && chapter.verses && chapter.verses.length);
}

function applyRvrCatalog(catalog) {
  STATE.bible = {
    translation: catalog.translation || 'Reina-Valera 1909',
    abbreviation: catalog.abbreviation || 'RVR1909',
    books: (catalog.books || []).map((book) => ({
      number: book.number,
      name: book.name,
      chapters: Array.from({ length: book.chapters || 0 }, (_, index) => ({ number: index + 1 }))
    }))
  };
  STATE.bible.books.forEach((book) => {
    if (book.number >= 1 && book.number <= 66) book.name = BOOK_NAMES_ES[book.number - 1];
  });
}

function chapterTextUrl(bookNumber, chapterNumber) {
  return 'data/rvr1909/' + bookNumber + '/' + chapterNumber + '.json';
}

async function ensureChapterLoaded(book, chapterNumber) {
  if (!book) return null;
  let chapter = (book.chapters || []).find((item) => item.number === chapterNumber);
  if (chapter && chapter.verses && chapter.verses.length) return chapter;
  if (STATE.currentVersion !== 'rvr1909') return chapter || null;
  const cacheKey = 'rvr1909:' + book.number + ':' + chapterNumber;
  let verses = null;
  try { verses = await getCachedVersion(cacheKey); } catch (err) { verses = null; }
  if (!verses && STATE.legacyBible) {
    const legacyBook = STATE.legacyBible.books.find((item) => item.number === book.number);
    const legacyChapter = legacyBook && legacyBook.chapters.find((item) => item.number === chapterNumber);
    if (legacyChapter && legacyChapter.verses && legacyChapter.verses.length) verses = legacyChapter.verses;
  }
  if (!verses) {
    const res = await fetch(chapterTextUrl(book.number, chapterNumber));
    if (!res.ok) throw new Error('No se pudo cargar el capítulo (' + res.status + ')');
    const data = await res.json();
    verses = data.verses || data;
    if (!Array.isArray(verses) || !verses.length) throw new Error('Capítulo vacío');
    cacheVersion(cacheKey, verses);
  }
  if (!chapter) {
    chapter = { number: chapterNumber, verses };
    book.chapters = book.chapters || [];
    book.chapters.push(chapter);
  } else {
    chapter.verses = verses;
  }
  return chapter;
}

let openChapterToken = 0;

async function loadVersion(versionKey) {
  if (DOM.loading) { DOM.loading.classList.remove('hidden'); DOM.loading.hidden = false; DOM.loading.style.display = ''; }
  try {
    if (versionKey === 'rvr1909' && STATE.legacyBible && bibleHasVerses(STATE.legacyBible)) {
      STATE.bible = STATE.legacyBible;
      STATE.currentVersion = versionKey;
      return;
    }
    if (versionKey === 'rvr1909' && window.RVR_CATALOG && window.RVR_CATALOG.books) {
      applyRvrCatalog(window.RVR_CATALOG);
      STATE.currentVersion = versionKey;
      getCachedVersion('rvr1909').then((legacy) => {
        if (!bibleHasVerses(legacy)) return;
        STATE.legacyBible = legacy;
        if (STATE.currentVersion !== 'rvr1909' || STATE.view !== 'books') return;
        STATE.bible = legacy;
        updateUI();
      }).catch(() => {});
      return;
    }
    const cached = await getCachedVersion(versionKey);
    if (cached && (versionKey !== 'rvr1909' || bibleHasVerses(cached))) {
      STATE.bible = cached;
      STATE.currentVersion = versionKey;
      if (versionKey === 'rvr1909') STATE.legacyBible = cached;
      return;
    }
    if (versionKey === 'rvr1909') {
      const res = await fetch('data/rvr1909/index.json');
      if (!res.ok) throw new Error('No se pudo cargar el índice de la Biblia (' + res.status + ')');
      applyRvrCatalog(await res.json());
    } else {
      const url = `https://raw.githubusercontent.com/Beblia/Holy-Bible-XML-Format/master/${versionKey}.xml`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Fallo de red al pedir ${versionKey}`);
      STATE.bible = parseBebliaXML(await res.text(), versionKey);
      STATE.bible.books.forEach(b => { if (b.number >= 1 && b.number <= 66) b.name = BOOK_NAMES_ES[b.number - 1]; });
      STATE.bible.translation = versionLabel(versionKey);
      await cacheVersion(versionKey, STATE.bible);
    }
    STATE.currentVersion = versionKey;
  } catch (err) {
    console.error('Error cargando versión:', err);
    const msg = (err && err.message) ? err.message : String(err);
    if (DOM.loading) {
      DOM.loading.innerHTML = `<div style="max-width:320px;padding:24px;text-align:center;font-family:system-ui,sans-serif"><p style="font-weight:600;margin-bottom:8px">No se pudo cargar la Biblia</p><p style="color:#64748b;font-size:0.875rem;margin-bottom:16px">${msg}</p><button onclick="location.reload()" style="padding:10px 16px;border-radius:10px;background:#4f46e5;color:#fff;font-weight:600;border:none;cursor:pointer">Reintentar</button></div>`;
      DOM.loading.classList.remove('hidden');
    }
    if (versionKey !== 'rvr1909' && DOM.selectVersion) { DOM.selectVersion.value = 'rvr1909'; await loadVersion('rvr1909'); }
  } finally {
    if (STATE.bible) {
      if (DOM.loading) { DOM.loading.hidden = true; DOM.loading.classList.add('hidden'); DOM.loading.style.display = 'none'; }
      updateUI();
      showView('books');
    }
  }
}

function normalizeTestamentFilter(filter) {
  if (filter === 'old' || filter === 'ot' || filter === 'antiguo') return 'old';
  if (filter === 'new' || filter === 'nt' || filter === 'nuevo') return 'new';
  return 'all';
}

function renderBooks() {
  try {
    const { bible, searchQuery } = STATE;
    if (!bible || !bible.books || !DOM.booksGrid) return;
    let books = bible.books;
    const filter = normalizeTestamentFilter(STATE.testamentFilter);
    if (filter === 'old') books = books.filter(b => b.number <= 39);
    else if (filter === 'new') books = books.filter(b => b.number >= 40);
    if (searchQuery) {
      const q = searchQuery.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      books = books.filter(b => (b.name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q));
    }
    if (books.length === 0) { DOM.booksGrid.innerHTML = '<div class="empty-state">No se encontraron libros</div>'; return; }
    DOM.booksGrid.innerHTML = books.map(book => `
      <button class="book-card" data-book="${book.number}" type="button">
        <span class="book-num">${String(book.number).padStart(2, '0')}</span>
        <span class="book-name">${book.name}</span>
        <span class="book-chapters">${(book.chapters || []).length} cap.</span>
      </button>`).join('');
  } catch (err) { console.error('renderBooks:', err); }
}

function renderChapters(book) {
  try {
    if (!DOM.chaptersGrid || !book) return;
    DOM.chaptersGrid.innerHTML = book.chapters.map(ch => `<button class="chapter-btn" data-chapter="${ch.number}" type="button">${ch.number}</button>`).join('');
  } catch (err) { console.error('renderChapters:', err); }
}

function renderVerses(book, chapter) {
  try {
    if (!DOM.versesContainer) return;
    stopAudio();
    STATE.selectedVerses.clear();
    if (DOM.verseFloatingBar) DOM.verseFloatingBar.classList.add('hidden');
    const versesHtml = chapter.verses.map(v => {
      const isHighlighted = STATE.highlights[`${book.number}-${chapter.number}-${v.number}`];
      return `
        <p class="verse ${isHighlighted ? 'highlighted' : ''}" data-verse="${v.number}">
          <sup class="verse-number">${v.number}</sup>
          <span class="verse-text">${escapeHtml(v.text)}</span>
          <button type="button" class="verse-audio-btn" data-verse-audio="${v.number}" title="Escuchar versículo" aria-label="Escuchar versículo ${v.number}">
            ${bvIcon('volume-high')}
          </button>
        </p>`;
    }).join('');
    DOM.versesContainer.innerHTML = versesHtml;
    if (DOM.versesChapterTitle) DOM.versesChapterTitle.textContent = `${book.name} ${chapter.number}`;
    if (DOM.currentReferenceBadge) DOM.currentReferenceBadge.textContent = `${book.name} ${chapter.number}`;
    STATE.history = { bookNumber: book.number, bookName: book.name, chapterNumber: chapter.number };
    localStorage.setItem('bv-history', JSON.stringify(STATE.history));
    updateContinueReadingCard();
    syncChapterAudio(book, chapter);
  } catch (err) { console.error('renderVerses:', err); }
}

function updateContinueReadingCard() {
  if (!DOM.continueReadingCard) return;
  if (STATE.history) {
    DOM.continueReadingCard.classList.remove('hidden');
    if (DOM.continueTitle) DOM.continueTitle.textContent = `${STATE.history.bookName} ${STATE.history.chapterNumber}`;
  } else DOM.continueReadingCard.classList.add('hidden');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text || '';
  return div.innerHTML;
}

function scrollToPodcast() {
  const el = document.getElementById('podcast');
  if (!el) return;
  requestAnimationFrame(() => {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function showView(view) {
  try {
    if (view === 'podcast') view = 'books';
    STATE.view = view;
    if (DOM.viewBooks) DOM.viewBooks.classList.add('hidden');
    if (DOM.viewChapters) DOM.viewChapters.classList.add('hidden');
    if (DOM.viewVerses) DOM.viewVerses.classList.add('hidden');
    if (view !== 'verses') pauseChapterAudio();
    const versionDot = document.getElementById('header-version-dot');
    if (DOM.selectVersion) DOM.selectVersion.classList.remove('hidden');
    if (versionDot) versionDot.classList.remove('hidden');
    if (view === 'books') {
      if (DOM.viewBooks) DOM.viewBooks.classList.remove('hidden');
      if (DOM.btnBack) DOM.btnBack.classList.add('hidden');
      if (DOM.headerTitle) DOM.headerTitle.textContent = 'Biblia Viviente';
      if (DOM.currentReferenceBadge) DOM.currentReferenceBadge.textContent = (STATE.bible && STATE.bible.translation) || 'Reina-Valera 1909';
    } else if (view === 'chapters' && STATE.currentBook) {
      if (DOM.viewChapters) DOM.viewChapters.classList.remove('hidden');
      if (DOM.btnBack) DOM.btnBack.classList.remove('hidden');
      if (DOM.headerTitle) DOM.headerTitle.textContent = STATE.currentBook.name;
      if (DOM.currentReferenceBadge) DOM.currentReferenceBadge.textContent = `${STATE.currentBook.chapters.length} capítulos`;
    } else if (view === 'verses' && STATE.currentBook && STATE.currentChapter) {
      if (DOM.viewVerses) DOM.viewVerses.classList.remove('hidden');
      if (DOM.btnBack) DOM.btnBack.classList.remove('hidden');
      if (DOM.headerTitle) DOM.headerTitle.textContent = `${STATE.currentBook.name} ${STATE.currentChapter.number}`;
      if (DOM.currentReferenceBadge) DOM.currentReferenceBadge.textContent = STATE.bible.translation || '';
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (view === 'books' && location.hash === '#podcast') scrollToPodcast();
  } catch (err) { console.error('showView:', err); }
}

function openBook(bookNum) {
  const book = STATE.bible.books.find(b => b.number === bookNum);
  if (!book) return;
  STATE.currentBook = book;
  renderChapters(book);
  showView('chapters');
}

async function openChapter(chapNum) {
  if (!STATE.currentBook) return;
  const book = STATE.currentBook;
  const token = ++openChapterToken;
  const known = (book.chapters || []).find((item) => item.number === chapNum);
  if (known && known.verses && known.verses.length) {
    STATE.currentChapter = known;
    renderVerses(book, known);
    showView('verses');
    return;
  }
  const slowTimer = setTimeout(() => {
    if (token !== openChapterToken) return;
    STATE.currentChapter = known || { number: chapNum, verses: [] };
    if (DOM.versesChapterTitle) DOM.versesChapterTitle.textContent = book.name + ' ' + chapNum;
    if (DOM.versesContainer) DOM.versesContainer.innerHTML = '<p class="empty-state">Cargando capítulo…</p>';
    showView('verses');
  }, 180);
  try {
    const chapter = await ensureChapterLoaded(book, chapNum);
    clearTimeout(slowTimer);
    if (token !== openChapterToken || !chapter || !chapter.verses) return;
    STATE.currentChapter = chapter;
    renderVerses(book, chapter);
    showView('verses');
  } catch (err) {
    clearTimeout(slowTimer);
    if (token !== openChapterToken) return;
    console.error('openChapter:', err);
    STATE.currentChapter = known || { number: chapNum, verses: [] };
    if (DOM.versesChapterTitle) DOM.versesChapterTitle.textContent = book.name + ' ' + chapNum;
    if (DOM.versesContainer) DOM.versesContainer.innerHTML = '<p class="empty-state">No se pudo cargar este capítulo.</p>';
    showView('verses');
  }
}

function updateUI() {
  if (STATE.bible) {
    renderBooks();
    if (DOM.footerVersion) DOM.footerVersion.textContent = STATE.bible.translation || 'Reina-Valera 1909';
  }
}

function applyTypography() {
  if (DOM.fontSizeDisplay) DOM.fontSizeDisplay.textContent = `${STATE.fontSizeScale}%`;
  document.documentElement.style.setProperty('--verse-font-size', `${STATE.fontSizeScale / 100 * 1.15}rem`);
  document.documentElement.style.setProperty('--verse-line-height', STATE.lineSpacing === 'loose' ? '2.1' : '1.75');
  if (DOM.popoverFont) DOM.popoverFont.classList.add('hidden');
}

async function renderBookmarksModal() {
  if (!DOM.bookmarksList) return;
  const keys = STATE.highlights ? Object.keys(STATE.highlights) : [];
  if (!keys.length || !STATE.bible) {
    DOM.bookmarksList.innerHTML = '<div class="text-center text-slate-400 py-12 text-sm">No hay versículos resaltados o marcados.</div>';
    return;
  }
  const parts = await Promise.all(keys.map(async (k) => {
    const [bNum, cNum, vNum] = k.split('-').map((n) => parseInt(n, 10));
    const book = STATE.bible.books.find(b => b.number === bNum);
    if (!book) return '';
    let chap = null;
    try { chap = await ensureChapterLoaded(book, cNum); } catch (err) { return ''; }
    const verse = chap && chap.verses && chap.verses.find(v => v.number === vNum);
    if (!verse) return '';
    return `<div class="p-3 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10"><div class="text-xs font-bold text-amber-500 mb-1">${book.name} ${cNum}:${vNum}</div><p class="text-xs text-slate-600 dark:text-slate-300">${escapeHtml(verse.text)}</p></div>`;
  }));
  const html = parts.filter(Boolean).join('');
  DOM.bookmarksList.innerHTML = html || '<div class="text-center text-slate-400 py-12 text-sm">No hay versículos resaltados o marcados.</div>';
}

function versionLabel(key) {
  const opt = DOM.selectVersion && DOM.selectVersion.querySelector('option[value="' + key + '"]');
  return (opt && opt.textContent.trim()) || key;
}

function foldText(value) {
  return (value || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\./g, '').replace(/\s+/g, ' ').trim();
}

const BOOK_ABBR = {
  1: 'gn,gen,genesis',
  2: 'ex,exo,exodo',
  3: 'lv,lev,levitico',
  4: 'nm,num,numeros',
  5: 'dt,deut,deuteronomio',
  6: 'jos,josue',
  7: 'jue,jueces,jc',
  8: 'rt,rut',
  9: '1 sa,1 sam,1 samuel,1sa,1sam',
  10: '2 sa,2 sam,2 samuel,2sa,2sam',
  11: '1 re,1 r,1 reyes,1re,1r',
  12: '2 re,2 r,2 reyes,2re,2r',
  13: '1 cr,1 cronicas,1cr',
  14: '2 cr,2 cronicas,2cr',
  15: 'esd,esdras',
  16: 'neh,nehemias',
  17: 'est,ester',
  18: 'job',
  19: 'sal,sl,ps,salmo,salmos',
  20: 'pr,pro,prov,proverbios',
  21: 'ecl,ec,eclesiastes',
  22: 'cnt,cant,cantares',
  23: 'is,isaias',
  24: 'jer,jeremias',
  25: 'lam,lamentaciones',
  26: 'ez,ezequiel',
  27: 'dn,dan,daniel',
  28: 'os,oseas',
  29: 'jl,joel',
  30: 'am,amos',
  31: 'abd,abdias',
  32: 'jon,jonas',
  33: 'miq,miqueas',
  34: 'nah,nahum',
  35: 'hab,habacuc',
  36: 'sof,sofonias',
  37: 'hag,hageo',
  38: 'zac,zacarias',
  39: 'mal,malaquias',
  40: 'mt,mateo',
  41: 'mr,mc,marcos',
  42: 'lc,lucas',
  43: 'jn,juan',
  44: 'hch,hech,hechos',
  45: 'ro,rom,romanos',
  46: '1 co,1 cor,1 corintios,1co,1cor',
  47: '2 co,2 cor,2 corintios,2co,2cor',
  48: 'gal,galatas',
  49: 'ef,efesios',
  50: 'fil,filipenses',
  51: 'col,colosenses',
  52: '1 ts,1 tes,1 tesalonicenses,1ts,1tes',
  53: '2 ts,2 tes,2 tesalonicenses,2ts,2tes',
  54: '1 ti,1 tim,1 timoteo,1ti,1tim',
  55: '2 ti,2 tim,2 timoteo,2ti,2tim',
  56: 'tit,tito',
  57: 'flm,filemon',
  58: 'heb,hebreos',
  59: 'stg,sant,santiago',
  60: '1 pe,1 ped,1 pedro,1pe,1ped',
  61: '2 pe,2 ped,2 pedro,2pe,2ped',
  62: '1 jn,1 juan,1jn',
  63: '2 jn,2 juan,2jn',
  64: '3 jn,3 juan,3jn',
  65: 'jud,judas',
  66: 'ap,apoc,apocalipsis'
};

let bookAliasMap = null;
function getBookAliasMap() {
  if (bookAliasMap) return bookAliasMap;
  const map = new Map();
  const add = (alias, num) => {
    const key = foldText(alias).replace(/\s+/g, ' ').trim();
    if (!key || map.has(key)) return;
    map.set(key, num);
    const tight = key.replace(/\s+/g, '');
    if (tight && !map.has(tight)) map.set(tight, num);
  };
  BOOK_NAMES_ES.forEach((name, index) => add(name, index + 1));
  Object.keys(BOOK_ABBR).forEach((num) => {
    BOOK_ABBR[num].split(',').forEach((alias) => add(alias, Number(num)));
  });
  bookAliasMap = map;
  return map;
}

function parseReference(raw) {
  const q = foldText(raw);
  if (!q) return null;
  let match = q.match(/^(.+?)[\s]*(\d+)\s*:\s*(\d+)(?:\s*-\s*(\d+))?$/);
  let verse = null;
  let verseEnd = null;
  let chapter = null;
  let bookKey = '';
  if (match) {
    bookKey = match[1].trim();
    chapter = parseInt(match[2], 10);
    verse = parseInt(match[3], 10);
    verseEnd = match[4] ? parseInt(match[4], 10) : verse;
  } else {
    match = q.match(/^(.+?)\s+(\d+)$/);
    if (!match) return null;
    bookKey = match[1].trim();
    chapter = parseInt(match[2], 10);
  }
  const book = getBookAliasMap().get(bookKey) || getBookAliasMap().get(bookKey.replace(/\s+/g, ''));
  if (!book || !chapter) return null;
  const info = STATE.bible && STATE.bible.books && STATE.bible.books.find((item) => item.number === book);
  if (info && chapter > (info.chapters || []).length) return null;
  if (verse && verseEnd && verseEnd < verse) {
    const swap = verse;
    verse = verseEnd;
    verseEnd = swap;
  }
  return { book, chapter, verse, verseEnd };
}

let searchIndex = null;
let searchIndexPromise = null;
let searchToken = 0;
let searchScope = 'all';

function loadSearchIndex() {
  if (searchIndex) return Promise.resolve(searchIndex);
  if (!searchIndexPromise) {
    searchIndexPromise = fetch('data/rvr1909/search.txt')
      .then((response) => {
        if (!response.ok) throw new Error('No se pudo cargar el índice de búsqueda');
        return response.text();
      })
      .then((text) => {
        const verses = [];
        const lines = text.split('\n');
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          if (!line) continue;
          const p1 = line.indexOf('\t');
          const p2 = line.indexOf('\t', p1 + 1);
          const p3 = line.indexOf('\t', p2 + 1);
          if (p1 < 0 || p2 < 0 || p3 < 0) continue;
          const body = line.slice(p3 + 1);
          verses.push({
            b: parseInt(line.slice(0, p1), 10),
            c: parseInt(line.slice(p1 + 1, p2), 10),
            v: parseInt(line.slice(p2 + 1, p3), 10),
            t: body,
            n: foldText(body)
          });
        }
        searchIndex = verses;
        return verses;
      })
      .catch((err) => {
        searchIndexPromise = null;
        throw err;
      });
  }
  return searchIndexPromise;
}

function searchMessage(text) {
  if (!DOM.searchResults) return;
  DOM.searchResults.innerHTML = '<div class="text-center text-slate-400 py-12 text-sm">' + text + '</div>';
}

function highlightMatch(text, foldedQuery) {
  const folded = foldText(text);
  const at = folded.indexOf(foldedQuery);
  if (at < 0 || folded.length !== text.length) return escapeHtml(text);
  return escapeHtml(text.slice(0, at)) + '<mark>' + escapeHtml(text.slice(at, at + foldedQuery.length)) + '</mark>' + escapeHtml(text.slice(at + foldedQuery.length));
}

function resultButton(bookNumber, chapterNumber, verseNumber, reference, bodyHtml) {
  const ref = bookNumber + '-' + chapterNumber + (verseNumber ? '-' + verseNumber : '');
  return '<button type="button" class="search-hit" data-ref="' + ref + '"><div class="search-hit-ref">' + escapeHtml(reference) + '</div>' + (bodyHtml ? '<div class="search-hit-text">' + bodyHtml + '</div>' : '') + '</button>';
}

async function renderReferenceResults(ref, token) {
  const book = STATE.bible && STATE.bible.books.find((item) => item.number === ref.book);
  const bookName = (book && book.name) || BOOK_NAMES_ES[ref.book - 1] || ('Libro ' + ref.book);
  const label = bookName + ' ' + ref.chapter + (ref.verse ? ':' + ref.verse + (ref.verseEnd && ref.verseEnd !== ref.verse ? '-' + ref.verseEnd : '') : '');
  searchMessage('Abriendo ' + escapeHtml(label) + '…');
  try {
    const chapter = book ? await ensureChapterLoaded(book, ref.chapter) : null;
    if (token !== searchToken) return;
    if (!chapter || !chapter.verses) {
      searchMessage('No se encontró ' + escapeHtml(label) + '.');
      return;
    }
    let verses = chapter.verses;
    if (ref.verse) {
      const end = ref.verseEnd || ref.verse;
      verses = chapter.verses.filter((verse) => verse.number >= ref.verse && verse.number <= end);
    } else {
      verses = chapter.verses.slice(0, 1);
    }
    if (!verses.length) {
      searchMessage('No se encontró ' + escapeHtml(label) + '.');
      return;
    }
    const shown = verses.slice(0, 12);
    DOM.searchResults.innerHTML = shown.map((verse) => {
      const reference = bookName + ' ' + ref.chapter + ':' + verse.number;
      return resultButton(ref.book, ref.chapter, verse.number, reference, escapeHtml(verse.text));
    }).join('');
  } catch (err) {
    if (token !== searchToken) return;
    searchMessage('No se pudo abrir ' + escapeHtml(label) + '.');
  }
}

function containsQuery(haystack, needle) {
  if (!needle) return false;
  if (needle.indexOf(' ') !== -1) return haystack.indexOf(needle) !== -1;
  const isLetter = (ch) => !!ch && ch >= 'a' && ch <= 'z' || !!ch && ch >= '0' && ch <= '9';
  let from = 0;
  while (from <= haystack.length) {
    const at = haystack.indexOf(needle, from);
    if (at < 0) return false;
    const before = at > 0 ? haystack.charAt(at - 1) : '';
    const after = haystack.charAt(at + needle.length);
    if (!isLetter(before) && !isLetter(after)) return true;
    from = at + 1;
  }
  return false;
}

function renderWordResults(index, query) {
  const folded = foldText(query);
  const hits = [];
  for (let i = 0; i < index.length; i++) {
    const verse = index[i];
    if (searchScope === 'ot' && verse.b > 39) continue;
    if (searchScope === 'nt' && verse.b < 40) continue;
    if (containsQuery(verse.n, folded)) hits.push(verse);
  }
  if (!hits.length) {
    searchMessage('Ningún versículo de Reina-Valera 1909 contiene esa búsqueda.');
    return;
  }
  const shown = hits.slice(0, 40);
  const note = hits.length > shown.length
    ? '<p class="text-center text-slate-400 text-xs">Mostrando ' + shown.length + ' de ' + hits.length + ' versículos.</p>'
    : '';
  DOM.searchResults.innerHTML = note + shown.map((verse) => {
    const name = BOOK_NAMES_ES[verse.b - 1] || ('Libro ' + verse.b);
    return resultButton(verse.b, verse.c, verse.v, name + ' ' + verse.c + ':' + verse.v, highlightMatch(verse.t, folded));
  }).join('');
}

async function runSearch() {
  const token = ++searchToken;
  const query = DOM.searchInput ? DOM.searchInput.value.trim() : '';
  if (!query) {
    searchMessage('Escribe una cita, como Juan 3:16, o al menos 3 letras.');
    return;
  }
  const ref = parseReference(query);
  if (ref) {
    await renderReferenceResults(ref, token);
    return;
  }
  if (foldText(query).length < 3) {
    searchMessage('Escribe al menos 3 letras, o una cita como Juan 3:16.');
    return;
  }
  searchMessage('Buscando en Reina-Valera 1909…');
  try {
    const index = await loadSearchIndex();
    if (token !== searchToken) return;
    renderWordResults(index, query);
  } catch (err) {
    if (token !== searchToken) return;
    searchMessage('No se pudo cargar el índice de búsqueda.');
  }
}

function scheduleSearch() {
  window.clearTimeout(scheduleSearch.timer);
  scheduleSearch.timer = window.setTimeout(runSearch, 180);
}

async function openReference(bookNumber, chapterNumber, verseNumber) {
  if (!STATE.bible) return;
  const book = STATE.bible.books.find((item) => item.number === bookNumber);
  if (!book) return;
  STATE.currentBook = book;
  renderChapters(book);
  await openChapter(chapterNumber);
  if (DOM.modalSearch) DOM.modalSearch.classList.add('hidden');
  if (!verseNumber) return;
  const el = document.querySelector('#verses-content .verse[data-verse="' + verseNumber + '"]');
  if (!el) return;
  document.querySelectorAll('.verse.verse-target').forEach((node) => node.classList.remove('verse-target'));
  el.classList.add('verse-target');
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function selectedRecords() {
  if (!STATE.currentBook || !STATE.currentChapter || !STATE.currentChapter.verses) return [];
  const book = STATE.currentBook;
  const chapter = STATE.currentChapter;
  return [...STATE.selectedVerses].map((key) => {
    const parts = key.split('-');
    if (parseInt(parts[0], 10) !== book.number || parseInt(parts[1], 10) !== chapter.number) return null;
    const verseNumber = parseInt(parts[2], 10);
    const verse = chapter.verses.find((item) => item.number === verseNumber);
    if (!verse) return null;
    return {
      key,
      verseNumber,
      reference: book.name + ' ' + chapter.number + ':' + verseNumber,
      text: verse.text
    };
  }).filter(Boolean).sort((a, b) => a.verseNumber - b.verseNumber);
}

function selectedPlainText(records) {
  return records.map((item) => item.reference + ' — ' + item.text).join('\n');
}

function legacyCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;font-size:16px;opacity:0;';
  document.body.appendChild(area);
  area.focus();
  area.select();
  try { area.setSelectionRange(0, text.length); } catch (err) { /* iOS viejo */ }
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
  document.body.removeChild(area);
  return ok;
}

function copyText(text) {
  const legacyOk = legacyCopy(text);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => legacyOk);
  }
  return Promise.resolve(legacyOk);
}

function flashAction(button, message) {
  if (!button) return;
  const textNode = [...button.childNodes].find((node) => node.nodeType === 3 && node.textContent.trim());
  if (!textNode) return;
  const previous = textNode.textContent;
  textNode.textContent = ' ' + message;
  window.setTimeout(() => { textNode.textContent = previous; }, 1400);
}

function saveHighlights() {
  try { localStorage.setItem('bv-highlights', JSON.stringify(STATE.highlights)); } catch (err) { /* ignore */ }
}

function toggleHighlightSelected() {
  const records = selectedRecords();
  if (!records.length) return;
  const clear = records.every((item) => STATE.highlights[item.key]);
  records.forEach((item) => {
    if (clear) delete STATE.highlights[item.key];
    else STATE.highlights[item.key] = true;
    const el = document.querySelector('#verses-content .verse[data-verse="' + item.verseNumber + '"]');
    if (el) el.classList.toggle('highlighted', !clear);
  });
  saveHighlights();
  flashAction(DOM.actionHighlight, clear ? 'Quitado' : 'Guardado');
}

function shareSelected() {
  const records = selectedRecords();
  if (!records.length) return;
  const text = selectedPlainText(records);
  const title = records.length === 1 ? records[0].reference : 'Biblia Viviente';
  if (navigator.share) {
    navigator.share({ title: title, text: text }).then(() => {
      flashAction(DOM.actionShare, 'Listo');
    }).catch((err) => {
      if (err && err.name === 'AbortError') return;
      copyText(text).then((ok) => { if (ok) flashAction(DOM.actionShare, 'Copiado'); });
    });
    return;
  }
  copyText(text).then((ok) => { if (ok) flashAction(DOM.actionShare, 'Copiado'); });
}

function initEvents() {
  bindChapterAudioEvents();
  if (DOM.selectVersion) DOM.selectVersion.addEventListener('change', (e) => {
    loadVersion(e.target.value);
  });
  if (DOM.btnTheme) DOM.btnTheme.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('bv-theme', isDark ? 'dark' : 'light');
  });
  if (DOM.btnBack) DOM.btnBack.addEventListener('click', () => {
    if (STATE.view === 'verses') showView('chapters');
    else if (STATE.view === 'chapters') showView('books');
  });
  window.addEventListener('hashchange', () => {
    if (location.hash === '#podcast') {
      if (STATE.view !== 'books') showView('books');
      else scrollToPodcast();
    }
  });
  if (DOM.continueReadingCard) DOM.continueReadingCard.addEventListener('click', () => {
    if (!STATE.history || !STATE.bible) return;
    const book = STATE.bible.books.find(b => b.number === STATE.history.bookNumber);
    if (book) { STATE.currentBook = book; renderChapters(book); openChapter(STATE.history.chapterNumber); }
  });
  if (DOM.searchBooks) DOM.searchBooks.addEventListener('input', (e) => {
    STATE.searchQuery = e.target.value.trim();
    renderBooks();
  });
  document.querySelectorAll('.testament-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.testament-tabs .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      STATE.testamentFilter = tab.dataset.testament;
      renderBooks();
    });
  });
  if (DOM.booksGrid) DOM.booksGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.book-card');
    if (card) openBook(parseInt(card.dataset.book, 10));
  });
  if (DOM.chaptersGrid) DOM.chaptersGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.chapter-btn');
    if (btn) openChapter(parseInt(btn.dataset.chapter, 10));
  });
  if (DOM.btnChapterPicker) DOM.btnChapterPicker.addEventListener('click', () => showView('chapters'));
  if (DOM.btnPrev) DOM.btnPrev.addEventListener('click', () => {
    if (!STATE.currentBook || !STATE.currentChapter) return;
    const cIdx = STATE.currentBook.chapters.findIndex(c => c.number === STATE.currentChapter.number);
    if (cIdx > 0) openChapter(STATE.currentBook.chapters[cIdx - 1].number);
    else {
      const bIdx = STATE.bible.books.findIndex(b => b.number === STATE.currentBook.number);
      if (bIdx > 0) {
        STATE.currentBook = STATE.bible.books[bIdx - 1];
        renderChapters(STATE.currentBook);
        openChapter(STATE.currentBook.chapters[STATE.currentBook.chapters.length - 1].number);
      }
    }
  });
  if (DOM.btnNext) DOM.btnNext.addEventListener('click', () => {
    if (!STATE.currentBook || !STATE.currentChapter) return;
    const cIdx = STATE.currentBook.chapters.findIndex(c => c.number === STATE.currentChapter.number);
    if (cIdx < STATE.currentBook.chapters.length - 1) openChapter(STATE.currentBook.chapters[cIdx + 1].number);
    else {
      const bIdx = STATE.bible.books.findIndex(b => b.number === STATE.currentBook.number);
      if (bIdx < STATE.bible.books.length - 1) {
        STATE.currentBook = STATE.bible.books[bIdx + 1];
        renderChapters(STATE.currentBook);
        openChapter(STATE.currentBook.chapters[0].number);
      }
    }
  });
  if (DOM.btnFontSettings && DOM.popoverFont) {
    DOM.btnFontSettings.addEventListener('click', (e) => { e.stopPropagation(); DOM.popoverFont.classList.toggle('hidden'); });
    document.addEventListener('click', (e) => {
      if (!DOM.popoverFont.contains(e.target) && !DOM.btnFontSettings.contains(e.target)) DOM.popoverFont.classList.add('hidden');
    });
  }
  if (DOM.fontIncrease) DOM.fontIncrease.addEventListener('click', () => { if (STATE.fontSizeScale < 160) { STATE.fontSizeScale += 10; applyTypography(); } });
  if (DOM.fontDecrease) DOM.fontDecrease.addEventListener('click', () => { if (STATE.fontSizeScale > 80) { STATE.fontSizeScale -= 10; applyTypography(); } });
  document.querySelectorAll('.line-btn').forEach(btn => {
    btn.addEventListener('click', () => { STATE.lineSpacing = btn.dataset.line; applyTypography(); });
  });

  if (DOM.versesContainer) {
    DOM.versesContainer.addEventListener('click', (e) => {
      const audioBtn = e.target.closest('.verse-audio-btn');
      if (audioBtn) {
        e.preventDefault();
        e.stopPropagation();
        const vNum = parseInt(audioBtn.dataset.verseAudio, 10);
        const verse = STATE.currentChapter && STATE.currentChapter.verses.find(v => v.number === vNum);
        if (verse) speakVerse(vNum, verse.text);
        return;
      }
      const verseEl = e.target.closest('.verse');
      if (!verseEl || !STATE.currentBook || !STATE.currentChapter) return;
      const vNum = parseInt(verseEl.dataset.verse, 10);
      verseEl.classList.toggle('selected');
      const key = `${STATE.currentBook.number}-${STATE.currentChapter.number}-${vNum}`;
      if (verseEl.classList.contains('selected')) STATE.selectedVerses.add(key);
      else STATE.selectedVerses.delete(key);
      if (DOM.verseFloatingBar) {
        if (STATE.selectedVerses.size > 0) DOM.verseFloatingBar.classList.remove('hidden');
        else DOM.verseFloatingBar.classList.add('hidden');
      }
    });
  }

  const btnAudio = document.getElementById('btn-audio');
  if (btnAudio) btnAudio.addEventListener('click', () => toggleChapterAudio());
  const actionListen = document.getElementById('action-listen');
  if (actionListen) actionListen.addEventListener('click', () => speakSelectedVerses());
  if (DOM.actionCopy) DOM.actionCopy.addEventListener('click', () => {
    const records = selectedRecords();
    if (!records.length) return;
    copyText(selectedPlainText(records)).then((ok) => { if (ok) flashAction(DOM.actionCopy, 'Copiado'); });
  });
  if (DOM.actionHighlight) DOM.actionHighlight.addEventListener('click', () => toggleHighlightSelected());
  if (DOM.actionShare) DOM.actionShare.addEventListener('click', () => shareSelected());

  if (DOM.btnBookmarks && DOM.modalBookmarks) {
    DOM.btnBookmarks.addEventListener('click', () => { renderBookmarksModal(); DOM.modalBookmarks.classList.remove('hidden'); });
  }
  if (DOM.closeBookmarks && DOM.modalBookmarks) DOM.closeBookmarks.addEventListener('click', () => DOM.modalBookmarks.classList.add('hidden'));
  if (DOM.btnSearchGlobal && DOM.modalSearch) DOM.btnSearchGlobal.addEventListener('click', () => {
    DOM.modalSearch.classList.remove('hidden');
    if (DOM.searchInput) DOM.searchInput.focus();
  });
  if (DOM.closeSearch && DOM.modalSearch) DOM.closeSearch.addEventListener('click', () => DOM.modalSearch.classList.add('hidden'));
  if (DOM.searchInput) {
    DOM.searchInput.addEventListener('input', () => scheduleSearch());
    DOM.searchInput.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter') return;
      const first = DOM.searchResults && DOM.searchResults.querySelector('[data-ref]');
      if (!first) return;
      event.preventDefault();
      first.click();
    });
  }
  document.querySelectorAll('.search-filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      searchScope = button.dataset.filter || 'all';
      document.querySelectorAll('.search-filter-btn').forEach((item) => {
        const on = item === button;
        item.classList.toggle('bg-indigo-600', on);
        item.classList.toggle('text-white', on);
        item.classList.toggle('bg-slate-200', !on);
        item.classList.toggle('dark:bg-white/5', !on);
        item.classList.toggle('text-slate-600', !on);
        item.classList.toggle('dark:text-slate-300', !on);
      });
      runSearch();
    });
  });
  if (DOM.searchResults) {
    DOM.searchResults.addEventListener('click', (event) => {
      const button = event.target.closest('[data-ref]');
      if (!button) return;
      const parts = button.dataset.ref.split('-').map((n) => parseInt(n, 10));
      openReference(parts[0], parts[1], parts[2] || null);
    });
  }

  window.addEventListener('scroll', () => {
    if (!DOM.readingProgress) return;
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    DOM.readingProgress.style.width = Math.min(100, Math.max(0, pct)) + '%';
  });
}

async function init() {
  try {
    const savedTheme = localStorage.getItem('bv-theme') || 'light';
    if (savedTheme === 'dark') document.documentElement.classList.add('dark');
    const required = ['loading', 'booksGrid', 'viewBooks'];
    for (const key of required) {
      if (!DOM[key]) throw new Error('Falta el elemento DOM: ' + key + '. Revisa index.html');
    }
    initEvents();
    initAudioVersion();
    await loadVersion('rvr1909');
    if (location.hash === '#podcast') scrollToPodcast();
  } catch (err) {
    console.error('Error en init:', err);
    const el = document.getElementById('loading') || document.body;
    el.innerHTML = `<div style="padding:32px;text-align:center;font-family:system-ui,sans-serif"><p style="font-weight:700;margin-bottom:8px">Error al iniciar la aplicación</p><p style="color:#64748b;font-size:14px;margin-bottom:16px">${err.message || err}</p><button onclick="location.reload()" style="padding:10px 16px;border-radius:10px;background:#4f46e5;color:#fff;border:none;cursor:pointer">Reintentar</button></div>`;
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
