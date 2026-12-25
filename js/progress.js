/* =========================================================
   StudyMate — js/progress.js
   My Progress page:
   1. Study statistics from localStorage (tasks, quizzes, focus)
   2. Weekly goal and progress by subject
   3. Quiz history and completed tasks
   4. Contact form with JavaScript validation
   ========================================================= */

/* ---------- Statistics drawing ---------- */
function renderProgress() {
  const firstStat = document.getElementById("prStatTasks");
  if (!firstStat) {
    return; /* Not the progress page. */
  }

  const stats = getStudyStats();

  /* Four stat cards */
  firstStat.textContent = fillText(t("pr.ofTotal"), { done: stats.completedTasks, total: stats.totalTasks });
  setBar("prBarTasks", stats.completionRate);

  document.getElementById("prStatAvg").textContent = stats.quizAverage === null ? "—" : stats.quizAverage + "%";
  setBar("prBarAvg", stats.quizAverage === null ? 0 : stats.quizAverage);

  document.getElementById("prStatQuizzes").textContent = String(stats.quizResults.length);
  document.getElementById("prQuizzesSub").textContent = stats.quizBest === null
    ? t("pr.noneYet")
    : fillText(t("pr.best"), { percent: stats.quizBest });

  document.getElementById("prStatSessions").textContent = String(stats.focusSessions);
  document.getElementById("prSessionsSub").textContent = t("pr.sessionsSub");

  /* Weekly study goal */
  document.getElementById("prGoalPercent").textContent = stats.weekPercent + "%";
  setBar("prGoalBar", stats.weekPercent);
  document.getElementById("prGoalText").textContent = fillText(t("pr.goalText"), {
    done: stats.weekDone,
    goal: WEEKLY_GOAL
  });

  /* Progress by subject */
  const subjectList = document.getElementById("prSubjectList");
  subjectList.innerHTML = COURSES.map(function (course) {
    const subjectTasks = stats.tasks.filter(function (task) { return task.subject === course.id; });
    const done = subjectTasks.filter(function (task) { return task.completed; }).length;
    const total = subjectTasks.length;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    const valueText = total > 0
      ? fillText(t("pr.subjectVal"), { done: done, total: total, percent: percent })
      : t("pr.subjectNone");

    return (
      '<li class="subject-row">' +
        '<div class="subject-top">' +
          '<span class="subject-name">' + escapeHTML(course.name[currentLang]) + "</span>" +
          '<span class="subject-val">' + escapeHTML(valueText) + "</span>" +
        "</div>" +
        '<div class="bar" aria-hidden="true"><span style="width: ' + percent + '%"></span></div>' +
      "</li>"
    );
  }).join("");

  /* Quiz history (newest first) */
  const historyBox = document.getElementById("prQuizHistory");
  if (stats.quizResults.length === 0) {
    historyBox.innerHTML =
      '<div class="panel-empty">' +
        '<span class="icon-tile">' + icon("target") + "</span>" +
        "<p>" + escapeHTML(t("pr.quizEmpty")) + "</p>" +
        '<a class="btn btn-outline btn-sm" href="revision.html#quiz">' + escapeHTML(t("pr.quizEmptyCta")) + "</a>" +
      "</div>";
  } else {
    historyBox.innerHTML =
      '<ul class="history-list">' +
      stats.quizResults.map(function (result) {
        return (
          '<li class="history-item">' +
            "<div>" +
              '<span class="history-score">' + result.score + " / " + result.total + "</span>" +
              '<span class="history-date">' + escapeHTML(formatFullDate(result.date)) + "</span>" +
            "</div>" +
            '<div class="bar bar-sm" aria-hidden="true"><span style="width: ' + result.percent + '%"></span></div>' +
            '<span class="history-percent">' + result.percent + "%</span>" +
          "</li>"
        );
      }).join("") +
      "</ul>";
  }

  /* Completed study tasks (newest first) */
  const doneBox = document.getElementById("prDoneTasks");
  const completed = stats.tasks
    .filter(function (task) { return task.completed; })
    .sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); });

  if (completed.length === 0) {
    doneBox.innerHTML =
      '<div class="panel-empty">' +
        '<span class="icon-tile">' + icon("checkCircle") + "</span>" +
        "<p>" + escapeHTML(t("pr.tasksEmpty")) + "</p>" +
        '<a class="btn btn-outline btn-sm" href="planner.html">' + escapeHTML(t("pr.tasksEmptyCta")) + "</a>" +
      "</div>";
  } else {
    doneBox.innerHTML =
      '<ul class="done-list">' +
      completed.map(function (task) {
        return (
          '<li class="done-item">' +
            '<span class="done-icon">' + icon("check") + "</span>" +
            '<div class="done-body">' +
              '<p class="done-name">' + escapeHTML(taskTitle(task)) + "</p>" +
              '<p class="done-meta">' +
                '<span class="chip chip-sm">' + escapeHTML(subjectName(task.subject)) + "</span>" +
                '<span class="meta-item">' + icon("calendar") + escapeHTML(formatWeekdayDate(task.date)) + "</span>" +
                '<span class="meta-item">' + icon("clock") + escapeHTML(task.time) + "</span>" +
              "</p>" +
            "</div>" +
          "</li>"
        );
      }).join("") +
      "</ul>";
  }
}

/* =========================================================
   CONTACT FORM VALIDATION
   ========================================================= */
const contactForm = document.getElementById("contactForm");
const contactInputs = {
  name: document.getElementById("contactName"),
  email: document.getElementById("contactEmail"),
  subject: document.getElementById("contactSubject"),
  message: document.getElementById("contactMessage")
};
const contactErrorBoxes = {
  name: document.getElementById("nameError"),
  email: document.getElementById("emailError"),
  subject: document.getElementById("subjectError"),
  message: document.getElementById("messageError")
};
const contactSuccess = document.getElementById("contactSuccess");
let contactErrorKeys = { name: "", email: "", subject: "", message: "" };
let lastContact = null; /* data of the last valid message, for the success text */

/* A simple email check: text@domain.tld */
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function setContactError(field, key) {
  contactErrorKeys[field] = key;
  const input = contactInputs[field];
  const errorBox = contactErrorBoxes[field];

  errorBox.textContent = key ? t(key) : "";
  errorBox.classList.toggle("show", Boolean(key));
  input.classList.toggle("invalid", Boolean(key));

  if (key) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function hideContactSuccess() {
  contactSuccess.classList.remove("show");
}

/* Validate all four fields. Returns true when everything is correct. */
function validateContactForm() {
  let valid = true;

  const name = contactInputs.name.value.trim();
  const email = contactInputs.email.value.trim();
  const subject = contactInputs.subject.value.trim();
  const message = contactInputs.message.value.trim();

  /* Name: required, at least 2 characters */
  if (name === "") {
    setContactError("name", "err.nameRequired");
    valid = false;
  } else if (name.length < 2) {
    setContactError("name", "err.nameShort");
    valid = false;
  } else {
    setContactError("name", "");
  }

  /* Email: required, correct format */
  if (email === "") {
    setContactError("email", "err.emailRequired");
    valid = false;
  } else if (!isValidEmail(email)) {
    setContactError("email", "err.emailInvalid");
    valid = false;
  } else {
    setContactError("email", "");
  }

  /* Subject: required, at least 3 characters */
  if (subject === "") {
    setContactError("subject", "err.subjectRequired");
    valid = false;
  } else if (subject.length < 3) {
    setContactError("subject", "err.subjectShort");
    valid = false;
  } else {
    setContactError("subject", "");
  }

  /* Message: required, at least 10 characters */
  if (message === "") {
    setContactError("message", "err.messageRequired");
    valid = false;
  } else if (message.length < 10) {
    setContactError("message", "err.messageShort");
    valid = false;
  } else {
    setContactError("message", "");
  }

  return valid;
}

function startContactForm() {
  if (!contactForm) {
    return; /* Not on the progress page. */
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    hideContactSuccess();

    if (!validateContactForm()) {
      /* Move the focus to the first field with an error */
      const firstInvalid = Object.keys(contactInputs).find(function (field) {
        return contactErrorKeys[field] !== "";
      });
      if (firstInvalid) {
        contactInputs[firstInvalid].focus();
      }
      return;
    }

    const data = {
      name: contactInputs.name.value.trim(),
      email: contactInputs.email.value.trim(),
      subject: contactInputs.subject.value.trim(),
      message: contactInputs.message.value.trim(),
      date: new Date().toISOString()
    };
    lastContact = data;

    /* There is no server. Keep the message in this browser only. */
    const saved = readStorage(STORAGE_KEYS.feedback, []);
    const list = Array.isArray(saved) ? saved : [];
    list.unshift(data);
    writeStorage(STORAGE_KEYS.feedback, list.slice(0, 20));

    /* Success message */
    contactSuccess.textContent = fillText(t("contactForm.success"), { name: data.name, email: data.email });
    contactSuccess.classList.add("show");

    /* Empty the form */
    contactForm.reset();
    Object.keys(contactInputs).forEach(function (field) {
      setContactError(field, "");
    });
  });

  /* Remove the error under a field as soon as the student types */
  Object.keys(contactInputs).forEach(function (field) {
    const input = contactInputs[field];
    input.addEventListener("input", function () {
      if (contactErrorKeys[field] !== "") {
        setContactError(field, "");
      }
    });
  });
}

/* =========================================================
   START THE PROGRESS PAGE
   ========================================================= */
function startProgressPage() {
  if (!document.getElementById("prStatTasks")) {
    return; /* Not the progress page. */
  }

  renderProgress();
  startContactForm();

  /* Redraw texts in the new language */
  document.addEventListener("languagechange", function () {
    renderProgress();

    Object.keys(contactInputs).forEach(function (field) {
      setContactError(field, contactErrorKeys[field]);
    });

    /* Keep the success message in the new language */
    if (contactSuccess.classList.contains("show") && lastContact) {
      contactSuccess.textContent = fillText(t("contactForm.success"), {
        name: lastContact.name,
        email: lastContact.email
      });
    }
  });
}

startProgressPage();
