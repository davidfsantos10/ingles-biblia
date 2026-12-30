// Lista dos 66 livros da Bíblia, com nome em inglês/português, um "slug"
// usado para montar o caminho do arquivo de dados (data/{slug}-{capítulo}.json)
// e o número de capítulos de cada livro.
const BOOKS = [
  { slug: "genesis", en: "Genesis", pt: "Gênesis", chapters: 50 },
  { slug: "exodus", en: "Exodus", pt: "Êxodo", chapters: 40 },
  { slug: "leviticus", en: "Leviticus", pt: "Levítico", chapters: 27 },
  { slug: "numbers", en: "Numbers", pt: "Números", chapters: 36 },
  { slug: "deuteronomy", en: "Deuteronomy", pt: "Deuteronômio", chapters: 34 },
  { slug: "joshua", en: "Joshua", pt: "Josué", chapters: 24 },
  { slug: "judges", en: "Judges", pt: "Juízes", chapters: 21 },
  { slug: "ruth", en: "Ruth", pt: "Rute", chapters: 4 },
  { slug: "1-samuel", en: "1 Samuel", pt: "1 Samuel", chapters: 31 },
  { slug: "2-samuel", en: "2 Samuel", pt: "2 Samuel", chapters: 24 },
  { slug: "1-kings", en: "1 Kings", pt: "1 Reis", chapters: 22 },
  { slug: "2-kings", en: "2 Kings", pt: "2 Reis", chapters: 25 },
  { slug: "1-chronicles", en: "1 Chronicles", pt: "1 Crônicas", chapters: 29 },
  { slug: "2-chronicles", en: "2 Chronicles", pt: "2 Crônicas", chapters: 36 },
  { slug: "ezra", en: "Ezra", pt: "Esdras", chapters: 10 },
  { slug: "nehemiah", en: "Nehemiah", pt: "Neemias", chapters: 13 },
  { slug: "esther", en: "Esther", pt: "Ester", chapters: 10 },
  { slug: "job", en: "Job", pt: "Jó", chapters: 42 },
  { slug: "psalms", en: "Psalms", pt: "Salmos", chapters: 150 },
  { slug: "proverbs", en: "Proverbs", pt: "Provérbios", chapters: 31 },
  { slug: "ecclesiastes", en: "Ecclesiastes", pt: "Eclesiastes", chapters: 12 },
  { slug: "song-of-solomon", en: "Song of Solomon", pt: "Cânticos", chapters: 8 },
  { slug: "isaiah", en: "Isaiah", pt: "Isaías", chapters: 66 },
  { slug: "jeremiah", en: "Jeremiah", pt: "Jeremias", chapters: 52 },
  { slug: "lamentations", en: "Lamentations", pt: "Lamentações", chapters: 5 },
  { slug: "ezekiel", en: "Ezekiel", pt: "Ezequiel", chapters: 48 },
  { slug: "daniel", en: "Daniel", pt: "Daniel", chapters: 12 },
  { slug: "hosea", en: "Hosea", pt: "Oséias", chapters: 14 },
  { slug: "joel", en: "Joel", pt: "Joel", chapters: 3 },
  { slug: "amos", en: "Amos", pt: "Amós", chapters: 9 },
  { slug: "obadiah", en: "Obadiah", pt: "Obadias", chapters: 1 },
  { slug: "jonah", en: "Jonah", pt: "Jonas", chapters: 4 },
  { slug: "micah", en: "Micah", pt: "Miquéias", chapters: 7 },
  { slug: "nahum", en: "Nahum", pt: "Naum", chapters: 3 },
  { slug: "habakkuk", en: "Habakkuk", pt: "Habacuque", chapters: 3 },
  { slug: "zephaniah", en: "Zephaniah", pt: "Sofonias", chapters: 3 },
  { slug: "haggai", en: "Haggai", pt: "Ageu", chapters: 2 },
  { slug: "zechariah", en: "Zechariah", pt: "Zacarias", chapters: 14 },
  { slug: "malachi", en: "Malachi", pt: "Malaquias", chapters: 4 },
  { slug: "matthew", en: "Matthew", pt: "Mateus", chapters: 28 },
  { slug: "mark", en: "Mark", pt: "Marcos", chapters: 16 },
  { slug: "luke", en: "Luke", pt: "Lucas", chapters: 24 },
  { slug: "john", en: "John", pt: "João", chapters: 21 },
  { slug: "acts", en: "Acts", pt: "Atos", chapters: 28 },
  { slug: "romans", en: "Romans", pt: "Romanos", chapters: 16 },
  { slug: "1-corinthians", en: "1 Corinthians", pt: "1 Coríntios", chapters: 16 },
  { slug: "2-corinthians", en: "2 Corinthians", pt: "2 Coríntios", chapters: 13 },
  { slug: "galatians", en: "Galatians", pt: "Gálatas", chapters: 6 },
  { slug: "ephesians", en: "Ephesians", pt: "Efésios", chapters: 6 },
  { slug: "philippians", en: "Philippians", pt: "Filipenses", chapters: 4 },
  { slug: "colossians", en: "Colossians", pt: "Colossenses", chapters: 4 },
  { slug: "1-thessalonians", en: "1 Thessalonians", pt: "1 Tessalonicenses", chapters: 5 },
  { slug: "2-thessalonians", en: "2 Thessalonians", pt: "2 Tessalonicenses", chapters: 3 },
  { slug: "1-timothy", en: "1 Timothy", pt: "1 Timóteo", chapters: 6 },
  { slug: "2-timothy", en: "2 Timothy", pt: "2 Timóteo", chapters: 4 },
  { slug: "titus", en: "Titus", pt: "Tito", chapters: 3 },
  { slug: "philemon", en: "Philemon", pt: "Filemom", chapters: 1 },
  { slug: "hebrews", en: "Hebrews", pt: "Hebreus", chapters: 13 },
  { slug: "james", en: "James", pt: "Tiago", chapters: 5 },
  { slug: "1-peter", en: "1 Peter", pt: "1 Pedro", chapters: 5 },
  { slug: "2-peter", en: "2 Peter", pt: "2 Pedro", chapters: 3 },
  { slug: "1-john", en: "1 John", pt: "1 João", chapters: 5 },
  { slug: "2-john", en: "2 John", pt: "2 João", chapters: 1 },
  { slug: "3-john", en: "3 John", pt: "3 João", chapters: 1 },
  { slug: "jude", en: "Jude", pt: "Judas", chapters: 1 },
  { slug: "revelation", en: "Revelation", pt: "Apocalipse", chapters: 22 },
];

const DEFAULT_BOOK_SLUG = "genesis";
const DEFAULT_CHAPTER = 1;

// Três versões do texto em inglês para escolher, guardadas lado a lado no
// mesmo arquivo de capítulo (campos "en", "en_web", "en_bbe"): do inglês
// clássico/arcaico da KJV até o vocabulário bem simples da BBE, feita para
// quem está aprendendo o idioma. WEB e BBE são de domínio público sem
// ressalvas; a KJV é de domínio público fora do Reino Unido, mas está sob
// Crown Copyright perpétuo dentro dele (ver BIBLE_SOURCES.md).
const EN_VERSIONS = {
  kjv: { field: "en", label: "KJV", fullName: "King James Version" },
  web: { field: "en_web", label: "WEB", fullName: "World English Bible" },
  bbe: { field: "en_bbe", label: "BBE", fullName: "Bible in Basic English" },
};
const EN_VERSION_STORAGE_KEY = "ingles-biblia.en-version";

function loadEnVersion() {
  try {
    const stored = localStorage.getItem(EN_VERSION_STORAGE_KEY);
    return stored && EN_VERSIONS[stored] ? stored : "web";
  } catch (err) {
    return "web";
  }
}

let currentEnVersion = loadEnVersion();

function getEnglishText(verse) {
  return verse[EN_VERSIONS[currentEnVersion].field] || verse.en;
}

// Alguns poucos versículos (divergência de versificação entre a Bíblia
// Livre e a numeração usada pelo app) não têm texto em português nesta
// edição -- verse.pt fica `null` nesses casos. Esta função é só para
// EXIBIÇÃO (não deve alimentar vocabulário, flashcards, exercícios, TTS
// ou pesquisa como se fosse texto bíblico real).
const PT_UNAVAILABLE_MESSAGE = "Este trecho não consta nesta edição da Bíblia Livre.";

function getPortugueseDisplayText(verse) {
  return verse.pt || PT_UNAVAILABLE_MESSAGE;
}

// Layout de leitura: "split" é o padrão de sempre (colunas lado a lado);
// "stacked" mostra cada versículo em inglês com a tradução em português
// logo abaixo, numa coluna só.
const READING_LAYOUT_STORAGE_KEY = "ingles-biblia.reading-layout";

function loadReadingLayout() {
  try {
    const stored = localStorage.getItem(READING_LAYOUT_STORAGE_KEY);
    return stored === "stacked" ? "stacked" : "split";
  } catch (err) {
    return "split";
  }
}

let readingLayout = loadReadingLayout();

// Modo noturno: o tema inicial já foi aplicado no <html> por um script
// inline no <head> de index.html (evita piscar o tema errado antes do CSS
// carregar); aqui só lemos o que foi aplicado e trocamos/salvamos quando o
// usuário clica no botão. Mesma chave de localStorage dos dois lugares.
const THEME_STORAGE_KEY = "ingles-biblia.theme";

function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (err) {
    // localStorage indisponível (ex.: modo privado) -- tema só não persiste.
  }
}

function toggleTheme() {
  setTheme(getCurrentTheme() === "dark" ? "light" : "dark");
}

const bookSelectBtnEl = document.getElementById("book-select-btn");
const bookSelectLabelEl = document.getElementById("book-select-label");
const chapterSelectBtnEl = document.getElementById("chapter-select-btn");
const chapterSelectLabelEl = document.getElementById("chapter-select-label");
const verseSelectBtnEl = document.getElementById("verse-select-btn");
const pickerOverlayEl = document.getElementById("picker-overlay");
const pickerBackdropEl = document.getElementById("picker-backdrop");
const pickerTitleEl = document.getElementById("picker-title");
const pickerListEl = document.getElementById("picker-list");
const pickerCloseBtnEl = document.getElementById("picker-close-btn");
const titleEnEl = document.getElementById("title-en");
const titlePtEl = document.getElementById("title-pt");
const versesEnEl = document.getElementById("verses-en");
const versesPtEl = document.getElementById("verses-pt");
const versionBadgeEnEl = document.getElementById("version-badge-en");
const enVersionButtons = document.querySelectorAll(".en-version-btn");
const layoutButtons = document.querySelectorAll(".layout-btn");
const columnEnEl = document.querySelector(".column-en");
const columnPtEl = document.querySelector(".column-pt");
const readingView = document.querySelector(".reading-view");
const emptyStateEl = document.getElementById("empty-state");
const goToSampleBtn = document.getElementById("go-to-sample");
const wordPopupBackdropEl = document.getElementById("word-popup-backdrop");
const wordPopupEl = document.getElementById("word-popup");
const wordPopupCloseEl = document.getElementById("word-popup-close");
const wordPopupOriginalEl = document.getElementById("word-popup-original");
const wordPopupTranslationEl = document.getElementById("word-popup-translation");
const wordPopupSaveEl = document.getElementById("word-popup-save");
const wordPopupColorsEl = document.getElementById("word-popup-colors");
const wordColorSwatchButtons = document.querySelectorAll(".word-color-swatch");
const viewTabButtons = document.querySelectorAll(".view-tab");
const readingContainerEl = document.getElementById("reading-container");
const vocabularyViewEl = document.getElementById("vocabulary-view");
const vocabularyListEl = document.getElementById("vocabulary-list");
const vocabularyEmptyEl = document.getElementById("vocabulary-empty");
const vocabularyNoMatchEl = document.getElementById("vocabulary-no-match");
const vocabularySearchEl = document.querySelector(".vocabulary-search");
const vocabularyFilterEl = document.getElementById("vocabulary-filter");
const vocabCountEl = document.getElementById("vocab-count");
const favoritesViewEl = document.getElementById("favorites-view");
const favoritesListEl = document.getElementById("favorites-list");
const favoritesEmptyEl = document.getElementById("favorites-empty");
const favoritesCountEl = document.getElementById("favorites-count");
const notesViewEl = document.getElementById("notes-view");
const notesListEl = document.getElementById("notes-list");
const notesEmptyEl = document.getElementById("notes-empty");
const notesCountEl = document.getElementById("notes-count");
const notePopupEl = document.getElementById("note-popup");
const notePopupCloseEl = document.getElementById("note-popup-close");
const notePopupReferenceEl = document.getElementById("note-popup-reference");
const notePopupTextareaEl = document.getElementById("note-popup-textarea");
const notePopupDeleteEl = document.getElementById("note-popup-delete");
const notePopupSaveEl = document.getElementById("note-popup-save");
const sharePopupEl = document.getElementById("share-popup");
const sharePopupCloseEl = document.getElementById("share-popup-close");
const shareCanvasEl = document.getElementById("share-canvas");
const shareBackgroundsEl = document.getElementById("share-backgrounds");
const shareFontSliderEl = document.getElementById("share-font-slider");
const shareFontDecreaseEl = document.getElementById("share-font-decrease");
const shareFontIncreaseEl = document.getElementById("share-font-increase");
const shareDownloadBtnEl = document.getElementById("share-download-btn");
const shareNativeBtnEl = document.getElementById("share-native-btn");
const toastEl = document.getElementById("toast");
const backToHomeBtnEl = document.getElementById("back-to-home-btn");
const menuToggleEl = document.getElementById("menu-toggle");
const appMenuOverlayEl = document.getElementById("app-menu-overlay");
const appMenuBackdropEl = document.getElementById("app-menu-backdrop");
const appMenuCloseBtnEl = document.getElementById("app-menu-close-btn");
const selectionBarEl = document.getElementById("selection-bar");
const selectionBarTextEl = document.getElementById("selection-bar-text");
const selectionBarUnderstandBtnEl = document.getElementById("selection-bar-understand-btn");
const selectionBarCloseBtnEl = document.getElementById("selection-bar-close-btn");
const understandOverlayEl = document.getElementById("understand-overlay");
const understandBackdropEl = document.getElementById("understand-backdrop");
const understandCloseBtnEl = document.getElementById("understand-close-btn");
const understandVersionBadgeEl = document.getElementById("understand-version-badge");
const understandReferenceEl = document.getElementById("understand-reference");
const understandSelectedTextEl = document.getElementById("understand-selected-text");
const understandListenBtnEl = document.getElementById("understand-listen-btn");
const understandAiBtnEl = document.getElementById("understand-ai-btn");
const understandSectionsEl = document.getElementById("understand-sections");
const understandFallbackEl = document.getElementById("understand-fallback");
const understandSaveBtnEl = document.getElementById("understand-save-btn");
const menuDropdownItems = document.querySelectorAll(".app-menu-link-btn");
const grammarViewEl = document.getElementById("grammar-view");
const flashcardsViewEl = document.getElementById("flashcards-view");
const instructionsViewEl = document.getElementById("instructions-view");
const flashcardsEmptyEl = document.getElementById("flashcards-empty");
const flashcardsPanelEl = document.getElementById("flashcards-panel");
const flashcardsProgressEl = document.getElementById("flashcards-progress");
const flashcardEl = document.getElementById("flashcard");
const flashcardFrontEl = document.getElementById("flashcard-front");
const flashcardBackEl = document.getElementById("flashcard-back");
const flashcardFrontRefEl = document.getElementById("flashcard-front-ref");
const flashcardFrontTextEl = document.getElementById("flashcard-front-text");
const flashcardBackRefEl = document.getElementById("flashcard-back-ref");
const flashcardBackTextEl = document.getElementById("flashcard-back-text");
const flashcardsPrevEl = document.getElementById("flashcards-prev");
const flashcardsFlipEl = document.getElementById("flashcards-flip");
const flashcardsNextEl = document.getElementById("flashcards-next");
const flashcardsShuffleEl = document.getElementById("flashcards-shuffle");
const flashcardsModeButtons = document.querySelectorAll(".flashcards-mode-btn");
const grammarListEl = document.getElementById("grammar-list");
const viewBackButtons = document.querySelectorAll(".view-back-btn");
const homeViewEl = document.getElementById("home-view");
const homeFabAudioEl = document.getElementById("home-fab-audio");
const homeVerseEnEl = document.getElementById("home-verse-en");
const homeVerseRefEl = document.getElementById("home-verse-ref");
const homeVersePtEl = document.getElementById("home-verse-pt");
const homeVerseShareBtnEl = document.getElementById("home-verse-share-btn");
const homeStreakEl = document.getElementById("home-streak");
const homeContinueRefEl = document.getElementById("home-continue-ref");
const homeContinueBtnEl = document.getElementById("home-continue-btn");
const homeProgressRingEl = document.getElementById("home-progress-ring");
const homeProgressTextEl = document.getElementById("home-progress-text");
const homeProCardEl = document.getElementById("home-pro-card");
const homeSoonButtons = document.querySelectorAll("[data-home-soon]");
const accountSignedOutEl = document.getElementById("account-signed-out");
const accountSignedInEl = document.getElementById("account-signed-in");
const accountPhotoEl = document.getElementById("account-photo");
const accountAvatarFallbackEl = document.getElementById("account-avatar-fallback");
const accountNameEl = document.getElementById("account-name");
const accountEmailEl = document.getElementById("account-email");
const accountProviderEl = document.getElementById("account-provider");
const accountEditNameBtnEl = document.getElementById("account-edit-name-btn");
const accountNameEditEl = document.getElementById("account-name-edit");
const accountNameInputEl = document.getElementById("account-name-input");
const accountNameCancelBtnEl = document.getElementById("account-name-cancel-btn");
const accountNameSaveBtnEl = document.getElementById("account-name-save-btn");
const accountSignoutBtnEl = document.getElementById("account-signout-btn");
const accountEmailSignupBtnEl = document.getElementById("account-email-signup-btn");
const accountEmailLoginBtnEl = document.getElementById("account-email-login-btn");
const accountGoogleBtnEl = document.getElementById("account-google-btn");
const accountDeleteBtnEl = document.getElementById("account-delete-btn");
const deleteAccountModalEl = document.getElementById("delete-account-modal");
const deleteAccountModalCloseEl = document.getElementById("delete-account-modal-close");
const deleteAccountErrorEl = document.getElementById("delete-account-error");
const deleteAccountConfirmCheckboxEl = document.getElementById("delete-account-confirm-checkbox");
const deleteAccountCancelBtnEl = document.getElementById("delete-account-cancel-btn");
const deleteAccountConfirmBtnEl = document.getElementById("delete-account-confirm-btn");
const reauthModalEl = document.getElementById("reauth-modal");
const reauthModalCloseEl = document.getElementById("reauth-modal-close");
const reauthModalErrorEl = document.getElementById("reauth-modal-error");
const reauthModalTextEl = document.getElementById("reauth-modal-text");
const reauthPasswordFieldEl = document.getElementById("reauth-password-field");
const reauthPasswordInputEl = document.getElementById("reauth-password-input");
const reauthModalSubmitEl = document.getElementById("reauth-modal-submit");
const authModalEl = document.getElementById("auth-modal");
const authModalCloseEl = document.getElementById("auth-modal-close");
const authModalTitleEl = document.getElementById("auth-modal-title");
const authModalErrorEl = document.getElementById("auth-modal-error");
const authEmailInputEl = document.getElementById("auth-email-input");
const authPasswordInputEl = document.getElementById("auth-password-input");
const authModalSubmitEl = document.getElementById("auth-modal-submit");
const authModalForgotEl = document.getElementById("auth-modal-forgot");
const authModalSwitchTextEl = document.getElementById("auth-modal-switch-text");
const authModalSwitchBtnEl = document.getElementById("auth-modal-switch-btn");
const homeHeaderEl = document.getElementById("home-header");
const appHeaderEl = document.getElementById("app-header");
const homeDarkModeBtnEl = document.getElementById("home-darkmode-btn");
const homeNotificationsBtnEl = document.getElementById("home-notifications-btn");
const aiSettingsProviderTabsEl = document.getElementById("ai-settings-provider-tabs");
const aiSettingsGetKeyLinkEl = document.getElementById("ai-settings-get-key-link");
const aiSettingsKeyInputEl = document.getElementById("ai-settings-key-input");
const aiSettingsStatusEl = document.getElementById("ai-settings-status");
const aiSettingsSaveBtnEl = document.getElementById("ai-settings-save-btn");
const aiSettingsRemoveBtnEl = document.getElementById("ai-settings-remove-btn");
const aiSettingsActiveRowEl = document.getElementById("ai-settings-active-row");
const aiSettingsActiveSelectEl = document.getElementById("ai-settings-active-select");
const notificationsCardEl = document.getElementById("notifications-card");
const notifDailyToggleEl = document.getElementById("notif-daily-toggle");
const notifStreakToggleEl = document.getElementById("notif-streak-toggle");
const notifTimeRowEl = document.getElementById("notif-time-row");
const notifTimeInputEl = document.getElementById("notif-time-input");
const homeAvatarBtnEl = document.getElementById("home-avatar-btn");
const homeLessonsStatusEl = document.getElementById("home-lessons-status");
const homeLessonsRingEl = document.getElementById("home-lessons-ring");
const homeLessonsProgressTextEl = document.getElementById("home-lessons-progress-text");
const homeLessonsBtnEl = document.getElementById("home-lessons-btn");
const homeFlashcardsStatusEl = document.getElementById("home-flashcards-status");
const homeFlashcardsBtnEl = document.getElementById("home-flashcards-btn");
const homeGrammarStatusEl = document.getElementById("home-grammar-status");
const homeGrammarBtnEl = document.getElementById("home-grammar-btn");
const homeInstructionsBtnEl = document.getElementById("home-instructions-btn");
const lessonsOverlayEl = document.getElementById("lessons-overlay");
const lessonsCloseBtnEl = document.getElementById("lessons-close-btn");
const lessonsProgressFillEl = document.getElementById("lessons-progress-fill");
const lessonsExerciseEl = document.getElementById("lessons-exercise");
const lessonInstructionEl = document.getElementById("lesson-instruction");
const lessonSpeakBtnEl = document.getElementById("lesson-speak-btn");
const lessonPromptEl = document.getElementById("lesson-prompt");
const lessonRefEl = document.getElementById("lesson-ref");
const lessonInputEl = document.getElementById("lesson-input");
const lessonTapAreaEl = document.getElementById("lesson-tap-area");
const lessonTapAnswerEl = document.getElementById("lesson-tap-answer");
const lessonTapBankEl = document.getElementById("lesson-tap-bank");
const lessonFeedbackEl = document.getElementById("lesson-feedback");
const lessonFeedbackTitleEl = document.getElementById("lesson-feedback-title");
const lessonFeedbackAnswerEl = document.getElementById("lesson-feedback-answer");
const lessonsCompleteEl = document.getElementById("lessons-complete");
const lessonsCompleteScoreEl = document.getElementById("lessons-complete-score");
const lessonsCompleteCloseBtnEl = document.getElementById("lessons-complete-close-btn");
const lessonsActionsEl = document.getElementById("lessons-actions");
const lessonCheckBtnEl = document.getElementById("lesson-check-btn");
const lessonContinueBtnEl = document.getElementById("lesson-continue-btn");

let currentSource = { book: "", chapter: 0 };
// Guarda o capítulo cheio carregado por último (livro, número e o array de
// versículos com as 3 versões em inglês + português), usado pelo painel
// "Entender trecho" pra montar a análise sem precisar buscar de novo.
let currentChapterData = null;

// Uma "palavra" pode incluir hífen/apóstrofo interno (ex.: "ajuntem-se", "don't").
const WORD_PATTERN = /[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['-][A-Za-zÀ-ÖØ-öø-ÿ]+)*/g;

// --- Seletor de livro/capítulo: um painel próprio (em vez do <select>
// nativo, que no celular aparece como uma lista genérica do sistema, sem
// as cores do app) que abre por cima da tela mostrando os livros (agrupados
// por Antigo/Novo Testamento) ou os capítulos do livro atual, num grid.

let selectedBookSlug = DEFAULT_BOOK_SLUG;
let selectedChapter = DEFAULT_CHAPTER;
const OLD_TESTAMENT_BOOK_COUNT = 39;
const PICKER_CHECK_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

function getSelectedBook() {
  return BOOKS.find((book) => book.slug === selectedBookSlug);
}

function setSelectedBook(bookSlug) {
  selectedBookSlug = bookSlug;
  bookSelectLabelEl.textContent = getSelectedBook().pt;
}

function setSelectedChapter(chapter) {
  selectedChapter = chapter;
  chapterSelectLabelEl.textContent = `Cap. ${chapter}`;
}

function closePicker() {
  pickerOverlayEl.hidden = true;
  pickerListEl.innerHTML = "";
}

function openPicker(title) {
  closeAppMenu();
  pickerTitleEl.textContent = title;
  pickerOverlayEl.hidden = false;
  const selectedEl = pickerListEl.querySelector(".is-selected");
  if (selectedEl) selectedEl.scrollIntoView({ block: "center" });
}

function openBookPicker() {
  pickerListEl.className = "picker-list";
  pickerListEl.innerHTML = "";

  BOOKS.forEach((book, index) => {
    if (index === 0 || index === OLD_TESTAMENT_BOOK_COUNT) {
      const label = document.createElement("p");
      label.className = "picker-section-label";
      label.textContent = index === 0 ? "Antigo Testamento" : "Novo Testamento";
      pickerListEl.appendChild(label);
    }

    const isSelected = book.slug === selectedBookSlug;
    const item = document.createElement("button");
    item.type = "button";
    item.className = `picker-item${isSelected ? " is-selected" : ""}`;
    item.innerHTML = `<span>${book.pt} <span class="picker-item-en">(${book.en})</span></span>${isSelected ? PICKER_CHECK_ICON : ""}`;
    item.addEventListener("click", () => {
      setSelectedBook(book.slug);
      setSelectedChapter(1);
      loadChapter(book, 1);
      closePicker();
    });
    pickerListEl.appendChild(item);
  });

  openPicker("Escolher livro");
}

function openChapterPicker() {
  const book = getSelectedBook();
  pickerListEl.className = "picker-list picker-list--grid";
  pickerListEl.innerHTML = "";

  for (let i = 1; i <= book.chapters; i++) {
    const isSelected = i === selectedChapter;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `picker-chip${isSelected ? " is-selected" : ""}`;
    chip.textContent = String(i);
    chip.addEventListener("click", () => {
      setSelectedChapter(i);
      loadChapter(book, i);
      closePicker();
    });
    pickerListEl.appendChild(chip);
  }

  openPicker(`${book.pt} — escolha o capítulo`);
}

// Diferente de livro/capítulo, não existe um "versículo selecionado"
// persistente -- é só um atalho pra pular direto pra um versículo do
// capítulo já carregado (mesma navegação usada por Favoritos/Anotações em
// goToVerse()), sem precisar rolar manualmente.
function openVersePicker() {
  if (!currentChapterData) return;
  const { book, chapter, verses } = currentChapterData;
  pickerListEl.className = "picker-list picker-list--grid";
  pickerListEl.innerHTML = "";

  for (const verse of verses) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "picker-chip";
    chip.textContent = String(verse.number);
    chip.addEventListener("click", () => {
      closePicker();
      const verseKey = `${book.slug}-${chapter}-${verse.number}`;
      const verseEl = versesEnEl.querySelector(`[data-verse-key="${verseKey}"]`);
      if (verseEl) verseEl.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    pickerListEl.appendChild(chip);
  }

  openPicker(`${book.pt} ${chapter} — escolha o versículo`);
}

bookSelectBtnEl.addEventListener("click", openBookPicker);
chapterSelectBtnEl.addEventListener("click", openChapterPicker);
verseSelectBtnEl.addEventListener("click", openVersePicker);
pickerBackdropEl.addEventListener("click", closePicker);
pickerCloseBtnEl.addEventListener("click", closePicker);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !pickerOverlayEl.hidden) closePicker();
});

function renderChapter(book, chapter, data) {
  titleEnEl.textContent = `${book.en} ${chapter}`;
  titlePtEl.textContent = `${book.pt} ${chapter}`;
  currentSource = { book: book.pt, chapter };
  currentChapterData = { book, chapter, verses: data.verses };

  versesEnEl.innerHTML = "";
  versesPtEl.innerHTML = "";

  // Uma leitura só de favoritos/anotações pro capítulo inteiro (ver
  // comentário em buildVerseToolbar), em vez de cada versículo reler.
  const favorites = loadFavorites();
  const notes = loadNotes();

  if (readingLayout === "stacked") {
    for (const verse of data.verses) {
      versesEnEl.appendChild(buildStackedVerseEl(verse, book, chapter, favorites, notes));
    }
  } else {
    for (const verse of data.verses) {
      versesEnEl.appendChild(buildVerseEl(verse, "en", book, chapter, favorites, notes));
      versesPtEl.appendChild(buildVerseEl(verse, "pt", book, chapter, favorites, notes));
    }
  }

  applyWordHistoryStyles();
}

function buildVerseEl(verse, lang, book, chapter, favorites, notes) {
  const container = document.createElement("div");
  container.className = "verse";

  const verseKey = `${book.slug}-${chapter}-${verse.number}`;
  container.dataset.verseKey = verseKey;
  container.appendChild(buildVerseToolbar(verse, book, chapter, verseKey, favorites, notes));
  container.appendChild(buildVerseText(verse, lang));

  return container;
}

// Layout "Traduzido": um único cartão por versículo, com o texto em inglês
// e, logo abaixo, a tradução em português dentro de uma caixa destacada.
function buildStackedVerseEl(verse, book, chapter, favorites, notes) {
  const container = document.createElement("div");
  container.className = "verse verse--stacked";

  const verseKey = `${book.slug}-${chapter}-${verse.number}`;
  container.dataset.verseKey = verseKey;
  container.appendChild(buildVerseToolbar(verse, book, chapter, verseKey, favorites, notes));
  container.appendChild(buildVerseText(verse, "en"));

  const translationBox = document.createElement("div");
  translationBox.className = "verse-translation";
  translationBox.appendChild(buildVerseText(verse, "pt"));
  container.appendChild(translationBox);

  return container;
}

// Preenche `container` com `text` quebrado em palavras tocáveis (spans
// ".word" com data-word/data-lang, iguais às da leitura), preservando os
// espaços/pontuação entre elas como texto simples. Reaproveitado tanto pela
// coluna de leitura quanto pelo enunciado dos exercícios de Lições, para que
// tocar numa palavra abra a mesma tradução/pronúncia nos dois lugares.
//
// `highlightIndices` é opcional: um Set com o índice (0, 1, 2…, na ordem em
// que aparecem no texto) das ocorrências que devem ganhar a classe
// ".word--lesson-blank" -- usado pelos exercícios de "traduza estas N
// palavras" (Lições), que mostram o versículo inteiro mas destacam só as
// palavras que o usuário precisa traduzir.
function appendTappableWords(container, text, lang, highlightIndices) {
  let lastIndex = 0;
  let occurrenceIndex = 0;
  WORD_PATTERN.lastIndex = 0;
  let match;
  while ((match = WORD_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const span = document.createElement("span");
    span.className = "word";
    if (highlightIndices && highlightIndices.has(occurrenceIndex)) span.classList.add("word--lesson-blank");
    span.textContent = match[0];
    span.dataset.word = match[0].toLowerCase();
    span.dataset.lang = lang;
    span.tabIndex = 0;
    span.setAttribute("role", "button");
    container.appendChild(span);
    lastIndex = WORD_PATTERN.lastIndex;
    occurrenceIndex += 1;
  }
  if (lastIndex < text.length) {
    container.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function buildVerseText(verse, lang) {
  const p = document.createElement("p");
  p.className = "verse-text";

  if (lang !== "en" && !verse.pt) {
    // Sem tradução nesta edição da Bíblia Livre: mostra o aviso como texto
    // simples, sem transformar as palavras em spans tocáveis (não é texto
    // bíblico, não deve virar vocabulário/tradução de palavra).
    p.classList.add("verse-text--unavailable");
    p.textContent = PT_UNAVAILABLE_MESSAGE;
    return p;
  }

  const text = lang === "en" ? getEnglishText(verse) : verse.pt;
  appendTappableWords(p, text, lang);
  return p;
}

// --- Painel de ações do versículo: compartilhar, ouvir, anotar, favoritar ---

const ICON_SHARE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><line x1="8.3" y1="10.6" x2="15.7" y2="6.4"/><line x1="8.3" y1="13.4" x2="15.7" y2="17.6"/></svg>';

const ICON_LISTEN =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.2 8.8a5 5 0 0 1 0 6.4"/><path d="M18.8 6.2a8.5 8.5 0 0 1 0 11.6"/></svg>';

const ICON_NOTE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3.2V8a1 1 0 0 0 1 1h4.8"/><path d="M6.5 3h7.4L19 8.1V20a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><line x1="8.2" y1="13" x2="15.8" y2="13"/><line x1="8.2" y1="16.4" x2="13.2" y2="16.4"/></svg>';

const ICON_HEART =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5S3.8 15 3.8 9.4C3.8 6.4 6.1 4 9 4c1.6 0 2.8 0.8 3 1c0.2-0.2 1.4-1 3-1c2.9 0 5.2 2.4 5.2 5.4C20.2 15 12 20.5 12 20.5z"/></svg>';

// `favorites`/`notes` vêm pré-carregados de renderChapter() (uma leitura só
// pro capítulo inteiro) em vez de cada toolbar ler e refazer JSON.parse do
// localStorage por conta própria -- como essa função roda 2x por versículo
// (coluna EN + PT), repetir a leitura ficava perceptivelmente mais lento
// conforme a lista de favoritos/anotações cresce com o uso. isFavorite()/
// getNote() continuam existindo, sem cache, para quem só precisa consultar
// avulso (fora do render de um capítulo inteiro).
function buildVerseToolbar(verse, book, chapter, verseKey, favorites, notes) {
  const toolbar = document.createElement("div");
  toolbar.className = "verse-toolbar";

  const badge = document.createElement("span");
  badge.className = "verse-number-badge";
  badge.textContent = verse.number;
  toolbar.appendChild(badge);

  const actions = document.createElement("div");
  actions.className = "verse-actions";

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "verse-action";
  shareBtn.setAttribute("aria-label", "Compartilhar versículo");
  shareBtn.title = "Compartilhar";
  shareBtn.innerHTML = ICON_SHARE;
  shareBtn.addEventListener("click", () => openSharePopup(verse, book, chapter));
  actions.appendChild(shareBtn);

  const listenBtn = document.createElement("button");
  listenBtn.type = "button";
  listenBtn.className = "verse-action";
  listenBtn.setAttribute("aria-label", "Ouvir versículo em inglês");
  listenBtn.title = "Ouvir em inglês";
  listenBtn.innerHTML = ICON_LISTEN;
  listenBtn.addEventListener("click", () => speakText(getEnglishText(verse)));
  actions.appendChild(listenBtn);

  const noteBtn = document.createElement("button");
  noteBtn.type = "button";
  noteBtn.className = "verse-action verse-action--note";
  noteBtn.setAttribute("aria-label", "Anotação do versículo");
  noteBtn.title = "Anotação";
  noteBtn.innerHTML = ICON_NOTE;
  if (notes[verseKey]) noteBtn.classList.add("has-note");
  noteBtn.addEventListener("click", () => openNotePopup(verseKey, verse, book, chapter, noteBtn));
  actions.appendChild(noteBtn);

  const favoriteBtn = document.createElement("button");
  favoriteBtn.type = "button";
  favoriteBtn.className = "verse-action verse-action--favorite";
  favoriteBtn.setAttribute("aria-label", "Favoritar versículo");
  favoriteBtn.title = "Favoritar";
  favoriteBtn.innerHTML = ICON_HEART;
  if (favorites[verseKey]) favoriteBtn.classList.add("is-active");
  favoriteBtn.addEventListener("click", () => toggleFavorite(verseKey, verse, book, chapter, favoriteBtn));
  actions.appendChild(favoriteBtn);

  toolbar.appendChild(actions);
  return toolbar;
}

// --- Navegar até um versículo salvo (a partir de Favoritos/Anotações) ---

async function goToVerse(bookSlug, chapter, verseKey) {
  const book = BOOKS.find((b) => b.slug === bookSlug);
  if (!book) return;

  setSelectedBook(bookSlug);
  setSelectedChapter(chapter);
  await loadChapter(book, chapter);
  setActiveView("reading");

  const verseEl = versesEnEl.querySelector(`[data-verse-key="${verseKey}"]`);
  if (verseEl) verseEl.scrollIntoView({ behavior: "smooth", block: "center" });
}

// --- Cache de capítulo para atualizar o texto de Favoritos/Anotações ---
//
// Favoritos e anotações guardam uma cópia do texto no momento em que são
// salvos (bookSlug/chapter/number continuam sendo a referência principal).
// Isso é necessário como fallback (ex.: sem conexão), mas significa que um
// registro salvo antes de uma migração de texto -- como a troca do
// português para a Bíblia Livre -- ficaria mostrando a cópia antiga para
// sempre. As funções abaixo buscam o texto ATUAL pela referência (com
// cache por capítulo, pra não repetir requisição à toa quando vários
// favoritos/anotações caem no mesmo capítulo) para atualizar a exibição.
const chapterDataCache = new Map();

function fetchChapterDataCached(bookSlug, chapter) {
  const key = `${bookSlug}-${chapter}`;
  if (!chapterDataCache.has(key)) {
    chapterDataCache.set(
      key,
      fetch(`data/${key}.json`)
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null)
    );
  }
  return chapterDataCache.get(key);
}

async function fetchCurrentVerseText(bookSlug, chapter, number) {
  const data = await fetchChapterDataCached(bookSlug, chapter);
  if (!data) return null;
  const verse = data.verses.find((v) => v.number === number);
  if (!verse) return null;
  return { en: getEnglishText(verse), pt: verse.pt };
}

// Atualiza o texto de um item já renderizado (favorito ou anotação) assim
// que o texto atual da referência terminar de carregar. O texto salvo
// continua servindo de estado inicial/fallback: se a referência não puder
// ser carregada (ex.: sem conexão) ou o item já não estiver mais na tela
// (lista re-renderizada, item removido), simplesmente não faz nada.
function refreshSavedVerseText(bookSlug, chapter, number, enEl, ptEl) {
  if (!bookSlug || !chapter || !number) return;
  fetchCurrentVerseText(bookSlug, chapter, number).then((current) => {
    if (!current) return;
    if (enEl && enEl.isConnected) enEl.textContent = current.en;
    if (ptEl && ptEl.isConnected) ptEl.textContent = current.pt || PT_UNAVAILABLE_MESSAGE;
  });
}

// --- Favoritos (localStorage) ---

const FAVORITES_STORAGE_KEY = "ingles-biblia.favorites";

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

function saveFavorites(favorites) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  } catch (err) {
    // Armazenamento indisponível: segue sem persistir.
  }
}

function isFavorite(verseKey) {
  return Boolean(loadFavorites()[verseKey]);
}

function toggleFavorite(verseKey, verse, book, chapter, button) {
  const favorites = loadFavorites();
  if (favorites[verseKey]) {
    delete favorites[verseKey];
    button.classList.remove("is-active");
  } else {
    favorites[verseKey] = {
      book: book.pt,
      bookSlug: book.slug,
      chapter,
      number: verse.number,
      en: getEnglishText(verse),
      pt: verse.pt,
      savedAt: Date.now(),
    };
    button.classList.add("is-active");
  }
  saveFavorites(favorites);
  renderFavoritesBadge();
  if (!favoritesViewEl.hidden) renderFavoritesList();
}

function removeFavorite(verseKey) {
  const favorites = loadFavorites();
  delete favorites[verseKey];
  saveFavorites(favorites);
  renderFavoritesBadge();
  renderFavoritesList();

  const button = document.querySelector(`.verse[data-verse-key="${verseKey}"] .verse-action--favorite`);
  if (button) button.classList.remove("is-active");
}

function renderFavoritesBadge() {
  const count = Object.keys(loadFavorites()).length;
  favoritesCountEl.textContent = String(count);
  favoritesCountEl.hidden = count === 0;
}

function renderFavoritesList() {
  const favorites = loadFavorites();
  const entries = Object.entries(favorites).sort((a, b) => b[1].savedAt - a[1].savedAt);

  favoritesListEl.innerHTML = "";
  favoritesEmptyEl.hidden = entries.length > 0;

  for (const [verseKey, entry] of entries) {
    const li = document.createElement("li");
    li.className = "favorite-item";

    const header = document.createElement("div");
    header.className = "favorite-header";

    const referenceBtn = document.createElement("button");
    referenceBtn.type = "button";
    referenceBtn.className = "favorite-reference";
    referenceBtn.textContent = `${entry.book} ${entry.chapter}:${entry.number}`;
    referenceBtn.addEventListener("click", () => goToVerse(entry.bookSlug, entry.chapter, verseKey));
    header.appendChild(referenceBtn);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "favorite-remove";
    removeBtn.setAttribute("aria-label", "Remover dos favoritos");
    removeBtn.title = "Remover dos favoritos";
    removeBtn.innerHTML = ICON_HEART;
    removeBtn.addEventListener("click", () => removeFavorite(verseKey));
    header.appendChild(removeBtn);

    li.appendChild(header);

    const enText = document.createElement("p");
    enText.className = "favorite-text-en";
    enText.textContent = entry.en;
    li.appendChild(enText);

    const ptText = document.createElement("p");
    ptText.className = "favorite-text-pt";
    ptText.textContent = entry.pt || PT_UNAVAILABLE_MESSAGE;
    li.appendChild(ptText);

    favoritesListEl.appendChild(li);

    refreshSavedVerseText(entry.bookSlug, entry.chapter, entry.number, enText, ptText);
  }
}

// --- Anotações por versículo (localStorage) ---

const NOTES_STORAGE_KEY = "ingles-biblia.notes";

function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

function saveNotes(notes) {
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    // Armazenamento indisponível: segue sem persistir.
  }
}

function getNote(verseKey) {
  const entry = loadNotes()[verseKey];
  return entry ? entry.text : "";
}

function setNote(verseKey, text, verse, book, chapter) {
  const notes = loadNotes();
  if (text) {
    notes[verseKey] = {
      book: book.pt,
      bookSlug: book.slug,
      chapter,
      number: verse.number,
      en: getEnglishText(verse),
      pt: verse.pt,
      text,
      savedAt: Date.now(),
    };
  } else {
    delete notes[verseKey];
  }
  saveNotes(notes);
  renderNotesBadge();
  if (!notesViewEl.hidden) renderNotesList();
}

function removeNote(verseKey) {
  const notes = loadNotes();
  delete notes[verseKey];
  saveNotes(notes);
  renderNotesBadge();
  renderNotesList();

  const button = document.querySelector(`.verse[data-verse-key="${verseKey}"] .verse-action--note`);
  if (button) button.classList.remove("has-note");
}

function renderNotesBadge() {
  const count = Object.keys(loadNotes()).length;
  notesCountEl.textContent = String(count);
  notesCountEl.hidden = count === 0;
}

function renderNotesList() {
  const notes = loadNotes();
  const entries = Object.entries(notes).sort((a, b) => b[1].savedAt - a[1].savedAt);

  notesListEl.innerHTML = "";
  notesEmptyEl.hidden = entries.length > 0;

  for (const [verseKey, entry] of entries) {
    const li = document.createElement("li");
    li.className = "favorite-item";

    const header = document.createElement("div");
    header.className = "favorite-header";

    const referenceBtn = document.createElement("button");
    referenceBtn.type = "button";
    referenceBtn.className = "favorite-reference";
    referenceBtn.textContent = `${entry.book} ${entry.chapter}:${entry.number}`;
    referenceBtn.addEventListener("click", () => goToVerse(entry.bookSlug, entry.chapter, verseKey));
    header.appendChild(referenceBtn);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "favorite-remove";
    removeBtn.setAttribute("aria-label", "Apagar anotação");
    removeBtn.title = "Apagar anotação";
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => removeNote(verseKey));
    header.appendChild(removeBtn);

    li.appendChild(header);

    const noteText = document.createElement("p");
    noteText.className = "favorite-text-en";
    noteText.textContent = entry.text;
    li.appendChild(noteText);

    const verseText = document.createElement("p");
    verseText.className = "favorite-text-pt";
    verseText.textContent = entry.en;
    li.appendChild(verseText);

    notesListEl.appendChild(li);

    // A lista de anotações só exibe o texto em inglês (não o português) --
    // atualiza esse texto com a versão em inglês atualmente selecionada,
    // sem alterar o que é exibido.
    refreshSavedVerseText(entry.bookSlug, entry.chapter, entry.number, verseText, null);
  }
}

let currentNoteVerseKey = null;
let currentNoteVerse = null;
let currentNoteBook = null;
let currentNoteChapter = null;
let currentNoteButton = null;

function openNotePopup(verseKey, verse, book, chapter, button) {
  closeActivePopup();
  currentNoteVerseKey = verseKey;
  currentNoteVerse = verse;
  currentNoteBook = book;
  currentNoteChapter = chapter;
  currentNoteButton = button;

  notePopupReferenceEl.textContent = `${book.pt} ${chapter}:${verse.number}`;
  notePopupTextareaEl.value = getNote(verseKey);
  notePopupDeleteEl.hidden = !getNote(verseKey);

  wordPopupBackdropEl.hidden = false;
  notePopupEl.hidden = false;
  notePopupTextareaEl.focus();
}

function closeNotePopup() {
  notePopupEl.hidden = true;
  if (wordPopupEl.hidden && sharePopupEl.hidden && authModalEl.hidden) wordPopupBackdropEl.hidden = true;
  currentNoteVerseKey = null;
  currentNoteVerse = null;
  currentNoteBook = null;
  currentNoteChapter = null;
  currentNoteButton = null;
}

function handleNoteSave() {
  if (!currentNoteVerseKey) return;
  const text = notePopupTextareaEl.value.trim();
  setNote(currentNoteVerseKey, text, currentNoteVerse, currentNoteBook, currentNoteChapter);
  if (currentNoteButton) currentNoteButton.classList.toggle("has-note", Boolean(text));
  closeNotePopup();
  showToast(text ? "Anotação salva." : "Anotação removida.");
}

function handleNoteDelete() {
  if (!currentNoteVerseKey) return;
  setNote(currentNoteVerseKey, "", currentNoteVerse, currentNoteBook, currentNoteChapter);
  if (currentNoteButton) currentNoteButton.classList.remove("has-note");
  closeNotePopup();
  showToast("Anotação removida.");
}

// --- Aviso rápido (toast) ---

let toastTimeoutId = null;

// action é opcional -- { label, onClick } -- usado só pelo aviso de "voz em
// inglês não instalada" (TTS no Android). Sem action, comportamento igual
// ao de sempre: só texto, some sozinho em 2.4s.
function showToast(message, action) {
  toastEl.textContent = message;
  toastEl.classList.toggle("toast--action", !!action);
  if (action) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-action-btn";
    btn.textContent = action.label;
    btn.addEventListener("click", () => {
      toastEl.hidden = true;
      clearTimeout(toastTimeoutId);
      action.onClick();
    });
    toastEl.appendChild(btn);
  }
  toastEl.hidden = false;
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toastEl.hidden = true;
  }, action ? 6000 : 2400);
}

// --- Compartilhar versículo (cartão de imagem personalizável) ---

const SHARE_BACKGROUNDS = [
  {
    id: "classic",
    label: "Clássico",
    css: "linear-gradient(160deg, #efe6d8, #c9ad7f)",
    stops: [
      [0, "#f5eee0"],
      [1, "#c9ad7f"],
    ],
    textColor: "#2b2822",
    subTextColor: "rgba(43, 40, 34, 0.72)",
  },
  {
    id: "sunset",
    label: "Pôr do sol",
    css: "linear-gradient(160deg, #ffb56b, #f4685c, #5b2a86)",
    stops: [
      [0, "#ffb56b"],
      [0.55, "#f2645a"],
      [1, "#5b2a86"],
    ],
    textColor: "#ffffff",
    subTextColor: "rgba(255, 255, 255, 0.85)",
  },
  {
    id: "ocean",
    label: "Oceano",
    css: "linear-gradient(160deg, #4d86b8, #132846)",
    stops: [
      [0, "#4d86b8"],
      [1, "#132846"],
    ],
    textColor: "#ffffff",
    subTextColor: "rgba(255, 255, 255, 0.85)",
  },
  {
    id: "forest",
    label: "Floresta",
    css: "linear-gradient(160deg, #6f9a72, #1f3a26)",
    stops: [
      [0, "#6f9a72"],
      [1, "#1f3a26"],
    ],
    textColor: "#ffffff",
    subTextColor: "rgba(255, 255, 255, 0.85)",
  },
  {
    id: "night",
    label: "Céu noturno",
    css: "linear-gradient(160deg, #2f3b63, #0a0d1a)",
    stops: [
      [0, "#2f3b63"],
      [1, "#0a0d1a"],
    ],
    textColor: "#ffffff",
    subTextColor: "rgba(255, 255, 255, 0.75)",
  },
  {
    id: "desert",
    label: "Deserto",
    css: "linear-gradient(160deg, #f0d38c, #b56a35)",
    stops: [
      [0, "#f0d38c"],
      [1, "#b56a35"],
    ],
    textColor: "#3a2410",
    subTextColor: "rgba(58, 36, 16, 0.75)",
  },
];

let currentShareVerse = null;
let currentShareBook = null;
let currentShareChapter = null;
let currentShareReference = "";
let currentShareBackgroundIndex = 0;
let currentShareFontSize = 44;
let currentShareBlob = null;

function renderShareBackgroundSwatches() {
  shareBackgroundsEl.innerHTML = "";
  SHARE_BACKGROUNDS.forEach((bg, index) => {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "share-swatch";
    swatch.style.background = bg.css;
    swatch.setAttribute("aria-label", bg.label);
    swatch.title = bg.label;
    swatch.classList.toggle("is-active", index === currentShareBackgroundIndex);
    swatch.addEventListener("click", () => {
      currentShareBackgroundIndex = index;
      for (const el of shareBackgroundsEl.children) el.classList.remove("is-active");
      swatch.classList.add("is-active");
      drawShareCard();
    });
    shareBackgroundsEl.appendChild(swatch);
  });
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (current && ctx.measureText(test).width > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function measureShareLayout(ctx, maxWidth, fontSize) {
  // Versículo sem tradução nesta edição da Bíblia Livre (verse.pt nulo):
  // compartilha só o inglês, sem desenhar o aviso de indisponibilidade
  // como se fosse o texto bíblico em português (ver PT_UNAVAILABLE_MESSAGE).
  const hasPt = Boolean(currentShareVerse.pt);
  const ptFontSize = Math.round(fontSize * 0.72);
  const refFontSize = Math.max(24, Math.round(fontSize * 0.5));

  ctx.font = `700 ${fontSize}px Georgia, 'Iowan Old Style', serif`;
  const enLines = wrapCanvasText(ctx, getEnglishText(currentShareVerse), maxWidth);

  let ptLines = [];
  if (hasPt) {
    ctx.font = `${ptFontSize}px Georgia, serif`;
    ptLines = wrapCanvasText(ctx, currentShareVerse.pt, maxWidth);
  }

  const enLineHeight = fontSize * 1.35;
  const ptLineHeight = ptFontSize * 1.4;
  const gapBetween = fontSize * 0.9;
  const refHeight = refFontSize * 1.8;

  const totalHeight =
    enLines.length * enLineHeight +
    gapBetween +
    (hasPt ? ptLines.length * ptLineHeight + gapBetween : 0) +
    refHeight;

  return { fontSize, ptFontSize, refFontSize, enLines, ptLines, enLineHeight, ptLineHeight, gapBetween, totalHeight, hasPt };
}

function drawShareCard() {
  if (!currentShareVerse) return;
  const ctx = shareCanvasEl.getContext("2d");
  const w = shareCanvasEl.width;
  const h = shareCanvasEl.height;
  const bg = SHARE_BACKGROUNDS[currentShareBackgroundIndex];
  const paddingX = 90;
  const maxWidth = w - paddingX * 2;
  const maxContentHeight = h - 260;

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  let layout = measureShareLayout(ctx, maxWidth, currentShareFontSize);
  let scale = 1;
  while (layout.totalHeight > maxContentHeight && currentShareFontSize * scale > 18) {
    scale *= 0.9;
    layout = measureShareLayout(ctx, maxWidth, currentShareFontSize * scale);
  }

  const gradient = ctx.createLinearGradient(0, 0, w * 0.25, h);
  bg.stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  let y = h / 2 - layout.totalHeight / 2 + layout.enLineHeight * 0.8;

  ctx.font = `700 ${layout.fontSize}px Georgia, 'Iowan Old Style', serif`;
  ctx.fillStyle = bg.textColor;
  for (const line of layout.enLines) {
    ctx.fillText(line, w / 2, y);
    y += layout.enLineHeight;
  }

  let lastLineHeight = layout.enLineHeight;

  if (layout.hasPt) {
    y += layout.gapBetween - layout.enLineHeight * 0.35;
    ctx.font = `${layout.ptFontSize}px Georgia, serif`;
    ctx.fillStyle = bg.subTextColor;
    for (const line of layout.ptLines) {
      ctx.fillText(line, w / 2, y);
      y += layout.ptLineHeight;
    }
    lastLineHeight = layout.ptLineHeight;
  }

  y += layout.gapBetween - lastLineHeight * 0.35;

  ctx.font = `700 ${layout.refFontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.fillStyle = bg.textColor;
  ctx.fillText(currentShareReference, w / 2, y);

  ctx.font = `500 ${Math.max(16, Math.round(currentShareFontSize * 0.28))}px -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.fillStyle = bg.subTextColor;
  ctx.fillText("Inglês com a Bíblia", w / 2, h - 50);

  currentShareBlob = null;
  shareCanvasEl.toBlob((blob) => {
    currentShareBlob = blob;
  }, "image/png");
}

function buildShareText() {
  const enLabel = EN_VERSIONS[currentEnVersion].label;
  // Sem tradução nesta edição da Bíblia Livre: compartilha só o inglês, sem
  // citar "BLIVRE" (não existe tradução portuguesa desse versículo aqui) e
  // sem colocar o aviso de indisponibilidade como se fosse o texto bíblico.
  if (!currentShareVerse.pt) {
    return `"${getEnglishText(currentShareVerse)}"\n— ${currentShareReference} (${enLabel})`;
  }
  return `"${getEnglishText(currentShareVerse)}"\n"${currentShareVerse.pt}"\n— ${currentShareReference} (${enLabel} / BLIVRE)`;
}

function openSharePopup(verse, book, chapter) {
  closeActivePopup();
  currentShareVerse = verse;
  currentShareBook = book;
  currentShareChapter = chapter;
  currentShareReference = `${book.pt} ${chapter}:${verse.number}`;
  currentShareBackgroundIndex = 0;
  currentShareFontSize = 44;
  shareFontSliderEl.value = String(currentShareFontSize);

  renderShareBackgroundSwatches();
  drawShareCard();

  wordPopupBackdropEl.hidden = false;
  sharePopupEl.hidden = false;
}

function closeSharePopup() {
  sharePopupEl.hidden = true;
  if (wordPopupEl.hidden && notePopupEl.hidden && authModalEl.hidden) wordPopupBackdropEl.hidden = true;
  currentShareVerse = null;
  currentShareBook = null;
  currentShareChapter = null;
  currentShareBlob = null;
}

function changeShareFontSize(delta) {
  const min = Number(shareFontSliderEl.min);
  const max = Number(shareFontSliderEl.max);
  currentShareFontSize = Math.max(min, Math.min(max, currentShareFontSize + delta));
  shareFontSliderEl.value = String(currentShareFontSize);
  drawShareCard();
}

function getShareFileName() {
  return `${currentShareReference.replace(/[:\s]+/g, "-")}.png`;
}

// Nome único por chamada, só para o arquivo temporário gravado no cache
// nativo (ver writeShareImageFile) -- usar sempre o mesmo nome (baseado só
// na referência do versículo) fazia a 2ª tentativa de compartilhar o MESMO
// versículo (ex.: testar WhatsApp e depois "Baixar" sem fechar o popup)
// tentar sobrescrever um arquivo cuja permissão de leitura ainda estava
// concedida ao app anterior (WhatsApp/Telegram) via FileProvider, que o
// Android às vezes recusa -- daí "Baixar" falhando bem depois de outro
// botão ter funcionado no mesmo versículo. Cada chamada grava um arquivo
// novo, nunca reaproveitado; o nome que o usuário vê ao salvar continua
// baseado na referência (getShareFileName()), só o caminho interno muda.
function getShareCacheFileName() {
  return `${currentShareReference.replace(/[:\s]+/g, "-")}-${Date.now()}.png`;
}

function downloadShareImageBlob(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = getShareFileName();
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildShareFile() {
  if (!currentShareBlob) return null;
  return new File([currentShareBlob], getShareFileName(), { type: "image/png" });
}

// --- Compartilhar/baixar dentro do app Android ---
//
// navigator.share()/<a download> com URL blob: são APIs puramente web, sem
// nenhum plugin nativo do Capacitor por trás -- dentro do WebView do
// Android isso é historicamente instável: o WebView pode não expor
// navigator.share (cai direto no aviso de "não suportado") e o download via
// blob: muitas vezes não dispara nada, sem erro nenhum (exatamente os dois
// sintomas relatados: menu nativo não abre, e "baixar" não salva nada,
// mesmo mostrando a mensagem de sucesso). A correção é gravar a imagem num
// arquivo de verdade (@capacitor/filesystem) e usar o plugin nativo de
// compartilhamento (@capacitor/share), que abre o share sheet real do
// Android com a imagem anexada -- essa combinação é o jeito oficialmente
// suportado de fazer isso num app Capacitor, ao contrário das APIs web
// usadas antes. A versão web (GitHub Pages) continua exatamente como era,
// já que lá essas APIs funcionam normalmente num navegador de verdade.
//
// "Baixar imagem" e "Compartilhar" são dois caminhos nativos DIFERENTES de
// propósito: Compartilhar sempre abre o menu do Android (o usuário escolhe
// pra onde enviar, incluindo WhatsApp/Telegram/etc. -- por isso os botões
// dedicados de WhatsApp/Telegram foram removidos, já que duplicavam
// exatamente esse mesmo caminho). Já Baixar usa o plugin nativo ImageSaver
// (com.davidfsantos.inglesbiblia.ImageSaverPlugin, registrado direto no
// MainActivity -- não precisa de pacote npm) pra salvar a imagem na galeria
// de verdade, sem abrir nenhum menu.
function isNativeShareAvailable() {
  return !!(
    window.Capacitor &&
    window.Capacitor.isNativePlatform &&
    window.Capacitor.isNativePlatform() &&
    window.Capacitor.Plugins &&
    window.Capacitor.Plugins.Filesystem &&
    window.Capacitor.Plugins.Share
  );
}

function isNativeImageSaveAvailable() {
  return !!(
    window.Capacitor &&
    window.Capacitor.isNativePlatform &&
    window.Capacitor.isNativePlatform() &&
    window.Capacitor.Plugins &&
    window.Capacitor.Plugins.ImageSaver
  );
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      resolve(result.split(",")[1] || "");
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

// Grava a imagem num arquivo temporário (Directory.Cache) e devolve o
// file:// pronto para usar com o plugin Share -- ele mesmo cuida do
// FileProvider por baixo, então não expomos um content:// cru aqui.
async function writeShareImageFile(blob) {
  const { Filesystem } = window.Capacitor.Plugins;
  const base64 = await blobToBase64(blob);
  const { uri } = await Filesystem.writeFile({
    path: getShareCacheFileName(),
    data: base64,
    directory: "CACHE",
  });
  return uri;
}

function getCurrentShareBlob() {
  if (currentShareBlob) return Promise.resolve(currentShareBlob);
  return new Promise((resolve) => shareCanvasEl.toBlob(resolve, "image/png"));
}

// IMPORTANTE: a Promise de Share.share() só resolve quando o usuário termina
// de interagir com o menu nativo (escolhe um app ou cancela) -- não quando o
// menu é apenas aberto. Por isso NÃO há retry automático aqui: uma versão
// anterior tentava de novo a qualquer falha (pensando em "bridge esquentando"
// na 1ª chamada), mas um cancelamento do usuário (voltar/fechar o menu) TAMBÉM
// rejeita a Promise -- o retry reabria o menu de compartilhar sozinho logo
// depois do usuário ter acabado de fechá-lo, parecendo trava dupla e somando
// bem mais tempo de espera (ver chamada em shareCardNatively, que trata
// "Share canceled" separado, sem aviso de erro nem nova tentativa).
async function shareNativeFile({ dialogTitle } = {}) {
  const blob = await getCurrentShareBlob();
  if (!blob) {
    showToast("Não foi possível gerar a imagem.");
    return;
  }

  const uri = await writeShareImageFile(blob);
  await window.Capacitor.Plugins.Share.share({
    title: currentShareReference,
    text: buildShareText(),
    files: [uri],
    dialogTitle: dialogTitle || "Compartilhar versículo",
  });
}

// Salva de verdade na galeria via ImageSaverPlugin (ver comentário acima de
// isNativeImageSaveAvailable) -- não abre share sheet nenhum, só grava e
// avisa com um toast, igual a qualquer "salvar imagem" de app de verdade.
// Sem retry automático -- ver comentário em shareNativeFile.
async function saveImageToGalleryNative(blob) {
  const { ImageSaver } = window.Capacitor.Plugins;
  const base64 = await blobToBase64(blob);
  await ImageSaver.saveImage({ data: base64, fileName: getShareFileName() });
}

async function downloadShareImage() {
  const blob = await getCurrentShareBlob();
  if (!blob) {
    showToast("Não foi possível gerar a imagem.");
    return;
  }

  if (isNativeImageSaveAvailable()) {
    try {
      await saveImageToGalleryNative(blob);
      showToast("Imagem salva na galeria.");
    } catch (err) {
      console.warn("[share] downloadShareImage falhou", { message: err && err.message });
      showToast("Não foi possível salvar a imagem agora. Tente de novo.");
    }
    return;
  }

  downloadShareImageBlob(blob);
}

async function shareCardNatively() {
  if (isNativeShareAvailable()) {
    try {
      await shareNativeFile();
    } catch (err) {
      if (err && err.message === "Share canceled") return; // usuário fechou o menu: nenhuma ação necessária
      console.warn("[share] shareCardNatively falhou", { message: err && err.message });
      showToast("Não foi possível compartilhar agora. Tente de novo.");
    }
    return;
  }

  // Usa o blob já pré-gerado (em vez de esperar um novo toBlob) para não perder
  // o gesto do usuário, exigido pelo Web Share API em navegadores mais estritos.
  const file = buildShareFile();

  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({ files: [file], title: currentShareReference, text: buildShareText() }).catch(() => {
      // Usuário cancelou o compartilhamento: nenhuma ação necessária.
    });
    return;
  }

  if (navigator.share) {
    navigator.share({ title: currentShareReference, text: buildShareText() }).catch(() => {
      // Usuário cancelou o compartilhamento: nenhuma ação necessária.
    });
    return;
  }

  downloadShareImage();
  showToast("Compartilhamento direto não é suportado aqui; a imagem foi baixada.");
}

async function loadChapter(book, chapter) {
  try {
    const response = await fetch(`data/${book.slug}-${chapter}.json`);
    if (!response.ok) throw new Error("not found");
    const data = await response.json();
    readingView.hidden = false;
    emptyStateEl.hidden = true;
    closeActivePopup();
    renderChapter(book, chapter, data);
    saveLastRead(book.slug, chapter);
    markChapterRead(book.slug, chapter);
  } catch (err) {
    readingView.hidden = true;
    emptyStateEl.hidden = false;
    closeActivePopup();
  }
}

// --- Pronúncia (áudio de palavra e de versículo) ---
//
// Abstração única (speakText/stopSpeech/checkSpeechSupport): quem chama não
// precisa saber se o áudio sai pelo TTS nativo do Android ou pelo Web
// Speech do navegador -- essas três funções decidem isso sozinhas.
//
// CAMADA 1 -- Android nativo (@capacitor-community/text-to-speech): usa o
// motor TextToSpeech do próprio sistema operacional Android (o mesmo motor
// que qualquer outro app usa), disponível desde o Android 1.6 -- bem abaixo
// do minSdk 24 deste app -- e funciona OFFLINE sempre que o aparelho já tem
// a voz baixada. Só ativa dentro do Capacitor no Android (a versão web
// nunca carrega esse plugin, então cai direto na camada 2).
//
// CAMADA 2 -- Web Speech (window.speechSynthesis): usada na versão web
// (GitHub Pages) e como reserva caso o plugin nativo não esteja disponível
// por algum motivo dentro do próprio app Android. No Chrome/WebView do
// Android, speechSynthesis.getVoices() costuma retornar uma lista vazia
// logo depois da página carregar -- as vozes carregam de forma assíncrona,
// e falar antes delas chegarem simplesmente não produz som nenhum (sem
// erro, sem aviso). Por isso: (1) disparamos getVoices() cedo, assim que o
// app carrega, só para começar o carregamento antes do primeiro toque; (2)
// se ainda estiver vazio na hora de falar, esperamos o evento
// "voiceschanged" (ou um voto de confiança de 300ms, caso o evento nunca
// dispare em algum WebView) antes de tentar de novo; (3) quando existem
// vozes, escolhemos explicitamente uma em inglês (en-US, senão qualquer
// "en-*") em vez de confiar só em utterance.lang.
//
// CAMADA 3 -- fallback online: avaliada, não implementada nesta tarefa (ver
// relatório -- exigiria decidir sobre custo/privacidade/backend antes).
if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}

function isNativeTtsAvailable() {
  return !!(
    window.Capacitor &&
    window.Capacitor.isNativePlatform &&
    window.Capacitor.isNativePlatform() &&
    window.Capacitor.Plugins &&
    window.Capacitor.Plugins.TextToSpeech
  );
}

// Qual idioma inglês o aparelho suporta (en-US, senão en-GB, senão "" se
// nenhum) -- guardado em cache pra não perguntar ao sistema a cada toque.
// invalidateNativeEnglishLangCache() força perguntar de novo (chamada depois
// que o usuário volta da tela de instalação de voz).
let nativeEnglishLangCache = null;

function invalidateNativeEnglishLangCache() {
  nativeEnglishLangCache = null;
}

async function resolveNativeEnglishLang() {
  if (nativeEnglishLangCache !== null) return nativeEnglishLangCache;
  const TTS = window.Capacitor.Plugins.TextToSpeech;
  try {
    for (const candidate of ["en-US", "en-GB"]) {
      const { supported } = await TTS.isLanguageSupported({ lang: candidate });
      if (supported) {
        nativeEnglishLangCache = candidate;
        return candidate;
      }
    }
  } catch (err) {
    // Se a checagem falhar, segue como "nenhum idioma confirmado" em vez de
    // travar -- o pior caso é mostrar o aviso de instalar voz sem precisar.
  }
  nativeEnglishLangCache = "";
  return "";
}

function showEnglishVoiceMissingPrompt() {
  showToast("Este aparelho não tem voz em inglês instalada.", {
    label: "Instalar voz em inglês",
    onClick: async () => {
      try {
        await window.Capacitor.Plugins.TextToSpeech.openInstall();
      } catch (err) {
        // Alguns aparelhos/fabricantes não oferecem esse fluxo -- não há
        // nada mais a fazer por aqui além de deixar o toque sem efeito.
      }
      invalidateNativeEnglishLangCache();
    },
  });
}

async function speakNative(text, rate) {
  const TTS = window.Capacitor.Plugins.TextToSpeech;
  const lang = await resolveNativeEnglishLang();
  if (!lang) {
    showEnglishVoiceMissingPrompt();
    return;
  }
  try {
    await TTS.stop();
  } catch (err) {
    // stop() antes de falar é só por segurança -- ignora se não tinha nada
    // tocando ainda.
  }
  try {
    // queueStrategy 0 = Flush: qualquer fala em andamento é interrompida
    // pela nova, sem precisar chamar stop() manualmente (evita sobreposição
    // mesmo em toques rápidos em sequência).
    await TTS.speak({ text, lang, rate: rate || 0.9, queueStrategy: 0 });
  } catch (err) {
    showToast("Não foi possível reproduzir o áudio agora.");
  }
}

function pickEnglishVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === "en-US") ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
    null
  );
}

function speakTextWeb(text, rate) {
  if (!("speechSynthesis" in window)) return;

  const doSpeak = () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate || 0.9;
    const voice = pickEnglishVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    doSpeak();
    return;
  }
  // Vozes ainda não carregaram: tenta de novo assim que carregarem, com um
  // prazo máximo de 300ms para não travar o toque do usuário indefinidamente
  // caso "voiceschanged" nunca dispare nesse WebView.
  let spoken = false;
  const onVoicesChanged = () => {
    if (spoken) return;
    spoken = true;
    window.speechSynthesis.removeEventListener("voiceschanged", onVoicesChanged);
    doSpeak();
  };
  window.speechSynthesis.addEventListener("voiceschanged", onVoicesChanged);
  setTimeout(onVoicesChanged, 300);
}

// Ponto de entrada único usado em todo o app (word tap, botão de ouvir
// versículo, "Entender trecho", Lições etc.) -- decide sozinho qual camada
// usar. Nunca lança exceção pra quem chama, mesmo se o TTS falhar.
function speakText(text, rate) {
  if (isNativeTtsAvailable()) {
    speakNative(text, rate);
    return;
  }
  speakTextWeb(text, rate);
}

function stopSpeech() {
  if (isNativeTtsAvailable()) {
    window.Capacitor.Plugins.TextToSpeech.stop().catch(() => {});
    return;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

// Detecta disponibilidade sem falar nada -- usada só internamente por
// enquanto (ex.: poderia alimentar um indicador futuro), mas faz parte da
// mesma abstração única por completude e pra não espalhar essa lógica de
// detecção em outro lugar do app no futuro.
async function checkSpeechSupport() {
  if (isNativeTtsAvailable()) {
    const lang = await resolveNativeEnglishLang();
    return { available: true, native: true, englishSupported: !!lang, lang: lang || null };
  }
  const webAvailable = "speechSynthesis" in window;
  return { available: webAvailable, native: false, englishSupported: webAvailable, lang: webAvailable ? "en-US" : null };
}

function speakWord(word) {
  speakText(word, 0.85);
}

// --- Notificações locais (lembrete diário de leitura / de sequência) ---
//
// Só usa @capacitor/local-notifications (dentro do Capacitor no Android);
// não existe nenhum equivalente na versão web -- os toggles ficam
// visíveis, mas ativá-los mostra um aviso explicando que só funcionam no
// app instalado. Sem push remoto, sem servidor, sem Firebase.
//
// As duas notificações usam o MESMO horário (escolhido pelo usuário, ou
// 19h por padrão) para manter a interface simples -- um único seletor de
// horário em vez de dois. isExactNotification: false evita que o Android
// abra a tela do sistema "Alarmes e lembretes" ao agendar (só necessária
// pra alarmes no segundo exato, o que um lembrete de leitura não precisa)
// e evita depender da permissão especial SCHEDULE_EXACT_ALARM;
// allowWhileIdle mantém o lembrete confiável mesmo com o aparelho em
// repouso (Doze).
const NOTIFICATIONS_STORAGE_KEY = "ingles-biblia.notifications";
const NOTIF_DAILY_READING_ID = 1001;
const NOTIF_STREAK_ID = 1002;
const NOTIF_CHANNEL_ID = "lembretes-leitura";
const NOTIF_DEFAULT_HOUR = 19;
const NOTIF_DEFAULT_MINUTE = 0;

function loadNotificationPrefs() {
  try {
    const parsed = JSON.parse(localStorage.getItem(NOTIFICATIONS_STORAGE_KEY) || "null");
    return {
      dailyReading: !!(parsed && parsed.dailyReading),
      streakReminder: !!(parsed && parsed.streakReminder),
      hour: parsed && Number.isInteger(parsed.hour) ? parsed.hour : NOTIF_DEFAULT_HOUR,
      minute: parsed && Number.isInteger(parsed.minute) ? parsed.minute : NOTIF_DEFAULT_MINUTE,
    };
  } catch (err) {
    return { dailyReading: false, streakReminder: false, hour: NOTIF_DEFAULT_HOUR, minute: NOTIF_DEFAULT_MINUTE };
  }
}

function saveNotificationPrefs(prefs) {
  try {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(prefs));
  } catch (err) {
    // localStorage indisponível -- a preferência só não persiste.
  }
}

function isNativeNotificationsAvailable() {
  return !!(
    window.Capacitor &&
    window.Capacitor.isNativePlatform &&
    window.Capacitor.isNativePlatform() &&
    window.Capacitor.Plugins &&
    window.Capacitor.Plugins.LocalNotifications
  );
}

let notifChannelEnsured = false;

async function ensureNotificationChannel() {
  if (notifChannelEnsured) return;
  try {
    await window.Capacitor.Plugins.LocalNotifications.createChannel({
      id: NOTIF_CHANNEL_ID,
      name: "Lembretes de leitura",
      description: "Lembretes diários para ler a Bíblia e manter sua sequência de estudos.",
      importance: 3,
    });
    notifChannelEnsured = true;
  } catch (err) {
    // Se falhar, schedule() ainda tenta usar o canal padrão do sistema --
    // não trava o fluxo.
  }
}

function buildNotificationSchedule(prefs) {
  return { on: { hour: prefs.hour, minute: prefs.minute }, allowWhileIdle: true };
}

// Aplica os toggles atuais ao sistema operacional: agenda o que está ativo,
// cancela o que foi desativado. Nunca lança exceção -- devolve { ok, reason }.
async function applyNotificationPrefs(prefs) {
  if (!isNativeNotificationsAvailable()) return { ok: false, reason: "unsupported" };
  const LN = window.Capacitor.Plugins.LocalNotifications;
  await ensureNotificationChannel();

  try {
    if (prefs.dailyReading) {
      await LN.schedule({
        notifications: [
          {
            id: NOTIF_DAILY_READING_ID,
            title: "Hora de ler a Bíblia 📖",
            body: "Continue seu progresso de hoje em Inglês com a Bíblia.",
            channelId: NOTIF_CHANNEL_ID,
            schedule: buildNotificationSchedule(prefs),
            isExactNotification: false,
          },
        ],
      });
    } else {
      await LN.cancel({ notifications: [{ id: NOTIF_DAILY_READING_ID }] });
    }

    if (prefs.streakReminder) {
      await LN.schedule({
        notifications: [
          {
            id: NOTIF_STREAK_ID,
            title: "Não perca sua sequência! 🔥",
            body: "Volte e mantenha sua sequência de estudos em dia.",
            channelId: NOTIF_CHANNEL_ID,
            schedule: buildNotificationSchedule(prefs),
            isExactNotification: false,
          },
        ],
      });
    } else {
      await LN.cancel({ notifications: [{ id: NOTIF_STREAK_ID }] });
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: "error" };
  }
}

// --- Conta (login com Google e com e-mail/senha via Firebase Auth) ---
//
// Só existe dentro do Capacitor no Android, através do
// @capacitor-firebase/authentication -- na versão web (GitHub Pages) os
// botões continuam mostrando o aviso "só funciona no app Android
// instalado", igual às notificações. A sessão é gerenciada inteiramente
// pelo SDK nativo do Firebase (persiste sozinha entre aberturas do app,
// sem nenhum código extra aqui); não sincronizamos nada na nuvem nesta
// etapa -- favoritos, anotações, vocabulário, progresso e streak continuam
// 100% locais, exatamente como antes.
let currentAuthUser = null;

// Log leve de falhas de autenticação -- útil para diagnosticar problemas
// em produção via `adb logcat` (tag Capacitor/Console). Nunca loga
// senha, token, credencial ou ID token, só error.code e error.message.
// Usa console.warn (não console.error) para não ser confundido com uma
// falha real de página pelos testes automatizados.
function logAuthFailure(step, error) {
  console.warn(`[auth] ${step} falhou`, {
    code: (error && error.code) || null,
    message: (error && error.message) || null,
  });
}

function isNativeAuthAvailable() {
  const capacitor = window.Capacitor;
  const isNative = !!(capacitor && capacitor.isNativePlatform && capacitor.isNativePlatform());
  const hasPlugin = !!(capacitor && capacitor.Plugins && capacitor.Plugins.FirebaseAuthentication);
  // Caso anômalo digno de log: plataforma nativa detectada mas o plugin
  // não está registrado (ex.: falha na instalação do app). No navegador
  // isso é sempre assim, então não logamos ali.
  if (isNative && !hasPlugin) {
    console.warn("[auth] plataforma nativa detectada mas FirebaseAuthentication não registrado");
  }
  return isNative && hasPlugin;
}

// O plugin normaliza erros nativos do Android para os mesmos códigos
// "auth/..." do SDK web do Firebase (ex.: auth/wrong-password,
// auth/email-already-in-use) -- ver FirebaseAuthenticationHelper.
// createErrorCode() no código-fonte do plugin. Cobrimos por código
// primeiro, com um fallback por texto pra qualquer coisa que escape disso
// (ex.: erro de rede), pra nunca mostrar uma mensagem técnica crua.
const AUTH_ERROR_MESSAGES = {
  "auth/email-already-in-use": "Este e-mail já está cadastrado. Tente entrar em vez de criar uma conta nova.",
  "auth/invalid-email": "Esse e-mail não parece válido. Confira e tente de novo.",
  "auth/weak-password": "Escolha uma senha mais forte (pelo menos 6 caracteres).",
  "auth/wrong-password": "Senha incorreta.",
  "auth/invalid-credential": "E-mail ou senha incorretos.",
  "auth/user-not-found": "Não encontramos uma conta com esse e-mail.",
  "auth/user-disabled": "Esta conta foi desativada.",
  "auth/too-many-requests": "Muitas tentativas seguidas. Espere um pouco e tente de novo.",
  "auth/network-request-failed": "Sem conexão com a internet. Verifique sua rede e tente de novo.",
  "auth/account-exists-with-different-credential": "Já existe uma conta com este e-mail usando outro método de acesso.",
  "auth/requires-recent-login": "Por segurança, entre novamente antes de excluir sua conta.",
};

function isUserCancelledError(error) {
  const text = `${(error && error.code) || ""} ${(error && error.message) || ""}`.toLowerCase();
  if (text.includes("cancel")) return true;
  // GoogleSignInStatusCodes.SIGN_IN_CANCELLED = 12501
  // (com.google.android.gms.auth.api.signin.GoogleSignInStatusCodes) --
  // código oficial do Google Play Services para "usuário cancelou a
  // escolha de conta/consentimento OAuth" no fluxo legado
  // (GoogleSignInClient). ApiException.getMessage() para esse código
  // normalmente só traz o número cru (ex.: "12501: "), sem a palavra
  // "cancel".
  if (/\b12501\b/.test(text)) return true;
  return false;
}

function mapAuthError(error) {
  const code = error && error.code;
  if (code && AUTH_ERROR_MESSAGES[code]) return AUTH_ERROR_MESSAGES[code];
  const text = `${(error && error.message) || ""}`.toLowerCase();
  if (text.includes("network")) return AUTH_ERROR_MESSAGES["auth/network-request-failed"];
  return "Não foi possível concluir agora. Tente de novo em instantes.";
}

// Método de login exibido no perfil -- só informativo (nunca mostramos
// senha/token/credencial). O objeto User do plugin traz o provider real em
// providerData[0].providerId ("google.com", "password"); user.providerId no
// nível raiz é sempre a constante "firebase", não serve pra isso. Também
// aceita o formato já achatado do cache local (ver cacheAccountDisplay),
// que já guarda só o providerId resolvido.
const PROVIDER_LABELS = {
  "google.com": "Conectado com Google",
  "password": "Conectado com e-mail e senha",
};

function getUserProviderId(user) {
  if (!user) return null;
  if (user.providerData && user.providerData[0] && user.providerData[0].providerId) {
    return user.providerData[0].providerId;
  }
  return user.providerId || null;
}

// Cache local só de exibição (nome, e-mail, foto, método de login -- tudo
// que já aparece na tela mesmo) pra pintar o card de conta otimisticamente
// assim que o app abre, sem esperar a resposta assíncrona de
// getCurrentUser(). NÃO é usado pra decidir se a sessão é válida -- isso
// continua 100% por conta do Firebase; getCurrentUser() sempre roda em
// seguida e corrige a tela se o cache estiver desatualizado (ex.: sessão
// encerrada em outro momento). Sem isso, cada abertura do app mostraria um
// flash rápido da tela "deslogado" antes de trocar pra "logado".
const ACCOUNT_DISPLAY_CACHE_KEY = "ib-account-display-cache";

function cacheAccountDisplay(user) {
  try {
    if (!user) {
      localStorage.removeItem(ACCOUNT_DISPLAY_CACHE_KEY);
      return;
    }
    localStorage.setItem(
      ACCOUNT_DISPLAY_CACHE_KEY,
      JSON.stringify({
        displayName: user.displayName || null,
        email: user.email || null,
        photoUrl: user.photoUrl || null,
        providerId: getUserProviderId(user),
      })
    );
  } catch (err) {
    // localStorage indisponível (ex.: modo privado) -- só perde a
    // renderização otimista da próxima abertura, nada quebra.
  }
}

function readAccountDisplayCache() {
  try {
    const raw = localStorage.getItem(ACCOUNT_DISPLAY_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function updateAccountUI(user) {
  currentAuthUser = user || null;
  accountSignedOutEl.hidden = !!currentAuthUser;
  accountSignedInEl.hidden = !currentAuthUser;
  cacheAccountDisplay(currentAuthUser);
  if (!currentAuthUser) {
    closeNameEdit(); // evita reabrir a edição de nome já aberta de uma sessão anterior
    return;
  }

  accountNameEl.textContent = currentAuthUser.displayName || currentAuthUser.email || "Sua conta";
  accountEmailEl.textContent = currentAuthUser.email || "";
  accountProviderEl.textContent = PROVIDER_LABELS[getUserProviderId(currentAuthUser)] || "";
  if (currentAuthUser.photoUrl) {
    accountPhotoEl.src = currentAuthUser.photoUrl;
    accountPhotoEl.hidden = false;
    accountAvatarFallbackEl.hidden = true;
  } else {
    accountPhotoEl.hidden = true;
    accountAvatarFallbackEl.hidden = false;
  }
}

async function initAuthUI() {
  if (!isNativeAuthAvailable()) return;
  const FA = window.Capacitor.Plugins.FirebaseAuthentication;
  const cached = readAccountDisplayCache();
  if (cached) updateAccountUI(cached); // pintura otimista -- corrigida abaixo
  FA.addListener("authStateChange", (change) => updateAccountUI(change.user));
  try {
    const { user } = await FA.getCurrentUser();
    updateAccountUI(user);
  } catch (err) {
    // getCurrentUser rejeitou (sem usuário) -- garante que não fica preso
    // no estado otimista do cache se ele estava desatualizado.
    updateAccountUI(null);
  }
}

let authModalMode = "signup";

function openAuthModal(mode) {
  if (!isNativeAuthAvailable()) {
    showToast("Login só funciona no app Android instalado, não no navegador.");
    return;
  }
  authModalMode = mode;
  authModalErrorEl.hidden = true;
  authPasswordInputEl.value = "";
  if (mode === "login") {
    authModalTitleEl.textContent = "Entrar";
    authModalSubmitEl.textContent = "Entrar";
    authModalSwitchTextEl.textContent = "Ainda não tem conta?";
    authModalSwitchBtnEl.textContent = "Criar conta";
    authPasswordInputEl.autocomplete = "current-password";
  } else {
    authModalTitleEl.textContent = "Criar conta";
    authModalSubmitEl.textContent = "Criar conta";
    authModalSwitchTextEl.textContent = "Já tem conta?";
    authModalSwitchBtnEl.textContent = "Entrar";
    authPasswordInputEl.autocomplete = "new-password";
  }
  authModalEl.hidden = false;
  wordPopupBackdropEl.hidden = false;
  authEmailInputEl.focus();
}

function closeAuthModal() {
  authModalEl.hidden = true;
  if (wordPopupEl.hidden && notePopupEl.hidden && sharePopupEl.hidden) wordPopupBackdropEl.hidden = true;
}

async function handleAuthModalSubmit() {
  const email = authEmailInputEl.value.trim();
  const password = authPasswordInputEl.value;
  authModalErrorEl.hidden = true;

  if (!email || !password) {
    authModalErrorEl.textContent = "Preencha e-mail e senha.";
    authModalErrorEl.hidden = false;
    return;
  }
  if (!isNativeAuthAvailable()) {
    showToast("Login só funciona no app Android instalado, não no navegador.");
    return;
  }

  const FA = window.Capacitor.Plugins.FirebaseAuthentication;
  const step = authModalMode === "signup" ? "createUserWithEmailAndPassword" : "signInWithEmailAndPassword";
  authModalSubmitEl.disabled = true;
  try {
    if (authModalMode === "signup") {
      await FA.createUserWithEmailAndPassword({ email, password });
    } else {
      await FA.signInWithEmailAndPassword({ email, password });
    }
    closeAuthModal();
    showToast(authModalMode === "signup" ? "Conta criada! Bem-vindo(a)." : "Login feito com sucesso.");
  } catch (err) {
    logAuthFailure(step, err);
    authModalErrorEl.textContent = mapAuthError(err);
    authModalErrorEl.hidden = false;
  } finally {
    authModalSubmitEl.disabled = false;
  }
}

async function handleForgotPassword() {
  const email = authEmailInputEl.value.trim();
  if (!email) {
    authModalErrorEl.textContent = "Digite seu e-mail acima primeiro, depois toque em \"Esqueci minha senha\".";
    authModalErrorEl.hidden = false;
    return;
  }
  if (!isNativeAuthAvailable()) {
    showToast("Login só funciona no app Android instalado, não no navegador.");
    return;
  }
  try {
    await window.Capacitor.Plugins.FirebaseAuthentication.sendPasswordResetEmail({ email });
    authModalErrorEl.hidden = true;
    showToast("E-mail de recuperação enviado. Confira sua caixa de entrada.");
  } catch (err) {
    logAuthFailure("sendPasswordResetEmail", err);
    authModalErrorEl.textContent = mapAuthError(err);
    authModalErrorEl.hidden = false;
  }
}

// Fluxo único: Credential Manager (useCredentialManager: true), o padrão
// e comportamento recomendado do plugin -- SignInWithGoogleOptions.
// useCredentialManager, @default true desde a v7.2.0.
async function handleGoogleSignIn() {
  if (!isNativeAuthAvailable()) {
    showToast("Login só funciona no app Android instalado, não no navegador.");
    return;
  }
  const FA = window.Capacitor.Plugins.FirebaseAuthentication;
  try {
    await FA.signInWithGoogle({ useCredentialManager: true });
    showToast("Login feito com sucesso.");
  } catch (err) {
    if (isUserCancelledError(err)) return;
    logAuthFailure("signInWithGoogle", err);
    showToast(`Falha no login com Google: ${mapAuthError(err)}`);
  }
}

async function handleSignOut() {
  if (!isNativeAuthAvailable()) return;
  try {
    await window.Capacitor.Plugins.FirebaseAuthentication.signOut();
    showToast("Você saiu da conta.");
  } catch (err) {
    logAuthFailure("signOut", err);
    showToast("Não foi possível sair agora. Tente de novo.");
  }
}

// Edição simples de nome (única edição de perfil desta etapa -- sem foto,
// sem infraestrutura de upload/Storage). updateProfile() só troca o
// displayName no Firebase; ele não dispara authStateChange sozinho, por
// isso atualizamos currentAuthUser e a tela manualmente no sucesso.
function openNameEdit() {
  if (!currentAuthUser) return;
  accountNameInputEl.value = currentAuthUser.displayName || "";
  accountNameEditEl.hidden = false;
  accountNameInputEl.focus();
  accountNameInputEl.select();
}

function closeNameEdit() {
  accountNameEditEl.hidden = true;
}

async function handleSaveName() {
  const newName = accountNameInputEl.value.trim();
  if (!newName) {
    showToast("Digite um nome.");
    return;
  }
  if (!isNativeAuthAvailable() || accountNameSaveBtnEl.disabled) return;
  accountNameSaveBtnEl.disabled = true;
  try {
    await window.Capacitor.Plugins.FirebaseAuthentication.updateProfile({ displayName: newName });
    if (currentAuthUser) currentAuthUser.displayName = newName;
    updateAccountUI(currentAuthUser);
    closeNameEdit();
    showToast("Nome atualizado.");
  } catch (err) {
    logAuthFailure("updateProfile", err);
    showToast(`Não foi possível atualizar o nome: ${mapAuthError(err)}`);
  } finally {
    accountNameSaveBtnEl.disabled = false;
  }
}

// --- Excluir conta ---
//
// Fluxo: popup de confirmação (com checkbox "Confirmo que desejo excluir
// permanentemente minha conta", que precisa estar marcado pro botão
// habilitar -- evita exclusão com um toque acidental) -> deleteUser() ->
// se o Firebase exigir login recente, popup de reautenticação (senha de
// novo pra e-mail/senha, ou repetir o login com Google) -> deleteUser() de
// novo.
//
// IMPORTANTE (achado auditando o código nativo da versão instalada do
// plugin, @capacitor-firebase/authentication 8.5.2): no Android,
// FirebaseAuthentication.deleteUser() (classe .java do plugin) chama
// user.delete().addOnCompleteListener(task -> callback.run()) SEM checar
// task.isSuccessful() -- ao contrário de outros métodos do mesmo arquivo,
// que checam certinho. Isso significa que a Promise do JS SEMPRE resolve
// como sucesso, mesmo quando a exclusão falhou de verdade no Firebase (ex.:
// requires-recent-login). Por isso, depois de deleteUser() resolver,
// confirmamos aqui mesmo se o usuário realmente sumiu via getCurrentUser()
// antes de declarar sucesso pro usuário -- nunca confiamos cegamente no
// resolve() desse método específico.
function openDeleteAccountModal() {
  if (!currentAuthUser) return;
  reauthModalEl.hidden = true; // só um popup visível por vez (mesmo z-index/posição)
  deleteAccountErrorEl.hidden = true;
  deleteAccountConfirmCheckboxEl.checked = false;
  deleteAccountConfirmBtnEl.disabled = true;
  deleteAccountModalEl.hidden = false;
  wordPopupBackdropEl.hidden = false;
}

function closeDeleteAccountModal() {
  deleteAccountModalEl.hidden = true;
  closeReauthModal(); // também esconde o backdrop se nada mais estiver aberto
}

function openReauthModal() {
  deleteAccountModalEl.hidden = true; // só um popup visível por vez (mesmo z-index/posição)
  const providerId = getUserProviderId(currentAuthUser);
  reauthModalErrorEl.hidden = true;
  reauthPasswordInputEl.value = "";
  if (providerId === "password") {
    reauthModalTextEl.textContent = "Por segurança, confirme sua senha antes de excluir sua conta.";
    reauthPasswordFieldEl.hidden = false;
    reauthModalSubmitEl.textContent = "Confirmar e excluir";
  } else {
    reauthModalTextEl.textContent = "Por segurança, entre novamente com Google antes de excluir sua conta.";
    reauthPasswordFieldEl.hidden = true;
    reauthModalSubmitEl.textContent = "Continuar com Google";
  }
  reauthModalEl.hidden = false;
  wordPopupBackdropEl.hidden = false;
}

function closeReauthModal() {
  reauthModalEl.hidden = true;
  if (
    wordPopupEl.hidden &&
    notePopupEl.hidden &&
    sharePopupEl.hidden &&
    authModalEl.hidden &&
    deleteAccountModalEl.hidden
  ) {
    wordPopupBackdropEl.hidden = true;
  }
}

function finishAccountDeletion() {
  closeDeleteAccountModal();
  updateAccountUI(null);
  showToast("Sua conta foi excluída.");
}

function showDeleteAccountError(message) {
  // closeReauthModal() pode já ter escondido o backdrop (se chamado logo
  // antes, na volta de uma reautenticação) -- garante visível de novo, já
  // que estamos reabrindo o popup principal de exclusão.
  reauthModalEl.hidden = true;
  deleteAccountModalEl.hidden = false;
  wordPopupBackdropEl.hidden = false;
  deleteAccountErrorEl.textContent = message;
  deleteAccountErrorEl.hidden = false;
}

// Tenta excluir a conta; se precisar de login recente, abre o popup de
// reautenticação em vez de mostrar erro. Chamada tanto pelo botão de
// confirmação quanto de novo, automaticamente, depois de uma
// reautenticação bem-sucedida.
async function attemptAccountDeletion() {
  const FA = window.Capacitor.Plugins.FirebaseAuthentication;
  try {
    await FA.deleteUser();
  } catch (err) {
    logAuthFailure("deleteUser", err);
    if (err && err.code === "auth/requires-recent-login") {
      openReauthModal();
    } else {
      showDeleteAccountError(mapAuthError(err));
    }
    return;
  }

  // Ver comentário grande acima: deleteUser() pode "resolver com sucesso"
  // mesmo sem ter excluído nada de verdade, nessa versão do plugin no
  // Android. Confirmamos aqui -- getCurrentUser() resolve normalmente com
  // user:null quando não há sessão (FirebaseAuthenticationPlugin.java,
  // getCurrentUser(), nunca rejeita só por falta de usuário), então o
  // sinal de "excluiu de verdade" é user ser null, não uma rejeição.
  let stillSignedIn = false;
  try {
    const { user } = await FA.getCurrentUser();
    stillSignedIn = !!user;
  } catch (err) {
    // Não deveria acontecer (ver acima), mas por segurança: se não dá pra
    // confirmar o resultado real, não arriscamos declarar sucesso.
    logAuthFailure("getCurrentUser (verificação pós-exclusão)", err);
    stillSignedIn = true;
  }

  if (stillSignedIn) {
    openReauthModal();
    return;
  }

  finishAccountDeletion();
}

async function handleDeleteAccountConfirm() {
  if (!currentAuthUser || !deleteAccountConfirmCheckboxEl.checked || deleteAccountConfirmBtnEl.disabled) return;
  deleteAccountErrorEl.hidden = true;
  deleteAccountConfirmBtnEl.disabled = true;
  try {
    await attemptAccountDeletion();
  } finally {
    deleteAccountConfirmBtnEl.disabled = !deleteAccountConfirmCheckboxEl.checked;
  }
}

async function handleReauthSubmit() {
  if (!currentAuthUser || reauthModalSubmitEl.disabled) return;
  const providerId = getUserProviderId(currentAuthUser);
  const FA = window.Capacitor.Plugins.FirebaseAuthentication;
  reauthModalErrorEl.hidden = true;
  reauthModalSubmitEl.disabled = true;
  try {
    if (providerId === "password") {
      const password = reauthPasswordInputEl.value;
      if (!password) {
        reauthModalErrorEl.textContent = "Digite sua senha.";
        reauthModalErrorEl.hidden = false;
        return;
      }
      await FA.signInWithEmailAndPassword({ email: currentAuthUser.email, password });
    } else {
      await FA.signInWithGoogle({ useCredentialManager: true });
    }
    closeReauthModal();
    await attemptAccountDeletion();
  } catch (err) {
    if (isUserCancelledError(err)) return;
    logAuthFailure("reauthenticate", err);
    reauthModalErrorEl.textContent = mapAuthError(err);
    reauthModalErrorEl.hidden = false;
  } finally {
    reauthModalSubmitEl.disabled = false;
  }
}

// Fecha qualquer popup/modal aberto no momento (palavra ou anotação).
// Retorna se algo estava aberto e foi fechado -- usado pelo botão "voltar"
// do Android (Capacitor) para decidir se deve só fechar o popup ou navegar.
function closeActivePopup() {
  let closedSomething = false;
  if (!wordPopupEl.hidden) { hideWordPopup(); closedSomething = true; }
  if (!deleteAccountModalEl.hidden) { closeDeleteAccountModal(); closedSomething = true; }
  if (!reauthModalEl.hidden) { closeReauthModal(); closedSomething = true; }
  if (!notePopupEl.hidden) { closeNotePopup(); closedSomething = true; }
  if (!sharePopupEl.hidden) { closeSharePopup(); closedSomething = true; }
  if (!authModalEl.hidden) { closeAuthModal(); closedSomething = true; }
  if (!pickerOverlayEl.hidden) { closePicker(); closedSomething = true; }
  if (!appMenuOverlayEl.hidden) { closeAppMenu(); closedSomething = true; }
  if (!understandOverlayEl.hidden) { closeUnderstandPanel(); closedSomething = true; }
  if (!selectionBarEl.hidden) { hideSelectionBar(); closedSomething = true; }
  return closedSomething;
}

// Palavra atualmente mostrada no popup, usada pelo botão "Salvar".
let currentPopupWord = null;
let currentPopupLang = null;
let currentPopupColor = "blue";
let currentPopupTranslation = null;

function setPopupColor(color) {
  currentPopupColor = color;
  for (const btn of wordColorSwatchButtons) {
    btn.classList.toggle("is-active", btn.dataset.color === color);
  }
}

for (const btn of wordColorSwatchButtons) {
  btn.addEventListener("click", () => setPopupColor(btn.dataset.color));
}

function showWordPopup(word, lang, translation, isLoading) {
  if (!notePopupEl.hidden) closeNotePopup();
  if (!sharePopupEl.hidden) closeSharePopup();

  currentPopupWord = word;
  currentPopupLang = lang;
  currentPopupTranslation = isLoading ? null : translation || null;

  wordPopupOriginalEl.textContent = word;
  wordPopupTranslationEl.textContent = isLoading
    ? "traduzindo…"
    : translation || "tradução não encontrada";
  wordPopupEl.classList.toggle("word-popup--missing", !isLoading && !translation);
  wordPopupSaveEl.hidden = lang !== "en";
  wordPopupColorsEl.hidden = lang !== "en";

  if (lang === "en") {
    const existing = loadVocabulary().find((entry) => entry.word === word);
    setPopupColor((existing && existing.color) || "blue");
  }

  wordPopupBackdropEl.hidden = false;
  wordPopupEl.hidden = false;
}

function hideWordPopup() {
  wordPopupEl.hidden = true;
  if (notePopupEl.hidden && sharePopupEl.hidden && authModalEl.hidden) wordPopupBackdropEl.hidden = true;
  document.querySelectorAll(".word--active").forEach((el) => el.classList.remove("word--active"));
  currentPopupWord = null;
  currentPopupLang = null;
}

function handleSaveWordClick() {
  if (!currentPopupWord || currentPopupLang !== "en") return;
  recordWordClick(currentPopupWord, currentPopupColor, currentPopupTranslation);
  hideWordPopup();
}

// --- Tradução de palavras sob demanda (APIs públicas gratuitas) ---
//
// Com a Bíblia inteira carregada, não é viável manter um dicionário
// palavra-a-palavra pronto para todos os 66 livros. Em vez disso, a
// tradução de cada palavra é buscada na hora e guardada em cache local
// para não repetir a consulta.
//
// Fonte principal: o endpoint público do Google Translate (o mesmo
// truque "client=gtx" usado por várias extensões/ferramentas gratuitas
// de tradução), que traduz pelo sentido da palavra. O MyMemory (memória
// de tradução por correspondência difusa) é só uma reserva: sozinho ele
// costuma ecoar a palavra em inglês sem traduzir ou "alucinar" um trecho
// de outra frase parecida do banco dele, principalmente com uma palavra
// solta e sem contexto.

const TRANSLATION_CACHE_KEY = "ingles-biblia.translations.v3";

function loadTranslationCache() {
  try {
    const raw = localStorage.getItem(TRANSLATION_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

function saveTranslationCache(cache) {
  try {
    localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(cache));
  } catch (err) {
    // Cache indisponível (ex.: armazenamento cheio): segue sem persistir.
  }
}

const translationCache = loadTranslationCache();

// Palavras arcaicas do inglês (pronomes/verbos do estilo "thee/thou/hath")
// e vocabulário bíblico pouco comum fora desse contexto: motores de
// tradução genéricos frequentemente devolvem a própria palavra em inglês
// sem traduzir, ou "alucinam" algo sem relação, já que são raras em textos
// modernos. Como aparecem centenas de vezes na Bíblia inteira, valem uma
// tradução fixa em vez de depender da API para elas.
const ARCHAIC_EN_PT_GLOSSARY = {
  thee: "te, ti",
  thou: "tu",
  thy: "teu, tua",
  thine: "teu, tua",
  ye: "vós",
  hath: "tem, há",
  hast: "tens, hás",
  doth: "faz",
  dost: "fazes",
  art: "és",
  wast: "eras, foste",
  wert: "eras",
  shalt: "deverás, hás de",
  wilt: "queres, hás de",
  couldst: "poderias",
  wouldst: "quererias",
  shouldst: "deverias",
  mayest: "podes",
  mayst: "podes",
  canst: "podes",
  knowest: "sabes",
  sayest: "dizes",
  seest: "vês",
  goest: "vais",
  givest: "dás",
  lovest: "amas",
  believest: "crês",
  unto: "para, a",
  verily: "em verdade, certamente",
  wherefore: "por isso, portanto",
  whence: "de onde",
  whither: "para onde",
  hither: "para cá, aqui",
  thither: "para lá, ali",
  hence: "daqui, por isso",
  thence: "de lá",
  whereof: "do qual, do que",
  betwixt: "entre",
  peradventure: "talvez, porventura",
  sojourn: "peregrinar, morar temporariamente",
  sojourner: "peregrino, estrangeiro",
  begat: "gerou",
  begotten: "gerado",
  brethren: "irmãos",
  damsel: "donzela",
  handmaid: "serva",
  handmaiden: "serva",
  bondmaid: "escrava",
  bondservant: "servo",
  manservant: "servo",
  maidservant: "serva",
  kine: "vacas",
  raiment: "vestimenta, roupa",
  girdle: "cinto",
  countenance: "semblante, rosto",
  smote: "feriu",
  smite: "ferir",
  slew: "matou",
  slay: "matar",
  spake: "falou",
  speaketh: "fala",
  saith: "diz",
  cometh: "vem",
  goeth: "vai",
  giveth: "dá",
  maketh: "faz",
  taketh: "toma",
  knoweth: "sabe",
  loveth: "ama",
  liveth: "vive",
  dieth: "morre",
  abideth: "permanece",
  worketh: "trabalha, opera",
  believeth: "crê",
  seeketh: "busca",
  findeth: "acha, encontra",
  walketh: "anda",
  nigh: "perto",
  yea: "sim, de fato",
  nay: "não",
  yonder: "ali, além",
  aught: "algo",
  naught: "nada",
  oft: "frequentemente",
  ere: "antes",
  lest: "para que não",
  albeit: "ainda que, embora",
  notwithstanding: "apesar disso, não obstante",
  howbeit: "contudo",
  wist: "soube, sabia",
  trow: "creio, suponho",
  selah: "selá",
  firmament: "firmamento",
  tabernacle: "tabernáculo",
  covenant: "aliança",
  transgression: "transgressão",
  iniquity: "iniquidade",
  righteousness: "justiça",
  unrighteousness: "injustiça",
  lovingkindness: "benignidade, bondade",
  longsuffering: "paciência, longanimidade",
  meekness: "mansidão",
  propitiation: "propiciação",
  firstfruits: "primícias",
  leviathan: "leviatã",
  behemoth: "beemote",
  publican: "publicano",
  centurion: "centurião",
  cubit: "côvado",
  shekel: "siclo",
};

// --- "Entender trecho": análise contextual de expressões e frases ---
//
// Camada local (sem IA nem backend), pensada para funcionar 100% offline e
// sem custo. Cobre dois tipos de ajuda que uma tradução palavra-por-palavra
// não dá:
//
// 1) Inglês arcaico -> equivalente em inglês moderno (ARCHAIC_MODERN_EQUIVALENTS),
//    reaproveitando as mesmas chaves do glossário de arcaísmos acima.
// 2) Expressões/phrasal verbs/collocations comuns na Bíblia em inglês
//    (EXPRESSIONS_DICTIONARY), com significado, tradução literal x natural e
//    um exemplo em inglês do dia a dia.
//
// getContextualAnalysis() é a única função que decide o que mostrar no
// painel; é a costura pensada para, no futuro, poder chamar um backend de IA
// para os trechos que hoje caem no fallback "sem entrada no dicionário"
// (ver comentário na própria função).

const ARCHAIC_MODERN_EQUIVALENTS = {
  thee: "you",
  thou: "you",
  thy: "your",
  thine: "yours",
  ye: "you (plural / you all)",
  hath: "has",
  hast: "have",
  doth: "does",
  dost: "do",
  art: "are",
  wast: "were",
  wert: "were",
  shalt: "will/shall",
  wilt: "will",
  couldst: "could",
  wouldst: "would",
  shouldst: "should",
  mayest: "may",
  mayst: "may",
  canst: "can",
  knowest: "know",
  sayest: "say",
  seest: "see",
  goest: "go",
  givest: "give",
  lovest: "love",
  believest: "believe",
  unto: "to",
  verily: "truly, indeed",
  wherefore: "why, therefore",
  whence: "from where",
  whither: "to where",
  hence: "from here, therefore",
  thence: "from there",
  begat: "fathered, had (a child)",
  brethren: "brothers",
  spake: "spoke",
  speaketh: "speaks",
  saith: "says",
  cometh: "comes",
  goeth: "goes",
  giveth: "gives",
  maketh: "makes",
  taketh: "takes",
  knoweth: "knows",
  loveth: "loves",
  liveth: "lives",
  worketh: "works",
  believeth: "believes",
  seeketh: "seeks",
  findeth: "finds",
  walketh: "walks",
};

// Palavras/formas que sinalizam que um trecho está em inglês arcaico/bíblico
// (não necessariamente do glossário de tradução — algumas são só um alerta,
// como "-eth"/"-est" no fim do verbo).
const ARCHAIC_MARKER_PATTERN = new RegExp(
  `\\b(${Object.keys(ARCHAIC_MODERN_EQUIVALENTS).join("|")})\\b`,
  "gi"
);

// Dicionário curado de expressões, phrasal verbs, collocations e construções
// fixas comuns no texto bíblico em inglês. Conteúdo escrito diretamente para
// este app (mesmo espírito do guia de Gramática): não é um dicionário de
// mercado, é um recorte pedagógico pensado para quem está lendo a Bíblia em
// inglês. Cada "pattern" é testado tanto contra o trecho selecionado quanto
// contra o versículo inteiro (ver findExpressionMatches).
const EXPRESSIONS_DICTIONARY = [
  {
    id: "give-up",
    pattern: /\bgive[sn]?\s+up\b/i,
    display: "give up",
    type: "Phrasal verb",
    meaning: "Desistir de algo, ou entregar/abandonar algo.",
    why: '"Give" (dar) sozinho não tem esse sentido — é a combinação com "up" que cria um verbo novo, com significado próprio.',
    literal: "dar para cima",
    natural: "desistir / entregar",
    modernExample: { en: "Don't give up on your dreams.", pt: "Não desista dos seus sonhos." },
  },
  {
    id: "come-to-pass",
    pattern: /\bcome[sn]?\s+to\s+pass\b/i,
    display: "come to pass",
    type: "Expressão fixa (bíblica)",
    meaning: "Acontecer, vir a se cumprir.",
    why: 'Construção bem comum na KJV para anunciar que algo vai acontecer ou se cumprir — praticamente não é usada no inglês falado hoje.',
    literal: "vir a passar",
    natural: "acontecer, cumprir-se",
    modernExample: { en: "It happened just as she said.", pt: "Aconteceu exatamente como ela disse." },
  },
  {
    id: "bring-forth",
    pattern: /\bbring(?:s|eth)?\s+forth\b/i,
    display: "bring forth",
    type: "Phrasal verb (arcaico)",
    meaning: "Produzir, dar à luz, gerar (fruto, filho, resultado).",
    why: '"Forth" é um advérbio arcaico para "para frente/para fora" — hoje é raro fora de textos antigos ou muito formais.',
    literal: "trazer para frente",
    natural: "produzir, gerar, dar à luz",
    modernExample: { en: "The tree produces good fruit.", pt: "A árvore produz bons frutos." },
  },
  {
    id: "set-apart",
    pattern: /\bset\s+apart\b/i,
    display: "set apart",
    type: "Collocation",
    meaning: "Separar algo/alguém para um propósito especial; consagrar.",
    why: '"Set" combina com várias partículas (set apart, set up, set out) formando sentidos diferentes — aqui, "apart" (à parte) dá a ideia de separação com propósito.',
    literal: "colocar à parte",
    natural: "separar, consagrar, reservar",
    modernExample: { en: "This day is set apart for rest.", pt: "Este dia é reservado para descanso." },
  },
  {
    id: "call-upon",
    pattern: /\bcall(?:s|eth)?\s+upon\b/i,
    display: "call upon",
    type: "Phrasal verb (bíblico/formal)",
    meaning: "Invocar, clamar a, pedir ajuda de.",
    why: '"Upon" aqui funciona como uma versão mais formal/antiga de "on" — no inglês de hoje se diria simplesmente "call on".',
    literal: "chamar sobre",
    natural: "invocar, clamar",
    modernExample: { en: "Call on God in times of trouble.", pt: "Invoque a Deus em tempos de dificuldade." },
  },
  {
    id: "have-mercy-on",
    pattern: /\bhave\s+mercy\s+(?:up)?on\b/i,
    display: "have mercy on",
    type: "Collocation",
    meaning: "Ter piedade de, ser misericordioso com.",
    why: '"Mercy" quase sempre aparece com o verbo "have" e a preposição "on" — é uma combinação fixa, não algo que se monta livremente.',
    literal: "ter misericórdia sobre",
    natural: "ter piedade de",
    modernExample: { en: "Please, have mercy on us.", pt: "Por favor, tenha piedade de nós." },
  },
  {
    id: "make-known",
    pattern: /\bmake[s]?\s+known\b/i,
    display: "make known",
    type: "Collocation",
    meaning: "Tornar conhecido, revelar, anunciar.",
    why: '"Make" + adjetivo (make known, make sure, make clear) é um padrão comum do inglês para "tornar [algo]".',
    literal: "fazer conhecido",
    natural: "revelar, anunciar",
    modernExample: { en: "She made her plans known to everyone.", pt: "Ela tornou seus planos conhecidos para todos." },
  },
  {
    id: "take-heed",
    pattern: /\btake\s+heed\b/i,
    display: "take heed",
    type: "Expressão fixa (arcaica)",
    meaning: "Prestar atenção, tomar cuidado.",
    why: '"Heed" (atenção/cuidado) quase não é usado sozinho no inglês moderno fora dessa expressão, que hoje soa bem formal ou antiga.',
    literal: "tomar atenção",
    natural: "prestar atenção, cuidar-se",
    modernExample: { en: "Pay attention to what he says.", pt: "Preste atenção ao que ele diz." },
  },
  {
    id: "bear-fruit",
    pattern: /\bbear(?:s|eth|ing)?\s+fruit\b/i,
    display: "bear fruit",
    type: "Idiom",
    meaning: "Dar resultado, produzir bons frutos/resultados (literal ou figurado).",
    why: 'Fora da agricultura, "bear fruit" é usado no inglês moderno em sentido figurado para "dar resultado" — um bom exemplo de expressão bíblica que sobreviveu no inglês atual.',
    literal: "carregar fruto",
    natural: "dar resultado, frutificar",
    modernExample: { en: "Their hard work finally bore fruit.", pt: "O trabalho duro deles finalmente deu resultado." },
  },
  {
    id: "so-be-it",
    pattern: /\bso\s+be\s+it\b/i,
    display: "so be it",
    type: "Expressão fixa",
    meaning: "Que assim seja (aceitação, concordância).",
    why: 'Ordem de palavras invertida ("so be it" em vez de "let it be so") típica do inglês mais formal/antigo — ainda existe hoje, mas soa solene.',
    literal: "assim seja isso",
    natural: "que assim seja",
    modernExample: { en: "If that's what you want, so be it.", pt: "Se é isso que você quer, que assim seja." },
  },
  {
    id: "put-off",
    pattern: /\bput[s]?\s+off\b/i,
    display: "put off",
    type: "Phrasal verb",
    meaning: "Adiar algo, ou (sentido bíblico) despir-se/deixar de lado (um hábito, uma roupa velha).",
    why: '"Put off" no inglês moderno normalmente significa "adiar" — mas na Bíblia aparece muito no sentido de "despojar-se de", por isso o contexto do versículo importa tanto.',
    literal: "colocar fora",
    natural: "adiar / despir-se de, deixar de lado",
    modernExample: { en: "Don't put off until tomorrow what you can do today.", pt: "Não adie para amanhã o que você pode fazer hoje." },
  },
  {
    id: "put-on",
    pattern: /\bput[s]?\s+on\b/i,
    display: "put on",
    type: "Phrasal verb",
    meaning: "Vestir, colocar (roupa); no sentido bíblico, também \"revestir-se de\" uma qualidade.",
    why: 'Phrasal verb comum e ainda muito usado hoje ("put on your coat") — na Bíblia ganha um sentido figurado extra, de "revestir-se" de uma virtude.',
    literal: "colocar sobre",
    natural: "vestir / revestir-se de",
    modernExample: { en: "Put on your jacket, it's cold.", pt: "Vista seu casaco, está frio." },
  },
  {
    id: "look-upon",
    pattern: /\blook(?:s|eth)?\s+upon\b/i,
    display: "look upon",
    type: "Phrasal verb (formal/arcaico)",
    meaning: "Olhar para, considerar, encarar.",
    why: 'Versão mais formal/antiga de "look at" ou "regard" — no inglês falado hoje soa bem solene.',
    literal: "olhar sobre",
    natural: "olhar para, considerar",
    modernExample: { en: "She looked at him with kindness.", pt: "Ela olhou para ele com bondade." },
  },
  {
    id: "in-the-name-of",
    pattern: /\bin\s+the\s+name\s+of\b/i,
    display: "in the name of",
    type: "Collocation",
    meaning: "Em nome de (autoridade, representação).",
    why: 'Preposição fixa: sempre "in the name of", nunca "on/at the name of" — é uma combinação que precisa ser memorizada como bloco.',
    literal: "no nome de",
    natural: "em nome de",
    modernExample: { en: "I welcome you in the name of our company.", pt: "Eu os recebo em nome da nossa empresa." },
  },
  {
    id: "cry-out",
    pattern: /\bcr(?:y|ies|ied)\s+out\b/i,
    display: "cry out",
    type: "Phrasal verb",
    meaning: "Clamar, gritar (de dor, socorro ou emoção forte).",
    why: '"Out" aqui intensifica o verbo "cry" (chorar/gritar), dando a ideia de um som que sai com força — ainda muito usado no inglês de hoje.',
    literal: "chorar para fora",
    natural: "clamar, gritar",
    modernExample: { en: "She cried out in pain.", pt: "Ela gritou de dor." },
  },
  {
    id: "walk-in",
    pattern: /\bwalk(?:s|eth)?\s+in\b/i,
    display: "walk in",
    type: "Collocation (figurada)",
    meaning: "Viver de acordo com, seguir (um caminho, uma verdade, um mandamento).",
    why: 'No sentido literal é só "entrar andando", mas na Bíblia "walk in" (truth/light/the way) é uma metáfora comum para "viver segundo" algo.',
    literal: "andar em",
    natural: "viver segundo, seguir",
    modernExample: { en: "He tries to walk in honesty every day.", pt: "Ele tenta viver com honestidade todos os dias." },
  },
  {
    id: "draw-near",
    pattern: /\bdraw(?:s|eth)?\s+near\b/i,
    display: "draw near",
    type: "Expressão fixa (formal)",
    meaning: "Aproximar-se, chegar perto.",
    why: 'Versão mais formal/literária de "come close" ou "get closer" — ainda compreensível hoje, mas soa elevado para uma conversa comum.',
    literal: "puxar para perto",
    natural: "aproximar-se",
    modernExample: { en: "The holidays are drawing near.", pt: "As festas estão se aproximando." },
  },
  {
    id: "for-ever-and-ever",
    pattern: /\bfor\s*ever\s+and\s+ever\b/i,
    display: "for ever and ever",
    type: "Expressão fixa (bíblica)",
    meaning: "Para todo o sempre, eternamente.",
    why: 'Repetição enfática ("ever and ever") para reforçar a ideia de "sempre" — um recurso comum em textos religiosos e poéticos.',
    literal: "para sempre e sempre",
    natural: "para todo o sempre, eternamente",
    modernExample: { en: "I will love you forever.", pt: "Eu vou te amar para sempre." },
  },
  {
    id: "give-thanks",
    pattern: /\bgive[s]?\s+thanks\b/i,
    display: "give thanks",
    type: "Collocation",
    meaning: "Agradecer, dar graças.",
    why: '"Thanks" quase sempre aparece com o verbo "give" nessa expressão — dizer "make thanks" ou "do thanks" soaria errado para um falante nativo.',
    literal: "dar agradecimentos",
    natural: "agradecer",
    modernExample: { en: "Let's give thanks for this meal.", pt: "Vamos agradecer por esta refeição." },
  },
  {
    id: "lift-up",
    pattern: /\blift(?:s|eth)?\s+up\b/i,
    display: "lift up",
    type: "Phrasal verb",
    meaning: "Erguer, levantar (os olhos, a voz, as mãos).",
    why: '"Up" reforça a direção do movimento — "lift" sozinho já significa levantar, mas "lift up" é a forma mais usada em textos bíblicos e solenes.',
    literal: "levantar para cima",
    natural: "erguer, levantar",
    modernExample: { en: "She lifted up her eyes and smiled.", pt: "Ela ergueu os olhos e sorriu." },
  },
  {
    id: "pour-out",
    pattern: /\bpour(?:s|eth)?\s+out\b/i,
    display: "pour out",
    type: "Phrasal verb",
    meaning: "Derramar, extravasar (líquido, sentimentos, espírito).",
    why: '"Out" indica que algo sai de dentro para fora com intensidade — usado tanto para líquidos quanto em sentido figurado (derramar o coração).',
    literal: "verter para fora",
    natural: "derramar",
    modernExample: { en: "He poured out his heart to her.", pt: "Ele derramou seu coração para ela." },
  },
  {
    id: "cast-out",
    pattern: /\bcast(?:s|eth)?\s+out\b/i,
    display: "cast out",
    type: "Phrasal verb (arcaico)",
    meaning: "Expulsar, lançar fora.",
    why: '"Cast" (lançar) é um verbo hoje raro fora de expressões fixas — "cast out" praticamente não aparece no inglês falado atual, que prefere "throw out" ou "kick out".',
    literal: "lançar para fora",
    natural: "expulsar",
    modernExample: { en: "They threw the troublemaker out of the room.", pt: "Eles expulsaram o encrenqueiro da sala." },
  },
  {
    id: "bear-witness",
    pattern: /\bbear(?:s|eth|ing)?\s+witness\b/i,
    display: "bear witness",
    type: "Collocation (formal)",
    meaning: "Testemunhar, dar testemunho de algo.",
    why: '"Bear" aqui significa "carregar/sustentar", não o animal — "bear witness" é uma collocation formal para "testemunhar", ainda usada em contextos jurídicos e solenes hoje.',
    literal: "carregar testemunho",
    natural: "testemunhar",
    modernExample: { en: "Several people can bear witness to what happened.", pt: "Várias pessoas podem testemunhar o que aconteceu." },
  },
  {
    id: "give-ear",
    pattern: /\bgive[s]?\s+ear\b/i,
    display: "give ear",
    type: "Expressão fixa (arcaica)",
    meaning: "Prestar atenção, escutar com atenção.",
    why: '"Ear" (ouvido) usado assim, sem artigo, é uma construção puramente bíblica/poética — no inglês de hoje se diria apenas "listen".',
    literal: "dar ouvido",
    natural: "escutar, prestar atenção",
    modernExample: { en: "Please listen carefully to what I'm about to say.", pt: "Por favor, escute com atenção o que vou dizer." },
  },
  {
    id: "go-forth",
    pattern: /\bgo(?:es|eth)?\s+forth\b/i,
    display: "go forth",
    type: "Phrasal verb (arcaico)",
    meaning: "Sair, partir, ir adiante.",
    why: '"Forth" (adiante/para fora) quase só sobrevive em expressões fixas antigas como esta — hoje se diria simplesmente "go out" ou "set out".',
    literal: "ir adiante",
    natural: "sair, partir",
    modernExample: { en: "They set out early in the morning.", pt: "Eles partiram cedo pela manhã." },
  },
  {
    id: "stand-fast",
    pattern: /\bstand(?:s|eth)?\s+fast\b/i,
    display: "stand fast",
    type: "Collocation (formal)",
    meaning: "Manter-se firme, não ceder.",
    why: '"Fast" aqui não é "rápido", e sim o sentido antigo de "firme, fixo" (como em "hold fast") — um uso que confunde quem só conhece "fast" como "rápido".',
    literal: "ficar firme",
    natural: "manter-se firme",
    modernExample: { en: "Stand firm in what you believe.", pt: "Mantenha-se firme no que você acredita." },
  },
  {
    id: "find-favor",
    pattern: /\bfind[s]?\s+(?:grace|favou?r)\s+in\s+the\s+(?:eyes|sight)\s+of\b/i,
    display: "find favor in the eyes of",
    type: "Expressão fixa (bíblica)",
    meaning: "Ser bem visto por alguém, ganhar a simpatia/aprovação de alguém.",
    why: 'Construção tipicamente bíblica, montada em torno de "eyes"/"sight" (olhos/vista) para dizer que alguém é bem-visto — no inglês comum hoje se diria apenas "be liked by" ou "impress".',
    literal: "achar graça nos olhos de",
    natural: "ser bem visto por, agradar a",
    modernExample: { en: "She really impressed her new boss.", pt: "Ela realmente impressionou seu novo chefe." },
  },
  {
    id: "generation-to-generation",
    pattern: /\bfrom\s+generation\s+to\s+generation\b/i,
    display: "from generation to generation",
    type: "Expressão fixa",
    meaning: "De geração em geração, continuamente ao longo do tempo.",
    why: 'Repetição da mesma palavra ("generation... generation") para dar ideia de continuidade — um recurso comum em textos bíblicos e formais, ainda compreensível e usado hoje.',
    literal: "de geração para geração",
    natural: "de geração em geração",
    modernExample: { en: "This tradition has been passed down from generation to generation.", pt: "Essa tradição foi passada de geração em geração." },
  },
  {
    id: "an-eye-for-an-eye",
    pattern: /\ban\s+eye\s+for\s+an\s+eye\b/i,
    display: "an eye for an eye",
    type: "Idiom",
    meaning: "Retaliação equivalente ao dano sofrido; justiça na mesma medida.",
    why: 'Uma das expressões bíblicas mais conhecidas do inglês moderno — sobreviveu quase sem mudanças e é usada até hoje fora de contexto religioso, para falar de vingança/retaliação proporcional.',
    literal: "um olho por um olho",
    natural: "olho por olho (retaliação na mesma medida)",
    modernExample: { en: "He believes in an eye for an eye.", pt: "Ele acredita em olho por olho." },
  },
  {
    id: "god-forbid",
    pattern: /\bgod\s+forbid\b/i,
    display: "God forbid",
    type: "Expressão fixa",
    meaning: "Que Deus não permita; usada para expressar que se espera que algo ruim não aconteça.",
    why: 'Forma antiga de subjuntivo ("forbid" sem "-s" após "God") preservada só nessa expressão fixa — ainda muito usada no inglês falado hoje, inclusive fora de contexto religioso.',
    literal: "Deus proíba",
    natural: "Deus me livre, tomara que não",
    modernExample: { en: "God forbid anything should happen to her.", pt: "Deus me livre de algo acontecer com ela." },
  },
  {
    id: "far-be-it",
    pattern: /\bfar\s+be\s+it\s+from\b/i,
    display: "far be it from",
    type: "Expressão fixa (formal)",
    meaning: "Longe de mim (fazer algo); usada para negar firmemente uma intenção.",
    why: 'Ordem de palavras invertida (o verbo "be" antes do sujeito "it") típica do inglês mais antigo/formal — ainda aparece hoje em contextos bem formais.',
    literal: "longe esteja isso de",
    natural: "longe de mim, eu jamais",
    modernExample: { en: "Far be it from me to tell you what to do.", pt: "Longe de mim querer dizer o que você deve fazer." },
  },
  {
    id: "make-mention-of",
    pattern: /\bmake[s]?\s+mention\s+of\b/i,
    display: "make mention of",
    type: "Collocation (formal)",
    meaning: "Mencionar, citar, fazer referência a.",
    why: '"Make mention of" é uma forma mais longa e formal de dizer "mention" — comum em textos antigos e ainda hoje em contextos bem formais ou jurídicos.',
    literal: "fazer menção de",
    natural: "mencionar, citar",
    modernExample: { en: "The report makes mention of several problems.", pt: "O relatório menciona vários problemas." },
  },
  {
    id: "take-up",
    pattern: /\btake(?:s|th)?\s+up\b/i,
    display: "take up",
    type: "Phrasal verb",
    meaning: "Pegar, carregar, assumir (uma tarefa, uma cruz, uma causa).",
    why: '"Take up" ainda é muito usado hoje (take up a hobby, take up space) — na Bíblia ganha o sentido figurado de assumir um compromisso ou fardo.',
    literal: "tomar para cima",
    natural: "pegar, assumir, carregar",
    modernExample: { en: "She decided to take up painting this year.", pt: "Ela decidiu começar a pintar este ano." },
  },
  {
    id: "break-forth",
    pattern: /\bbreak(?:s|eth)?\s+forth\b/i,
    display: "break forth",
    type: "Phrasal verb (arcaico)",
    meaning: "Irromper, explodir subitamente (em som, luz, alegria).",
    why: '"Forth" (para fora/adiante) só sobrevive em expressões fixas antigas — hoje se diria "burst out" ou "break out" para essa ideia de irromper de repente.',
    literal: "quebrar para fora",
    natural: "irromper, explodir (de repente)",
    modernExample: { en: "The crowd burst out cheering.", pt: "A multidão explodiu em festa." },
  },
  {
    id: "keep-watch",
    pattern: /\bkeep[s]?\s+watch\b/i,
    display: "keep watch",
    type: "Collocation",
    meaning: "Vigiar, ficar de guarda, observar atentamente.",
    why: '"Watch" como substantivo (vigília) combina especificamente com "keep" — dizer "do watch" ou "make watch" soaria errado para um falante nativo.',
    literal: "manter vigília",
    natural: "vigiar, ficar de guarda",
    modernExample: { en: "The soldiers kept watch all night.", pt: "Os soldados ficaram de guarda a noite toda." },
  },
  {
    id: "fear-of-the-lord",
    pattern: /\bfear\s+of\s+the\s+lord\b/i,
    display: "the fear of the LORD",
    type: "Expressão fixa (bíblica)",
    meaning: "Reverência e temor reverente a Deus (não medo comum).",
    why: '"Fear" aqui não é o medo do dia a dia, e sim um sentido bíblico específico de reverência profunda — um bom exemplo de como uma palavra comum ganha um sentido técnico dentro de um contexto religioso.',
    literal: "o temor do Senhor",
    natural: "reverência a Deus",
    modernExample: { en: "She has a deep respect for what is sacred.", pt: "Ela tem um profundo respeito pelo que é sagrado." },
  },
];

// --- Palavras-função: ignoradas na lista "Palavras importantes" (artigos,
// pronomes, preposições, conjunções, auxiliares) para não poluir a
// interface com o óbvio. Arcaísmos (thou/thee/hath/...) também ficam de
// fora daqui porque já ganham tratamento próprio na seção de inglês
// arcaico — mostrá-los nos dois lugares seria redundante.
const STOPWORDS_EN = new Set([
  "the", "a", "an", "and", "or", "but", "so", "nor", "yet", "if", "because", "while", "although", "though",
  "is", "are", "was", "were", "am", "be", "been", "being",
  "do", "does", "did", "have", "has", "had",
  "will", "shall", "can", "could", "may", "might", "must", "should", "would",
  "i", "you", "he", "she", "it", "we", "they", "me", "him", "her", "us", "them",
  "my", "your", "his", "its", "our", "their", "mine", "yours", "hers", "ours", "theirs",
  "myself", "yourself", "himself", "herself", "itself", "ourselves", "themselves",
  "who", "whom", "whose", "which", "what", "this", "that", "these", "those", "there", "here",
  "of", "in", "on", "at", "to", "by", "with", "from", "as", "into", "over", "under",
  "between", "through", "about", "against", "among", "before", "after", "during", "without", "within",
  "for", "off", "out", "up", "down", "above", "below", "near", "than",
  "not", "no", "yes", "then", "thus", "also", "too", "very", "just", "only", "even", "still", "again",
  ...Object.keys(ARCHAIC_MODERN_EQUIVALENTS),
]);

// --- Base gramatical local: padrões que dá para reconhecer com regras
// simples, sem NLP/IA, cada um com uma explicação curta e cuidadosa em
// português (evitando afirmar uma função gramatical que a regra não
// consegue garantir — ver função detectGrammarNotes). Prioridade menor =
// mais relevante pedagogicamente = aparece primeiro.

// Depois de "to", palavras que normalmente são preposição/objeto (não
// verbo) — usadas pra evitar marcar "to the day" como infinitivo.
const INFINITIVE_FOLLOWUP_STOPWORDS = new Set([
  "the", "a", "an", "this", "that", "these", "those", "him", "her", "them", "it", "us", "me",
  "you", "thee", "thou", "ye", "god", "lord", "heaven", "heavens", "earth", "israel",
  "which", "whom", "whose", "my", "your", "his", "its", "our", "their",
]);

// Comparativo/superlativo: lista curada (em vez de casar qualquer palavra
// terminada em -er/-est) pra evitar falsos positivos como "water", "master",
// "forest" ou "honest", que terminam do mesmo jeito mas não são graus de
// comparação.
const COMPARATIVE_WORDS = new Set([
  "greater", "lesser", "higher", "lower", "stronger", "weaker", "wiser", "better", "worse",
  "elder", "younger", "older", "bigger", "smaller", "larger", "fewer", "holier", "mightier",
  "richer", "poorer", "kinder", "harder", "softer", "faster", "slower", "longer", "shorter",
  "deeper", "nearer", "farther", "further", "gladder", "purer", "brighter", "darker",
]);
const SUPERLATIVE_WORDS = new Set([
  "greatest", "highest", "holiest", "strongest", "wisest", "best", "worst", "eldest", "youngest",
  "nearest", "farthest", "furthest", "biggest", "smallest", "largest", "fewest", "mightiest",
  "richest", "poorest", "kindest", "hardest", "softest", "fastest", "slowest", "longest",
  "shortest", "deepest", "least", "purest", "brightest", "darkest",
]);

const MODAL_VERBS_PATTERN =
  /\b(can|could|may|might|must|should|would|will|shall|canst|couldst|mayest|mayst|shalt|wilt|shouldst|wouldst)\s+([a-z]+)\b/i;
const PERFECT_PATTERN = /\b(have|has|had|hast|hath)\s+((?:[a-z]+ed|[a-z]+en))\b/i;
const CONTINUOUS_PATTERN = /\b(am|is|are|was|were|being|been|art|wast|wert)\s+([a-z]+ing)\b/i;
const PASSIVE_PATTERN = /\b(am|is|are|was|were|being|been|art|wast|wert)\s+((?:[a-z]+ed|[a-z]+en))\b/i;
const MORE_COMPARISON_PATTERN = /\bmore\s+([a-z]+)\b/i;
const THAN_COMPARISON_PATTERN = /\bthan\b/i;

// Detecta o infinitivo "to + verbo" com uma checagem simples de que a
// palavra seguinte não é uma das que normalmente vem depois de "to" como
// preposição (to the day, to him...). Não afirma "finalidade" com certeza
// -- só sinaliza a possibilidade, como pedido.
function detectInfinitive(normalizedText) {
  const match = /\bto\s+([a-z]+)\b/.exec(normalizedText);
  if (!match) return null;
  const nextWord = match[1];
  if (INFINITIVE_FOLLOWUP_STOPWORDS.has(nextWord)) return null;
  return nextWord;
}

// Lista (por ordem de prioridade pedagógica) de regras gramaticais locais.
// Cada regra devolve null quando não encontra nada, ou {label, explanation}
// quando encontra -- sempre com linguagem cautelosa, nunca afirmando uma
// função gramatical que a regra não tem como garantir.
const LOCAL_GRAMMAR_RULES = [
  {
    id: "infinitive",
    test(text) {
      const verb = detectInfinitive(text);
      if (!verb) return null;
      return {
        label: `"to ${verb}" (infinitivo)`,
        explanation: `Aqui temos o infinitivo em inglês ("to ${verb}"). Dependendo da frase, ele pode indicar finalidade -- algo como "para ${verb}" -- mas também pode ter outros usos. Vale olhar o restante do versículo para ter certeza.`,
      };
    },
  },
  {
    id: "comparative",
    test(text) {
      const word = text.split(" ").find((w) => COMPARATIVE_WORDS.has(w));
      if (!word) return null;
      return {
        label: `"${word}" (comparativo)`,
        explanation: `"${word}" é a forma comparativa de um adjetivo em inglês (terminação "-er" ou forma irregular) -- compara duas coisas, algo como "mais ___ (do que)" em português.`,
      };
    },
  },
  {
    id: "superlative",
    test(text) {
      const word = text.split(" ").find((w) => SUPERLATIVE_WORDS.has(w));
      if (!word) return null;
      return {
        label: `"${word}" (superlativo)`,
        explanation: `"${word}" é a forma superlativa de um adjetivo em inglês (terminação "-est" ou forma irregular) -- indica o grau máximo, algo como "o mais ___ de todos" em português.`,
      };
    },
  },
  {
    id: "modal",
    test(text) {
      const match = MODAL_VERBS_PATTERN.exec(text);
      if (!match) return null;
      return {
        label: `"${match[1]} ${match[2]}" (verbo modal)`,
        explanation: `"${match[1]}" é um verbo modal seguido do verbo principal no infinitivo sem "to" -- dependendo do modal, indica possibilidade, permissão, obrigação ou futuro.`,
      };
    },
  },
  {
    id: "perfect",
    test(text) {
      const match = PERFECT_PATTERN.exec(text);
      if (!match) return null;
      return {
        label: `"${match[1]} ${match[2]}" (possível tempo perfeito)`,
        explanation: `"${match[1]}" + um particípio (terminado em "-ed"/"-en") costuma formar um tempo perfeito em inglês, ligando uma ação passada ao presente -- quando a regra consegue identificar o particípio com segurança.`,
      };
    },
  },
  {
    id: "continuous",
    test(text) {
      const match = CONTINUOUS_PATTERN.exec(text);
      if (!match) return null;
      return {
        label: `"${match[1]} ${match[2]}" (possível tempo contínuo)`,
        explanation: `"${match[1]}" + um verbo terminado em "-ing" costuma indicar uma ação em andamento (presente ou passado contínuo), parecido com "estar ___ndo" em português.`,
      };
    },
  },
  {
    id: "passive",
    test(text) {
      const match = PASSIVE_PATTERN.exec(text);
      if (!match) return null;
      return {
        label: `"${match[1]} ${match[2]}" (possível voz passiva)`,
        explanation: `"${match[1]}" + um particípio pode ser voz passiva (algo "é feito" por alguém) -- mas também pode ser só um adjetivo descrevendo o sujeito. Sem mais contexto, a regra local não consegue garantir qual dos dois é.`,
      };
    },
  },
  {
    id: "more-comparison",
    test(text) {
      const match = MORE_COMPARISON_PATTERN.exec(text);
      if (!match) return null;
      return {
        label: `"more ${match[1]}" (comparativo com "more")`,
        explanation: `Em vez de mudar a terminação da palavra, o inglês às vezes forma o comparativo colocando "more" (mais) antes do adjetivo -- comum em adjetivos mais longos.`,
      };
    },
  },
  {
    id: "than",
    test(text) {
      if (!THAN_COMPARISON_PATTERN.test(text)) return null;
      return {
        label: '"than" (comparação)',
        explanation: '"Than" é usado para comparar duas coisas, equivalente a "do que" em português (ex.: "bigger than" = "maior do que").',
      };
    },
  },
];

// Roda as regras gramaticais locais contra o trecho normalizado e devolve
// só as mais relevantes (no máximo 3), pra não virar uma parede de texto.
function detectGrammarNotes(selectedText) {
  const normalized = normalizePhrase(selectedText);
  if (!normalized) return [];

  const notes = [];
  for (const rule of LOCAL_GRAMMAR_RULES) {
    const result = rule.test(normalized);
    if (result) notes.push({ id: rule.id, ...result });
    if (notes.length >= 3) break;
  }
  return notes;
}

// Normaliza um trecho para comparação: minúsculas, sem pontuação nas
// bordas, espaços colapsados.
function normalizePhrase(text) {
  return text
    .trim()
    .replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+|[^A-Za-zÀ-ÖØ-öø-ÿ]+$/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

// Procura, no dicionário de expressões, entradas cujo padrão bate com o
// trecho selecionado OU aparece no versículo inteiro sobrepondo a seleção
// (o usuário raramente arrasta a seleção pegando exatamente as palavras da
// expressão, nem um pouco a mais nem a menos).
function findExpressionMatches(selectedText, verseEnglishText) {
  const normalizedSelection = normalizePhrase(selectedText);
  if (!normalizedSelection) return [];

  const matches = [];
  for (const entry of EXPRESSIONS_DICTIONARY) {
    entry.pattern.lastIndex = 0;
    const matchesSelection = entry.pattern.test(normalizedSelection);
    entry.pattern.lastIndex = 0;
    const foundInVerse = entry.pattern.exec(verseEnglishText || "");
    entry.pattern.lastIndex = 0;

    if (matchesSelection) {
      matches.push(entry);
    } else if (foundInVerse) {
      const matchedPhrase = foundInVerse[0].toLowerCase();
      const overlaps =
        matchedPhrase.includes(normalizedSelection) || normalizedSelection.includes(matchedPhrase.split(" ")[0]);
      if (overlaps) matches.push(entry);
    }
  }
  return matches.slice(0, 3);
}

// Palavras arcaicas presentes no trecho selecionado, cada uma com seu
// equivalente em inglês moderno (quando existir no mapa).
// Palavras que terminam em "-eth" mas não são um verbo arcaico de
// terceira pessoa (ex.: "beneath", "fortieth") -- usadas para a detecção
// genérica de terminação abaixo não gerar falsos positivos.
const ARCHAIC_ETH_SUFFIX_EXCEPTIONS = new Set([
  "beneath", "underneath", "wreath", "teeth",
  "twentieth", "thirtieth", "fortieth", "fiftieth", "sixtieth", "seventieth", "eightieth", "ninetieth",
]);
const ARCHAIC_ETH_GENERIC_PATTERN = /\b([a-z]{5,}eth)\b/gi;

function findArchaicWords(selectedText) {
  ARCHAIC_MARKER_PATTERN.lastIndex = 0;
  const found = new Map();
  let match;
  while ((match = ARCHAIC_MARKER_PATTERN.exec(selectedText)) !== null) {
    const word = match[0].toLowerCase();
    found.set(word, ARCHAIC_MODERN_EQUIVALENTS[word] || null);
  }

  // Terminação "-eth" genérica (ex.: "abideth", "confesseth") que não está
  // no mapa fixo: sinaliza como provável forma arcaica, sem inventar qual
  // seria o verbo moderno equivalente (ver item "não inventar conhecimento").
  ARCHAIC_ETH_GENERIC_PATTERN.lastIndex = 0;
  while ((match = ARCHAIC_ETH_GENERIC_PATTERN.exec(selectedText)) !== null) {
    const word = match[1].toLowerCase();
    if (!found.has(word) && !ARCHAIC_ETH_SUFFIX_EXCEPTIONS.has(word)) {
      found.set(word, null);
    }
  }

  return Array.from(found.entries()).map(([word, modern]) => ({ word, modern }));
}

// --- Palavras-chave do trecho: tokeniza (reaproveitando o mesmo padrão de
// palavra usado para renderizar o texto), remove pontuação/duplicatas,
// filtra palavras-função e arcaísmos (que já ganham seção própria) e
// prioriza o que for mais interessante pedagogicamente -- sem virar uma
// lista gigantesca de palavras óbvias.
function extractKeyWords(selectedText) {
  WORD_PATTERN.lastIndex = 0;
  const seen = new Set();
  const candidates = [];
  let match;
  while ((match = WORD_PATTERN.exec(selectedText)) !== null) {
    const word = match[0].toLowerCase();
    if (word.length < 3) continue;
    if (STOPWORDS_EN.has(word)) continue;
    if (seen.has(word)) continue;
    seen.add(word);
    candidates.push(word);
  }

  const scored = candidates.map((word, index) => ({
    word,
    index,
    score: (ARCHAIC_EN_PT_GLOSSARY[word] ? 2 : 0) + (word.length >= 6 ? 1 : 0),
  }));
  scored.sort((a, b) => b.score - a.score || a.index - b.index);

  return scored.slice(0, 8).map((entry) => entry.word);
}

// Busca uma tradução SEM rede: cache de traduções já buscadas antes,
// glossário de arcaísmos/vocabulário bíblico, ou o próprio vocabulário
// salvo pelo usuário (todos já existentes, 100% locais). Devolve null
// quando não há nada local -- quem chamar decide se busca na rede
// (translateWord, como já acontece no popup de palavra).
function lookupLocalTranslation(word) {
  const cacheKey = `en|pt:${word}`;
  if (translationCache[cacheKey]) return translationCache[cacheKey];
  if (ARCHAIC_EN_PT_GLOSSARY[word]) return ARCHAIC_EN_PT_GLOSSARY[word];

  const savedEntry = loadVocabulary().find((entry) => entry.word === word && entry.translation);
  if (savedEntry) return savedEntry.translation;

  return null;
}

// --- Comparação entre versões, usada pedagogicamente: quando o trecho
// selecionado tem uma palavra arcaica, confere se a versão WEB do MESMO
// versículo realmente usa a forma moderna equivalente -- uma observação
// derivada dos próprios textos (não inventada) que só aparece quando os
// dois dados estão disponíveis.
function deriveVersionComparisonNotes(context, archaicWords) {
  if (!context.verse || archaicWords.length === 0) return [];
  const webText = (context.verse.en_web || "").toLowerCase();
  if (!webText) return [];

  const notes = [];
  for (const { word, modern } of archaicWords) {
    if (!modern) continue;
    const modernFirstWord = modern.split(/[\s/(]/)[0];
    const foundInWeb = new RegExp(`\\b${modernFirstWord}\\b`, "i").test(webText);
    if (foundInWeb) {
      notes.push(`A versão WEB deste versículo usa "${modernFirstWord}" onde esta versão usa "${word}".`);
    }
  }
  return notes.slice(0, 3);
}

// Ponto único de decisão da análise contextual mostrada no painel "Entender
// trecho". Camada em camadas, 100% local (sem IA, sem rede obrigatória):
// vocabulário conhecido -> expressões -> arcaísmos -> gramática detectável
// -> comparação entre versões. Não encontrar uma expressão no
// EXPRESSIONS_DICTIONARY não significa mais "nada para mostrar" -- é só
// uma das camadas.
//
// A estrutura devolvida usa nomes de campo pensados para, no futuro, dar
// para combinar com uma análise remota de IA (localAnalysis +
// remoteAIAnalysis) sem precisar reescrever o painel -- mas por enquanto
// só localAnalysis existe.
function getContextualAnalysis(context) {
  const { selectedText, verse } = context;
  const verseEnglishText = verse ? getEnglishText(verse) : "";
  const isSingleWord = !/\s/.test(normalizePhrase(selectedText));

  const expressions = findExpressionMatches(selectedText, verseEnglishText);
  const archaicWords = findArchaicWords(selectedText);
  const primaryExpression = expressions[0] || null;

  return {
    selectedText,
    isSingleWord,
    expressionMatch: primaryExpression,
    expressions,
    keyVocabulary: isSingleWord ? [] : extractKeyWords(selectedText),
    grammar: detectGrammarNotes(selectedText),
    isArchaic: archaicWords.length > 0,
    archaicWords,
    versionComparisonNotes: deriveVersionComparisonNotes(context, archaicWords),
    meaningInContext: primaryExpression ? primaryExpression.meaning : null,
    naturalTranslationPtBr: primaryExpression ? primaryExpression.natural : null,
    literalTranslationPtBr: primaryExpression ? primaryExpression.literal : null,
    modernExample: primaryExpression ? primaryExpression.modernExample : null,
  };
}

// Detecta respostas inúteis que ainda assim "parecem" uma tradução válida,
// como o aviso de limite diário do MyMemory — sem isso, esse texto acabava
// sendo salvo no cache como se fosse a tradução real da palavra.
function isUsableTranslation(text) {
  if (!text) return false;
  if (/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID (SOURCE|TARGET) LANGUAGE/i.test(text)) return false;
  return true;
}

async function translateWithGoogle(word, from, to) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(word)}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error("Falha na consulta ao Google Translate");

  const data = await response.json();
  const translated = data && data[0] && data[0].map((segment) => segment[0]).join("");
  if (!translated) throw new Error("Resposta vazia do Google Translate");
  return translated;
}

async function translateWithMyMemory(word, from, to) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=${from}|${to}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error("Falha na consulta ao MyMemory");

  const data = await response.json();
  const translated = data && data.responseData && data.responseData.translatedText;
  if (!translated) throw new Error("Resposta sem tradução");
  return translated;
}

// Tenta o Google, depois o MyMemory e, se os dois falharem (rede instável,
// limite de uso momentâneo), tenta o Google mais uma vez — cobre a maior
// parte dos casos de "às vezes não traduz" causados por uma falha passageira.
async function fetchTranslation(word, from, to) {
  try {
    const translated = await translateWithGoogle(word, from, to);
    if (isUsableTranslation(translated)) return translated;
  } catch (err) {
    // segue para a próxima fonte
  }

  try {
    const translated = await translateWithMyMemory(word, from, to);
    if (isUsableTranslation(translated)) return translated;
  } catch (err) {
    // segue para a nova tentativa
  }

  const translated = await translateWithGoogle(word, from, to);
  if (!isUsableTranslation(translated)) throw new Error("Nenhuma fonte devolveu uma tradução utilizável");
  return translated;
}

async function translateWord(word, from, to) {
  const cacheKey = `${from}|${to}:${word}`;
  if (translationCache[cacheKey]) return translationCache[cacheKey];

  if (from === "en" && to === "pt" && ARCHAIC_EN_PT_GLOSSARY[word]) {
    const result = ARCHAIC_EN_PT_GLOSSARY[word];
    translationCache[cacheKey] = result;
    saveTranslationCache(translationCache);
    return result;
  }

  const translated = await fetchTranslation(word, from, to);
  const result = translated.toLowerCase();
  translationCache[cacheKey] = result;
  saveTranslationCache(translationCache);
  return result;
}

// --- IA do usuário (BYOK -- "bring your own key") ---
//
// O usuário cola a própria chave de API de um provedor de IA (por enquanto
// só Claude/Anthropic) nas configurações da conta. A chave NUNCA é enviada
// pra nenhum servidor nosso -- o app não tem servidor próprio, então as
// chamadas vão direto do celular do usuário pro provedor escolhido. No app
// instalado (nativo), a chave fica guardada criptografada no Keystore do
// Android via capacitor-secure-storage-plugin; rodando fora do app nativo
// (ex.: este mesmo código aberto num navegador comum), não há como usar
// esse plugin -- cai num armazenamento só em memória (perdido ao recarregar
// a página), nunca em localStorage, pra não arriscar expor a chave.
const AI_API_KEY_STORAGE_PREFIX = "ai-api-key-";
const inMemoryAiApiKeys = {};

function getSecureStoragePlugin() {
  const capacitor = window.Capacitor;
  const isNative = !!(capacitor && capacitor.isNativePlatform && capacitor.isNativePlatform());
  return (isNative && capacitor.Plugins && capacitor.Plugins.SecureStoragePlugin) || null;
}

async function saveAiApiKey(provider, apiKey) {
  const plugin = getSecureStoragePlugin();
  if (!plugin) {
    inMemoryAiApiKeys[provider] = apiKey;
    return;
  }
  await plugin.set({ key: AI_API_KEY_STORAGE_PREFIX + provider, value: apiKey });
}

async function getAiApiKey(provider) {
  const plugin = getSecureStoragePlugin();
  if (!plugin) return inMemoryAiApiKeys[provider] || null;
  try {
    const result = await plugin.get({ key: AI_API_KEY_STORAGE_PREFIX + provider });
    return (result && result.value) || null;
  } catch (err) {
    return null; // nenhuma chave salva ainda pra esse provedor
  }
}

async function removeAiApiKey(provider) {
  const plugin = getSecureStoragePlugin();
  if (!plugin) {
    delete inMemoryAiApiKeys[provider];
    return;
  }
  try {
    await plugin.remove({ key: AI_API_KEY_STORAGE_PREFIX + provider });
  } catch (err) {
    // já não existia -- nada a fazer
  }
}

// --- Chamada à API do Claude (Anthropic) ---
//
// Chamada direta do app pro servidor da Anthropic, com a chave do próprio
// usuário -- "anthropic-dangerous-direct-browser-access" é o cabeçalho
// oficial da Anthropic pra autorizar exatamente esse uso (chamada direta do
// navegador/WebView, sem servidor no meio). Modelo Haiku: rápido e barato,
// ideal pra essas respostas curtas.
const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const CLAUDE_MODEL = "claude-haiku-5-5";

async function callClaudeAPI(apiKey, systemPrompt, userPrompt) {
  const response = await fetch(CLAUDE_API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    }),
    signal: AbortSignal.timeout(20000),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => null);
    const message = (errBody && errBody.error && errBody.error.message) || `Erro ${response.status} na API da IA`;
    throw new Error(message);
  }

  const data = await response.json();
  const textBlock = (data.content || []).find((block) => block.type === "text");
  if (!textBlock || !textBlock.text) throw new Error("A IA não devolveu nenhum texto");
  return textBlock.text;
}

// --- Chamada à API do Gemini (Google) ---
//
// Usa o endpoint "generateContent" (o formato mais antigo e bem documentado
// da API do Gemini, não a "Interactions API" mais nova) -- de propósito,
// porque a documentação oficial (ai.google.dev) não ficou acessível durante
// o desenvolvimento pra confirmar com certeza o formato exato da API nova.
// "generateContent" é estável e amplamente documentado há anos, reduzindo o
// risco de quebrar silenciosamente com a chave de um usuário de verdade.
// Modelo flash-lite: rápido e barato, equivalente ao Haiku da Anthropic.
const GEMINI_MODEL = "gemini-3.5-flash-lite";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

async function callGeminiAPI(apiKey, systemPrompt, userPrompt) {
  const response = await fetch(GEMINI_API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: [{ parts: [{ text: userPrompt }] }],
      generationConfig: { maxOutputTokens: 1024 },
    }),
    signal: AbortSignal.timeout(20000),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => null);
    const message = (errBody && errBody.error && errBody.error.message) || `Erro ${response.status} na API da IA`;
    throw new Error(message);
  }

  const data = await response.json();
  const candidate = (data.candidates || [])[0];
  const text = candidate && candidate.content && candidate.content.parts && candidate.content.parts.map((p) => p.text || "").join("");
  if (!text) throw new Error("A IA não devolveu nenhum texto");
  return text;
}

// --- Chamada HTTP nativa (contorna bloqueio de CORS) ---
//
// A OpenAI (e, possivelmente, a DeepSeek) não libera chamada direta vinda de
// navegador/WebView comum -- ao contrário da Anthropic (cabeçalho especial)
// e do Gemini, que aceitam de boa. O plugin nativo `CapacitorHttp` (já
// embutido no @capacitor/core, sem precisar instalar nada a mais) faz a
// requisição pela camada nativa do Android, por fora do WebView -- esse
// bloqueio é uma regra do NAVEGADOR, então deixa de existir nesse caminho.
async function nativeHttpPost(url, headers, bodyObject) {
  const capacitor = window.Capacitor;
  const isNative = !!(capacitor && capacitor.isNativePlatform && capacitor.isNativePlatform());
  const httpPlugin = isNative && capacitor.Plugins && capacitor.Plugins.CapacitorHttp;

  if (httpPlugin) {
    const response = await httpPlugin.post({ url, headers, data: bodyObject });
    if (response.status < 200 || response.status >= 300) {
      const message = (response.data && response.data.error && response.data.error.message) || `Erro ${response.status} na API da IA`;
      throw new Error(message);
    }
    return response.data;
  }

  // Fora do app nativo (ex.: este mesmo código rodando num navegador comum)
  // não existe esse atalho -- sujeito ao mesmo bloqueio de CORS nesse caso.
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(bodyObject),
    signal: AbortSignal.timeout(20000),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = (data && data.error && data.error.message) || `Erro ${response.status} na API da IA`;
    throw new Error(message);
  }
  return data;
}

// --- Chamada à API do ChatGPT (OpenAI) ---
//
// Chat Completions -- a OpenAI recomenda a "Responses API" (mais nova) pra
// projetos novos, mas a própria documentação confirma que, pra chamadas
// avulsas e simples como esta, a Chat Completions continua plenamente
// suportada; preferi o formato mais antigo e estável por segurança (ver
// decisão de usar o generateContent do Gemini pelo mesmo motivo). Modelo
// "nano": o mais rápido e barato da linha GPT-5.
const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";
const OPENAI_MODEL = "gpt-5-nano";

async function callOpenAiAPI(apiKey, systemPrompt, userPrompt) {
  const data = await nativeHttpPost(
    OPENAI_API_URL,
    { authorization: `Bearer ${apiKey}` },
    {
      model: OPENAI_MODEL,
      // Modelos da linha GPT-5 rejeitam "max_tokens" (precisa ser
      // "max_completion_tokens") e podem devolver resposta vazia se o
      // orçamento de tokens for consumido todo pelo raciocínio interno --
      // "reasoning_effort: minimal" evita isso numa tarefa simples como esta.
      max_completion_tokens: 2048,
      reasoning_effort: "minimal",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }
  );

  const text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!text) throw new Error("A IA não devolveu nenhum texto");
  return text;
}

// --- Chamada à API do DeepSeek ---
//
// API compatível com o formato da OpenAI (mesmo formato de requisição/
// resposta), só muda o endereço e o modelo.
const DEEPSEEK_API_URL = "https://api.deepseek.com/chat/completions";
const DEEPSEEK_MODEL = "deepseek-v4-flash";

async function callDeepSeekAPI(apiKey, systemPrompt, userPrompt) {
  const data = await nativeHttpPost(
    DEEPSEEK_API_URL,
    { authorization: `Bearer ${apiKey}` },
    {
      model: DEEPSEEK_MODEL,
      max_tokens: 1024,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }
  );

  const text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!text) throw new Error("A IA não devolveu nenhum texto");
  return text;
}

// Metadados de cada provedor suportado -- usados tanto pela tela de
// configurações (abas, link pra criar chave, placeholder) quanto pra
// escolher qual função de chamada usar.
const AI_PROVIDERS = {
  claude: {
    label: "Claude",
    keyUrl: "https://console.anthropic.com/settings/keys",
    placeholder: "sk-ant-...",
    call: callClaudeAPI,
  },
  gemini: {
    label: "Gemini",
    keyUrl: "https://aistudio.google.com/app/apikey",
    placeholder: "AIza...",
    call: callGeminiAPI,
  },
  openai: {
    label: "ChatGPT",
    keyUrl: "https://platform.openai.com/api-keys",
    placeholder: "sk-...",
    call: callOpenAiAPI,
  },
  deepseek: {
    label: "DeepSeek",
    keyUrl: "https://platform.deepseek.com/api_keys",
    placeholder: "sk-...",
    call: callDeepSeekAPI,
  },
};

async function callAiProvider(provider, apiKey, systemPrompt, userPrompt) {
  return AI_PROVIDERS[provider].call(apiKey, systemPrompt, userPrompt);
}

// Entre os provedores que o usuário já configurou (tem chave salva), qual
// usar nos recursos de IA do app -- segue a preferência salva (ver tela de
// configurações) quando ela ainda aponta pra um provedor com chave; senão,
// cai no primeiro configurado nesta ordem fixa. Retorna null se nenhum
// provedor tiver chave configurada.
const AI_ACTIVE_PROVIDER_STORAGE_KEY = "ingles-biblia.ai-active-provider";

async function getActiveAiProvider() {
  const configured = [];
  for (const provider of Object.keys(AI_PROVIDERS)) {
    if (await getAiApiKey(provider)) configured.push(provider);
  }
  if (configured.length === 0) return null;

  let preferred = null;
  try {
    preferred = localStorage.getItem(AI_ACTIVE_PROVIDER_STORAGE_KEY);
  } catch (err) {
    // localStorage indisponível -- segue sem preferência salva
  }
  return configured.includes(preferred) ? preferred : configured[0];
}

// Pede pra IA explicar o TRECHO selecionado (não o versículo inteiro),
// usando o versículo completo (inglês + português) só como contexto. A
// resposta vem organizada em 4 seções fixas, que depois são separadas por
// parseAiPassageExplanation -- formato pedido no próprio prompt, sem
// depender de "structured outputs" pra manter a chamada simples (raw HTTP).
const AI_UNDERSTAND_SYSTEM_PROMPT = `Você ajuda um estudante brasileiro de inglês que está lendo a Bíblia a entender um TRECHO específico que ele selecionou dentro de um versículo.
Responda SEMPRE em português do Brasil, de forma direta e didática, sem saudação nem comentário fora do pedido.
Organize a resposta EXATAMENTE nestas 4 seções, cada uma numa linha própria, com o cabeçalho entre colchetes seguido de dois-pontos:
[TRADUÇÃO]: a tradução natural do TRECHO selecionado para o português (não o versículo inteiro, só o trecho).
[SIGNIFICADO]: o que o trecho quer dizer nesse contexto, em 1 a 3 frases simples.
[GRAMÁTICA]: 1 ou 2 observações gramaticais relevantes sobre esse trecho em inglês (tempo verbal, estrutura, palavra arcaica, etc.) -- só o que for realmente útil pra quem está aprendendo; se não houver nada relevante, escreva apenas "Nada digno de nota aqui.".
[EXEMPLO]: uma frase curta e simples em inglês moderno usando a mesma estrutura ou palavra-chave do trecho, seguida da tradução em português entre parênteses.
Não adicione nenhuma seção além dessas 4. Nunca invente um fato bíblico ou linguístico do qual você não tenha certeza -- nesse caso, diga que não tem certeza em vez de inventar.`;

function buildPassagePrompt(context) {
  const enText = getEnglishText(context.verse);
  const ptText = context.verse.pt;
  const lines = [
    `Referência: ${context.book.pt} ${context.chapter}:${context.verseNumber}`,
    `Versículo completo em inglês: "${enText}"`,
  ];
  if (ptText) lines.push(`Versículo completo em português (tradução já existente, de referência): "${ptText}"`);
  lines.push(`Trecho selecionado pelo usuário dentro desse versículo: "${context.selectedText}"`);
  return lines.join("\n");
}

const AI_PASSAGE_SECTION_LABELS = {
  TRADUÇÃO: "Tradução",
  SIGNIFICADO: "Significado",
  GRAMÁTICA: "Gramática",
  EXEMPLO: "Exemplo",
};

function parseAiPassageExplanation(text) {
  const pattern = /\[(TRADUÇÃO|SIGNIFICADO|GRAMÁTICA|EXEMPLO)\]:\s*/g;
  const matches = [...text.matchAll(pattern)];
  const sections = {};
  for (let i = 0; i < matches.length; i++) {
    const name = matches[i][1];
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
    sections[name] = text.slice(start, end).trim();
  }
  return sections;
}

function buildAiUnderstandSection(providerLabel, bodyBuilder) {
  return buildUnderstandItem(`✨ Explicação da IA (${providerLabel})`, bodyBuilder, true);
}

function buildAiLoadingSection(providerLabel) {
  return buildAiUnderstandSection(providerLabel, (body) => {
    const p = document.createElement("p");
    p.textContent = "Pensando…";
    body.appendChild(p);
  });
}

function buildAiResultSection(providerLabel, parsedSections, rawText) {
  return buildAiUnderstandSection(providerLabel, (body) => {
    let anySection = false;
    for (const [key, label] of Object.entries(AI_PASSAGE_SECTION_LABELS)) {
      if (!parsedSections[key]) continue;
      anySection = true;
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      p.appendChild(strong);
      p.appendChild(document.createTextNode(parsedSections[key]));
      body.appendChild(p);
    }
    if (!anySection) {
      const p = document.createElement("p");
      p.textContent = rawText;
      body.appendChild(p);
    }
    const disclaimer = document.createElement("p");
    disclaimer.className = "understand-ai-disclaimer";
    disclaimer.textContent = `Gerado por IA (${providerLabel}) — pode conter erros, confira com atenção.`;
    body.appendChild(disclaimer);
  });
}

function buildAiErrorSection(providerLabel, message) {
  return buildAiUnderstandSection(providerLabel, (body) => {
    const p = document.createElement("p");
    p.textContent = `Não foi possível obter a explicação da IA agora (${message}). A análise abaixo continua disponível normalmente.`;
    body.appendChild(p);
  });
}

// Busca a tradução de uma palavra do vocabulário que ficou sem tradução
// salva (ex.: entradas antigas, de antes de uma correção, ou uma falha
// pontual da API na hora de salvar). Evita duas buscas em paralelo para a
// mesma palavra caso ela apareça em mais de um lugar (vocabulário e
// flashcards) ao mesmo tempo.
const pendingTranslationBackfills = new Set();

function backfillTranslation(word, onResolve, onReject) {
  if (pendingTranslationBackfills.has(word)) return;
  pendingTranslationBackfills.add(word);
  translateWord(word, "en", "pt")
    .then((translation) => {
      pendingTranslationBackfills.delete(word);
      onResolve(translation);
    })
    .catch(() => {
      pendingTranslationBackfills.delete(word);
      if (onReject) onReject();
    });
}

// Evita que a resposta de um clique antigo (ainda em andamento) sobrescreva
// o popup depois que o usuário já clicou em outra palavra.
let activeWordRequestId = 0;

async function handleWordActivate(span) {
  if (!selectionBarEl.hidden) hideSelectionBar();
  document.querySelectorAll(".word--active").forEach((el) => el.classList.remove("word--active"));
  span.classList.add("word--active");

  const word = span.dataset.word;
  const lang = span.dataset.lang;
  const requestId = ++activeWordRequestId;

  if (lang === "en") {
    speakWord(word);
  }

  showWordPopup(word, lang, null, true);

  try {
    const translation =
      lang === "en" ? await translateWord(word, "en", "pt") : await translateWord(word, "pt", "en");
    if (lang === "en") updateVocabularyTranslation(word, translation);
    if (requestId !== activeWordRequestId) return;
    if (!wordPopupEl.hidden) showWordPopup(word, lang, translation, false);
  } catch (err) {
    if (requestId !== activeWordRequestId) return;
    if (!wordPopupEl.hidden) showWordPopup(word, lang, null, false);
  }
}

function handleVersesClick(event) {
  const span = event.target.closest(".word");
  if (!span) return;
  handleWordActivate(span);
}

function handleVersesKeydown(event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  const span = event.target.closest(".word");
  if (!span) return;
  event.preventDefault();
  handleWordActivate(span);
}

for (const versesEl of [versesEnEl, versesPtEl, lessonPromptEl]) {
  versesEl.addEventListener("click", handleVersesClick);
  versesEl.addEventListener("keydown", handleVersesKeydown);
}

wordPopupBackdropEl.addEventListener("click", closeActivePopup);
wordPopupCloseEl.addEventListener("click", hideWordPopup);
wordPopupSaveEl.addEventListener("click", handleSaveWordClick);

// --- "Entender trecho": segunda camada de interação além do toque em
// palavra — seleção de um trecho (palavra, expressão ou parte da frase) no
// texto em inglês, que abre um painel de análise contextual. Não interfere
// no toque simples (que continua indo por "click" em handleVersesClick):
// uma seleção de texto dispara "selectionchange", nunca "click". ---

let pendingSelectionContext = null;
let currentUnderstandContext = null;

// Só reconhece uma seleção válida quando: não está vazia, começa e termina
// dentro do mesmo versículo, esse versículo está na coluna em inglês, e (no
// layout "Traduzido", onde a tradução em português fica dentro do mesmo
// card que o inglês) fora da caixa de tradução.
// Seleção dentro do enunciado de um exercício de frase (Lições), só quando
// o enunciado está em inglês -- é o mesmo texto/versículo já usado pra
// montar a pergunta, então dá pra reaproveitar a análise de "Entender
// trecho" sem nenhuma consulta nova.
function getLessonSelectionContext(selectedText) {
  const exercise = currentLessonExercises[currentLessonIndex];
  if (!exercise || (exercise.type !== "sentence" && exercise.type !== "phrase") || exercise.promptLang !== "en") return null;
  if (!exercise.verse || !exercise.book) return null;

  return {
    selectedText: selectedText.trim(),
    book: exercise.book,
    chapter: exercise.chapter,
    verseNumber: exercise.verseNumber,
    verse: exercise.verse,
  };
}

function getSelectionContext() {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) return null;

  const selectedText = selection.toString();
  if (!normalizePhrase(selectedText)) return null;

  const toElement = (node) => (node && node.nodeType === Node.TEXT_NODE ? node.parentElement : node);
  const anchorEl = toElement(selection.anchorNode);
  const focusEl = toElement(selection.focusNode);
  if (!anchorEl || !focusEl) return null;

  if (lessonPromptEl.contains(anchorEl) && lessonPromptEl.contains(focusEl)) {
    return getLessonSelectionContext(selectedText);
  }

  if (!currentChapterData) return null;

  const anchorVerseEl = anchorEl.closest(".verse");
  const focusVerseEl = focusEl.closest(".verse");
  if (!anchorVerseEl || anchorVerseEl !== focusVerseEl) return null;
  if (!versesEnEl.contains(anchorVerseEl)) return null;
  if (anchorEl.closest(".verse-translation") || focusEl.closest(".verse-translation")) return null;

  const verseKey = anchorVerseEl.dataset.verseKey || "";
  const verseNumber = Number(verseKey.slice(verseKey.lastIndexOf("-") + 1));
  const verse = currentChapterData.verses.find((v) => v.number === verseNumber);
  if (!verse) return null;

  return {
    selectedText: selectedText.trim(),
    book: currentChapterData.book,
    chapter: currentChapterData.chapter,
    verseNumber,
    verse,
  };
}

function hideSelectionBar() {
  selectionBarEl.hidden = true;
  pendingSelectionContext = null;
}

// Mostra o popup longe do dedo (que está em cima da seleção, geralmente no
// meio da tela) em vez de sempre no centro: se a seleção está na metade de
// cima da tela, o popup aparece embaixo, e vice-versa -- nunca colado na
// borda inferior (não é uma barra de rodapé), sempre numa área de destaque
// bem visível.
function positionSelectionBarAwayFromTouch() {
  selectionBarEl.classList.remove("selection-bar--top", "selection-bar--bottom");

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  const rect = selection.getRangeAt(0).getBoundingClientRect();
  if (!rect || (rect.top === 0 && rect.bottom === 0)) return;

  const selectionMiddle = (rect.top + rect.bottom) / 2;
  const viewportMiddle = window.innerHeight / 2;
  selectionBarEl.classList.add(selectionMiddle < viewportMiddle ? "selection-bar--bottom" : "selection-bar--top");
}

function handleSelectionChange() {
  const readingVisible = !readingContainerEl.hidden;
  const lessonExerciseVisible = !lessonsOverlayEl.hidden && !lessonsExerciseEl.hidden;
  if ((!readingVisible && !lessonExerciseVisible) || !understandOverlayEl.hidden) return;

  const context = getSelectionContext();
  if (!context) {
    hideSelectionBar();
    return;
  }

  pendingSelectionContext = context;
  selectionBarTextEl.textContent = `"${context.selectedText}"`;
  positionSelectionBarAwayFromTouch();
  selectionBarEl.hidden = false;
}

document.addEventListener("selectionchange", handleSelectionChange);
selectionBarCloseBtnEl.addEventListener("click", () => {
  window.getSelection().removeAllRanges();
  hideSelectionBar();
});

// --- Painel "Entender trecho": monta a análise a partir dos dicionários
// locais (ver getContextualAnalysis) em seções expansíveis, seguindo a
// hierarquia pedida: primeiro o significado, depois como a expressão
// funciona, depois o contraste com o inglês moderno, depois comparar
// versões. Sem IA/rede: tudo roda na hora, offline.

function buildUnderstandItem(title, bodyBuilder, isOpen) {
  const item = document.createElement("div");
  item.className = "understand-item" + (isOpen ? " is-open" : "");

  const header = document.createElement("button");
  header.type = "button";
  header.className = "understand-item-header";
  header.setAttribute("aria-expanded", String(!!isOpen));

  const titleSpan = document.createElement("span");
  titleSpan.textContent = title;
  const chevron = document.createElement("span");
  chevron.className = "understand-item-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = "▾";
  header.append(titleSpan, chevron);

  const body = document.createElement("div");
  body.className = "understand-item-body";
  body.hidden = !isOpen;
  bodyBuilder(body);

  header.addEventListener("click", () => {
    const willOpen = body.hidden;
    body.hidden = !willOpen;
    header.setAttribute("aria-expanded", String(willOpen));
    item.classList.toggle("is-open", willOpen);
  });

  item.append(header, body);
  return item;
}

function buildUnderstandExampleEl(example) {
  const box = document.createElement("div");
  box.className = "understand-example";
  const enP = document.createElement("p");
  enP.className = "understand-example-en";
  enP.textContent = example.en;
  const ptP = document.createElement("p");
  ptP.className = "understand-example-pt";
  ptP.textContent = example.pt;
  box.append(enP, ptP);
  return box;
}

function buildListenButton(text) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "understand-listen-btn";
  btn.innerHTML = ICON_LISTEN + " Ouvir";
  btn.addEventListener("click", () => speakText(text));
  return btn;
}

const ICON_SEARCH =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.6" y2="16.6"/></svg>';

// Quando a análise local não tem um "significado" direto pro trecho, em
// vez de só avisar que não achamos nada, oferece um link pra pesquisa do
// Google -- o usuário decide se quer consultar por conta própria. É só um
// link comum, aberto numa aba nova pelo navegador: o app não chama nenhuma
// IA/API por trás disso.
//
// A busca sem aspas ao redor do trecho (igual ao "Pesquisa na Web" nativo
// do celular) é o que faz o Google mostrar respostas mais ricas com mais
// frequência -- colocar aspas força busca por correspondência exata e
// tende a esconder esses recursos. As palavras extras (meaning/grammar/
// translation/Bible context) pedem pro Google cobrir mais ângulos.
//
// "udm=50" abre direto na aba "Modo IA" do Google (o mesmo modo que a
// pessoa escolheria manualmente na busca) em vez da aba "Tudo": nos testes,
// a aba "Tudo" falhava em gerar a "Visão geral por IA" com frequência
// ("Não é possível gerar... Tente de novo mais tarde"), enquanto o Modo IA
// respondia de forma confiável, com uma resposta estruturada (significado,
// gramática, tradução). Esse parâmetro não é documentado oficialmente pelo
// Google e pode mudar sem aviso -- se um dia parar de funcionar, o pior
// caso é cair de volta numa busca comum (não quebra a página).
function buildExternalSearchLink(context) {
  const query = `${context.selectedText} meaning grammar Portuguese translation Bible context`;
  const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&udm=50`;

  const link = document.createElement("a");
  link.className = "understand-search-link";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.innerHTML = `${ICON_SEARCH} Pesquisar tradução, gramática e mais`;
  return link;
}

// Uma palavra de cada vez, com tradução: primeiro tenta os recursos 100%
// locais (cache já buscado antes, glossário de arcaísmos, vocabulário
// salvo pelo usuário); só recorre à rede (translateWord, como o popup de
// palavra já faz) quando nenhum deles tem a resposta. Cada palavra também
// ganha seu próprio botão de ouvir, reaproveitando speakText().
function buildKeyVocabularySection(keyVocabulary) {
  return buildUnderstandItem("Palavras importantes", (body) => {
    const list = document.createElement("div");
    list.className = "understand-keywords-list";

    for (const word of keyVocabulary) {
      const row = document.createElement("div");
      row.className = "understand-keyword-row";

      const listenBtn = document.createElement("button");
      listenBtn.type = "button";
      listenBtn.className = "understand-keyword-listen";
      listenBtn.setAttribute("aria-label", `Ouvir "${word}"`);
      listenBtn.innerHTML = ICON_LISTEN;
      listenBtn.addEventListener("click", () => speakText(word));

      const wordSpan = document.createElement("span");
      wordSpan.className = "understand-keyword-word";
      wordSpan.textContent = word;

      const translationSpan = document.createElement("span");
      translationSpan.className = "understand-keyword-translation";

      const localTranslation = lookupLocalTranslation(word);
      if (localTranslation) {
        translationSpan.textContent = localTranslation;
      } else {
        translationSpan.textContent = "traduzindo…";
        translateWord(word, "en", "pt")
          .then((translation) => {
            translationSpan.textContent = translation;
          })
          .catch(() => {
            translationSpan.textContent = "tradução não encontrada";
          });
      }

      row.append(listenBtn, wordSpan, translationSpan);
      list.appendChild(row);
    }

    body.appendChild(list);
  });
}

function buildGrammarSection(grammarNotes) {
  return buildUnderstandItem("Como o trecho é construído", (body) => {
    for (const note of grammarNotes) {
      const label = document.createElement("p");
      label.innerHTML = `<strong>${note.label}</strong>`;
      const explanation = document.createElement("p");
      explanation.textContent = note.explanation;
      body.append(label, explanation);
    }
  });
}

// Monta o painel em camadas: cada seção só aparece quando há informação
// confiável pra mostrar (ver getContextualAnalysis). Não encontrar uma
// expressão cadastrada não significa mais "nada para explicar" -- ainda
// sobra vocabulário, gramática detectável, arcaísmos e comparação de
// versões na grande maioria dos trechos.
function renderUnderstandSections(context, analysis) {
  understandSectionsEl.innerHTML = "";
  const primaryExpression = analysis.expressionMatch;
  let hasDirectMeaning = false;

  // 1) Significado / tradução.
  if (primaryExpression) {
    hasDirectMeaning = true;
    understandSectionsEl.appendChild(
      buildUnderstandItem(
        "O que isso significa?",
        (body) => {
          const p = document.createElement("p");
          p.textContent = primaryExpression.meaning;
          body.appendChild(p);

          const literalP = document.createElement("p");
          literalP.innerHTML = `<strong>Literal:</strong> ${primaryExpression.literal}`;
          const naturalP = document.createElement("p");
          naturalP.innerHTML = `<strong>Natural:</strong> ${primaryExpression.natural}`;
          body.append(literalP, naturalP);
        },
        true
      )
    );
  } else if (analysis.isSingleWord) {
    hasDirectMeaning = true;
    const loadingId = `understand-word-${Date.now()}`;
    const item = buildUnderstandItem(
      "O que isso significa?",
      (body) => {
        const p = document.createElement("p");
        p.id = loadingId;
        p.textContent = "traduzindo…";
        body.appendChild(p);

        const note = document.createElement("p");
        note.innerHTML = "<strong>Atenção:</strong> tradução da palavra isolada, sem levar o resto da frase em conta.";
        body.appendChild(note);
      },
      true
    );
    understandSectionsEl.appendChild(item);

    const localTranslation = lookupLocalTranslation(context.selectedText.toLowerCase());
    if (localTranslation) {
      const el = document.getElementById(loadingId);
      if (el) el.textContent = localTranslation;
    } else {
      translateWord(context.selectedText.toLowerCase(), "en", "pt")
        .then((translation) => {
          const el = document.getElementById(loadingId);
          if (el) el.textContent = translation;
        })
        .catch(() => {
          const el = document.getElementById(loadingId);
          if (el) el.textContent = "tradução não encontrada";
        });
    }
  }

  // 2) Palavras importantes (análise palavra por palavra) -- não repetida
  // para uma seleção de uma palavra só, já coberta pela seção acima.
  if (analysis.keyVocabulary.length > 0) {
    understandSectionsEl.appendChild(buildKeyVocabularySection(analysis.keyVocabulary));
  }

  // 3) Como o trecho é construído (gramática detectável com segurança).
  if (analysis.grammar.length > 0) {
    understandSectionsEl.appendChild(buildGrammarSection(analysis.grammar));
  }

  // 4) Como essa expressão funciona?
  if (primaryExpression) {
    understandSectionsEl.appendChild(
      buildUnderstandItem(`Como essa expressão funciona? (${primaryExpression.type})`, (body) => {
        const p = document.createElement("p");
        p.textContent = primaryExpression.why;
        body.appendChild(p);
      })
    );
  }

  // 5) Por que o inglês foi escrito assim? (inglês bíblico x moderno)
  if (analysis.archaicWords.length > 0) {
    understandSectionsEl.appendChild(
      buildUnderstandItem("Por que o inglês foi escrito assim?", (body) => {
        const intro = document.createElement("p");
        intro.innerHTML = "<strong>Inglês bíblico/arcaico</strong> — não é assim que se fala hoje.";
        body.appendChild(intro);

        for (const { word, modern } of analysis.archaicWords) {
          const row = document.createElement("p");
          row.innerHTML = modern
            ? `<strong>${word}</strong> → em inglês moderno: <strong>${modern}</strong>`
            : `<strong>${word}</strong> — provável forma arcaica`;
          body.appendChild(row);
        }
      })
    );
  }

  // 6) Como eu diria isso hoje? (exemplo moderno)
  if (primaryExpression && primaryExpression.modernExample) {
    understandSectionsEl.appendChild(
      buildUnderstandItem("Como eu diria isso hoje?", (body) => {
        const label = document.createElement("p");
        label.innerHTML = `<strong>Expressão encontrada:</strong> ${primaryExpression.display}`;
        body.appendChild(label);
        body.appendChild(buildUnderstandExampleEl(primaryExpression.modernExample));
        body.appendChild(buildListenButton(primaryExpression.modernExample.en));
      })
    );
  }

  // 7) Comparar versões (sempre disponível: os dados das 3 versões já vêm
  // juntos no capítulo carregado) -- com as diferenças de vocabulário
  // encontradas entre elas, quando houver.
  understandSectionsEl.appendChild(
    buildUnderstandItem("Comparar versões (BBE · WEB · KJV)", (body) => {
      const list = document.createElement("div");
      list.className = "understand-versions-list";
      for (const key of ["bbe", "web", "kjv"]) {
        const row = document.createElement("div");
        row.className = "understand-version-row";
        const badge = document.createElement("span");
        badge.className = `version-guide-badge version-guide-badge--${key}`;
        badge.textContent = EN_VERSIONS[key].label;
        const text = document.createElement("p");
        text.className = "understand-version-text";
        text.textContent = context.verse[EN_VERSIONS[key].field] || context.verse.en;
        row.append(badge, text);
        list.appendChild(row);
      }
      body.appendChild(list);

      if (analysis.versionComparisonNotes.length > 0) {
        for (const note of analysis.versionComparisonNotes) {
          const p = document.createElement("p");
          p.textContent = note;
          body.appendChild(p);
        }
      }
    })
  );

  // Sem um "significado" direto pro trecho (nem expressão cadastrada, nem
  // palavra única), em vez de só avisar que a análise local não achou
  // nada, oferece um link pra pesquisar o trecho na internet -- nunca
  // escondendo as informações locais que já apareceram acima (palavras
  // importantes, gramática, arcaísmos, comparação de versões).
  understandFallbackEl.innerHTML = "";
  if (hasDirectMeaning) {
    understandFallbackEl.hidden = true;
  } else {
    understandFallbackEl.hidden = false;
    understandFallbackEl.appendChild(buildExternalSearchLink(context));
  }
}

async function openUnderstandPanel() {
  if (!pendingSelectionContext) return;
  const context = pendingSelectionContext;
  currentUnderstandContext = context;

  const version = EN_VERSIONS[currentEnVersion];
  understandVersionBadgeEl.textContent = version.label;
  understandVersionBadgeEl.className = `version-guide-badge version-guide-badge--${currentEnVersion}`;
  understandReferenceEl.textContent = `${context.book.pt} ${context.chapter}:${context.verseNumber}`;
  understandSelectedTextEl.textContent = context.selectedText;

  const analysis = getContextualAnalysis(context);
  currentUnderstandContext.analysis = analysis;
  renderUnderstandSections(context, analysis);

  understandAiBtnEl.disabled = false;
  understandAiBtnEl.hidden = true; // só aparece se houver chave configurada, checado abaixo

  window.getSelection().removeAllRanges();
  hideSelectionBar();
  understandOverlayEl.hidden = false;

  const activeProvider = await getActiveAiProvider();
  // Evita reaparecer o botão fora de hora caso o usuário já tenha fechado
  // o painel (ou aberto outro trecho) enquanto essa checagem rodava.
  if (currentUnderstandContext !== context) return;
  understandAiBtnEl.hidden = !activeProvider;
  if (activeProvider) understandAiBtnEl.textContent = `✨ Perguntar à IA (${AI_PROVIDERS[activeProvider].label})`;
}

function closeUnderstandPanel() {
  understandOverlayEl.hidden = true;
  understandSectionsEl.innerHTML = "";
  currentUnderstandContext = null;
}

// Só aparece quando o usuário tem pelo menos um provedor de IA configurado
// (ver openUnderstandPanel) -- sem chave nenhuma, o painel continua
// exatamente como sempre foi (análise local + link de busca no Google
// quando necessário).
understandAiBtnEl.addEventListener("click", async () => {
  if (!currentUnderstandContext) return;
  const context = currentUnderstandContext;

  const activeProvider = await getActiveAiProvider();
  if (!activeProvider) {
    understandAiBtnEl.hidden = true;
    return;
  }
  const apiKey = await getAiApiKey(activeProvider);
  if (!apiKey) {
    understandAiBtnEl.hidden = true;
    return;
  }

  understandAiBtnEl.disabled = true;
  understandAiBtnEl.textContent = "Pensando…";

  const loadingItem = buildAiLoadingSection(AI_PROVIDERS[activeProvider].label);
  understandSectionsEl.prepend(loadingItem);

  try {
    const rawText = await callAiProvider(activeProvider, apiKey, AI_UNDERSTAND_SYSTEM_PROMPT, buildPassagePrompt(context));
    const parsed = parseAiPassageExplanation(rawText);
    if (currentUnderstandContext === context) {
      loadingItem.replaceWith(buildAiResultSection(AI_PROVIDERS[activeProvider].label, parsed, rawText));
      // A IA já cobre tradução/significado/gramática -- o link de busca no
      // Google só servia pra isso quando a análise local não tinha nada.
      understandFallbackEl.hidden = true;
    }
  } catch (err) {
    if (currentUnderstandContext === context) {
      loadingItem.replaceWith(buildAiErrorSection(AI_PROVIDERS[activeProvider].label, err.message || "erro desconhecido"));
    }
  } finally {
    if (currentUnderstandContext === context) {
      understandAiBtnEl.disabled = false;
      understandAiBtnEl.textContent = "✨ Perguntar de novo";
    }
  }
});

selectionBarUnderstandBtnEl.addEventListener("click", openUnderstandPanel);
understandBackdropEl.addEventListener("click", closeUnderstandPanel);
understandCloseBtnEl.addEventListener("click", closeUnderstandPanel);
understandListenBtnEl.addEventListener("click", () => {
  if (currentUnderstandContext) speakText(currentUnderstandContext.selectedText);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !understandOverlayEl.hidden) closeUnderstandPanel();
});

// Salva a expressão no mesmo armazenamento do vocabulário de palavras
// (VOCABULARY_STORAGE_KEY), com "type:phrase" pra diferenciar na exibição.
// Entradas antigas (sem esse campo) continuam sendo tratadas como palavra
// normalmente — não precisou mudar loadVocabulary/saveVocabulary.
function recordPhraseSave(context, analysis) {
  const primaryExpression = analysis.expressions[0] || null;
  const list = loadVocabulary();
  const existing = list.find((entry) => entry.type === "phrase" && entry.word === context.selectedText);

  const translation = primaryExpression ? primaryExpression.natural : null;
  const reference = `${context.book.pt} ${context.chapter}:${context.verseNumber}`;

  if (existing) {
    existing.timesClicked = (existing.timesClicked || 1) + 1;
    if (translation) existing.translation = translation;
  } else {
    list.unshift({
      word: context.selectedText,
      translation,
      type: "phrase",
      reference,
      version: currentEnVersion,
      verseText: getEnglishText(context.verse),
      modernExample: primaryExpression ? primaryExpression.modernExample : null,
      book: context.book.pt,
      chapter: context.chapter,
      savedAt: Date.now(),
      timesClicked: 1,
      color: "blue",
    });
  }

  saveVocabulary(list);
  renderVocabularyBadge();
  if (!vocabularyViewEl.hidden) renderVocabularyList();
  showToast("Expressão salva no vocabulário");
}

understandSaveBtnEl.addEventListener("click", () => {
  if (!currentUnderstandContext) return;
  recordPhraseSave(currentUnderstandContext, currentUnderstandContext.analysis);
});

notePopupCloseEl.addEventListener("click", closeNotePopup);
notePopupSaveEl.addEventListener("click", handleNoteSave);
notePopupDeleteEl.addEventListener("click", handleNoteDelete);

sharePopupCloseEl.addEventListener("click", closeSharePopup);
shareFontSliderEl.addEventListener("input", () => {
  currentShareFontSize = Number(shareFontSliderEl.value);
  drawShareCard();
});
shareFontDecreaseEl.addEventListener("click", () => changeShareFontSize(-2));
shareFontIncreaseEl.addEventListener("click", () => changeShareFontSize(2));
// Trava contra clique duplo NO MESMO botão -- sem isso, tocar duas vezes
// enquanto a 1ª chamada nativa ainda está em andamento disparava uma 2ª
// chamada concorrente. Cada botão trava só a si mesmo (não o outro): Baixar
// (ImageSaver) e Compartilhar (Filesystem+Share) são dois plugins nativos
// totalmente independentes agora, sem nenhum recurso em comum entre eles --
// e Share.share() em particular só resolve quando o usuário termina de
// escolher um app no menu nativo (pode levar vários segundos de verdade, sem
// ser trava nenhuma, ver comentário em shareNativeFile). Travar os dois
// botões juntos fazia "Baixar" parecer travado/acionado toda vez que
// "Compartilhar" ficava esperando o usuário decidir no menu.
function guardShareAction(button, handler) {
  return async () => {
    if (button.disabled) return;
    button.disabled = true;
    try {
      await handler();
    } finally {
      button.disabled = false;
    }
  };
}

shareDownloadBtnEl.addEventListener("click", guardShareAction(shareDownloadBtnEl, downloadShareImage));
shareNativeBtnEl.addEventListener("click", guardShareAction(shareNativeBtnEl, shareCardNatively));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeActivePopup();
});

for (const column of document.querySelectorAll(".column")) {
  column.addEventListener("scroll", hideWordPopup, { passive: true });
  column.addEventListener("scroll", hideSelectionBar, { passive: true });
}

// No layout empilhado (retrato), cada coluna rola de forma independente;
// sincronizamos pela proporção rolada para o outro lado acompanhar junto.
// Em telas largas as colunas não têm scroll próprio (a página toda rola),
// então esses eventos simplesmente não disparam ali.
//
// Em vez de uma flag por tempo (que pode falhar com muitos eventos de
// scroll em sequência durante um gesto de toque), comparamos a proporção
// atual dos dois lados: só corrigimos quando elas realmente divergem, o
// que também impede o loop de retroalimentação entre os dois listeners.
function syncScroll(source, target) {
  const sourceRange = source.scrollHeight - source.clientHeight;
  const targetRange = target.scrollHeight - target.clientHeight;
  if (sourceRange <= 0 || targetRange <= 0) return;

  const sourceRatio = source.scrollTop / sourceRange;
  const targetRatio = target.scrollTop / targetRange;
  if (Math.abs(sourceRatio - targetRatio) < 0.001) return;

  target.scrollTop = sourceRatio * targetRange;
}

columnEnEl.addEventListener("scroll", () => syncScroll(columnEnEl, columnPtEl), { passive: true });
columnPtEl.addEventListener("scroll", () => syncScroll(columnPtEl, columnEnEl), { passive: true });

// Em telas pequenas as colunas empilham e é a página inteira que rola,
// não os elementos .column individualmente.
window.addEventListener("scroll", hideWordPopup, { passive: true });
window.addEventListener("resize", hideWordPopup);

// --- Vocabulário salvo (localStorage) ---

const VOCABULARY_STORAGE_KEY = "ingles-biblia.vocabulary";

function loadVocabulary() {
  try {
    const raw = localStorage.getItem(VOCABULARY_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

function saveVocabulary(list) {
  localStorage.setItem(VOCABULARY_STORAGE_KEY, JSON.stringify(list));
}

// Salva a palavra no vocabulário com a cor escolhida no popup (ou atualiza a
// cor se a palavra já estava salva). Chamado só ao apertar "Salvar", para a
// cor no texto reagir na hora. A tradução vem do que já estava mostrado no
// popup no momento do clique (se ainda não tinha carregado, fica null e é
// preenchida depois por updateVocabularyTranslation).
function recordWordClick(word, color, translation) {
  const list = loadVocabulary();
  const existing = list.find((entry) => entry.word === word && (entry.type || "word") === "word");

  if (existing) {
    existing.timesClicked = (existing.timesClicked || 1) + 1;
    existing.color = color;
    if (translation) existing.translation = translation;
  } else {
    list.unshift({
      word,
      translation: translation || null,
      book: currentSource.book,
      chapter: currentSource.chapter,
      savedAt: Date.now(),
      timesClicked: 1,
      color,
    });
  }

  saveVocabulary(list);
  renderVocabularyBadge();
  if (!vocabularyViewEl.hidden) renderVocabularyList();
  applyWordHistoryStyles();
}

// Preenche a tradução assim que ela chega, sem mexer na contagem de cliques.
// Filtra por type (igual updatePhraseTranslation/removeFromVocabulary) pra
// não atualizar por engano uma expressão salva que coincida com o mesmo
// texto de uma palavra solta (ver recordWordClick).
function updateVocabularyTranslation(word, translation) {
  if (!translation) return;
  const list = loadVocabulary();
  const entry = list.find((e) => e.word === word && (e.type || "word") === "word");
  if (!entry || entry.translation === translation) return;

  entry.translation = translation;
  saveVocabulary(list);
  if (!vocabularyViewEl.hidden) renderVocabularyList();

  if (flashcardsMode === "vocabulary") {
    const deckEntry = flashcardsDeck.find((e) => e.word === word && (e.type || "word") === "word");
    if (deckEntry) deckEntry.translation = translation;
    if (!flashcardsViewEl.hidden && flashcardsDeck[flashcardsIndex] === deckEntry) {
      flashcardBackTextEl.textContent = translation;
    }
  }
}

// Igual a updateVocabularyTranslation, mas filtrando por type:"phrase" --
// evita atualizar por engano uma palavra salva que coincida com o mesmo
// texto de uma expressão (mesmo cuidado já tomado em removeFromVocabulary).
function updatePhraseTranslation(word, translation) {
  if (!translation) return;
  const list = loadVocabulary();
  const entry = list.find((e) => e.type === "phrase" && e.word === word);
  if (!entry || entry.translation === translation) return;

  entry.translation = translation;
  saveVocabulary(list);
  if (!vocabularyViewEl.hidden) renderVocabularyList();

  if (flashcardsMode === "vocabulary") {
    const deckEntry = flashcardsDeck.find((e) => e.type === "phrase" && e.word === word);
    if (deckEntry) deckEntry.translation = translation;
    if (!flashcardsViewEl.hidden && flashcardsDeck[flashcardsIndex] === deckEntry) {
      flashcardBackTextEl.textContent = translation;
    }
  }
}

// "type" é opcional pra não quebrar quem já chamava só com a palavra; ao
// remover uma expressão salva, passamos "phrase" pra não arriscar apagar
// por engano uma palavra solta que coincida com o mesmo texto.
function removeFromVocabulary(word, type) {
  const list = loadVocabulary().filter((entry) => {
    if (entry.word !== word) return true;
    if (type === undefined) return false;
    return (entry.type || "word") !== type;
  });
  saveVocabulary(list);
  renderVocabularyBadge();
  renderVocabularyList();
  applyWordHistoryStyles();
}

const WORD_COLOR_CLASSES = ["word--saved-blue", "word--saved-red", "word--saved-yellow", "word--saved-green"];

// Pinta no texto as palavras salvas no vocabulário com a cor escolhida no
// popup (some quando a palavra é apagada do vocabulário). Roda em toda
// palavra em inglês visível no capítulo atual.
function applyWordHistoryStyles() {
  const colors = {};
  for (const entry of loadVocabulary()) {
    colors[entry.word] = entry.color || "blue";
  }

  for (const span of document.querySelectorAll('.word[data-lang="en"]')) {
    span.classList.remove(...WORD_COLOR_CLASSES);
    const color = colors[span.dataset.word];
    if (color) span.classList.add(`word--saved-${color}`);
  }
}

function renderVocabularyBadge() {
  const count = loadVocabulary().length;
  vocabCountEl.textContent = String(count);
  vocabCountEl.hidden = count === 0;
}

function renderVocabularyList() {
  const list = loadVocabulary();
  const filterText = vocabularyFilterEl.value.trim().toLowerCase();
  const filteredList = filterText
    ? list.filter(
        (entry) =>
          entry.word.toLowerCase().includes(filterText) ||
          (entry.translation || "").toLowerCase().includes(filterText)
      )
    : list;

  vocabularyListEl.innerHTML = "";
  vocabularySearchEl.hidden = list.length === 0;
  vocabularyEmptyEl.hidden = list.length > 0;
  vocabularyNoMatchEl.hidden = list.length === 0 || filteredList.length > 0;

  for (const entry of filteredList) {
    const isPhrase = entry.type === "phrase";
    const li = document.createElement("li");
    li.className = isPhrase ? "vocabulary-item vocabulary-item--phrase" : "vocabulary-item";

    const wordEl = document.createElement("span");
    wordEl.className = isPhrase ? "vocabulary-word" : `vocabulary-word word--saved-${entry.color || "blue"}`;
    wordEl.textContent = entry.word;

    const translationEl = document.createElement("span");
    translationEl.className = "vocabulary-translation";
    if (entry.translation) {
      translationEl.textContent = entry.translation;
    } else if (isPhrase) {
      translationEl.textContent = "traduzindo…";
      backfillTranslation(
        entry.word,
        (translation) => updatePhraseTranslation(entry.word, translation),
        () => {
          translationEl.textContent = "tradução não encontrada";
        }
      );
    } else {
      translationEl.textContent = "traduzindo…";
      backfillTranslation(
        entry.word,
        (translation) => updateVocabularyTranslation(entry.word, translation),
        () => {
          translationEl.textContent = "tradução não encontrada";
        }
      );
    }

    const sourceEl = document.createElement("span");
    sourceEl.className = "vocabulary-source";
    sourceEl.textContent = isPhrase ? entry.reference || "" : entry.book ? `${entry.book} ${entry.chapter}` : "";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "vocabulary-remove";
    removeBtn.setAttribute("aria-label", `Remover "${entry.word}" do vocabulário`);
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => removeFromVocabulary(entry.word, isPhrase ? "phrase" : "word"));

    li.append(wordEl, translationEl, sourceEl, removeBtn);
    vocabularyListEl.appendChild(li);
  }
}

// --- Flashcards: treina com as palavras do vocabulário ou com os
// versículos favoritados, à escolha do usuário ---

const FLASHCARDS_EMPTY_MESSAGES = {
  vocabulary:
    'Nenhuma palavra salva ainda. Vá até a Leitura, toque em uma palavra em inglês e depois em "Salvar no vocabulário" para criar seus flashcards.',
  favorites:
    "Nenhum versículo favoritado ainda. Toque no coração de um versículo durante a leitura para adicioná-lo aqui e treinar com ele.",
};

let flashcardsMode = "vocabulary";
let flashcardsDeck = [];
let flashcardsIndex = 0;
let flashcardsFlipped = false;

function showFlashcard(index) {
  flashcardsIndex = index;
  flashcardsFlipped = false;

  const entry = flashcardsDeck[flashcardsIndex];
  const isVerseMode = flashcardsMode === "favorites";
  flashcardFrontEl.classList.toggle("flashcard-face--verse", isVerseMode);
  flashcardBackEl.classList.toggle("flashcard-face--verse", isVerseMode);

  if (isVerseMode) {
    const reference = `${entry.book} ${entry.chapter}:${entry.number}`;
    flashcardFrontRefEl.textContent = reference;
    flashcardFrontTextEl.textContent = entry.en;
    flashcardBackRefEl.textContent = reference;
    flashcardBackTextEl.textContent = entry.pt;
  } else {
    flashcardFrontRefEl.textContent = "";
    flashcardFrontTextEl.textContent = entry.word;
    flashcardBackRefEl.textContent = "";

    if (entry.translation) {
      flashcardBackTextEl.textContent = entry.translation;
    } else {
      flashcardBackTextEl.textContent = "traduzindo…";
      backfillTranslation(
        entry.word,
        (translation) => updateVocabularyTranslation(entry.word, translation),
        () => {
          if (flashcardsMode === "vocabulary" && flashcardsIndex === index) {
            flashcardBackTextEl.textContent = "tradução não encontrada";
          }
        }
      );
    }
  }

  flashcardFrontEl.hidden = false;
  flashcardBackEl.hidden = true;

  flashcardsProgressEl.textContent = `${flashcardsIndex + 1} / ${flashcardsDeck.length}`;
  flashcardsPrevEl.disabled = flashcardsIndex === 0;
  flashcardsNextEl.disabled = flashcardsIndex === flashcardsDeck.length - 1;
}

function flipCurrentFlashcard() {
  if (flashcardsDeck.length === 0) return;
  flashcardsFlipped = !flashcardsFlipped;
  flashcardFrontEl.hidden = flashcardsFlipped;
  flashcardBackEl.hidden = !flashcardsFlipped;
}

function goToFlashcard(delta) {
  const nextIndex = flashcardsIndex + delta;
  if (nextIndex < 0 || nextIndex >= flashcardsDeck.length) return;
  showFlashcard(nextIndex);
}

function shuffleFlashcards() {
  for (let i = flashcardsDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flashcardsDeck[i], flashcardsDeck[j]] = [flashcardsDeck[j], flashcardsDeck[i]];
  }
  showFlashcard(0);
}

function renderFlashcards() {
  flashcardsDeck =
    flashcardsMode === "favorites"
      ? Object.values(loadFavorites())
          // Versículos sem tradução nesta edição da Bíblia Livre (verse.pt
          // nulo) ficam fora do baralho: o aviso de "não disponível" não
          // deve virar cartão de flashcard como se fosse a tradução.
          .filter((entry) => entry.pt)
          .sort((a, b) => b.savedAt - a.savedAt)
      : loadVocabulary();

  const hasCards = flashcardsDeck.length > 0;
  flashcardsEmptyEl.textContent = FLASHCARDS_EMPTY_MESSAGES[flashcardsMode];
  flashcardsEmptyEl.hidden = hasCards;
  flashcardsPanelEl.hidden = !hasCards;
  if (hasCards) showFlashcard(0);
}

flashcardEl.addEventListener("click", flipCurrentFlashcard);
flashcardsFlipEl.addEventListener("click", flipCurrentFlashcard);
flashcardsPrevEl.addEventListener("click", () => goToFlashcard(-1));
flashcardsNextEl.addEventListener("click", () => goToFlashcard(1));
flashcardsShuffleEl.addEventListener("click", shuffleFlashcards);

for (const btn of flashcardsModeButtons) {
  btn.addEventListener("click", () => {
    if (btn.dataset.flashcardsMode === flashcardsMode) return;
    flashcardsMode = btn.dataset.flashcardsMode;
    for (const b of flashcardsModeButtons) b.setAttribute("aria-pressed", String(b === btn));
    renderFlashcards();
  });
}

// --- Gramática: guia de referência rápida, conteúdo original em português ---

// Guia de gramática organizado por categoria (Fundamentos → Tempos verbais →
// Modais → Frases e conexões → Descrevendo o mundo → Tópicos avançados),
// do nível básico ao intermediário. As regras gramaticais em si são fatos de
// domínio público (não é possível ter direitos autorais sobre "como o
// presente perfeito é formado"); o texto de cada explicação e os exemplos
// foram escritos diretamente para este app, no mesmo espírito do restante do
// conteúdo, para manter a voz consistente e os exemplos ligados à Bíblia.
const GRAMMAR_TOPICS = [
  // --- Fundamentos ---
  {
    category: "Fundamentos",
    title: "Pronomes pessoais (Subject Pronouns)",
    explanation:
      'Os pronomes pessoais substituem o nome de quem pratica a ação do verbo. Em inglês eles sempre vêm antes do verbo, e o pronome "I" (eu) é sempre escrito com letra maiúscula, não importa onde apareça na frase.',
    examples: [
      { en: "I believe in God.", pt: "Eu creio em Deus." },
      { en: "She prays every morning.", pt: "Ela reza todas as manhãs." },
      { en: "We are family.", pt: "Nós somos uma família." },
      { en: "They live in a small town.", pt: "Eles moram em uma cidade pequena." },
    ],
  },
  {
    category: "Fundamentos",
    title: "Pronomes objeto (Object Pronouns)",
    explanation:
      'Os pronomes objeto (me, you, him, her, it, us, them) substituem o nome de quem recebe a ação do verbo, ou aparecem depois de uma preposição (for, to, with...). Diferente dos pronomes pessoais, eles nunca vêm antes do verbo principal da frase.',
    examples: [
      { en: "God loves me.", pt: "Deus me ama." },
      { en: "I will follow him.", pt: "Eu vou segui-lo." },
      { en: "She gave the book to us.", pt: "Ela deu o livro para nós." },
      { en: "Pray for them.", pt: "Ore por eles." },
    ],
  },
  {
    category: "Fundamentos",
    title: 'O verbo "to be" no presente (am / is / are)',
    explanation:
      '"To be" significa "ser" ou "estar" e é um dos verbos mais usados em inglês. No presente tem três formas: am (com "I"), is (com he/she/it e nomes no singular) e are (com you/we/they e nomes no plural).',
    examples: [
      { en: "I am happy.", pt: "Eu estou feliz." },
      { en: "She is a teacher.", pt: "Ela é professora." },
      { en: "The Bible is an ancient book.", pt: "A Bíblia é um livro antigo." },
      { en: "We are ready.", pt: "Nós estamos prontos." },
    ],
  },
  {
    category: "Fundamentos",
    title: 'O verbo "to be" no passado (was / were)',
    explanation:
      'No passado, "to be" tem só duas formas: "was" (com I/he/she/it) e "were" (com you/we/they). Na negativa, acrescente "not" (was not / were not, ou wasn\'t / weren\'t).',
    examples: [
      { en: "Moses was a great leader.", pt: "Moisés foi um grande líder." },
      { en: "They were in the desert for forty years.", pt: "Eles estiveram no deserto por quarenta anos." },
      { en: "I wasn't afraid.", pt: "Eu não estava com medo." },
      { en: "Were you at the service last Sunday?", pt: "Você estava no culto no domingo passado?" },
    ],
  },
  {
    category: "Fundamentos",
    title: "Artigos: a, an, the",
    explanation:
      '"A" e "an" são artigos indefinidos (equivalem a "um"/"uma"), usados para falar de algo não específico. Use "an" antes de palavras que começam com som de vogal, e "a" antes de som de consoante. "The" é o artigo definido (equivale a "o"/"a"/"os"/"as"), usado para algo específico ou já mencionado antes.',
    examples: [
      { en: "I saw a star in the sky.", pt: "Eu vi uma estrela no céu." },
      { en: "She is an honest woman.", pt: "Ela é uma mulher honesta." },
      { en: "He is a good shepherd.", pt: "Ele é um bom pastor." },
      { en: "The book on the table is mine.", pt: "O livro na mesa é meu." },
    ],
  },
  {
    category: "Fundamentos",
    title: "Plural dos substantivos",
    explanation:
      "Na maioria das vezes, basta acrescentar \"-s\" ao substantivo para formar o plural. Palavras terminadas em -s, -ss, -sh, -ch, -x ou -z recebem \"-es\". Também existem plurais irregulares, que precisam ser memorizados.",
    examples: [
      { en: "one book, two books", pt: "um livro, dois livros" },
      { en: "one church, two churches", pt: "uma igreja, duas igrejas" },
      { en: "one child, two children", pt: "uma criança, duas crianças" },
      { en: "one man, two men", pt: "um homem, dois homens" },
    ],
  },
  {
    category: "Fundamentos",
    title: "Substantivos contáveis e incontáveis",
    explanation:
      'Substantivos contáveis podem ser contados (one book, two books) e têm plural. Substantivos incontáveis representam algo que normalmente não se separa em unidades (líquidos, sentimentos, conceitos): não têm plural e não usam "a/an" antes. Cuidado com palavras como "advice" (conselho), "information" e "furniture", que são incontáveis em inglês mesmo tendo plural em português.',
    examples: [
      { en: "I have three sons.", pt: "Eu tenho três filhos." },
      { en: "She has great faith.", pt: "Ela tem grande fé." },
      { en: "We need water and bread.", pt: "Nós precisamos de água e pão." },
      { en: "He gave good advice.", pt: "Ele deu um bom conselho." },
    ],
  },
  {
    category: "Fundamentos",
    title: "Pronomes e adjetivos possessivos",
    explanation:
      "Os adjetivos possessivos (my, your, his, her, its, our, their) vêm antes de um substantivo, indicando de quem é algo. Os pronomes possessivos (mine, yours, his, hers, ours, theirs) substituem o substantivo e ficam sozinhos na frase.",
    examples: [
      { en: "This is my Bible.", pt: "Esta é minha Bíblia." },
      { en: "Is this book yours?", pt: "Este livro é seu?" },
      { en: "Their faith is strong.", pt: "A fé deles é forte." },
      { en: "The victory is ours.", pt: "A vitória é nossa." },
    ],
  },
  {
    category: "Fundamentos",
    title: "There is / There are",
    explanation:
      'Usamos "there is" (singular) e "there are" (plural) para dizer que algo existe ou está em algum lugar. Na negativa: there isn\'t / there aren\'t. Na pergunta: Is there...? / Are there...?',
    examples: [
      { en: "There is one God.", pt: "Há um só Deus." },
      { en: "There are twelve apostles.", pt: "Há doze apóstolos." },
      { en: "There isn't any doubt in my heart.", pt: "Não há nenhuma dúvida no meu coração." },
      { en: "Is there hope for everyone?", pt: "Há esperança para todos?" },
    ],
  },

  // --- Tempos verbais ---
  {
    category: "Tempos verbais",
    title: "Presente Simples (Simple Present)",
    explanation:
      'Usado para hábitos, rotinas e fatos permanentes. Na afirmativa, o verbo recebe "-s" (ou "-es") quando o sujeito é he/she/it. Na negativa e na interrogativa, usa-se "do"/"does" + o verbo no infinitivo, sem "-s".',
    examples: [
      { en: "I read the Bible every night.", pt: "Eu leio a Bíblia todas as noites." },
      { en: "He goes to church on Sundays.", pt: "Ele vai à igreja aos domingos." },
      { en: "She doesn't like coffee.", pt: "Ela não gosta de café." },
      { en: "Do you believe in miracles?", pt: "Você acredita em milagres?" },
    ],
  },
  {
    category: "Tempos verbais",
    title: "Presente Contínuo (Present Continuous)",
    explanation:
      'Descreve ações acontecendo agora, no momento em que se fala. É formado com o verbo "to be" (am/is/are) + o verbo principal terminado em "-ing".',
    examples: [
      { en: "I am reading the book of Psalms.", pt: "Eu estou lendo o livro de Salmos." },
      { en: "She is singing a hymn.", pt: "Ela está cantando um hino." },
      { en: "They are walking to the temple.", pt: "Eles estão caminhando para o templo." },
      { en: "Are you listening?", pt: "Você está escutando?" },
    ],
  },
  {
    category: "Tempos verbais",
    title: "Passado Simples (Simple Past)",
    explanation:
      'Usado para ações já concluídas no passado. Verbos regulares recebem "-ed" (walk → walked). Muitos verbos comuns são irregulares e mudam de forma completamente — por exemplo: be→was/were, go→went, have→had, do→did, say→said, see→saw, come→came, know→knew, take→took, give→gave, make→made.',
    examples: [
      { en: "God created the heavens and the earth.", pt: "Deus criou os céus e a terra." },
      { en: "Jesus walked on water.", pt: "Jesus andou sobre a água." },
      { en: "They prayed together.", pt: "Eles oraram juntos." },
      { en: "She went to Jerusalem.", pt: "Ela foi a Jerusalém." },
    ],
  },
  {
    category: "Tempos verbais",
    title: "Passado Contínuo (Past Continuous)",
    explanation:
      'Descreve uma ação que estava em andamento em um momento específico do passado, muitas vezes interrompida por outra ação. Formado com "was/were" + verbo terminado em "-ing".',
    examples: [
      { en: "They were praying when the angel appeared.", pt: "Eles estavam orando quando o anjo apareceu." },
      { en: "I was reading the Gospels last night.", pt: "Eu estava lendo os Evangelhos ontem à noite." },
      { en: "While Jesus was teaching, the crowd listened.", pt: "Enquanto Jesus estava ensinando, a multidão escutava." },
    ],
  },
  {
    category: "Tempos verbais",
    title: "Presente Perfeito (Present Perfect)",
    explanation:
      'Liga o passado ao presente: usado para experiências de vida, ações que começaram no passado e continuam agora, ou resultados de algo que aconteceu (sem dizer exatamente quando). Formado com "have/has" + particípio passado (verbo regular + "-ed", ou forma irregular).',
    examples: [
      { en: "I have read the whole Bible.", pt: "Eu já li a Bíblia toda." },
      { en: "She has lived here for ten years.", pt: "Ela mora aqui há dez anos." },
      { en: "They have never lost their faith.", pt: "Eles nunca perderam a fé." },
      { en: "Have you ever prayed for a stranger?", pt: "Você já orou por um estranho alguma vez?" },
    ],
  },
  {
    category: "Tempos verbais",
    title: 'Futuro: "will" e "going to"',
    explanation:
      'Há duas formas comuns de falar do futuro. "Will" + verbo no infinitivo é usado para decisões espontâneas, promessas e previsões. "Going to" + verbo no infinitivo é usado para planos já decididos ou algo que parece certo pelo que vemos agora.',
    examples: [
      { en: "I will pray for you.", pt: "Eu vou orar por você." },
      { en: "It will rain tomorrow.", pt: "Vai chover amanhã." },
      { en: "We are going to visit the church next week.", pt: "Nós vamos visitar a igreja na próxima semana." },
      { en: "They will build a new church.", pt: "Eles vão construir uma nova igreja." },
    ],
  },

  // --- Verbos modais ---
  {
    category: "Verbos modais",
    title: "Can / Could",
    explanation:
      '"Can" expressa capacidade ou permissão no presente ("consigo", "posso"). "Could" é o passado de "can" ou uma forma mais educada de pedir algo. Depois de can/could, o verbo principal fica sempre no infinitivo, sem "to".',
    examples: [
      { en: "I can forgive you.", pt: "Eu posso te perdoar." },
      { en: "She could sing beautifully as a child.", pt: "Ela conseguia cantar lindamente quando criança." },
      { en: "Can you help me, please?", pt: "Você pode me ajudar, por favor?" },
      { en: "We cannot live without hope.", pt: "Não conseguimos viver sem esperança." },
    ],
  },
  {
    category: "Verbos modais",
    title: "Must / Have to",
    explanation:
      '"Must" e "have to" expressam obrigação ("ter que", "dever"). "Must" costuma indicar uma obrigação que vem de quem fala; "have to" indica uma regra ou necessidade externa. Na negativa elas mudam de sentido: "must not" (proibido) e "don\'t have to" (não é necessário).',
    examples: [
      { en: "You must love your neighbor.", pt: "Você deve amar o seu próximo." },
      { en: "I have to go to church today.", pt: "Eu tenho que ir à igreja hoje." },
      { en: "You must not steal.", pt: "Você não deve roubar." },
      { en: "You don't have to be afraid.", pt: "Você não precisa ter medo." },
    ],
  },
  {
    category: "Verbos modais",
    title: "Should",
    explanation:
      '"Should" é usado para dar conselhos ou dizer o que é certo ou recomendado fazer ("deveria"). É mais suave que "must". Na negativa: should not / shouldn\'t.',
    examples: [
      { en: "You should read your Bible every day.", pt: "Você deveria ler sua Bíblia todos os dias." },
      { en: "We should forgive one another.", pt: "Nós deveríamos nos perdoar uns aos outros." },
      { en: "He shouldn't lie.", pt: "Ele não deveria mentir." },
    ],
  },
  {
    category: "Verbos modais",
    title: "May / Might",
    explanation:
      '"May" e "might" expressam possibilidade ("pode ser que", "talvez"). "May" também é usado para pedir permissão de forma educada. "Might" indica uma possibilidade um pouco menor ou mais incerta que "may".',
    examples: [
      { en: "It may rain later.", pt: "Pode ser que chova mais tarde." },
      { en: "May I ask you a question?", pt: "Posso te fazer uma pergunta?" },
      { en: "She might come to church tomorrow.", pt: "Talvez ela venha à igreja amanhã." },
    ],
  },

  // --- Frases, perguntas e conexões ---
  {
    category: "Frases, perguntas e conexões",
    title: "Negação (don't, doesn't, isn't...)",
    explanation:
      'Para negar uma frase, normalmente se usa "not" depois de um verbo auxiliar (do/does/did, is/are/was/were, have/has) ou modal (can, will, should...). No presente e passado simples, quando não há outro auxiliar, usa-se "don\'t/doesn\'t" ou "didn\'t" antes do verbo principal, que volta ao infinitivo sem "to".',
    examples: [
      { en: "I don't understand.", pt: "Eu não entendo." },
      { en: "She doesn't believe that.", pt: "Ela não acredita nisso." },
      { en: "They didn't listen.", pt: "Eles não escutaram." },
      { en: "This is not the way.", pt: "Este não é o caminho." },
    ],
  },
  {
    category: "Frases, perguntas e conexões",
    title: "Perguntas com Wh- (What, Who, Where, When, Why, How)",
    explanation:
      'As palavras interrogativas ficam no início da pergunta, seguidas de "do/does/did" (ou do verbo "to be") e depois o sujeito. What = o quê; Who = quem; Where = onde; When = quando; Why = por quê; How = como.',
    examples: [
      { en: "What is your name?", pt: "Qual é o seu nome?" },
      { en: "Who wrote this letter?", pt: "Quem escreveu esta carta?" },
      { en: "Where do you live?", pt: "Onde você mora?" },
      { en: "Why do you believe?", pt: "Por que você acredita?" },
    ],
  },
  {
    category: "Frases, perguntas e conexões",
    title: "Conjunções: and, but, or, because, so",
    explanation:
      'As conjunções ligam palavras ou frases. "And" (e) soma ideias; "but" (mas) contrasta; "or" (ou) apresenta uma escolha; "because" (porque) explica uma causa; "so" (então, por isso) indica uma consequência.',
    examples: [
      { en: "Faith and love go together.", pt: "Fé e amor andam juntos." },
      { en: "He was poor, but he was happy.", pt: "Ele era pobre, mas era feliz." },
      { en: "You can pray at home or at church.", pt: "Você pode orar em casa ou na igreja." },
      { en: "She sang because she was joyful.", pt: "Ela cantou porque estava alegre." },
      { en: "It was late, so they went home.", pt: "Estava tarde, então eles foram para casa." },
    ],
  },
  {
    category: "Frases, perguntas e conexões",
    title: "Pronomes relativos: who, which, that",
    explanation:
      'Os pronomes relativos introduzem uma oração que dá mais informação sobre um substantivo já mencionado. "Who" é usado para pessoas, "which" para coisas ou animais, e "that" pode substituir os dois em orações essenciais (que não podem ser removidas sem mudar o sentido da frase).',
    examples: [
      { en: "The man who healed the sick was Jesus.", pt: "O homem que curava os doentes era Jesus." },
      { en: "This is the letter which Paul wrote.", pt: "Esta é a carta que Paulo escreveu." },
      { en: "God is the one that never changes.", pt: "Deus é aquele que nunca muda." },
    ],
  },
  {
    category: "Frases, perguntas e conexões",
    title: "Primeiro condicional (if + presente, will)",
    explanation:
      'Usado para falar de uma condição real ou provável no futuro e sua consequência. A estrutura é "if" + verbo no presente simples, seguido de "will" + verbo no infinitivo (a ordem das duas partes pode ser invertida).',
    examples: [
      { en: "If you seek, you will find.", pt: "Se você buscar, vai encontrar." },
      { en: "If we love one another, God will be glorified.", pt: "Se nos amarmos uns aos outros, Deus será glorificado." },
      { en: "I will help you if you ask.", pt: "Eu vou te ajudar se você pedir." },
    ],
  },

  // --- Descrevendo o mundo ---
  {
    category: "Descrevendo o mundo",
    title: "Preposições de lugar e tempo: in, on, at",
    explanation:
      '"In" é usado para lugares maiores/fechados e para meses, anos e estações (in the city, in 2024). "On" é usado para superfícies, dias e datas (on the table, on Sunday). "At" é usado para pontos específicos e horários (at the door, at 6 o\'clock).',
    examples: [
      { en: "They met in Bethlehem.", pt: "Eles se encontraram em Belém." },
      { en: "The service starts on Sunday.", pt: "O culto começa no domingo." },
      { en: "We will meet at the church.", pt: "Nós vamos nos encontrar na igreja." },
      { en: "He arrived at noon.", pt: "Ele chegou ao meio-dia." },
    ],
  },
  {
    category: "Descrevendo o mundo",
    title: "Comparativo e superlativo",
    explanation:
      'Para adjetivos curtos, acrescente "-er" para o comparativo e "-est" para o superlativo (com "the" antes). Para adjetivos longos, use "more" (comparativo) e "the most" (superlativo) antes do adjetivo, sem mudar a palavra.',
    examples: [
      { en: "David was strong, but Samson was stronger.", pt: "Davi era forte, mas Sansão era mais forte." },
      { en: "Solomon was the wisest king.", pt: "Salomão foi o rei mais sábio." },
      { en: "Love is the most important thing.", pt: "O amor é a coisa mais importante." },
      { en: "Jerusalem was more beautiful than any other city.", pt: "Jerusalém era mais bela que qualquer outra cidade." },
    ],
  },
  {
    category: "Descrevendo o mundo",
    title: "Advérbios de frequência",
    explanation:
      'Os advérbios de frequência (always, usually, often, sometimes, rarely, never) dizem com que frequência algo acontece. Geralmente ficam antes do verbo principal, mas depois do verbo "to be".',
    examples: [
      { en: "She always prays before eating.", pt: "Ela sempre ora antes de comer." },
      { en: "We often read the Psalms together.", pt: "Nós frequentemente lemos os Salmos juntos." },
      { en: "He is never late for church.", pt: "Ele nunca está atrasado para a igreja." },
      { en: "I sometimes doubt, but I never give up.", pt: "Eu às vezes duvido, mas nunca desisto." },
    ],
  },
  {
    category: "Descrevendo o mundo",
    title: "Quantificadores: some, any, much, many, a lot of",
    explanation:
      '"Some" é usado em frases afirmativas (com substantivos contáveis ou incontáveis); "any" é usado em negativas e perguntas. "Many" é usado com substantivos contáveis, "much" com incontáveis, e "a lot of" funciona bem com os dois tipos.',
    examples: [
      { en: "There is some bread on the table.", pt: "Há um pouco de pão na mesa." },
      { en: "Do you have any questions?", pt: "Você tem alguma pergunta?" },
      { en: "Many people followed Jesus.", pt: "Muitas pessoas seguiam Jesus." },
      { en: "There isn't much time left.", pt: "Não sobrou muito tempo." },
      { en: "She has a lot of patience.", pt: "Ela tem muita paciência." },
    ],
  },

  // --- Tópicos um pouco mais avançados ---
  {
    category: "Tópicos um pouco mais avançados",
    title: "Voz passiva (Passive Voice)",
    explanation:
      'Na voz passiva, o foco está na ação ou em quem/o que a recebe, não em quem a pratica. É formada com "to be" (no tempo verbal adequado) + particípio passado do verbo principal. Quem pratica a ação pode ser mencionado com "by".',
    examples: [
      { en: "The Bible was written by many authors.", pt: "A Bíblia foi escrita por muitos autores." },
      { en: "The temple was built by Solomon.", pt: "O templo foi construído por Salomão." },
      { en: "These words are spoken in every language.", pt: "Estas palavras são faladas em todas as línguas." },
    ],
  },
  {
    category: "Tópicos um pouco mais avançados",
    title: "Verbo + gerúndio ou infinitivo",
    explanation:
      'Alguns verbos são sempre seguidos de outro verbo no gerúndio ("-ing"), como "enjoy" e "finish". Outros são seguidos do infinitivo com "to", como "want" e "decide". Verbos como "like" e "love" aceitam as duas formas.',
    examples: [
      { en: "I enjoy reading the Psalms.", pt: "Eu gosto de ler os Salmos." },
      { en: "She wants to serve God.", pt: "Ela quer servir a Deus." },
      { en: "They love singing hymns.", pt: "Eles adoram cantar hinos." },
    ],
  },
  {
    category: "Tópicos um pouco mais avançados",
    title: "Imperativo (ordens e pedidos)",
    explanation:
      'Usado para dar ordens, pedidos ou instruções. É formado com o verbo no infinitivo sem "to" e sem sujeito. Para negar, use "do not" ou "don\'t" antes do verbo.',
    examples: [
      { en: "Love your neighbor.", pt: "Ame o seu próximo." },
      { en: "Do not be afraid.", pt: "Não tenha medo." },
      { en: "Come and see.", pt: "Vem e vê." },
      { en: "Please, help us.", pt: "Por favor, nos ajude." },
    ],
  },
];

function renderGrammar() {
  grammarListEl.innerHTML = "";

  let lastCategory = null;
  GRAMMAR_TOPICS.forEach((topic) => {
    if (topic.category !== lastCategory) {
      lastCategory = topic.category;
      const sectionLabel = document.createElement("p");
      sectionLabel.className = "grammar-section-label";
      sectionLabel.textContent = topic.category;
      grammarListEl.appendChild(sectionLabel);
    }

    const item = document.createElement("div");
    item.className = "grammar-item";

    const header = document.createElement("button");
    header.type = "button";
    header.className = "grammar-item-header";
    header.setAttribute("aria-expanded", "false");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = topic.title;
    const chevron = document.createElement("span");
    chevron.className = "grammar-item-chevron";
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "▾";
    header.append(titleSpan, chevron);

    const body = document.createElement("div");
    body.className = "grammar-item-body";
    body.hidden = true;

    const explanation = document.createElement("p");
    explanation.className = "grammar-explanation";
    explanation.textContent = topic.explanation;
    body.appendChild(explanation);

    const examplesList = document.createElement("ul");
    examplesList.className = "grammar-examples";
    for (const example of topic.examples) {
      const li = document.createElement("li");
      const enSpan = document.createElement("span");
      enSpan.className = "grammar-example-en";
      enSpan.textContent = example.en;
      const ptSpan = document.createElement("span");
      ptSpan.className = "grammar-example-pt";
      ptSpan.textContent = example.pt;
      li.append(enSpan, ptSpan);
      examplesList.appendChild(li);
    }
    body.appendChild(examplesList);

    header.addEventListener("click", () => {
      const willOpen = body.hidden;
      body.hidden = !willOpen;
      header.setAttribute("aria-expanded", String(willOpen));
      item.classList.toggle("is-open", willOpen);
    });

    item.append(header, body);
    grammarListEl.appendChild(item);
  });
}

// Usa o histórico (em vez de sempre voltar pra "reading") porque agora
// Gramática e Flashcards também são acessíveis direto da Início: assim o
// botão volta pra onde o usuário realmente veio, igual ao gesto nativo.
for (const btn of viewBackButtons) {
  btn.addEventListener("click", () => history.back());
}

// --- Início: versículo do dia, continuar leitura e sequência de dias ---
// Painel de abertura do app (prévia do visual pensado para a versão que vai
// para a Play Store). Tudo aqui roda só com o que já existe no navegador —
// sem servidor — inclusive a seção "Minha conta"/PRO, que por enquanto é só
// visual (mostra "em breve" ao tocar).

const LAST_READ_STORAGE_KEY = "ingles-biblia.last-read";
const READ_CHAPTERS_STORAGE_KEY = "ingles-biblia.read-chapters";
const STREAK_STORAGE_KEY = "ingles-biblia.streak";
const TOTAL_BIBLE_CHAPTERS = BOOKS.reduce((sum, book) => sum + book.chapters, 0);

// Referências de versículos bem conhecidos, usados como "Versículo do Dia"
// (um por dia, escolhido pelo dia do ano — muda todo dia, mas é o mesmo
// para todo mundo no mesmo dia, sem precisar de servidor).
const VERSE_OF_THE_DAY_REFS = [
  { slug: "genesis", chapter: 1, number: 1 },
  { slug: "genesis", chapter: 1, number: 27 },
  { slug: "exodus", chapter: 14, number: 14 },
  { slug: "deuteronomy", chapter: 31, number: 6 },
  { slug: "joshua", chapter: 1, number: 9 },
  { slug: "joshua", chapter: 24, number: 15 },
  { slug: "psalms", chapter: 19, number: 1 },
  { slug: "psalms", chapter: 23, number: 1 },
  { slug: "psalms", chapter: 27, number: 1 },
  { slug: "psalms", chapter: 34, number: 8 },
  { slug: "psalms", chapter: 37, number: 4 },
  { slug: "psalms", chapter: 46, number: 1 },
  { slug: "psalms", chapter: 91, number: 1 },
  { slug: "psalms", chapter: 100, number: 1 },
  { slug: "psalms", chapter: 118, number: 24 },
  { slug: "psalms", chapter: 121, number: 1 },
  { slug: "psalms", chapter: 139, number: 14 },
  { slug: "proverbs", chapter: 3, number: 5 },
  { slug: "proverbs", chapter: 3, number: 6 },
  { slug: "proverbs", chapter: 16, number: 3 },
  { slug: "proverbs", chapter: 18, number: 10 },
  { slug: "proverbs", chapter: 22, number: 6 },
  { slug: "ecclesiastes", chapter: 3, number: 1 },
  { slug: "isaiah", chapter: 40, number: 31 },
  { slug: "isaiah", chapter: 41, number: 10 },
  { slug: "isaiah", chapter: 53, number: 5 },
  { slug: "jeremiah", chapter: 29, number: 11 },
  { slug: "matthew", chapter: 5, number: 16 },
  { slug: "matthew", chapter: 6, number: 33 },
  { slug: "matthew", chapter: 11, number: 28 },
  { slug: "matthew", chapter: 28, number: 19 },
  { slug: "matthew", chapter: 28, number: 20 },
  { slug: "mark", chapter: 11, number: 24 },
  { slug: "luke", chapter: 1, number: 37 },
  { slug: "john", chapter: 3, number: 16 },
  { slug: "john", chapter: 8, number: 32 },
  { slug: "john", chapter: 14, number: 6 },
  { slug: "acts", chapter: 1, number: 8 },
  { slug: "romans", chapter: 3, number: 23 },
  { slug: "romans", chapter: 6, number: 23 },
  { slug: "romans", chapter: 8, number: 28 },
  { slug: "romans", chapter: 10, number: 9 },
  { slug: "romans", chapter: 12, number: 2 },
  { slug: "1-corinthians", chapter: 10, number: 13 },
  { slug: "1-corinthians", chapter: 13, number: 4 },
  { slug: "2-corinthians", chapter: 5, number: 17 },
  { slug: "galatians", chapter: 2, number: 20 },
  { slug: "galatians", chapter: 5, number: 22 },
  { slug: "ephesians", chapter: 2, number: 8 },
  { slug: "ephesians", chapter: 6, number: 10 },
  { slug: "philippians", chapter: 1, number: 6 },
  { slug: "philippians", chapter: 4, number: 6 },
  { slug: "philippians", chapter: 4, number: 7 },
  { slug: "philippians", chapter: 4, number: 13 },
  { slug: "colossians", chapter: 3, number: 2 },
  { slug: "colossians", chapter: 3, number: 23 },
  { slug: "1-thessalonians", chapter: 5, number: 16 },
  { slug: "1-thessalonians", chapter: 5, number: 18 },
  { slug: "2-timothy", chapter: 1, number: 7 },
  { slug: "titus", chapter: 3, number: 5 },
  { slug: "hebrews", chapter: 4, number: 16 },
  { slug: "hebrews", chapter: 11, number: 1 },
  { slug: "hebrews", chapter: 13, number: 5 },
  { slug: "hebrews", chapter: 13, number: 8 },
  { slug: "james", chapter: 1, number: 2 },
  { slug: "james", chapter: 1, number: 5 },
  { slug: "james", chapter: 4, number: 7 },
  { slug: "1-peter", chapter: 2, number: 9 },
  { slug: "1-peter", chapter: 5, number: 7 },
  { slug: "1-john", chapter: 1, number: 9 },
  { slug: "1-john", chapter: 4, number: 19 },
  { slug: "revelation", chapter: 3, number: 20 },
  { slug: "revelation", chapter: 21, number: 4 },
];

function loadLastRead() {
  try {
    const raw = localStorage.getItem(LAST_READ_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function saveLastRead(bookSlug, chapter) {
  try {
    localStorage.setItem(LAST_READ_STORAGE_KEY, JSON.stringify({ bookSlug, chapter }));
  } catch (err) {
    // Sem armazenamento disponível: só não lembra a posição na próxima visita.
  }
}

function loadReadChapters() {
  try {
    const raw = localStorage.getItem(READ_CHAPTERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

function markChapterRead(bookSlug, chapter) {
  const key = `${bookSlug}-${chapter}`;
  const list = loadReadChapters();
  if (list.includes(key)) return;
  list.push(key);
  try {
    localStorage.setItem(READ_CHAPTERS_STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    // Sem armazenamento disponível: só não conta esse capítulo no progresso.
  }
}

function getReadingProgressPercent() {
  const readCount = loadReadChapters().length;
  if (readCount === 0) return 0;
  // Arredondar para baixo até 0% depois de ler algo de verdade seria
  // desanimador (1189 capítulos ao todo — leva muitos capítulos lidos
  // para o primeiro 1% "de verdade" aparecer).
  return Math.max(1, Math.min(100, Math.round((readCount / TOTAL_BIBLE_CHAPTERS) * 100)));
}

// Conta dias seguidos com o app aberto (um "dia" muda à meia-noite UTC).
// Só soma quando o dia muda; abrir várias vezes no mesmo dia não infla a
// contagem, e pular um dia zera a sequência.
function updateStreak() {
  const todayKey = new Date().toISOString().slice(0, 10);
  let streak;
  try {
    streak = JSON.parse(localStorage.getItem(STREAK_STORAGE_KEY) || "null");
  } catch (err) {
    streak = null;
  }

  if (!streak) {
    streak = { count: 1, lastDate: todayKey };
  } else if (streak.lastDate !== todayKey) {
    const yesterdayKey = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    streak.count = streak.lastDate === yesterdayKey ? streak.count + 1 : 1;
    streak.lastDate = todayKey;
  }

  try {
    localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(streak));
  } catch (err) {
    // Sem armazenamento disponível: sequência não é lembrada entre visitas.
  }
  return streak.count;
}

function getVerseOfDayRef() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const dayOfYear = Math.floor((Date.now() - start) / 86400000);
  return VERSE_OF_THE_DAY_REFS[dayOfYear % VERSE_OF_THE_DAY_REFS.length];
}

// Guarda o versículo do dia já carregado, para o botão de compartilhar e o
// de ouvir reaproveitarem sem buscar de novo.
let currentVerseOfDay = null;

async function renderVerseOfDay() {
  const ref = getVerseOfDayRef();
  const book = BOOKS.find((b) => b.slug === ref.slug);

  try {
    const response = await fetch(`data/${ref.slug}-${ref.chapter}.json`);
    if (!response.ok) throw new Error("not found");
    const data = await response.json();
    const verse = data.verses.find((v) => v.number === ref.number);
    if (!verse) throw new Error("verse not found");

    currentVerseOfDay = { verse, book, chapter: ref.chapter };
    homeVerseEnEl.textContent = `"${getEnglishText(verse)}"`;
    homeVerseRefEl.textContent = `${book.en} ${ref.chapter}:${ref.number} · ${EN_VERSIONS[currentEnVersion].label}`;
    homeVersePtEl.textContent = `"${getPortugueseDisplayText(verse)}"`;
  } catch (err) {
    currentVerseOfDay = null;
    homeVerseEnEl.textContent = "Não foi possível carregar o versículo agora.";
    homeVerseRefEl.textContent = "";
    homeVersePtEl.textContent = "";
  }
}

function updateProgressRing(percent) {
  const circumference = 144.5; // 2 * PI * 23 (raio do círculo no SVG)
  homeProgressRingEl.style.strokeDashoffset = String(circumference * (1 - percent / 100));
  homeProgressTextEl.textContent = `${percent}%`;
}

function renderContinueReadingCard() {
  const last = loadLastRead();
  const book = last ? BOOKS.find((b) => b.slug === last.bookSlug) : null;

  homeContinueRefEl.innerHTML = book
    ? `<b>${book.pt} ${last.chapter}</b> · ${EN_VERSIONS[currentEnVersion].label}`
    : `Comece por <b>${BOOKS[0].pt} 1</b>`;

  updateProgressRing(getReadingProgressPercent());
}

function renderHome() {
  const streakCount = updateStreak();
  homeStreakEl.textContent = `🔥 ${streakCount} dia${streakCount === 1 ? "" : "s"} seguido${streakCount === 1 ? "" : "s"}`;
  renderVerseOfDay();
  renderContinueReadingCard();
  renderLessonsCard();
  renderFlashcardsAndGrammarCards();
}

// Retorna para onde "Continuar leitura" (e a primeira visita à aba Leitura)
// deve levar: a última posição salva, ou Gênesis 1 se ainda não houver uma.
function getContinueReadingTarget() {
  const last = loadLastRead();
  const book = last ? BOOKS.find((b) => b.slug === last.bookSlug) : null;
  return { book: book || BOOKS[0], chapter: book ? last.chapter : DEFAULT_CHAPTER };
}

// Carrega a leitura na primeira vez que a aba é aberta nesta visita (se o
// usuário for direto para "Leitura" sem passar pelo Início).
function ensureReadingLoaded() {
  if (currentSource.chapter !== 0) return;
  const { book, chapter } = getContinueReadingTarget();
  setSelectedBook(book.slug);
  setSelectedChapter(chapter);
  loadChapter(book, chapter);
}

async function continueReading() {
  const { book, chapter } = getContinueReadingTarget();
  setSelectedBook(book.slug);
  setSelectedChapter(chapter);
  await loadChapter(book, chapter);
  setActiveView("reading");
}

homeContinueBtnEl.addEventListener("click", continueReading);

homeVerseShareBtnEl.addEventListener("click", () => {
  if (!currentVerseOfDay) return;
  openSharePopup(currentVerseOfDay.verse, currentVerseOfDay.book, currentVerseOfDay.chapter);
});

homeFabAudioEl.addEventListener("click", () => {
  if (!currentVerseOfDay) return;
  speakText(getEnglishText(currentVerseOfDay.verse), 0.85);
});

homeProCardEl.addEventListener("click", () => {
  showToast("PRO chegando em breve! Por enquanto, o app é gratuito e completo.");
});

for (const btn of homeSoonButtons) {
  btn.addEventListener("click", () => {
    showToast("Login em breve! Por enquanto, tudo já é salvo automaticamente neste navegador.");
  });
}

homeDarkModeBtnEl.addEventListener("click", () => {
  toggleTheme();
});

homeNotificationsBtnEl.addEventListener("click", () => {
  notificationsCardEl.scrollIntoView({ behavior: "smooth", block: "center" });
});

function updateNotifTimeRowVisibility(prefs) {
  notifTimeRowEl.hidden = !(prefs.dailyReading || prefs.streakReminder);
}

function initNotificationsUI() {
  const prefs = loadNotificationPrefs();
  notifDailyToggleEl.checked = prefs.dailyReading;
  notifStreakToggleEl.checked = prefs.streakReminder;
  notifTimeInputEl.value = `${String(prefs.hour).padStart(2, "0")}:${String(prefs.minute).padStart(2, "0")}`;
  updateNotifTimeRowVisibility(prefs);
}

// Se o pedido de agendar/cancelar falhar (ex.: permissão negada), desliga
// os toggles de volta e avisa por quê -- nunca deixa a interface mostrando
// "ativado" sem o lembrete realmente estar agendado.
async function handleNotifToggleChange() {
  const prefs = loadNotificationPrefs();
  prefs.dailyReading = notifDailyToggleEl.checked;
  prefs.streakReminder = notifStreakToggleEl.checked;
  updateNotifTimeRowVisibility(prefs);

  if (!isNativeNotificationsAvailable()) {
    if (prefs.dailyReading || prefs.streakReminder) {
      showToast("Notificações só funcionam no app Android instalado, não no navegador.");
      prefs.dailyReading = false;
      prefs.streakReminder = false;
      notifDailyToggleEl.checked = false;
      notifStreakToggleEl.checked = false;
      updateNotifTimeRowVisibility(prefs);
    }
    saveNotificationPrefs(prefs);
    return;
  }

  const result = await applyNotificationPrefs(prefs);
  if (!result.ok) {
    let deniedByUser = false;
    try {
      const status = await window.Capacitor.Plugins.LocalNotifications.checkPermissions();
      deniedByUser = status.display === "denied";
    } catch (err) {
      // Não conseguiu nem checar a permissão -- trata como falha genérica.
    }
    showToast(
      deniedByUser
        ? "Notificações bloqueadas. Ative nas configurações do Android para usar os lembretes."
        : "Não foi possível ativar as notificações agora."
    );
    prefs.dailyReading = false;
    prefs.streakReminder = false;
    notifDailyToggleEl.checked = false;
    notifStreakToggleEl.checked = false;
    updateNotifTimeRowVisibility(prefs);
  }
  saveNotificationPrefs(prefs);
}

async function handleNotifTimeChange() {
  const prefs = loadNotificationPrefs();
  const [hour, minute] = (notifTimeInputEl.value || "19:00").split(":").map(Number);
  prefs.hour = Number.isInteger(hour) ? hour : NOTIF_DEFAULT_HOUR;
  prefs.minute = Number.isInteger(minute) ? minute : NOTIF_DEFAULT_MINUTE;
  saveNotificationPrefs(prefs);
  if (prefs.dailyReading || prefs.streakReminder) {
    await applyNotificationPrefs(prefs);
  }
}

notifDailyToggleEl.addEventListener("change", handleNotifToggleChange);
notifStreakToggleEl.addEventListener("change", handleNotifToggleChange);
notifTimeInputEl.addEventListener("change", handleNotifTimeChange);
initNotificationsUI();

accountEmailSignupBtnEl.addEventListener("click", () => openAuthModal("signup"));
accountEmailLoginBtnEl.addEventListener("click", () => openAuthModal("login"));
accountGoogleBtnEl.addEventListener("click", handleGoogleSignIn);
accountSignoutBtnEl.addEventListener("click", handleSignOut);
accountEditNameBtnEl.addEventListener("click", openNameEdit);
accountNameCancelBtnEl.addEventListener("click", closeNameEdit);
accountNameSaveBtnEl.addEventListener("click", handleSaveName);
accountNameInputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleSaveName();
  else if (event.key === "Escape") closeNameEdit();
});
accountDeleteBtnEl.addEventListener("click", openDeleteAccountModal);
deleteAccountModalCloseEl.addEventListener("click", closeDeleteAccountModal);
deleteAccountCancelBtnEl.addEventListener("click", closeDeleteAccountModal);
deleteAccountConfirmCheckboxEl.addEventListener("change", () => {
  deleteAccountConfirmBtnEl.disabled = !deleteAccountConfirmCheckboxEl.checked;
});
deleteAccountConfirmBtnEl.addEventListener("click", handleDeleteAccountConfirm);
reauthModalCloseEl.addEventListener("click", closeReauthModal);
reauthModalSubmitEl.addEventListener("click", handleReauthSubmit);
reauthPasswordInputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleReauthSubmit();
});
authModalCloseEl.addEventListener("click", closeAuthModal);
authModalSubmitEl.addEventListener("click", handleAuthModalSubmit);
authModalForgotEl.addEventListener("click", handleForgotPassword);
authModalSwitchBtnEl.addEventListener("click", () => openAuthModal(authModalMode === "signup" ? "login" : "signup"));
authPasswordInputEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleAuthModalSubmit();
});
initAuthUI();

homeAvatarBtnEl.addEventListener("click", () => {
  document.getElementById("account-card").scrollIntoView({ behavior: "smooth", block: "center" });
});

// --- Configurações da IA (chave de API por provedor) ---

// Qual provedor está selecionado nas ABAS da tela de configurações agora --
// não confundir com o "provedor ativo no app" (getActiveAiProvider), que é
// o que o botão "Perguntar à IA" realmente usa.
let currentSettingsProvider = "claude";

function setAiSettingsStatus(text, variant) {
  aiSettingsStatusEl.textContent = text;
  aiSettingsStatusEl.classList.toggle("ai-settings-status--active", variant === "active");
  aiSettingsStatusEl.classList.toggle("ai-settings-status--error", variant === "error");
}

function updateAiSettingsProviderTabs() {
  for (const tab of aiSettingsProviderTabsEl.querySelectorAll(".ai-settings-provider-tab")) {
    tab.setAttribute("aria-pressed", String(tab.dataset.provider === currentSettingsProvider));
  }
  const provider = AI_PROVIDERS[currentSettingsProvider];
  aiSettingsGetKeyLinkEl.href = provider.keyUrl;
}

async function refreshAiSettingsUI() {
  updateAiSettingsProviderTabs();
  const provider = AI_PROVIDERS[currentSettingsProvider];
  const apiKey = await getAiApiKey(currentSettingsProvider);
  aiSettingsKeyInputEl.value = "";
  if (apiKey) {
    setAiSettingsStatus(`✓ Chave do ${provider.label} configurada`, "active");
    aiSettingsRemoveBtnEl.hidden = false;
    aiSettingsKeyInputEl.placeholder = `${provider.placeholder}  (já salva -- cole outra pra trocar)`;
  } else {
    setAiSettingsStatus(`Nenhuma chave do ${provider.label} configurada — o app usa só os recursos gratuitos de sempre.`, null);
    aiSettingsRemoveBtnEl.hidden = true;
    aiSettingsKeyInputEl.placeholder = provider.placeholder;
  }

  // "IA usada no app": só aparece quando há mais de um provedor configurado
  // ao mesmo tempo -- com 0 ou 1, não há nada pra escolher.
  const configuredProviders = [];
  for (const key of Object.keys(AI_PROVIDERS)) {
    if (await getAiApiKey(key)) configuredProviders.push(key);
  }
  if (configuredProviders.length < 2) {
    aiSettingsActiveRowEl.hidden = true;
  } else {
    aiSettingsActiveRowEl.hidden = false;
    const activeProvider = await getActiveAiProvider();
    aiSettingsActiveSelectEl.innerHTML = "";
    for (const key of configuredProviders) {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = AI_PROVIDERS[key].label;
      option.selected = key === activeProvider;
      aiSettingsActiveSelectEl.appendChild(option);
    }
  }
}

for (const tab of aiSettingsProviderTabsEl.querySelectorAll(".ai-settings-provider-tab")) {
  tab.addEventListener("click", () => {
    currentSettingsProvider = tab.dataset.provider;
    refreshAiSettingsUI();
  });
}

aiSettingsSaveBtnEl.addEventListener("click", async () => {
  const value = aiSettingsKeyInputEl.value.trim();
  if (!value) return;

  aiSettingsSaveBtnEl.disabled = true;
  try {
    await saveAiApiKey(currentSettingsProvider, value);
    await refreshAiSettingsUI();
    showToast(`Chave do ${AI_PROVIDERS[currentSettingsProvider].label} salva neste aparelho.`);
  } catch (err) {
    setAiSettingsStatus("Não foi possível salvar a chave neste aparelho.", "error");
  } finally {
    aiSettingsSaveBtnEl.disabled = false;
  }
});

aiSettingsRemoveBtnEl.addEventListener("click", async () => {
  await removeAiApiKey(currentSettingsProvider);
  await refreshAiSettingsUI();
  showToast(`Chave do ${AI_PROVIDERS[currentSettingsProvider].label} removida.`);
});

aiSettingsActiveSelectEl.addEventListener("change", () => {
  try {
    localStorage.setItem(AI_ACTIVE_PROVIDER_STORAGE_KEY, aiSettingsActiveSelectEl.value);
  } catch (err) {
    // localStorage indisponível -- a preferência só não persiste
  }
});

refreshAiSettingsUI();

// --- Lições: exercícios de tradução gerados a partir da própria Bíblia do
// app (versículos conhecidos + palavras do glossário/vocabulário salvo),
// sem depender de nenhuma IA — a correção é por comparação de texto. A
// lição do dia é sorteada de forma determinística pelo dia do ano, então
// todo mundo recebe a mesma lição num dia, e ela muda sozinha à meia-noite.

// Só 1 exercício no modo difícil (traduzir o versículo inteiro, do zero);
// os outros 9 pedem só um punhado de palavras de cada vez (2, 3 ou 4), bem
// mais acessível pra quem está começando a aprender inglês.
const LESSON_HARD_VERSE_CANDIDATES = 6; // tenta até essas referências até achar uma com tradução em pt
const LESSON_PHRASE_GROUP_SIZES = [2, 2, 2, 3, 3, 3, 4, 4, 4];
const LESSON_TOTAL_COUNT = 1 + LESSON_PHRASE_GROUP_SIZES.length;
const LESSONS_PROGRESS_STORAGE_KEY = "ingles-biblia.lessons-progress";
const LESSON_ARROW_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

// Gerador pseudoaleatório determinístico (mesma semente → mesma sequência),
// usado pra sortear a lição do dia de um jeito que dá o mesmo resultado
// pra todo mundo, sem precisar de servidor guardando nada.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(list, rng) {
  const result = list.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getLessonSeed() {
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  return now.getFullYear() * 1000 + dayOfYear;
}

function todayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

// --- Correção das respostas por comparação de texto (sem IA/serviço externo) ---

function normalizeLessonText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshteinDistance(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  let prevRow = Array.from({ length: n + 1 }, (_, j) => j);
  let currRow = new Array(n + 1);

  for (let i = 1; i <= m; i++) {
    currRow[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      currRow[j] = Math.min(currRow[j - 1] + 1, prevRow[j] + 1, prevRow[j - 1] + cost);
    }
    [prevRow, currRow] = [currRow, prevRow];
  }
  return prevRow[n];
}

function similarityRatio(a, b) {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshteinDistance(a, b) / maxLen;
}

function wordOverlapRatio(userText, correctText) {
  const userWords = new Set(userText.split(" ").filter(Boolean));
  const correctWords = correctText.split(" ").filter(Boolean);
  if (correctWords.length === 0) return 0;
  return correctWords.filter((word) => userWords.has(word)).length / correctWords.length;
}

// Não existe um serviço de correção por trás disso — é só comparação de
// texto. Por isso a resposta é aceita quando fica "bem próxima" do
// esperado, em vez de exigir bater exatamente com pontuação e acentos.
function isLessonAnswerCorrect(userAnswer, acceptedAnswers, isSentence) {
  const normalizedUser = normalizeLessonText(userAnswer);
  if (!normalizedUser) return false;

  return acceptedAnswers.some((accepted) => {
    const normalizedAccepted = normalizeLessonText(accepted);
    if (normalizedUser === normalizedAccepted) return true;
    if (isSentence) {
      return (
        wordOverlapRatio(normalizedUser, normalizedAccepted) >= 0.6 &&
        similarityRatio(normalizedUser, normalizedAccepted) >= 0.45
      );
    }
    return similarityRatio(normalizedUser, normalizedAccepted) >= 0.75;
  });
}

// --- Montagem da lição do dia ---

// Busca o versículo/livro de uma referência, descartando (retornando null)
// quando a referência falhar ou não tiver tradução em português nesta
// edição da Bíblia Livre -- sem inventar texto nem usar o aviso de
// indisponibilidade como se fosse a resposta do exercício.
async function pickVerseForLesson(ref) {
  const data = await fetchChapterDataCached(ref.slug, ref.chapter);
  if (!data) return null;
  const verse = data.verses.find((v) => v.number === ref.number);
  const book = BOOKS.find((b) => b.slug === ref.slug);
  if (!verse || !book || !verse.pt) return null;
  return { verse, book };
}

// Escolhe o versículo e as `groupSize` palavras a destacar nele -- tudo
// local (só lê os capítulos já embutidos no app), sem chamada de rede, por
// isso pode tentar várias referências à vontade até achar uma que sirva.
async function selectPhraseWords(groupSize, direction, takeNextRef, rng) {
  const MAX_VERSE_ATTEMPTS = 5;
  for (let attempts = 0; attempts < MAX_VERSE_ATTEMPTS; attempts++) {
    const ref = takeNextRef();
    const picked = await pickVerseForLesson(ref);
    if (!picked) continue;
    const { verse, book } = picked;

    const promptLang = direction === "en-to-pt" ? "en" : "pt";
    const promptText = promptLang === "en" ? getEnglishText(verse) : verse.pt;

    // Tokeniza na mesma ordem em que as palavras tocáveis vão aparecer na
    // tela (ver appendTappableWords), pra poder destacar ocorrências certas.
    const tokens = [];
    WORD_PATTERN.lastIndex = 0;
    let match;
    while ((match = WORD_PATTERN.exec(promptText)) !== null) tokens.push(match[0]);

    // Só considera palavras com um tamanho mínimo -- evita sortear
    // conectivos curtos (ex.: "a", "o", "is", "of"), pouco úteis pra
    // praticar vocabulário.
    const candidateIndices = seededShuffle(
      tokens.map((_, i) => i).filter((i) => tokens[i].length >= 3),
      rng
    );
    if (candidateIndices.length < groupSize) continue;

    return { ref, verse, book, direction, promptLang, promptText, tokens, candidateIndices, groupSize };
  }
  return null;
}

// A partir de uma seleção já pronta (ver selectPhraseWords), busca a
// tradução de cada palavra candidata -- a única parte que depende de rede
// (quando a palavra não está no glossário estático de arcaísmos da KJV).
// Mesma função usada quando o usuário toca numa palavra durante a leitura
// (com cache), nunca tradução inventada.
//
// Uma palavra isolada, sem o resto da frase, às vezes volta com uma
// tradução errada ou fora de contexto (ex.: "there" virar "lá" quando na
// verdade é o "há" de "há uma estação..."). Pra evitar aceitar uma
// resposta assim como "certa" na lição, só usa a palavra se a tradução
// dela realmente aparecer na tradução OFICIAL do versículo (verse.pt/
// verse.en, já revisada) -- senão descarta e tenta outra palavra do mesmo
// versículo, em vez de confiar cegamente no tradutor isolado.
//
// Pode ser chamada em paralelo pros vários exercícios de uma vez (ver
// buildTodaysLessonExercises), já que não compartilha estado entre si.
async function translatePhraseSelection(selection) {
  const { ref, verse, book, direction, promptLang, promptText, tokens, candidateIndices, groupSize } = selection;
  const fromLang = promptLang;
  const toLang = promptLang === "en" ? "pt" : "en";
  const otherText = toLang === "pt" ? verse.pt : getEnglishText(verse);
  const otherWords = new Set(normalizeLessonText(otherText).split(" ").filter(Boolean));

  function translationMatchesVerse(translated) {
    const words = normalizeLessonText(translated)
      .split(" ")
      .filter((w) => w.length >= 3);
    return words.some((w) => otherWords.has(w));
  }

  const validated = []; // [{ index, translation }], na ordem em que foram aceitas
  const MAX_CANDIDATES_TO_TRY = groupSize * 7; // limite pra não gastar tradução à toa num versículo ruim
  let cursor = 0;

  while (validated.length < groupSize && cursor < Math.min(candidateIndices.length, MAX_CANDIDATES_TO_TRY)) {
    const batch = candidateIndices.slice(cursor, cursor + groupSize);
    cursor += groupSize;

    const results = await Promise.allSettled(batch.map((i) => translateWord(tokens[i].toLowerCase(), fromLang, toLang)));
    results.forEach((result, j) => {
      if (validated.length >= groupSize) return;
      if (result.status !== "fulfilled") return;
      if (!translationMatchesVerse(result.value)) return;
      validated.push({ index: batch[j], translation: result.value });
    });
  }

  if (validated.length < groupSize) return null; // não achou palavras suficientes com tradução confiável nesse versículo

  validated.sort((a, b) => a.index - b.index);
  const chosenIndices = validated.map((v) => v.index);
  const translations = validated.map((v) => v.translation);

  return {
    type: "phrase",
    mode: "type",
    direction,
    wordCount: groupSize,
    prompt: promptText,
    promptLang,
    blankTokenIndices: new Set(chosenIndices),
    acceptedAnswers: [translations.join(" ")],
    reference: `${book.pt} ${ref.chapter}:${verse.number}`,
    // Guardados para permitir tocar em palavras e selecionar trecho do
    // enunciado (ver renderLessonExercise/getLessonSelectionContext).
    verse,
    book,
    chapter: ref.chapter,
    verseNumber: verse.number,
  };
}

async function buildTodaysLessonExercises() {
  const rng = mulberry32(getLessonSeed());
  const refQueue = seededShuffle(VERSE_OF_THE_DAY_REFS, rng);
  let refCursor = 0;
  function takeNextRef() {
    const ref = refQueue[refCursor % refQueue.length];
    refCursor += 1;
    return ref;
  }

  // --- O único exercício no modo difícil: traduzir o versículo inteiro,
  // digitando do zero (sem nenhuma ajuda). É também o único dos 10
  // exercícios no sentido português -> inglês (todos os outros são
  // inglês -> português) -- como só tem 1, dá pra garantir isso sem
  // depender de validação de tradução (usa direto o texto já pronto do
  // versículo nos dois idiomas, sempre confiável). ---
  let hardExercise = null;
  for (let attempts = 0; attempts < LESSON_HARD_VERSE_CANDIDATES && !hardExercise; attempts++) {
    const ref = takeNextRef();
    const picked = await pickVerseForLesson(ref);
    if (!picked) continue;
    const { verse, book } = picked;

    const direction = "pt-to-en";
    const enText = getEnglishText(verse);
    hardExercise = {
      type: "sentence",
      mode: "type",
      direction,
      prompt: direction === "en-to-pt" ? enText : verse.pt,
      promptLang: direction === "en-to-pt" ? "en" : "pt",
      acceptedAnswers: direction === "en-to-pt" ? [verse.pt] : [enText],
      reference: `${book.pt} ${ref.chapter}:${verse.number}`,
      verse,
      book,
      chapter: ref.chapter,
      verseNumber: verse.number,
    };
  }

  const exercises = hardExercise ? [hardExercise] : [];

  // --- Os outros 9: mostra o versículo inteiro, mas só pede a tradução de
  // 2, 3 ou 4 palavras destacadas nele (3 exercícios de cada tamanho). A
  // escolha de versículo/palavras (rápida e local) continua sequencial, pra
  // sempre dar o mesmo resultado pra todo mundo no mesmo dia -- mas as
  // traduções (a parte lenta, que depende de rede) rodam todas em paralelo,
  // em vez de uma atrás da outra, senão a lição demoraria bem mais pra
  // montar com uma conexão ruim.
  const selections = [];
  for (const groupSize of LESSON_PHRASE_GROUP_SIZES) {
    selections.push(await selectPhraseWords(groupSize, "en-to-pt", takeNextRef, rng));
  }

  const translatedResults = await Promise.allSettled(
    selections.map((selection) => (selection ? translatePhraseSelection(selection) : Promise.reject(new Error("sem seleção válida"))))
  );
  for (const result of translatedResults) {
    if (result.status === "fulfilled" && result.value) exercises.push(result.value);
  }

  return seededShuffle(exercises, rng);
}

// --- Progresso do dia (localStorage) ---

function loadLessonsProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(LESSONS_PROGRESS_STORAGE_KEY) || "null");
    if (raw && raw.date === todayDateKey()) return raw;
  } catch (err) {
    // segue com progresso zerado
  }
  return { date: todayDateKey(), completed: 0, correct: 0, total: 0 };
}

function saveLessonsProgress(progress) {
  try {
    localStorage.setItem(LESSONS_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    // Sem armazenamento disponível: progresso não persiste entre visitas.
  }
}

function renderLessonsCard() {
  const progress = loadLessonsProgress();
  const total = progress.total || LESSON_TOTAL_COUNT;
  const percent = total > 0 ? Math.round((progress.completed / total) * 100) : 0;

  const circumference = 144.5;
  homeLessonsRingEl.style.strokeDashoffset = String(circumference * (1 - percent / 100));
  homeLessonsProgressTextEl.textContent = `${percent}%`;

  if (progress.completed === 0) {
    homeLessonsStatusEl.textContent = `${total} exercícios de tradução`;
    homeLessonsBtnEl.innerHTML = `COMEÇAR LIÇÃO ${LESSON_ARROW_ICON}`;
  } else if (progress.completed < total) {
    homeLessonsStatusEl.textContent = `${progress.completed} de ${total} exercícios feitos`;
    homeLessonsBtnEl.innerHTML = `CONTINUAR LIÇÃO ${LESSON_ARROW_ICON}`;
  } else {
    homeLessonsStatusEl.textContent = `Lição de hoje concluída — ${progress.correct}/${total} certas`;
    homeLessonsBtnEl.innerHTML = `FAZER DE NOVO ${LESSON_ARROW_ICON}`;
  }
}

// Flashcards e Gramática já existiam (acessíveis pelo menu hambúrguer); só
// mostra na Início quantas palavras/versículos/tópicos dão pra revisar.
function renderFlashcardsAndGrammarCards() {
  const vocabCount = loadVocabulary().length;
  const favoritesCount = Object.keys(loadFavorites()).length;
  homeFlashcardsStatusEl.textContent = `${vocabCount} palavra${vocabCount === 1 ? "" : "s"} salva${vocabCount === 1 ? "" : "s"} · ${favoritesCount} versículo${favoritesCount === 1 ? "" : "s"} favorito${favoritesCount === 1 ? "" : "s"}`;
  homeGrammarStatusEl.textContent = `${GRAMMAR_TOPICS.length} tópicos disponíveis`;
}

// --- Sessão de exercícios (tela cheia) ---

let currentLessonExercises = [];
let currentLessonIndex = 0;
let currentLessonProgress = null;
let lessonAnswered = false;
let currentTapBank = [];
let currentTapAnswerTiles = [];

// Redesenha as fichas do exercício "toque": as que ainda não foram usadas
// no banco embaixo, as já colocadas na área de resposta em cima. Cada
// ficha guarda o próprio id (não o texto) pra permitir palavras repetidas.
function renderTapTiles() {
  const placedIds = new Set(currentTapAnswerTiles.map((tile) => tile.id));

  lessonTapBankEl.innerHTML = "";
  for (const tile of currentTapBank) {
    if (placedIds.has(tile.id)) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lesson-tap-tile";
    btn.textContent = tile.text;
    btn.dataset.tileId = String(tile.id);
    btn.disabled = lessonAnswered;
    lessonTapBankEl.appendChild(btn);
  }

  lessonTapAnswerEl.innerHTML = "";
  for (const tile of currentTapAnswerTiles) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lesson-tap-tile is-placed";
    btn.textContent = tile.text;
    btn.dataset.tileId = String(tile.id);
    btn.disabled = lessonAnswered;
    lessonTapAnswerEl.appendChild(btn);
  }

  if (currentLessonExercises[currentLessonIndex]?.mode === "tap" && !lessonAnswered) {
    lessonCheckBtnEl.disabled = currentTapAnswerTiles.length === 0;
  }
}

lessonTapBankEl.addEventListener("click", (event) => {
  if (lessonAnswered) return;
  const btn = event.target.closest(".lesson-tap-tile");
  if (!btn) return;
  const tileId = Number(btn.dataset.tileId);
  const tile = currentTapBank.find((t) => t.id === tileId);
  if (!tile) return;
  currentTapAnswerTiles.push(tile);
  renderTapTiles();
});

lessonTapAnswerEl.addEventListener("click", (event) => {
  if (lessonAnswered) return;
  const btn = event.target.closest(".lesson-tap-tile");
  if (!btn) return;
  const tileId = Number(btn.dataset.tileId);
  currentTapAnswerTiles = currentTapAnswerTiles.filter((tile) => tile.id !== tileId);
  renderTapTiles();
});

lessonSpeakBtnEl.addEventListener("click", () => {
  const exercise = currentLessonExercises[currentLessonIndex];
  if (exercise) speakText(exercise.prompt, 0.85);
});

function renderLessonExercise() {
  lessonAnswered = false;
  const exercise = currentLessonExercises[currentLessonIndex];
  const isSentence = exercise.type === "sentence";
  const isTap = exercise.mode === "tap";
  const targetLang = exercise.direction === "en-to-pt" ? "português" : "inglês";

  lessonsProgressFillEl.style.width = `${Math.round((currentLessonIndex / currentLessonExercises.length) * 100)}%`;
  lessonInstructionEl.textContent = isSentence
    ? `Traduza a frase inteira para o ${targetLang}:`
    : exercise.type === "phrase"
      ? `Traduza as ${exercise.wordCount} palavras destacadas para o ${targetLang}:`
      : `Traduza a palavra para o ${targetLang}:`;
  // Enunciado tocável: como na leitura, cada palavra vira um span que abre
  // a mesma tradução/pronúncia ao tocar (ver handleVersesClick reaproveitado
  // abaixo), e o texto continua selecionável para abrir "Entender trecho"
  // nas frases em inglês (ver getSelectionContext). Nos exercícios de
  // "frase curta" (type "phrase"), o versículo aparece inteiro mas só as
  // palavras sorteadas (blankTokenIndices) ganham destaque visual --
  // ver CSS ".word--lesson-blank".
  lessonPromptEl.textContent = "";
  appendTappableWords(lessonPromptEl, exercise.prompt, exercise.promptLang || "en", exercise.blankTokenIndices);
  lessonRefEl.textContent = exercise.reference;
  lessonSpeakBtnEl.hidden = exercise.direction !== "en-to-pt";

  lessonInputEl.value = "";
  lessonInputEl.disabled = false;
  lessonInputEl.hidden = isTap;

  lessonTapAreaEl.hidden = !isTap;
  currentTapBank = isTap ? exercise.bank : [];
  currentTapAnswerTiles = [];
  if (isTap) renderTapTiles();

  lessonFeedbackEl.hidden = true;
  lessonFeedbackEl.classList.remove("is-correct", "is-incorrect");

  lessonCheckBtnEl.hidden = false;
  lessonCheckBtnEl.disabled = isTap;
  lessonContinueBtnEl.hidden = true;

  lessonsExerciseEl.hidden = false;
  lessonsCompleteEl.hidden = true;
  lessonsActionsEl.hidden = false;

  if (!isTap) lessonInputEl.focus();
}

function showLessonsComplete() {
  lessonsProgressFillEl.style.width = "100%";
  lessonsExerciseEl.hidden = true;
  lessonsCompleteEl.hidden = false;
  lessonsActionsEl.hidden = true;
  const progress = currentLessonProgress || loadLessonsProgress();
  lessonsCompleteScoreEl.textContent = `Você acertou ${progress.correct} de ${progress.total} exercícios hoje.`;
}

function checkLessonAnswer() {
  if (lessonAnswered) return;
  const exercise = currentLessonExercises[currentLessonIndex];
  const isTap = exercise.mode === "tap";

  const userAnswer = isTap
    ? currentTapAnswerTiles.map((tile) => tile.text).join(" ")
    : lessonInputEl.value.trim();
  if (!userAnswer) {
    if (!isTap) lessonInputEl.focus();
    return;
  }

  const correct = isLessonAnswerCorrect(userAnswer, exercise.acceptedAnswers, exercise.type === "sentence" || exercise.type === "phrase");

  lessonAnswered = true;
  lessonInputEl.disabled = true;
  if (isTap) renderTapTiles();
  lessonFeedbackEl.hidden = false;
  lessonFeedbackEl.classList.toggle("is-correct", correct);
  lessonFeedbackEl.classList.toggle("is-incorrect", !correct);
  lessonFeedbackTitleEl.textContent = correct ? "Certinho!" : "Quase lá";
  lessonFeedbackAnswerEl.textContent = `Resposta: ${exercise.acceptedAnswers[0]}`;

  lessonCheckBtnEl.hidden = true;
  lessonContinueBtnEl.hidden = false;
  lessonContinueBtnEl.focus();

  currentLessonProgress.completed += 1;
  if (correct) currentLessonProgress.correct += 1;
  saveLessonsProgress(currentLessonProgress);
  renderLessonsCard();
}

function advanceLesson() {
  currentLessonIndex += 1;
  if (currentLessonIndex >= currentLessonExercises.length) {
    showLessonsComplete();
  } else {
    renderLessonExercise();
  }
}

function closeLessonsOverlay() {
  lessonsOverlayEl.hidden = true;
}

// Fecha a lição a partir de um toque no × (ou no botão de fim de lição), não
// do botão/gesto nativo de voltar. Consome a entrada de histórico que a
// abertura empilhou (em vez de deixá-la parada ali), pra não sobrar um
// "voltar" extra sem efeito depois de fechar manualmente.
function requestCloseLessons() {
  if (history.state && history.state.view === "lessons") {
    history.back();
  } else {
    closeLessonsOverlay();
  }
}

async function openLessonsOverlay() {
  pushHistoryStateForLessons();

  const progress = loadLessonsProgress();
  if (progress.total > 0 && progress.completed >= progress.total) {
    saveLessonsProgress({ date: todayDateKey(), completed: 0, correct: 0, total: 0 });
  }

  lessonsOverlayEl.hidden = false;
  lessonsExerciseEl.hidden = false;
  lessonsCompleteEl.hidden = true;
  lessonsActionsEl.hidden = true;
  lessonInstructionEl.textContent = "";
  lessonPromptEl.textContent = "Preparando a lição…";
  lessonRefEl.textContent = "";
  lessonsProgressFillEl.style.width = "0%";

  currentLessonExercises = await buildTodaysLessonExercises();

  if (currentLessonExercises.length === 0) {
    lessonPromptEl.textContent = "Não foi possível preparar a lição agora. Verifique sua conexão e tente de novo.";
    return;
  }

  const freshProgress = loadLessonsProgress();
  currentLessonProgress = { ...freshProgress, total: currentLessonExercises.length };
  if (freshProgress.total !== currentLessonExercises.length) saveLessonsProgress(currentLessonProgress);

  if (currentLessonProgress.completed >= currentLessonExercises.length) {
    showLessonsComplete();
  } else {
    currentLessonIndex = currentLessonProgress.completed;
    renderLessonExercise();
  }
}

homeLessonsBtnEl.addEventListener("click", openLessonsOverlay);
homeFlashcardsBtnEl.addEventListener("click", () => setActiveView("flashcards"));
homeGrammarBtnEl.addEventListener("click", () => setActiveView("grammar"));
homeInstructionsBtnEl.addEventListener("click", () => setActiveView("instructions"));
lessonsCloseBtnEl.addEventListener("click", requestCloseLessons);
lessonsCompleteCloseBtnEl.addEventListener("click", requestCloseLessons);
lessonCheckBtnEl.addEventListener("click", checkLessonAnswer);
lessonContinueBtnEl.addEventListener("click", advanceLesson);

lessonInputEl.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.shiftKey) return;
  event.preventDefault();
  if (lessonAnswered) advanceLesson();
  else checkLessonAnswer();
});

// --- Botão/gesto "voltar" nativo do celular volta para o Início ---
//
// Sem isso, como o app troca de tela só escondendo/mostrando elementos (sem
// navegar de verdade), o histórico do navegador fica com uma única entrada:
// apertar voltar (ou arrastar da borda, no gesto do Android) sai do site
// direto. Em vez disso, ao sair do Início empilhamos uma entrada extra no
// histórico; apertar voltar consome essa entrada e cai num "popstate", que
// interceptamos para voltar ao Início em vez de deixar o navegador navegar
// para fora do app. Só uma "profundidade" de histórico é usada de propósito:
// não importa quantas abas o usuário troque, voltar sempre leva direto ao
// Início — e voltar de novo a partir do Início aí sim sai do site.
let suppressHistoryPush = false;

function pushHistoryStateForView(view) {
  if (suppressHistoryPush) return;
  if (view === "home") {
    history.replaceState({ view: "home" }, "");
  } else if (!history.state || history.state.view === "home") {
    history.pushState({ view }, "");
  } else {
    history.replaceState({ view }, "");
  }
}

// A lição (tela cheia) não passa por setActiveView, mas também precisa de
// uma entrada própria: sem isso, apertar voltar com a lição aberta cairia
// no popstate abaixo sem fechá-la (a tela por trás mudaria escondida atrás
// da lição, que continuaria cobrindo tudo).
function pushHistoryStateForLessons() {
  if (suppressHistoryPush) return;
  if (!history.state || history.state.view === "home") {
    history.pushState({ view: "lessons" }, "");
  } else {
    history.replaceState({ view: "lessons" }, "");
  }
}

window.addEventListener("popstate", () => {
  suppressHistoryPush = true;
  if (!lessonsOverlayEl.hidden) {
    closeLessonsOverlay();
  } else {
    setActiveView("home");
  }
  suppressHistoryPush = false;
});

// Botão/gesto "voltar" do Android dentro do app empacotado com Capacitor.
//
// O WebView nativo não tem nenhum comportamento padrão pra isso -- sem
// tratar, o toque em "voltar" fecharia o aplicativo inteiro instantaneamente
// em qualquer tela, mesmo com um popup aberto. Só ativa quando existe a
// ponte nativa do Capacitor (a versão web/GitHub Pages não carrega o plugin
// e não entra aqui, então o comportamento dela não muda em nada). Reaproveita
// closeActivePopup() e o mesmo histórico de "view" acima -- sem lógica nova
// de navegação:
//   1. popup/menu/seleção aberto -> fecha só ele;
//   2. senão, tela interna (ou Lições) -> history.back() (cai no popstate
//      acima, que já sabe voltar pro Início ou fechar as Lições);
//   3. senão (já no Início, nada pra fechar) -> sai do app.
if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
  const CapacitorApp = window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (CapacitorApp) {
    CapacitorApp.addListener("backButton", () => {
      if (closeActivePopup()) return;
      if (history.state && history.state.view && history.state.view !== "home") {
        history.back();
      } else {
        CapacitorApp.exitApp();
      }
    });
  }
}

function setActiveView(view) {
  pushHistoryStateForView(view);

  homeHeaderEl.hidden = view !== "home";
  // Gramática, Flashcards e Instruções têm seu próprio botão "Voltar" e não
  // usam nada do cabeçalho de leitura (abas, seletor de livro/capítulo,
  // versão do inglês), então esse cabeçalho fica escondido nessas telas —
  // evita poluição visual sem função.
  appHeaderEl.hidden = view === "home" || view === "grammar" || view === "flashcards" || view === "instructions";
  homeViewEl.hidden = view !== "home";
  readingContainerEl.hidden = view !== "reading";
  vocabularyViewEl.hidden = view !== "vocabulary";
  favoritesViewEl.hidden = view !== "favorites";
  notesViewEl.hidden = view !== "notes";
  grammarViewEl.hidden = view !== "grammar";
  flashcardsViewEl.hidden = view !== "flashcards";
  instructionsViewEl.hidden = view !== "instructions";
  homeFabAudioEl.hidden = view !== "home";

  for (const btn of viewTabButtons) {
    btn.setAttribute("aria-pressed", String(btn.dataset.view === view));
  }
  for (const item of menuDropdownItems) {
    item.setAttribute("aria-pressed", String(item.dataset.menuView === view));
  }

  if (view === "home") renderHome();
  if (view === "reading") ensureReadingLoaded();
  if (view === "vocabulary") renderVocabularyList();
  if (view === "favorites") renderFavoritesList();
  if (view === "notes") renderNotesList();
  if (view === "flashcards") renderFlashcards();
  closeActivePopup();
}

for (const btn of viewTabButtons) {
  btn.addEventListener("click", () => setActiveView(btn.dataset.view));
}

// --- Menu "hambúrguer": guarda tudo que antes ficava fixo no cabeçalho da
// leitura (navegação, livro/capítulo, versão do inglês, layout, Gramática,
// Flashcards) num painel-gaveta só, pra deixar mais espaço de tela livre
// pro texto. Reaproveita o mesmo visual do seletor de livro/capítulo. ---

function openAppMenu() {
  appMenuOverlayEl.hidden = false;
  menuToggleEl.setAttribute("aria-expanded", "true");
}

function closeAppMenu() {
  appMenuOverlayEl.hidden = true;
  menuToggleEl.setAttribute("aria-expanded", "false");
}

menuToggleEl.addEventListener("click", openAppMenu);
appMenuBackdropEl.addEventListener("click", closeAppMenu);
appMenuCloseBtnEl.addEventListener("click", closeAppMenu);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !appMenuOverlayEl.hidden) closeAppMenu();
});

backToHomeBtnEl.addEventListener("click", () => setActiveView("home"));

for (const item of menuDropdownItems) {
  item.addEventListener("click", () => {
    closeAppMenu();
    setActiveView(item.dataset.menuView);
  });
}

vocabularyFilterEl.addEventListener("input", renderVocabularyList);

goToSampleBtn.addEventListener("click", () => {
  setSelectedBook(DEFAULT_BOOK_SLUG);
  setSelectedChapter(DEFAULT_CHAPTER);
  loadChapter(getSelectedBook(), DEFAULT_CHAPTER);
});

function saveEnVersion(version) {
  try {
    localStorage.setItem(EN_VERSION_STORAGE_KEY, version);
  } catch (err) {
    // Preferência não persistida (ex.: armazenamento indisponível): segue mesmo assim.
  }
}

function applyEnVersionUI() {
  versionBadgeEnEl.textContent = EN_VERSIONS[currentEnVersion].label;
  for (const btn of enVersionButtons) {
    btn.setAttribute("aria-pressed", String(btn.dataset.enVersion === currentEnVersion));
  }
}

function setEnVersion(version) {
  if (!EN_VERSIONS[version] || version === currentEnVersion) return;
  currentEnVersion = version;
  saveEnVersion(version);
  applyEnVersionUI();
  if (currentSource.chapter !== 0) loadChapter(getSelectedBook(), selectedChapter);
  if (!homeViewEl.hidden) renderVerseOfDay();
}

for (const btn of enVersionButtons) {
  btn.addEventListener("click", () => setEnVersion(btn.dataset.enVersion));
}

function saveReadingLayout(layout) {
  try {
    localStorage.setItem(READING_LAYOUT_STORAGE_KEY, layout);
  } catch (err) {
    // Preferência não persistida (ex.: armazenamento indisponível): segue mesmo assim.
  }
}

function applyReadingLayoutUI() {
  readingView.classList.toggle("reading-view--stacked", readingLayout === "stacked");
  for (const btn of layoutButtons) {
    btn.setAttribute("aria-pressed", String(btn.dataset.layout === readingLayout));
  }
}

function setReadingLayout(layout) {
  if (layout !== "split" && layout !== "stacked") return;
  if (layout === readingLayout) return;
  readingLayout = layout;
  saveReadingLayout(layout);
  applyReadingLayoutUI();
  if (currentSource.chapter !== 0) loadChapter(getSelectedBook(), selectedChapter);
}

for (const btn of layoutButtons) {
  btn.addEventListener("click", () => setReadingLayout(btn.dataset.layout));
}

applyEnVersionUI();
applyReadingLayoutUI();
setSelectedBook(DEFAULT_BOOK_SLUG);
setSelectedChapter(DEFAULT_CHAPTER);
renderVocabularyBadge();
renderFavoritesBadge();
renderNotesBadge();
renderGrammar();
setActiveView("home");

// --- Anúncios (AdMob) ---
//
// Banner fixo na parte de baixo da tela, em todas as views (plano grátis
// do app). Ad Unit ID real da conta AdMob do app (ver também admob_app_id
// em android/app/src/main/res/values/strings.xml).
const ADMOB_BANNER_AD_UNIT_ID = "ca-app-pub-8274469364423308/8043990945";
const ADMOB_BANNER_IS_TESTING = false;

async function initAdsUI() {
  const capacitor = window.Capacitor;
  const isNative = !!(capacitor && capacitor.isNativePlatform && capacitor.isNativePlatform());
  const AdMob = isNative && capacitor.Plugins && capacitor.Plugins.AdMob;
  if (!AdMob) return; // navegador, ou plugin não instalado: sem anúncios

  try {
    await AdMob.initialize();
    // O banner é uma view nativa sobreposta ao WebView, não um elemento do
    // DOM -- sem isso, o conteúdo da última linha de cada tela ficaria
    // escondido atrás dele. Reserva o espaço real via variável CSS,
    // atualizada assim que o AdMob informa a altura carregada.
    await AdMob.addListener("bannerAdSizeChanged", (info) => {
      const heightPx = info && info.height ? `${info.height}px` : "0px";
      document.documentElement.style.setProperty("--admob-banner-height", heightPx);
    });
    await AdMob.showBanner({
      adId: ADMOB_BANNER_AD_UNIT_ID,
      isTesting: ADMOB_BANNER_IS_TESTING,
      adSize: "ADAPTIVE_BANNER",
      position: "BOTTOM_CENTER",
    });
  } catch (err) {
    // Sem anúncio nessa sessão (ex.: sem internet) -- não impede o uso do
    // app, só não reserva espaço nenhum na tela.
    console.warn("[ads] não foi possível carregar o banner do AdMob", err);
  }
}

initAdsUI();
