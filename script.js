// 1. База слов (оставлена прежняя, 50 слов)
const words = [
  { word: "звонит", syllables: ["зво", "нит"], stress: 1 },
  { word: "торты", syllables: ["тор", "ты"], stress: 0 },
  { word: "красивее", syllables: ["кра", "си", "ве", "е"], stress: 1 },
  { word: "банты", syllables: ["бан", "ты"], stress: 0 },
  { word: "досуг", syllables: ["до", "суг"], stress: 1 },
  { word: "жалюзи", syllables: ["жа", "лю", "зи"], stress: 2 },
  { word: "каталог", syllables: ["ка", "та", "лог"], stress: 2 },
  { word: "квартал", syllables: ["квар", "тал"], stress: 1 },
  { word: "начать", syllables: ["на", "чать"], stress: 1 },
  { word: "облегчить", syllables: ["об", "лег", "чить"], stress: 2 },
  { word: "позвонишь", syllables: ["по", "зво", "нишь"], stress: 2 },
  { word: "свёкла", syllables: ["свёк", "ла"], stress: 0 },
  { word: "сливовый", syllables: ["сли", "во", "вый"], stress: 0 },
  { word: "средства", syllables: ["сред", "ства"], stress: 0 },
  { word: "столяр", syllables: ["сто", "ляр"], stress: 1 },
  { word: "цепочка", syllables: ["це", "поч", "ка"], stress: 1 },
  { word: "шофёр", syllables: ["шо", "фёр"], stress: 1 },
  { word: "щавель", syllables: ["ща", "вель"], stress: 1 },
  { word: "эксперт", syllables: ["экс", "перт"], stress: 1 },
  { word: "договор", syllables: ["до", "го", "вор"], stress: 2 },
  { word: "документ", syllables: ["до", "ку", "мент"], stress: 2 },
  { word: "километр", syllables: ["ки", "ло", "метр"], stress: 2 },
  { word: "магазин", syllables: ["ма", "га", "зин"], stress: 2 },
  { word: "партер", syllables: ["пар", "тер"], stress: 1 },
  { word: "портфель", syllables: ["порт", "фель"], stress: 1 },
  { word: "сантиметр", syllables: ["сан", "ти", "метр"], stress: 2 },
  { word: "углубить", syllables: ["у", "глу", "бить"], stress: 2 },
  { word: "хвоя", syllables: ["хво", "я"], stress: 1 },
  { word: "цемент", syllables: ["це", "мент"], stress: 1 },
  { word: "цыган", syllables: ["цы", "ган"], stress: 1 },
  { word: "черпать", syllables: ["чер", "пать"], stress: 0 },
  { word: "бухгалтеров", syllables: ["бух", "гал", "те", "ров"], stress: 1 },
  { word: "вероисповедание", syllables: ["ве", "ро", "ис", "по", "ве", "да", "ни", "е"], stress: 5 },
  { word: "гражданство", syllables: ["граж", "дан", "ство"], stress: 1 },
  { word: "дефис", syllables: ["де", "фис"], stress: 1 },
  { word: "диспансер", syllables: ["дис", "пан", "сер"], stress: 2 },
  { word: "значимость", syllables: ["зна", "чи", "мость"], stress: 0 },
  { word: "корысть", syllables: ["ко", "рысть"], stress: 1 },
  { word: "краны", syllables: ["кра", "ны"], stress: 0 },
  { word: "кремень", syllables: ["кре", "мень"], stress: 1 },
  { word: "лекторы", syllables: ["лек", "то", "ры"], stress: 0 },
  { word: "лыжня", syllables: ["лыж", "ня"], stress: 1 },
  { word: "намерение", syllables: ["на", "ме", "ре", "ни", "е"], stress: 1 },
  { word: "некролог", syllables: ["не", "кро", "лог"], stress: 2 },
  { word: "нефтепровод", syllables: ["неф", "те", "про", "вод"], stress: 3 },
  { word: "новостей", syllables: ["но", "во", "стей"], stress: 2 },
  { word: "отрочество", syllables: ["от", "ро", "че", "ство"], stress: 0 },
  { word: "сироты", syllables: ["си", "ро", "ты"], stress: 2 },
  { word: "таможня", syllables: ["та", "мож", "ня"], stress: 1 },
  { word: "торты", syllables: ["тор", "ты"], stress: 0 }
];

// 2. Состояние игры
let correctCount = 0;
let errorCount = 0;
let totalAsked = 0;
let currentWord = null;

// 3. Элементы DOM
const wordEl = document.getElementById("word");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next");
const correctEl = document.getElementById("correct");
const errorsEl = document.getElementById("errors");
const progressBar = document.getElementById("progress-bar");

const statsScreen = document.getElementById("stats-screen");
const mainTrainer = document.getElementById("main-trainer");
const restartBtn = document.getElementById("restart-btn");

// 4. Загрузка нового слова
function loadWord() {
  if (totalAsked >= words.length) {
    showStats();
    return;
  }

  currentWord = words[totalAsked];
  totalAsked++;

  wordEl.textContent = currentWord.word;
  feedbackEl.textContent = "";
  nextBtn.hidden = true;
  optionsEl.innerHTML = "";

  currentWord.syllables.forEach((syllable, index) => {
    const btn = document.createElement("button");
    btn.textContent = syllable; // Убрали .toUpperCase(), чтобы сохранить строгий вид
    btn.addEventListener("click", () => checkAnswer(index));
    optionsEl.appendChild(btn);
  });

  updateProgress();
}

// 5. Проверка ответа
function checkAnswer(selectedIndex) {
  const buttons = optionsEl.querySelectorAll("button");
  buttons.forEach(b => (b.disabled = true));

  if (selectedIndex === currentWord.stress) {
    buttons[selectedIndex].classList.add("correct");
    feedbackEl.textContent = "Верно.";
    feedbackEl.style.color = "#047857";
    correctCount++;
  } else {
    buttons[selectedIndex].classList.add("wrong");
    buttons[currentWord.stress].classList.add("correct");
    feedbackEl.textContent = `Ошибка. Правильный вариант: ${currentWord.syllables[currentWord.stress]}`;
    feedbackEl.style.color = "#b91c1c";
    errorCount++;
  }

  updateStats();
  nextBtn.hidden = false;
}

// 6. Обновление текущей статистики и прогресса
function updateStats() {
  correctEl.textContent = `Верно: ${correctCount}`;
  errorsEl.textContent = `Ошибки: ${errorCount}`;
}

function updateProgress() {
  const percent = (totalAsked / words.length) * 100;
  progressBar.style.width = percent + "%";
}

// 7. Показ финального экрана статистики
function showStats() {
  mainTrainer.classList.add("hidden");
  statsScreen.classList.remove("hidden");

  const totalQuestions = words.length;
  const accuracyPercent = Math.round((correctCount / totalQuestions) * 100);

  document.getElementById("final-total").textContent = totalQuestions;
  document.getElementById("final-correct").textContent = correctCount;
  document.getElementById("final-wrong").textContent = errorCount;
  document.getElementById("accuracy").textContent = accuracyPercent + "%";
}

// 8. Перезапуск тренажера
function restartGame() {
  correctCount = 0;
  errorCount = 0;
  totalAsked = 0;
  
  updateStats();
  updateProgress();
  
  words.sort(() => Math.random() - 0.5);

  statsScreen.classList.add("hidden");
  mainTrainer.classList.remove("hidden");
  
  loadWord();
}

// 9. Слушатели событий
nextBtn.addEventListener("click", loadWord);
restartBtn.addEventListener("click", restartGame);

// 10. Старт
loadWord();