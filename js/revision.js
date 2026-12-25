/* =========================================================
   StudyMate — js/revision.js
   Smart Revision page:
   1. Interactive flashcards (show / hide answer, next / previous)
   2. Multiple-choice quiz (automatic checking, score, restart)
   ========================================================= */

/* ---------- Flashcard data ---------- */
const FLASHCARDS = [
  {
    topic: { en: "Web Development", ar: "تطوير الويب" },
    q: { en: "What does HTML stand for?", ar: "ماذا يعني اختصار HTML؟" },
    a: {
      en: "HyperText Markup Language. It is the standard language used to structure content on web pages.",
      ar: "لغة ترميز النص التشعّبي (HyperText Markup Language). وهي اللغة القياسية لبناء هيكل المحتوى في صفحات الويب."
    }
  },
  {
    topic: { en: "Data Structures", ar: "هياكل البيانات" },
    q: { en: "What is the time complexity of binary search?", ar: "ما التعقيد الزمني للبحث الثنائي (Binary Search)؟" },
    a: {
      en: "O(log n). Binary search halves the search range at every step, so it needs very few comparisons.",
      ar: "O(log n). يقسّم البحث الثنائي نطاق البحث إلى النصف في كل خطوة، لذلك يحتاج إلى مقارنات قليلة جدًا."
    }
  },
  {
    topic: { en: "Databases", ar: "قواعد البيانات" },
    q: { en: "What is a primary key in a database?", ar: "ما هو المفتاح الأساسي في قاعدة البيانات؟" },
    a: {
      en: "A column, or a set of columns, that uniquely identifies each row in a table. It cannot be empty or repeated.",
      ar: "عمود أو مجموعة أعمدة تميّز كل صف في الجدول تمييزًا فريدًا. لا يمكن أن يكون فارغًا أو مكرّرًا."
    }
  },
  {
    topic: { en: "Computer Networks", ar: "شبكات الحاسوب" },
    q: { en: "What is the main difference between HTTP and HTTPS?", ar: "ما الفرق الأساسي بين HTTP وHTTPS؟" },
    a: {
      en: "HTTPS encrypts the data with TLS, while HTTP sends it as plain text that others can read.",
      ar: "يشفّر HTTPS البيانات باستخدام TLS، بينما يرسل HTTP البيانات كنص عادي يمكن للآخرين قراءته."
    }
  },
  {
    topic: { en: "Programming", ar: "البرمجة" },
    q: { en: "What is a variable in programming?", ar: "ما هو المتغير في البرمجة؟" },
    a: {
      en: "A named place in memory that stores a value. The value can change while the program runs.",
      ar: "مساحة مسمّاة في الذاكرة تخزّن قيمة. ويمكن أن تتغيّر القيمة أثناء تشغيل البرنامج."
    }
  },
  {
    topic: { en: "Computer Networks", ar: "شبكات الحاسوب" },
    q: { en: "Which system translates domain names into IP addresses?", ar: "أي نظام يحوّل أسماء النطاقات إلى عناوين IP؟" },
    a: {
      en: "DNS (Domain Name System). It works like a phone book for the internet.",
      ar: "نظام أسماء النطاقات DNS. وهو يعمل كدليل هاتف للإنترنت."
    }
  },
  {
    topic: { en: "Data Structures", ar: "هياكل البيانات" },
    q: { en: "What is a stack?", ar: "ما هو المكدّس (Stack)؟" },
    a: {
      en: "A linear data structure that follows LIFO: Last In, First Out. The newest item is removed first.",
      ar: "هيكل بيانات خطي يتبع مبدأ LIFO: آخر ما يدخل يخرج أولًا. تُحذف أحدث عنصر أولًا."
    }
  },
  {
    topic: { en: "Databases", ar: "قواعد البيانات" },
    q: { en: "What is normalization?", ar: "ما هو التطبيع (Normalization)؟" },
    a: {
      en: "The process of organizing tables to reduce repeated data and protect data integrity.",
      ar: "عملية تنظيم الجداول لتقليل تكرار البيانات والحفاظ على سلامتها."
    }
  },
  {
    topic: { en: "Web Development", ar: "تطوير الويب" },
    q: { en: "What is the DOM?", ar: "ما هو DOM؟" },
    a: {
      en: "The Document Object Model. It is a tree that represents the page, and JavaScript can read it and change it.",
      ar: "نموذج كائن المستند. شجرة تمثّل الصفحة، وتستطيع جافاسكربت قراءتها وتعديلها."
    }
  },
  {
    topic: { en: "Computer Networks", ar: "شبكات الحاسوب" },
    q: { en: "What is an IP address?", ar: "ما هو عنوان IP؟" },
    a: {
      en: "A unique number that identifies a device on a network, for example 192.168.1.10.",
      ar: "رقم فريد يميّز جهازًا على الشبكة، مثل 192.168.1.10."
    }
  }
];

/* ---------- Quiz data: 8 questions, "answer" is the index of the correct option ---------- */
const QUIZ = [
  {
    q: { en: "Which tag creates the largest heading in HTML?", ar: "أي وسم ينشئ أكبر عنوان في HTML؟" },
    options: [
      { en: "<head>", ar: "<head>" },
      { en: "<h1>", ar: "<h1>" },
      { en: "<header>", ar: "<header>" },
      { en: "<h6>", ar: "<h6>" }
    ],
    answer: 1,
    explain: {
      en: "The <h1> tag is the top-level heading. Use one <h1> per page for a clear structure.",
      ar: "الوسم <h1> هو العنوان الرئيسي الأعلى مستوى. استخدم <h1> واحدًا في كل صفحة لهيكل واضح."
    }
  },
  {
    q: { en: "Which CSS property changes the color of text?", ar: "أي خاصية في CSS تغيّر لون النص؟" },
    options: [
      { en: "font-color", ar: "font-color" },
      { en: "color", ar: "color" },
      { en: "text-color", ar: "text-color" },
      { en: "background", ar: "background" }
    ],
    answer: 1,
    explain: {
      en: "The color property sets the text color. font-color and text-color are not real CSS properties.",
      ar: "الخاصية color تحدد لون النص. أما font-color وtext-color فليستا خاصيتين حقيقيتين في CSS."
    }
  },
  {
    q: { en: "What does O(1) mean in algorithm analysis?", ar: "ماذا يعني O(1) في تحليل الخوارزميات؟" },
    options: [
      { en: "Linear time", ar: "زمن خطي" },
      { en: "Quadratic time", ar: "زمن تربيعي" },
      { en: "Constant time", ar: "زمن ثابت" },
      { en: "Logarithmic time", ar: "زمن لوغاريتمي" }
    ],
    answer: 2,
    explain: {
      en: "O(1) means the running time does not grow with the size of the input.",
      ar: "O(1) تعني أن زمن التنفيذ لا يزيد مع حجم المدخلات."
    }
  },
  {
    q: { en: "Which SQL keyword is used to retrieve rows from a table?", ar: "أي كلمة مفتاحية في SQL تُستخدم لاسترجاع الصفوف من جدول؟" },
    options: [
      { en: "INSERT", ar: "INSERT" },
      { en: "UPDATE", ar: "UPDATE" },
      { en: "SELECT", ar: "SELECT" },
      { en: "DELETE", ar: "DELETE" }
    ],
    answer: 2,
    explain: {
      en: "SELECT reads data from one or more tables. INSERT, UPDATE and DELETE change data.",
      ar: "كلمة SELECT تقرأ البيانات من جدول أو أكثر. أما INSERT وUPDATE وDELETE فتغيّر البيانات."
    }
  },
  {
    q: { en: "Which data structure follows the FIFO rule?", ar: "أي هيكل بيانات يتبع قاعدة FIFO؟" },
    options: [
      { en: "Stack", ar: "المكدّس (Stack)" },
      { en: "Queue", ar: "الطابور (Queue)" },
      { en: "Binary tree", ar: "الشجرة الثنائية" },
      { en: "Hash table", ar: "جدول التجزئة" }
    ],
    answer: 1,
    explain: {
      en: "A queue is First In, First Out: the oldest item leaves first. A stack is Last In, First Out.",
      ar: "الطابور يتبع مبدأ من يدخل أولًا يخرج أولًا. أما المكدّس فيتبع مبدأ من يدخل أخيرًا يخرج أولًا."
    }
  },
  {
    q: { en: "Which protocol loads web pages securely?", ar: "أي بروتوكول يحمّل صفحات الويب بشكل آمن؟" },
    options: [
      { en: "FTP", ar: "FTP" },
      { en: "SMTP", ar: "SMTP" },
      { en: "Telnet", ar: "Telnet" },
      { en: "HTTPS", ar: "HTTPS" }
    ],
    answer: 3,
    explain: {
      en: "HTTPS uses TLS to encrypt traffic between the browser and the web server.",
      ar: "يستخدم HTTPS بروتوكول TLS لتشفير الاتصال بين المتصفح وخادم الويب."
    }
  },
  {
    q: { en: "In JavaScript, which keyword declares a value that cannot be reassigned?", ar: "في جافاسكربت، أي كلمة مفتاحية تعرّف قيمة لا يمكن إعادة إسنادها؟" },
    options: [
      { en: "let", ar: "let" },
      { en: "var", ar: "var" },
      { en: "static", ar: "static" },
      { en: "const", ar: "const" }
    ],
    answer: 3,
    explain: {
      en: "const creates a constant binding. let and var allow the value to change later.",
      ar: "تنشئ const ارتباطًا ثابتًا. أما let وvar فيسمحان بتغيير القيمة لاحقًا."
    }
  },
  {
    q: { en: "Which device forwards data packets between different networks?", ar: "أي جهاز يوجّه حزم البيانات بين شبكات مختلفة؟" },
    options: [
      { en: "Switch", ar: "المحوّل (Switch)" },
      { en: "Router", ar: "الموجّه (Router)" },
      { en: "Hub", ar: "الموزّع (Hub)" },
      { en: "Repeater", ar: "المكرّر (Repeater)" }
    ],
    answer: 1,
    explain: {
      en: "A router connects different networks and chooses the best path for each packet.",
      ar: "يربط الموجّه الشبكات المختلفة ويختار أفضل مسار لكل حزمة."
    }
  }
];

const OPTION_LETTERS = ["A", "B", "C", "D"];

/* =========================================================
   PART 1: FLASHCARDS
   ========================================================= */
let flashIndex = 0;
let flashRevealed = false;

function renderFlashcard() {
  const flashcard = document.getElementById("flashcard");
  if (!flashcard) {
    return;
  }

  const card = FLASHCARDS[flashIndex];

  document.getElementById("fcTopic").textContent = card.topic[currentLang];
  document.getElementById("fcCounter").textContent = fillText(t("fc.card"), {
    current: flashIndex + 1,
    total: FLASHCARDS.length
  });
  document.getElementById("fcQuestion").textContent = card.q[currentLang];
  document.getElementById("fcAnswerText").textContent = card.a[currentLang];
  document.getElementById("fcProgressBar").style.width = ((flashIndex + 1) / FLASHCARDS.length) * 100 + "%";

  flashcard.classList.toggle("revealed", flashRevealed);

  const revealButton = document.getElementById("fcReveal");
  revealButton.textContent = t(flashRevealed ? "fc.hide" : "fc.reveal");
  revealButton.setAttribute("aria-expanded", flashRevealed ? "true" : "false");
}

function moveFlashcard(step) {
  flashIndex = (flashIndex + step + FLASHCARDS.length) % FLASHCARDS.length;
  flashRevealed = false;
  renderFlashcard();
}

/* =========================================================
   PART 2: QUIZ
   ========================================================= */
let quizIndex = 0;
let quizAnswers = [];   /* quizAnswers[i] = chosen option index, or null */
let quizFinished = false;
let lastResult = null;  /* { score, total, percent } of the finished quiz */

/* Number of correct answers so far. */
function currentQuizScore() {
  let score = 0;
  for (let i = 0; i < quizAnswers.length; i++) {
    if (quizAnswers[i] === QUIZ[i].answer) {
      score++;
    }
  }
  return score;
}

function optionHTML(question, optionIndex, selected) {
  const answered = selected !== null;
  let className = "option";
  let mark = "";

  if (answered) {
    if (optionIndex === question.answer) {
      className += " is-correct";
      mark = icon("check");
    } else if (optionIndex === selected) {
      className += " is-wrong";
      mark = icon("x");
    } else {
      className += " is-dimmed";
    }
  }

  return (
    '<button type="button" class="' + className + '" data-index="' + optionIndex + '"' + (answered ? " disabled" : "") + ">" +
      '<span class="option-letter">' + OPTION_LETTERS[optionIndex] + "</span>" +
      '<span class="option-text">' + escapeHTML(question.options[optionIndex][currentLang]) + "</span>" +
      '<span class="option-mark">' + mark + "</span>" +
    "</button>"
  );
}

function renderQuiz() {
  const quizView = document.getElementById("quizView");
  if (!quizView) {
    return;
  }

  /* Finished: show the result screen */
  if (quizFinished) {
    renderQuizResult();
    return;
  }

  quizView.hidden = false;
  document.getElementById("quizResultView").hidden = true;

  const question = QUIZ[quizIndex];
  const selected = quizAnswers[quizIndex];
  const answered = selected !== null;
  const isCorrect = answered && selected === question.answer;

  document.getElementById("quizCounter").textContent = fillText(t("quiz.questionOf"), {
    current: quizIndex + 1,
    total: QUIZ.length
  });
  document.getElementById("quizScoreChip").textContent = t("quiz.score").replace("{score}", currentQuizScore());
  document.getElementById("quizProgressBar").style.width = ((quizIndex + (answered ? 1 : 0)) / QUIZ.length) * 100 + "%";
  document.getElementById("quizQuestion").textContent = question.q[currentLang];

  /* Options */
  document.getElementById("quizOptions").innerHTML = question.options
    .map(function (option, index) { return optionHTML(question, index, selected); })
    .join("");

  /* Feedback box */
  const feedback = document.getElementById("quizFeedback");
  feedback.hidden = !answered;
  feedback.classList.toggle("show", answered);
  feedback.classList.toggle("is-correct", answered && isCorrect);
  feedback.classList.toggle("is-wrong", answered && !isCorrect);

  if (answered) {
    document.getElementById("feedbackIcon").innerHTML = icon(isCorrect ? "check" : "x");
    document.getElementById("feedbackTitle").textContent = t(isCorrect ? "quiz.correct" : "quiz.incorrect");
    document.getElementById("feedbackCorrectAnswer").textContent = t("quiz.correctAnswer").replace(
      "{answer}",
      question.options[question.answer][currentLang]
    );
    document.getElementById("feedbackExplain").textContent = question.explain[currentLang];
  }

  /* Next / finish button */
  const nextButton = document.getElementById("quizNext");
  nextButton.hidden = !answered;
  nextButton.textContent = t(quizIndex === QUIZ.length - 1 ? "quiz.finish" : "quiz.next");
}

function chooseQuizOption(optionIndex) {
  if (quizFinished || quizAnswers[quizIndex] !== null) {
    return; /* This question is already answered. */
  }
  quizAnswers[quizIndex] = optionIndex;
  renderQuiz();
}

function goToNextQuestion() {
  if (quizAnswers[quizIndex] === null) {
    return;
  }

  if (quizIndex === QUIZ.length - 1) {
    finishQuiz();
  } else {
    quizIndex++;
    renderQuiz();
  }
}

function finishQuiz() {
  const score = currentQuizScore();
  const total = QUIZ.length;
  const percent = Math.round((score / total) * 100);
  lastResult = { score: score, total: total, percent: percent };
  quizFinished = true;

  /* Save the result for the progress page */
  saveQuizResult({
    score: score,
    total: total,
    percent: percent,
    date: new Date().toISOString()
  });

  renderQuiz();
}

function renderQuizResult() {
  const resultView = document.getElementById("quizResultView");
  if (!resultView) {
    return;
  }

  document.getElementById("quizView").hidden = true;
  resultView.hidden = false;

  const result = lastResult || { score: currentQuizScore(), total: QUIZ.length, percent: 0 };
  let messageKey = "quiz.msgLow";
  if (result.percent >= 75) {
    messageKey = "quiz.msgGood";
  } else if (result.percent >= 50) {
    messageKey = "quiz.msgOk";
  }

  document.getElementById("resultScore").textContent = result.score + " / " + result.total;
  document.getElementById("resultPercent").textContent = result.percent + "%";
  document.getElementById("resultMessage").textContent = t(messageKey) + " " + fillText(t("quiz.percent"), { percent: result.percent });

  /* Review list: every question with the answers */
  let reviewHTML = '<h3 class="panel-subtitle" style="margin-bottom: 2px">' + escapeHTML(t("quiz.review")) + "</h3>";
  QUIZ.forEach(function (question, index) {
    const chosen = quizAnswers[index];
    const isCorrect = chosen === question.answer;
    const yourAnswer = chosen === null ? "—" : question.options[chosen][currentLang];
    const correctAnswer = question.options[question.answer][currentLang];

    reviewHTML +=
      '<div class="review-item">' +
        '<span class="review-icon' + (isCorrect ? "" : " is-wrong") + '">' + icon(isCorrect ? "check" : "x") + "</span>" +
        "<div>" +
          '<p class="review-q">' + escapeHTML(question.q[currentLang]) + "</p>" +
          '<p class="review-a">' + escapeHTML(t("quiz.yourAnswer").replace("{answer}", yourAnswer)) + "</p>" +
          (isCorrect ? "" : '<p class="review-a">' + escapeHTML(t("quiz.correctAnswer").replace("{answer}", correctAnswer)) + "</p>") +
        "</div>" +
      "</div>";
  });
  document.getElementById("quizReview").innerHTML = reviewHTML;
}

function restartQuiz() {
  quizIndex = 0;
  quizAnswers = QUIZ.map(function () { return null; });
  quizFinished = false;
  lastResult = null;
  renderQuiz();
}

/* =========================================================
   START THE REVISION PAGE
   ========================================================= */
function startRevisionPage() {
  const flashcard = document.getElementById("flashcard");
  if (!flashcard) {
    return; /* Not the revision page. */
  }

  /* Flashcard buttons */
  document.getElementById("fcReveal").addEventListener("click", function () {
    flashRevealed = !flashRevealed;
    renderFlashcard();
  });
  document.getElementById("fcPrev").addEventListener("click", function () { moveFlashcard(-1); });
  document.getElementById("fcNext").addEventListener("click", function () { moveFlashcard(1); });

  /* Quiz: pick an answer (event delegation on the options box) */
  document.getElementById("quizOptions").addEventListener("click", function (event) {
    const option = event.target.closest(".option");
    if (option) {
      chooseQuizOption(Number(option.getAttribute("data-index")));
    }
  });

  document.getElementById("quizNext").addEventListener("click", goToNextQuestion);
  document.getElementById("quizRestart").addEventListener("click", restartQuiz);

  /* First draw */
  quizAnswers = QUIZ.map(function () { return null; });
  renderFlashcard();
  renderQuiz();

  /* Redraw in the new language but keep the current state */
  document.addEventListener("languagechange", function () {
    renderFlashcard();
    renderQuiz();
  });
}

startRevisionPage();
