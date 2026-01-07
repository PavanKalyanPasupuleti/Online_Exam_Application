// ---- Config ----
const EXAM_DURATION_SECONDS = 15 * 60; // 15 minutes
const SHUFFLE_OPTIONS = true;
const MAX_TAB_SWITCHES = 3;

// ---- Questions ----
const QUESTIONS = [
  { id: 1, question: "Which data structure uses LIFO?", options: ["Queue","Stack","Linked List","Heap"], answer: "Stack" },
  { id: 2, question: "Time complexity of binary search?", options: ["O(n)","O(log n)","O(n log n)","O(1)"], answer: "O(log n)" },
  { id: 3, question: "Which HTML tag is not semantic?", options: ["section","article","div","header"], answer: "div" },
  { id: 4, question: "What does CSS stand for?", options: ["Cascading Style Sheets","Computer Style Sheets","Creative Style System","Coded Style Sources"], answer: "Cascading Style Sheets" },
  { id: 5, question: "Which HTTP method is idempotent?", options: ["POST","PUT","PATCH","OPTIONS"], answer: "PUT" },
  { id: 6, question: "Which SQL command removes all rows but keeps table?", options: ["DELETE","DROP","TRUNCATE","REMOVE"], answer: "TRUNCATE" },
  { id: 7, question: "Which keyword is used to inherit a class in Java?", options: ["extends","implements","inherits","super"], answer: "extends" },
  { id: 8, question: "Which protocol is used for secure web communication?", options: ["HTTP","HTTPS","FTP","SMTP"], answer: "HTTPS" },
  { id: 9, question: "Which sorting algorithm is best for nearly sorted data?", options: ["Quick Sort","Merge Sort","Insertion Sort","Heap Sort"], answer: "Insertion Sort" },
  { id: 10, question: "Which operator checks strict equality in JavaScript?", options: ["==","===","!=","!=="], answer: "===" },
  { id: 11, question: "Which layer of OSI handles routing?", options: ["Transport","Network","Data Link","Application"], answer: "Network" },
  { id: 12, question: "Which database is relational?", options: ["MongoDB","MySQL","Cassandra","Redis"], answer: "MySQL" },
  { id: 13, question: "Which keyword defines a constant in JavaScript?", options: ["var","let","const","static"], answer: "const" },
  { id: 14, question: "Which tag is used for JavaScript in HTML?", options: ["<script>","<js>","<javascript>","<code>"], answer: "<script>" },
  { id: 15, question: "Which algorithm is used in Dijkstra?", options: ["Greedy","Dynamic Programming","Divide & Conquer","Backtracking"], answer: "Greedy" },
  { id: 16, question: "Which symbol denotes comments in SQL?", options: ["--","//","/* */","#"], answer: "--" },
  { id: 17, question: "Which HTML attribute is used for image source?", options: ["href","src","alt","link"], answer: "src" },
  { id: 18, question: "Which data structure is used in BFS?", options: ["Stack","Queue","Tree","Graph"], answer: "Queue" },
  { id: 19, question: "Which keyword is used to handle exceptions in Java?", options: ["try","catch","throw","finally"], answer: "catch" },
  { id: 20, question: "Which CSS property changes text color?", options: ["font-color","text-color","color","background-color"], answer: "color" }
];


// ---- State ----
let currentIndex = 0;
let answers = new Array(QUESTIONS.length).fill(null);
let secondsLeft = EXAM_DURATION_SECONDS;
let timerId = null;
let tabSwitchCount = 0;

// ---- Elements ----
const progressBadge = document.getElementById("progressBadge");
const timerEl = document.getElementById("timer");
const gridEl = document.getElementById("questionGrid");
const questionTextEl = document.getElementById("questionText");
const optionsEl = document.getElementById("optionsContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const clearBtn = document.getElementById("clearBtn");
const submitBtn = document.getElementById("submitBtn");
const answeredCountEl = document.getElementById("answeredCount");
const appEl = document.getElementById("app");

// ---- Helpers ----
const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
};

const shuffle = (arr) => arr.map(v => [Math.random(), v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);

const updateAnsweredCount = () => {
  const count = answers.filter(a => a !== null).length;
  answeredCountEl.textContent = `Answered: ${count}`;
};

const renderGrid = () => {
  gridEl.innerHTML = "";
  QUESTIONS.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = "q-btn";
    btn.textContent = idx + 1;
    if (idx === currentIndex) btn.classList.add("active");
    if (answers[idx] !== null) btn.classList.add("answered");
    btn.addEventListener("click", () => {
      currentIndex = idx;
      renderQuestion();
      renderGrid();
    });
    gridEl.appendChild(btn);
  });
};

const renderQuestion = () => {
  const q = QUESTIONS[currentIndex];
  progressBadge.textContent = `Q ${currentIndex + 1} / ${QUESTIONS.length}`;
  questionTextEl.textContent = q.question;

  const selected = answers[currentIndex];
  const opts = SHUFFLE_OPTIONS ? shuffle([...q.options]) : q.options.slice();

  optionsEl.innerHTML = "";
  opts.forEach(option => {
    const label = document.createElement("label");
    label.className = "option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "option";
    input.value = option;
    input.checked = selected === option;

    const text = document.createElement("span");
    text.textContent = option;

    label.appendChild(input);
    label.appendChild(text);

    label.addEventListener("click", () => {
      input.checked = true;
      answers[currentIndex] = option;
      renderGrid();
      updateAnsweredCount();
    });

    optionsEl.appendChild(label);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === QUESTIONS.length - 1;
  updateAnsweredCount();
};

const calculateResult = () => {
  let score = 0;
  const detail = QUESTIONS.map((q, idx) => {
    const user = answers[idx];
    const correct = q.answer;
    const isCorrect = user === correct;
    if (isCorrect) score++;
    return { index: idx + 1, question: q.question, user, correct, isCorrect };
  });
  return { score, total: QUESTIONS.length, detail };
};

const showResult = () => {
  clearInterval(timerId);

  const { score, total, detail } = calculateResult();

  const resultHtml = `
    <div class="result">
      <h2>Result</h2>
      <p><strong>Score:</strong> ${score} / ${total}</p>
      <div class="summary">
        ${detail.map(d => `
          <div class="summary-item">
            <div><strong>Q${d.index}:</strong> ${d.question}</div>
            <div><strong>Your answer:</strong> ${d.user ?? "Not answered"}</div>
            <div><strong>Correct answer:</strong> ${d.correct}</div>
            <div><strong>Status:</strong> <span class="${d.isCorrect ? "correct" : "wrong"}">${d.isCorrect ? "Correct" : "Wrong"}</span></div>
          </div>
        `).join("")}
      </div>
      <div style="margin-top:16px; display:flex; gap:10px;">
        <button class="btn" onclick="location.reload()">Retake</button>
      </div>
    </div>
  `;

  appEl.innerHTML = `
    <div class="container">
      <div class="header">
        <div class="title">Online Exam</div>
        <div class="meta">
          <span class="badge">Completed</span>
        </div>
      </div>
      ${resultHtml}
    </div>
  `;
};

const confirmSubmit = () => {
  const unanswered = answers.filter(a => a === null).length;
  const msg = unanswered
    ? `You have ${unanswered} unanswered question(s). Submit now?`
    : `Submit your exam?`;
  if (confirm(msg)) showResult();
};

// ---- Events ----
prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    renderGrid();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex++;
    renderQuestion();
    renderGrid();
  }
});

clearBtn.addEventListener("click", () => {
  answers[currentIndex] = null;
  renderQuestion();
  renderGrid();
});

submitBtn.addEventListener("click", confirmSubmit);

// ---- Timer ----
const startTimer = () => {
  timerEl.textContent = formatTime(secondsLeft);
  timerId = setInterval(() => {
    secondsLeft--;
    timerEl.textContent = formatTime(secondsLeft);

    // Color + zoom animation when < 5 minutes
    if (secondsLeft <= 5 * 60) {
      timerEl.classList.add("alert");
    } else {
      timerEl.classList.remove("alert");
    }

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      alert("Time is up! Submitting your exam.");
      showResult();
    }
  }, 1000);
};

// ---- Anti-copy + tab switch with 3 chances ----
let violationCount = 0;

const handleViolation = (msg) => {
  violationCount++;
  const remaining = MAX_TAB_SWITCHES - violationCount;
  if (violationCount < MAX_TAB_SWITCHES) {
    alert(`${msg}\nWarning ${violationCount}: ${remaining} chance(s) left.`);
  } else if (violationCount === MAX_TAB_SWITCHES) {
    alert("Violation limit reached! Submitting exam.");
    showResult();
  }
};

// block copy and right-click
document.addEventListener("copy", (e) => {
  e.preventDefault();
  handleViolation("Copy detected!");
});
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  handleViolation("Right-click detected!");
});

// tab switch / focus loss
document.addEventListener("visibilitychange", () => {
  if (document.hidden) handleViolation("Tab switch detected!");
});
window.addEventListener("blur", () => {
  handleViolation("Window focus lost!");
});

// ---- Init ----
renderGrid();
renderQuestion();
startTimer();
