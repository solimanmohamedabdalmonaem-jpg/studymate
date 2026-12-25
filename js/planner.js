/* =========================================================
   StudyMate — js/planner.js
   Study Planner page:
   1. Add a task (title, subject, date, time) with validation
   2. Weekly planner: mark tasks as completed, delete tasks
   3. Tasks are saved in localStorage
   4. 25-minute focus timer: start, pause, reset
   ========================================================= */

/* ---------- Element shortcuts ---------- */
const taskForm = document.getElementById("taskForm");
const taskTitleInput = document.getElementById("taskTitle");
const taskSubjectInput = document.getElementById("taskSubject");
const taskDateInput = document.getElementById("taskDate");
const taskTimeInput = document.getElementById("taskTime");
const taskSuccess = document.getElementById("taskSuccess");
const weekGrid = document.getElementById("weekGrid");
const weekRange = document.getElementById("weekRange");
const weekSummaryText = document.getElementById("weekSummaryText");
const weekSummaryBar = document.getElementById("weekSummaryBar");

const timerDisplay = document.getElementById("timerDisplay");
const timerBar = document.getElementById("timerBar");
const timerBarFill = document.getElementById("timerBarFill");
const timerStatus = document.getElementById("timerStatus");
const timerToggle = document.getElementById("timerToggle");
const timerToggleLabel = document.getElementById("timerToggleLabel");
const timerReset = document.getElementById("timerReset");
const timerSessions = document.getElementById("timerSessions");

/* ---------- Planner state ---------- */
let plannerTasks = getTasks();
let currentWeekStart = startOfWeek(new Date());

const taskInputs = {
  title: taskTitleInput,
  subject: taskSubjectInput,
  date: taskDateInput,
  time: taskTimeInput
};
const taskErrors = {
  title: document.getElementById("titleError"),
  subject: document.getElementById("subjectError"),
  date: document.getElementById("dateError"),
  time: document.getElementById("timeError")
};
let taskErrorKeys = { title: "", subject: "", date: "", time: "" };
let successTimerId = null;

/* ---------- Form helpers ---------- */
/* Put the subject list into the select box. The chosen subject is kept. */
function buildSubjectOptions() {
  const previous = taskSubjectInput.value;
  let html = '<option value="" disabled selected>' + escapeHTML(t("taskForm.subjectPh")) + "</option>";
  COURSES.forEach(function (course) {
    html += '<option value="' + course.id + '">' + escapeHTML(course.name[currentLang]) + "</option>";
  });
  taskSubjectInput.innerHTML = html;
  taskSubjectInput.value = previous && findCourse(previous) ? previous : "";
}

/* Show or clear the error under one field. */
function setTaskError(field, key) {
  taskErrorKeys[field] = key;
  const input = taskInputs[field];
  const errorBox = taskErrors[field];

  errorBox.textContent = key ? t(key) : "";
  errorBox.classList.toggle("show", Boolean(key));
  input.classList.toggle("invalid", Boolean(key));

  if (key) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function clearTaskErrors() {
  Object.keys(taskInputs).forEach(function (field) {
    setTaskError(field, "");
  });
}

/* Check every field with JavaScript. Returns true when the form is valid. */
function validateTaskForm() {
  let valid = true;
  const title = taskTitleInput.value.trim();

  /* Task title: required, at least 2 characters */
  if (title === "") {
    setTaskError("title", "err.titleRequired");
    valid = false;
  } else if (title.length < 2) {
    setTaskError("title", "err.titleShort");
    valid = false;
  } else {
    setTaskError("title", "");
  }

  /* Subject: required */
  if (taskSubjectInput.value === "") {
    setTaskError("subject", "err.subjectRequired");
    valid = false;
  } else {
    setTaskError("subject", "");
  }

  /* Date: required */
  if (taskDateInput.value === "") {
    setTaskError("date", "err.dateRequired");
    valid = false;
  } else {
    setTaskError("date", "");
  }

  /* Time: required */
  if (taskTimeInput.value === "") {
    setTaskError("time", "err.timeRequired");
    valid = false;
  } else {
    setTaskError("time", "");
  }

  return valid;
}

function showTaskSuccess() {
  taskSuccess.classList.add("show");
  if (successTimerId) {
    clearTimeout(successTimerId);
  }
  successTimerId = setTimeout(function () {
    taskSuccess.classList.remove("show");
  }, 4000);
}

function hideTaskSuccess() {
  taskSuccess.classList.remove("show");
}

/* ---------- Weekly planner drawing ---------- */
/* HTML for one task inside a day column. */
function taskItemHTML(task) {
  const title = escapeHTML(taskTitle(task));
  const subject = escapeHTML(subjectName(task.subject));
  const id = escapeHTML(task.id);

  return (
    '<div class="task-item' + (task.completed ? " done" : "") + '">' +
      '<button type="button" class="task-check" data-action="toggle" data-id="' + id + '" role="checkbox" ' +
        'aria-checked="' + (task.completed ? "true" : "false") + '" ' +
        'aria-label="' + escapeHTML(t(task.completed ? "week.markUndone" : "week.markDone")) + '">' +
        icon("check") +
      "</button>" +
      '<div class="task-body">' +
        '<p class="task-name">' + title + "</p>" +
        '<p class="task-meta">' +
          '<span class="chip chip-sm">' + subject + "</span>" +
          '<span class="task-time">' + icon("clock") + escapeHTML(task.time) + "</span>" +
        "</p>" +
      "</div>" +
      '<button type="button" class="task-delete" data-action="delete" data-id="' + id + '" ' +
        'aria-label="' + escapeHTML(t("week.delete")) + '">' +
        icon("trash") +
      "</button>" +
    "</div>"
  );
}

function renderWeek() {
  if (!weekGrid) {
    return;
  }

  const weekEnd = addDays(currentWeekStart, 6);
  const startStr = toDateString(currentWeekStart);
  const endStr = toDateString(weekEnd);
  const todayStr = toDateString(new Date());

  /* Header labels */
  weekRange.textContent = formatDayMonth(currentWeekStart) + " – " + formatDayMonth(weekEnd) + " " + weekEnd.getFullYear();

  /* Seven day columns, Monday to Sunday */
  let gridHTML = "";
  for (let i = 0; i < 7; i++) {
    const date = addDays(currentWeekStart, i);
    const dateStr = toDateString(date);
    const dayTasks = plannerTasks
      .filter(function (task) { return task.date === dateStr; })
      .sort(function (a, b) { return a.time.localeCompare(b.time); });

    gridHTML +=
      '<div class="day-col' + (dateStr === todayStr ? " is-today" : "") + '">' +
        '<div class="day-head">' +
          '<span class="day-name">' + WEEKDAYS[currentLang][i] + "</span>" +
          '<span class="day-num">' + date.getDate() + "</span>" +
        "</div>" +
        '<div class="day-tasks">' +
          (dayTasks.length > 0
            ? dayTasks.map(taskItemHTML).join("")
            : '<p class="day-empty">' + escapeHTML(t("week.dayEmpty")) + "</p>") +
        "</div>" +
      "</div>";
  }
  weekGrid.innerHTML = gridHTML;

  /* Weekly summary line and progress bar */
  const weekTasks = plannerTasks.filter(function (task) {
    return task.date >= startStr && task.date <= endStr;
  });
  const doneCount = weekTasks.filter(function (task) { return task.completed; }).length;

  if (weekTasks.length > 0) {
    weekSummaryText.textContent = fillText(t("week.summary"), { done: doneCount, total: weekTasks.length });
    weekSummaryBar.style.width = Math.round((doneCount / weekTasks.length) * 100) + "%";
  } else {
    weekSummaryText.textContent = t("week.summaryEmpty");
    weekSummaryBar.style.width = "0%";
  }
}

/* Toggle completed / delete, using the data-id on the button */
function handleWeekAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) {
    return;
  }
  const id = button.getAttribute("data-id");
  const action = button.getAttribute("data-action");

  if (action === "toggle") {
    plannerTasks.forEach(function (task) {
      if (task.id === id) {
        task.completed = !task.completed;
      }
    });
  } else if (action === "delete") {
    plannerTasks = plannerTasks.filter(function (task) { return task.id !== id; });
  }

  saveTasks(plannerTasks);
  renderWeek();
}

/* ---------- Focus timer ---------- */
let timerTotal = FOCUS_MINUTES * 60;
let timerRemaining = timerTotal;
let timerRunning = false;
let timerState = "idle"; /* idle | running | paused | done */
let timerIntervalId = null;

function formatTimer(seconds) {
  return pad2(Math.floor(seconds / 60)) + ":" + pad2(seconds % 60);
}

function renderTimer() {
  timerDisplay.textContent = formatTimer(timerRemaining);

  const elapsedPercent = Math.round(((timerTotal - timerRemaining) / timerTotal) * 100);
  timerBarFill.style.width = elapsedPercent + "%";
  timerBar.setAttribute("aria-valuenow", String(elapsedPercent));

  timerStatus.textContent = t("timer." + timerState);

  let toggleKey = "timer.start";
  if (timerRunning) {
    toggleKey = "timer.pause";
  } else if (timerState === "paused") {
    toggleKey = "timer.resume";
  }
  timerToggleLabel.textContent = t(toggleKey);
  timerToggle.setAttribute("aria-label", t(toggleKey));

  timerSessions.textContent = fillText(t("timer.sessions"), { n: getFocusSessions() });
}

function tickTimer() {
  timerRemaining -= 1;

  if (timerRemaining <= 0) {
    /* Session finished: stop the timer and count the session */
    timerRemaining = 0;
    clearInterval(timerIntervalId);
    timerIntervalId = null;
    timerRunning = false;
    timerState = "done";
    setFocusSessions(getFocusSessions() + 1);
    renderTimer();
    return;
  }
  renderTimer();
}

function toggleTimer() {
  if (timerRunning) {
    /* Pause */
    clearInterval(timerIntervalId);
    timerIntervalId = null;
    timerRunning = false;
    timerState = "paused";
    renderTimer();
    return;
  }

  /* Start, resume, or start a new session after the last one finished */
  if (timerState === "done" || timerRemaining <= 0) {
    timerRemaining = timerTotal;
  }
  timerRunning = true;
  timerState = "running";
  timerIntervalId = setInterval(tickTimer, 1000);
  renderTimer();
}

function resetTimer() {
  clearInterval(timerIntervalId);
  timerIntervalId = null;
  timerRunning = false;
  timerState = "idle";
  timerRemaining = timerTotal;
  renderTimer();
}

/* =========================================================
   START THE PLANNER PAGE
   ========================================================= */
function startPlannerPage() {
  if (!taskForm || !weekGrid) {
    return; /* Not the planner page. */
  }

  buildSubjectOptions();
  taskDateInput.value = toDateString(new Date());

  /* Submit: validate first, then add the task */
  taskForm.addEventListener("submit", function (event) {
    event.preventDefault();
    hideTaskSuccess();

    if (!validateTaskForm()) {
      /* Move the focus to the first field with an error */
      const firstInvalid = Object.keys(taskInputs).find(function (field) {
        return taskErrorKeys[field] !== "";
      });
      if (firstInvalid) {
        taskInputs[firstInvalid].focus();
      }
      return;
    }

    const newTask = {
      id: "task-" + Date.now(),
      title: taskTitleInput.value.trim(),
      subject: taskSubjectInput.value,
      date: taskDateInput.value,
      time: taskTimeInput.value,
      completed: false
    };

    plannerTasks.push(newTask);
    saveTasks(plannerTasks);

    /* Show the week that contains the new task */
    currentWeekStart = startOfWeek(parseDate(newTask.date));

    /* Empty the form and put the placeholder subject and today's date back */
    taskForm.reset();
    taskSubjectInput.value = "";
    taskDateInput.value = toDateString(new Date());
    clearTaskErrors();

    renderWeek();
    showTaskSuccess();
  });

  /* Clear the error of a field as soon as the student fixes it */
  Object.keys(taskInputs).forEach(function (field) {
    const input = taskInputs[field];
    const clearError = function () {
      if (taskErrorKeys[field] !== "") {
        setTaskError(field, "");
      }
    };
    input.addEventListener("input", clearError);
    input.addEventListener("change", clearError);
  });

  /* Week navigation */
  document.getElementById("prevWeek").addEventListener("click", function () {
    currentWeekStart = addDays(currentWeekStart, -7);
    renderWeek();
  });
  document.getElementById("nextWeek").addEventListener("click", function () {
    currentWeekStart = addDays(currentWeekStart, 7);
    renderWeek();
  });
  document.getElementById("todayWeek").addEventListener("click", function () {
    currentWeekStart = startOfWeek(new Date());
    renderWeek();
  });

  /* Task buttons inside the week grid */
  weekGrid.addEventListener("click", handleWeekAction);

  /* Timer buttons */
  timerToggle.addEventListener("click", toggleTimer);
  timerReset.addEventListener("click", resetTimer);

  /* First draw */
  renderWeek();
  renderTimer();

  /* Redraw everything in the new language, keeping the same data and timer state */
  document.addEventListener("languagechange", function () {
    buildSubjectOptions();
    Object.keys(taskInputs).forEach(function (field) {
      setTaskError(field, taskErrorKeys[field]);
    });
    hideTaskSuccess();
    renderWeek();
    renderTimer();
  });
}

startPlannerPage();
