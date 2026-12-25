/* =========================================================
   StudyMate — js/courses.js
   Courses page: live search, track filter, lecture panels
   ========================================================= */

const courseGrid = document.getElementById("courseGrid");
const courseSearch = document.getElementById("courseSearch");
const courseChips = document.getElementById("courseFilters");
const resultsCount = document.getElementById("resultsCount");

/* Current filter state */
let activeCategory = "all";
let searchTerm = "";

/* Courses whose lecture panel is open (kept open in both languages) */
const openCourses = new Set();

/* Build one searchable text string for a course in both languages. */
function courseSearchText(course) {
  const parts = [
    course.name.en,
    course.name.ar,
    course.summary.en,
    course.summary.ar,
    course.code,
    TRANSLATIONS.en["cat." + course.category],
    TRANSLATIONS.ar["cat." + course.category]
  ];
  course.lectures.forEach(function (lecture) {
    parts.push(lecture.title.en, lecture.title.ar);
  });
  return parts.join(" ").toLowerCase();
}

/* HTML for one lecture row. */
function lectureHTML(lecture, index) {
  return (
    '<li class="lecture-item">' +
      '<span class="lecture-num">' + pad2(index + 1) + "</span>" +
      '<span class="lecture-info">' +
        '<strong class="lecture-title">' + escapeHTML(lecture.title[currentLang]) + "</strong>" +
        '<span class="lecture-type">' +
          escapeHTML(fillText(t("type." + lecture.type), { meta: lecture.meta[currentLang] })) +
        "</span>" +
      "</span>" +
    "</li>"
  );
}

/* HTML for one course card. */
function courseCardHTML(course) {
  const isOpen = openCourses.has(course.id);
  const panelId = "lectures-" + course.id;

  return (
    '<article class="course-card" id="course-' + course.id + '">' +
      '<div class="course-top">' +
        '<span class="icon-tile icon-tile-dark">' + icon(course.icon) + "</span>" +
        '<span class="chip">' + escapeHTML(t("cat." + course.category)) + "</span>" +
      "</div>" +
      '<h3 class="course-title">' + escapeHTML(course.name[currentLang]) + "</h3>" +
      '<p class="course-code">' + escapeHTML(course.code) + " · " + escapeHTML(t("level." + course.level)) + "</p>" +
      '<p class="course-desc">' + escapeHTML(course.summary[currentLang]) + "</p>" +
      '<ul class="course-meta">' +
        "<li>" + icon("book") + escapeHTML(t("coursesPage.lectureCount").replace("{n}", course.lecturesCount)) + "</li>" +
        "<li>" + icon("clock") + escapeHTML(t("coursesPage.hours").replace("{n}", course.hours)) + "</li>" +
      "</ul>" +
      '<div class="course-panel" id="' + panelId + '"' + (isOpen ? "" : " hidden") + ">" +
        '<h4 class="panel-subtitle">' + escapeHTML(t("coursesPage.lecturesTitle")) + "</h4>" +
        '<ol class="lecture-list">' +
          course.lectures.map(lectureHTML).join("") +
        "</ol>" +
      "</div>" +
      '<button type="button" class="btn btn-outline btn-sm course-toggle" data-id="' + course.id + '" ' +
        'aria-expanded="' + (isOpen ? "true" : "false") + '" aria-controls="' + panelId + '">' +
        "<span>" + escapeHTML(t(isOpen ? "coursesPage.hideLectures" : "coursesPage.showLectures")) + "</span>" +
        icon("chevronDown") +
      "</button>" +
    "</article>"
  );
}

/* Filter the course list and draw it. */
function renderCourses() {
  if (!courseGrid) {
    return;
  }

  const term = searchTerm.trim().toLowerCase();

  const visible = COURSES.filter(function (course) {
    const inCategory = activeCategory === "all" || course.category === activeCategory;
    const matchesSearch = term === "" || courseSearchText(course).indexOf(term) !== -1;
    return inCategory && matchesSearch;
  });

  /* Result count text */
  if (resultsCount) {
    let countText;
    if (visible.length === 0) {
      countText = t("coursesPage.resultsZero");
    } else if (visible.length === 1) {
      countText = t("coursesPage.resultsOne");
    } else {
      countText = t("coursesPage.resultsMany").replace("{n}", visible.length);
    }
    resultsCount.textContent = countText;
  }

  /* Empty state or course cards */
  if (visible.length === 0) {
    courseGrid.innerHTML =
      '<div class="empty-state" style="grid-column: 1 / -1">' +
        '<span class="icon-tile">' + icon("search") + "</span>" +
        "<h3>" + escapeHTML(t("coursesPage.emptyTitle")) + "</h3>" +
        "<p>" + escapeHTML(t("coursesPage.emptyText")) + "</p>" +
        '<button type="button" class="btn" data-action="clear">' + escapeHTML(t("coursesPage.emptyBtn")) + "</button>" +
      "</div>";
    return;
  }

  courseGrid.innerHTML = visible.map(courseCardHTML).join("");
}

/* Reset search and filter back to "All courses". */
function clearCourseFilters() {
  searchTerm = "";
  activeCategory = "all";
  if (courseSearch) {
    courseSearch.value = "";
  }
  if (courseChips) {
    courseChips.querySelectorAll(".chip-btn").forEach(function (chip) {
      const isActive = chip.getAttribute("data-filter") === "all";
      chip.classList.toggle("active", isActive);
      chip.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }
  renderCourses();
}

function startCoursesPage() {
  if (!courseGrid) {
    return; /* Not the courses page. */
  }

  /* Live search while the student types */
  if (courseSearch) {
    courseSearch.addEventListener("input", function () {
      searchTerm = courseSearch.value;
      renderCourses();
    });
  }

  /* Filter chips */
  if (courseChips) {
    courseChips.addEventListener("click", function (event) {
      const chip = event.target.closest(".chip-btn");
      if (!chip) {
        return;
      }
      activeCategory = chip.getAttribute("data-filter");
      courseChips.querySelectorAll(".chip-btn").forEach(function (item) {
        const isActive = item === chip;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      renderCourses();
    });
  }

  /* Buttons inside the grid: open/close lectures, clear filters */
  courseGrid.addEventListener("click", function (event) {
    const clearButton = event.target.closest('[data-action="clear"]');
    if (clearButton) {
      clearCourseFilters();
      return;
    }

    const toggle = event.target.closest(".course-toggle");
    if (!toggle) {
      return;
    }
    const id = toggle.getAttribute("data-id");
    if (openCourses.has(id)) {
      openCourses.delete(id);
    } else {
      openCourses.add(id);
    }
    renderCourses();

    /* Keep the keyboard focus on the same button after redraw */
    const sameButton = courseGrid.querySelector('.course-toggle[data-id="' + id + '"]');
    if (sameButton) {
      sameButton.focus();
    }
  });

  /* Open a course that is linked from another page, for example courses.html#course-db */
  if (window.location.hash.indexOf("#course-") === 0) {
    const wantedId = window.location.hash.replace("#course-", "");
    const exists = COURSES.some(function (course) { return course.id === wantedId; });
    if (exists) {
      openCourses.add(wantedId);
    }
  }

  renderCourses();

  /* Redraw in the new language */
  document.addEventListener("languagechange", renderCourses);

  /* Scroll to the linked course after the first draw */
  if (openCourses.size > 0) {
    const targetId = window.location.hash.replace("#course-", "");
    const target = document.getElementById("course-" + targetId);
    if (target) {
      target.scrollIntoView({ block: "center" });
    }
  }
}

startCoursesPage();
