/* =========================================================
   StudyMate — js/main.js
   Shared code used by every page:
   1. Translations (English + Arabic)
   2. Language switch: text, direction (LTR / RTL), localStorage
   3. Mobile navigation menu
   4. Shared data: courses, storage helpers, date helpers, icons
   5. Home page dashboard (stats, next task, course cards, tasks)
   ========================================================= */

/* ---------------------------------------------------------
   1. TRANSLATIONS
   Every visible text has a key. "en" holds English, "ar" holds Arabic.
--------------------------------------------------------- */
const TRANSLATIONS = {
  en: {
    /* Navigation */
    "nav.aria": "Main navigation",
    "nav.home": "Home",
    "nav.courses": "My Courses",
    "nav.revision": "Smart Revision",
    "nav.planner": "Study Planner",
    "nav.progress": "My Progress",
    "nav.menuAria": "Open menu",
    "nav.closeMenuAria": "Close menu",
    "lang.switch": "العربية",
    "lang.switchAria": "Switch language",

    /* Page titles and meta descriptions */
    "title.home": "StudyMate — Smart Learning Platform for IT Students",
    "desc.home": "StudyMate is a free study workspace for IT and Computer Science students: courses, flashcards, quizzes, a weekly planner, a focus timer and progress tracking.",
    "title.courses": "My Courses — StudyMate",
    "desc.courses": "Explore five core IT and Computer Science courses with lecture notes, resources, live search and track filters on StudyMate.",
    "title.revision": "Smart Revision — StudyMate",
    "desc.revision": "Revise IT topics with interactive flashcards and an instant-scoring multiple-choice quiz on StudyMate.",
    "title.planner": "Study Planner — StudyMate",
    "desc.planner": "Plan your study week, manage tasks saved in your browser and focus with a 25-minute Pomodoro timer on StudyMate.",
    "title.progress": "My Progress — StudyMate",
    "desc.progress": "Track completed tasks, quiz scores and study statistics, and send feedback to the StudyMate team.",

    /* Footer */
    "footer.about": "StudyMate brings courses, flashcards, quizzes and a weekly study plan into one calm workspace built for IT and Computer Science students.",
    "footer.explore": "Explore",
    "footer.tools": "Study tools",
    "footer.tool.flashcards": "Flashcards",
    "footer.tool.quiz": "Practice quiz",
    "footer.tool.timer": "Focus timer",
    "footer.tool.contact": "Contact & feedback",
    "footer.rights": "All rights reserved.",
    "footer.note": "Built for IT and Computer Science students.",

    /* Home page */
    "home.badge": "Built for IT & Computer Science students",
    "home.titleHtml": 'Study <span class="hl">smarter</span>, not longer.',
    "home.lead": "StudyMate brings your courses, flashcards, quizzes and study plan into one calm workspace. Organise your week, revise faster and watch your progress grow.",
    "home.ctaCourses": "Explore courses",
    "home.ctaRevision": "Start revising",
    "home.check1": "5 core IT courses",
    "home.check2": "Interactive flashcards & quiz",
    "home.check3": "Progress saved in your browser",
    "home.imgAlt": "Two university students studying together with laptops and notebooks",
    "stats.aria": "StudyMate in numbers",
    "float.goalLabel": "Weekly goal",
    "float.avgLabel": "Quiz average",
    "float.avgEmpty": "No quizzes yet",
    "stats.courses": "Core courses",
    "stats.cards": "Flashcards",
    "stats.questions": "Quiz questions",
    "stats.free": "Free access",
    "dash.eyebrow": "Dashboard overview",
    "dash.title": "Your study at a glance",
    "dash.lead": "Live numbers from your planner, quiz results and focus timer, saved on this device.",
    "dash.link": "Full progress report",
    "dash.tasks": "Tasks completed",
    "dash.rate": "Completion rate",
    "dash.avg": "Quiz average",
    "dash.sessions": "Focus sessions",
    "dash.eachSession": "25 minutes per session",
    "dash.weeklyTitle": "This week's goal",
    "dash.weeklyLink": "Open planner",
    "dash.weeklyText": "You completed {done} of {goal} planned tasks this week.",
    "dash.weeklyHint": "A steady 8 tasks a week keeps every course moving.",
    "dash.nextTitle": "Next study session",
    "dash.nextLink": "Plan a task",
    "dash.nextEmptyTitle": "No upcoming tasks",
    "dash.nextEmptyText": "Open the planner and add your next study session.",
    "courseSec.eyebrow": "Course summary",
    "courseSec.title": "Your core courses",
    "courseSec.lead": "Five subjects that build a strong foundation in IT and Computer Science.",
    "courseSec.all": "View all courses",
    "courseSec.open": "Open course",
    "upcoming.eyebrow": "Upcoming study tasks",
    "upcoming.title": "What's next on your plan",
    "upcoming.lead": "Your next unfinished tasks, sorted by date and time.",
    "upcoming.viewAll": "Open planner",
    "upcoming.emptyTitle": "You have no upcoming tasks.",
    "upcoming.emptyText": "Open the planner and add your next study session to see it here.",
    "upcoming.emptyCta": "Go to planner",
    "upcoming.more": "More tasks are waiting in your planner.",
    "quick.eyebrow": "Quick access",
    "quick.title": "Jump back into studying",
    "quick.lead": "Four tools that cover revision, planning, focus and progress.",
    "quick.flashTitle": "Flashcards",
    "quick.flashText": "Review key IT concepts one card at a time.",
    "quick.flashLink": "Open flashcards",
    "quick.quizTitle": "Practice quiz",
    "quick.quizText": "Answer multiple-choice questions and get your score at once.",
    "quick.quizLink": "Start quiz",
    "quick.planTitle": "Study planner",
    "quick.planText": "Plan your week, tick off tasks and stay on track.",
    "quick.planLink": "Open planner",
    "quick.timerTitle": "Focus timer",
    "quick.timerText": "Work in focused 25-minute sessions with short breaks.",
    "quick.timerLink": "Start focusing",
    "cta.title": "Make this week count.",
    "cta.text": "Plan three focused sessions and see the difference in your next quiz.",
    "cta.btn": "Open study planner",

    /* Shared course labels */
    "cat.programming": "Programming",
    "cat.web": "Web Development",
    "cat.database": "Databases",
    "cat.networks": "Networks",
    "level.beginner": "Beginner",
    "level.intermediate": "Intermediate",
    "level.advanced": "Advanced",

    /* Courses page */
    "coursesPage.eyebrow": "My Courses",
    "coursesPage.title": "Courses built for IT & CS students",
    "coursesPage.lead": "Browse your five core subjects, search by keyword, filter by track and open lecture resources with notes.",
    "coursesPage.searchPh": "Search courses, topics or codes…",
    "coursesPage.searchAria": "Search courses",
    "coursesPage.filterAria": "Filter courses by track",
    "coursesPage.filterAll": "All courses",
    "coursesPage.resultsOne": "1 course found",
    "coursesPage.resultsMany": "{n} courses found",
    "coursesPage.resultsZero": "No courses found",
    "coursesPage.emptyTitle": "No courses match your search",
    "coursesPage.emptyText": "Try a different keyword or choose “All courses”.",
    "coursesPage.emptyBtn": "Clear filters",
    "coursesPage.showLectures": "Lectures & notes",
    "coursesPage.hideLectures": "Hide lectures",
    "coursesPage.lecturesTitle": "Lecture resources and notes",
    "coursesPage.lectureCount": "{n} lectures",
    "coursesPage.hours": "{n} study hours",
    "type.video": "Video · {meta}",
    "type.notes": "Notes · {meta}",
    "type.slides": "Slides · {meta}",
    "type.practice": "Practice · {meta}",

    /* Revision page */
    "rev.eyebrow": "Smart Revision",
    "rev.title": "Revise faster, remember longer",
    "rev.lead": "Flip through flashcards, then test yourself with a short quiz. Every answer is checked at once, and each quiz result is saved to your progress page.",
    "fc.eyebrow": "Flashcards",
    "fc.title": "Flashcards",
    "fc.lead": "Read the question, recall the answer, then reveal it to check.",
    "fc.card": "Card {current} of {total}",
    "fc.question": "Question",
    "fc.answer": "Answer",
    "fc.reveal": "Show answer",
    "fc.hide": "Hide answer",
    "fc.prev": "Previous",
    "fc.next": "Next",
    "tip.eyebrow": "Study tips",
    "tip.title": "Three steps to an effective revision session",
    "tip.1t": "Recall first",
    "tip.1d": "Say the answer out loud before you reveal the card. Active recall builds a stronger memory.",
    "tip.2t": "Check quickly",
    "tip.2d": "Answer the quiz without notes, then read each explanation to fix your mistakes.",
    "tip.3t": "Review mistakes",
    "tip.3d": "Come back to the cards you missed the next day and repeat them once.",
    "tip.imgAlt": "Student writing revision notes next to a cup of coffee",
    "quiz.eyebrow": "Practice quiz",
    "quiz.title": "Quick IT quiz",
    "quiz.lead": "Eight multiple-choice questions. Pick an answer and it is checked immediately.",
    "quiz.questionOf": "Question {current} of {total}",
    "quiz.score": "Score: {score}",
    "quiz.correct": "Correct!",
    "quiz.incorrect": "Not quite.",
    "quiz.correctAnswer": "Correct answer: {answer}",
    "quiz.next": "Next question",
    "quiz.finish": "See my score",
    "quiz.restart": "Restart quiz",
    "quiz.resultEyebrow": "Quiz complete",
    "quiz.resultTitle": "Your result",
    "quiz.percent": "{percent}% of answers correct",
    "quiz.resultSaved": "This result is saved on your progress page.",
    "quiz.review": "Review answers",
    "quiz.yourAnswer": "Your answer: {answer}",
    "quiz.msgGood": "Excellent work! You know your core concepts well. Try again to keep them fresh.",
    "quiz.msgOk": "Good job. Review the questions you missed and try again.",
    "quiz.msgLow": "Keep practising. Read the explanations above and retake the quiz.",

    /* Planner page */
    "pl.eyebrow": "Study Planner",
    "pl.title": "Plan your week, protect your focus",
    "pl.lead": "Add study tasks with a title, subject, date and time. Tick them off as you go, and use the focus timer for 25-minute deep-work sessions.",
    "taskForm.title": "Add a study task",
    "taskForm.titleLabel": "Task title",
    "taskForm.titlePh": "e.g. Revise CSS Grid layout",
    "taskForm.subjectLabel": "Subject",
    "taskForm.subjectPh": "Choose a subject",
    "taskForm.dateLabel": "Date",
    "taskForm.timeLabel": "Time",
    "taskForm.submit": "Add task",
    "taskForm.success": "Task added to your planner.",
    "err.titleRequired": "Please enter a task title.",
    "err.titleShort": "The title must have at least 2 characters.",
    "err.subjectRequired": "Please choose a subject.",
    "err.dateRequired": "Please choose a date.",
    "err.timeRequired": "Please choose a time.",
    "timer.title": "Focus timer",
    "timer.subtitle": "25-minute focus session",
    "timer.start": "Start",
    "timer.pause": "Pause",
    "timer.resume": "Resume",
    "timer.reset": "Reset",
    "timer.idle": "Ready when you are.",
    "timer.running": "Focus on one task until the timer ends.",
    "timer.paused": "Paused. Continue when you are ready.",
    "timer.done": "Session complete! Take a 5-minute break.",
    "timer.sessions": "Completed focus sessions: {n}",
    "timer.progressAria": "Focus session progress",
    "week.title": "Weekly planner",
    "week.prev": "Previous week",
    "week.next": "Next week",
    "week.today": "Today",
    "week.summary": "{done} of {total} tasks completed this week",
    "week.summaryEmpty": "No tasks planned for this week yet.",
    "week.dayEmpty": "No tasks",
    "week.markDone": "Mark as completed",
    "week.markUndone": "Mark as not completed",
    "week.delete": "Delete task",
    "task.default.1": "Revise CSS Grid layout",
    "task.default.2": "Practise SQL JOIN queries",
    "task.default.3": "Review: variables and data types",
    "task.default.4": "Watch: IP addressing and subnetting",

    /* Progress page */
    "pr.eyebrow": "My Progress",
    "pr.title": "See how far you have come",
    "pr.lead": "Your statistics come from this device: planner tasks, quiz attempts and focus sessions. The more you practise, the clearer your progress.",
    "pr.completed": "Completed tasks",
    "pr.avg": "Average quiz score",
    "pr.quizzes": "Quizzes taken",
    "pr.sessions": "Focus sessions",
    "pr.ofTotal": "{done} of {total}",
    "pr.noneYet": "No data yet",
    "pr.best": "Best score: {percent}%",
    "pr.sessionsSub": "25 minutes per session",
    "pr.goalTitle": "Weekly study goal",
    "pr.goalText": "{done} of {goal} tasks completed this week",
    "pr.goalHint": "Goal: 8 tasks per week. Small, steady sessions beat long cramming.",
    "pr.subjectTitle": "Progress by subject",
    "pr.subjectVal": "{done} of {total} · {percent}%",
    "pr.subjectNone": "No tasks yet",
    "pr.quizTitle": "Quiz history",
    "pr.quizEmpty": "You have not finished a quiz yet. Take the 8-question quiz to see your scores here.",
    "pr.quizEmptyCta": "Take the quiz",
    "pr.tasksTitle": "Completed study tasks",
    "pr.tasksEmpty": "No completed tasks yet. Tick a task in the planner and it will appear here.",
    "pr.tasksEmptyCta": "Open planner",
    "contact.eyebrow": "Contact & feedback",
    "contact.title": "Questions or feedback? Write to us.",
    "contact.lead": "Found a mistake in a quiz, or want a new course added? Send a short message and the StudyMate team will reply by email.",
    "contact.info1Label": "Email us",
    "contact.info1Value": "support@studymate.example",
    "contact.info2Label": "Help desk hours",
    "contact.info2Value": "Sunday to Thursday, 9:00 – 16:00",
    "contact.info3Label": "Visit us",
    "contact.info3Value": "Student Help Desk, IT Faculty, Room 204",
    "contactForm.name": "Student name",
    "contactForm.namePh": "e.g. Sara Ahmed",
    "contactForm.email": "Email address",
    "contactForm.emailPh": "name@example.com",
    "contactForm.subject": "Subject",
    "contactForm.subjectPh": "e.g. Question about the SQL quiz",
    "contactForm.message": "Message",
    "contactForm.messagePh": "Write your message here…",
    "contactForm.send": "Send message",
    "contactForm.note": "This form works without a server. Your message is checked and saved in this browser only.",
    "contactForm.success": "Thank you, {name}! Your message has been recorded. We will reply to {email} within 2 working days.",
    "err.nameRequired": "Please enter your name.",
    "err.nameShort": "Your name must have at least 2 characters.",
    "err.emailRequired": "Please enter your email address.",
    "err.emailInvalid": "Enter a valid email address, like name@example.com.",
    "err.subjectRequired": "Please enter a subject.",
    "err.subjectShort": "The subject must have at least 3 characters.",
    "err.messageRequired": "Please write a message.",
    "err.messageShort": "Your message must have at least 10 characters."
  },

  ar: {
    /* Navigation */
    "nav.aria": "التنقّل الرئيسي",
    "nav.home": "الرئيسية",
    "nav.courses": "موادي",
    "nav.revision": "المراجعة الذكية",
    "nav.planner": "مخطط الدراسة",
    "nav.progress": "تقدّمي",
    "nav.menuAria": "فتح القائمة",
    "nav.closeMenuAria": "إغلاق القائمة",
    "lang.switch": "English",
    "lang.switchAria": "تغيير اللغة",

    /* Page titles and meta descriptions */
    "title.home": "ستادي ميت — منصة تعلّم ذكية لطلاب تقنية المعلومات",
    "desc.home": "ستادي ميت مساحة دراسة مجانية لطلاب تقنية المعلومات وعلوم الحاسب: مواد دراسية، بطاقات تعليمية، اختبارات، مخطط أسبوعي، مؤقّت تركيز ومتابعة للتقدّم.",
    "title.courses": "موادي — ستادي ميت",
    "desc.courses": "استكشف خمس مواد أساسية في تقنية المعلومات وعلوم الحاسب، مع محاضرات وملاحظات وبحث فوري وتصفية حسب المسار.",
    "title.revision": "المراجعة الذكية — ستادي ميت",
    "desc.revision": "راجع مواضيع تقنية المعلومات ببطاقات تعليمية تفاعلية واختبار من متعدد يُصحَّح فورًا على ستادي ميت.",
    "title.planner": "مخطط الدراسة — ستادي ميت",
    "desc.planner": "خطّط لأسبوع دراستك، وأدر مهامك المحفوظة في متصفحك، وركّز مع مؤقّت بومودورو لمدة 25 دقيقة.",
    "title.progress": "تقدّمي — ستادي ميت",
    "desc.progress": "تابع المهام المكتملة ونتائج الاختبارات وإحصاءات الدراسة، وأرسل ملاحظاتك إلى فريق ستادي ميت.",

    /* Footer */
    "footer.about": "يجمع ستادي ميت المواد والبطاقات التعليمية والاختبارات وخطة الدراسة الأسبوعية في مساحة عمل واحدة هادئة، مصمّمة لطلاب تقنية المعلومات وعلوم الحاسب.",
    "footer.explore": "استكشف",
    "footer.tools": "أدوات الدراسة",
    "footer.tool.flashcards": "البطاقات التعليمية",
    "footer.tool.quiz": "اختبار تدريبي",
    "footer.tool.timer": "مؤقّت التركيز",
    "footer.tool.contact": "التواصل والملاحظات",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.note": "مصمّم لطلاب تقنية المعلومات وعلوم الحاسب.",

    /* Home page */
    "home.badge": "مصمّم لطلاب تقنية المعلومات وعلوم الحاسب",
    "home.titleHtml": 'ادرس <span class="hl">بذكاء</span>، لا لوقت أطول.',
    "home.lead": "يجمع ستادي ميت موادك وبطاقاتك التعليمية واختباراتك وخطة دراستك في مساحة واحدة هادئة. نظّم أسبوعك، وراجع أسرع، وشاهد تقدّمك ينمو.",
    "home.ctaCourses": "استكشف المواد",
    "home.ctaRevision": "ابدأ المراجعة",
    "home.check1": "5 مواد أساسية لتقنية المعلومات",
    "home.check2": "بطاقات تعليمية واختبار تفاعلي",
    "home.check3": "تقدّمك محفوظ في متصفحك",
    "home.imgAlt": "طالبتان جامعيتان تدرسان معًا باستخدام حاسوبين محمولين ودفاتر",
    "stats.aria": "ستادي ميت بالأرقام",
    "float.goalLabel": "هدف الأسبوع",
    "float.avgLabel": "متوسط الاختبارات",
    "float.avgEmpty": "لا اختبارات بعد",
    "stats.courses": "مواد أساسية",
    "stats.cards": "بطاقة تعليمية",
    "stats.questions": "سؤال اختبار",
    "stats.free": "وصول مجاني",
    "dash.eyebrow": "نظرة عامة على لوحتك",
    "dash.title": "دراستك في لمحة",
    "dash.lead": "أرقام مباشرة من مخططك ونتائج اختباراتك ومؤقّت تركيزك، محفوظة على هذا الجهاز.",
    "dash.link": "تقرير التقدّم الكامل",
    "dash.tasks": "المهام المكتملة",
    "dash.rate": "نسبة الإنجاز",
    "dash.avg": "متوسط الاختبارات",
    "dash.sessions": "جلسات التركيز",
    "dash.eachSession": "25 دقيقة لكل جلسة",
    "dash.weeklyTitle": "هدف هذا الأسبوع",
    "dash.weeklyLink": "افتح المخطط",
    "dash.weeklyText": "أكملت {done} من {goal} مهمة مخططة هذا الأسبوع.",
    "dash.weeklyHint": "إنجاز 8 مهام أسبوعيًا بانتظام يُبقي جميع موادك في تقدّم.",
    "dash.nextTitle": "جلسة الدراسة القادمة",
    "dash.nextLink": "خطّط لمهمة",
    "dash.nextEmptyTitle": "لا توجد مهام قادمة",
    "dash.nextEmptyText": "افتح المخطط وأضف جلسة دراستك القادمة.",
    "courseSec.eyebrow": "ملخص المواد",
    "courseSec.title": "موادك الأساسية",
    "courseSec.lead": "خمس مواد تبني أساسًا قويًا في تقنية المعلومات وعلوم الحاسب.",
    "courseSec.all": "عرض كل المواد",
    "courseSec.open": "افتح المادة",
    "upcoming.eyebrow": "المهام الدراسية القادمة",
    "upcoming.title": "ما القادم في خطتك",
    "upcoming.lead": "مهامك القادمة غير المكتملة، مرتّبة حسب التاريخ والوقت.",
    "upcoming.viewAll": "افتح المخطط",
    "upcoming.emptyTitle": "ليست لديك مهام قادمة.",
    "upcoming.emptyText": "افتح المخطط وأضف جلسة دراستك القادمة لتظهر هنا.",
    "upcoming.emptyCta": "اذهب إلى المخطط",
    "upcoming.more": "هناك مهام أخرى بانتظارك في المخطط.",
    "quick.eyebrow": "وصول سريع",
    "quick.title": "عُد سريعًا إلى الدراسة",
    "quick.lead": "أربع أدوات تغطي المراجعة والتخطيط والتركيز ومتابعة التقدّم.",
    "quick.flashTitle": "البطاقات التعليمية",
    "quick.flashText": "راجع أهم مفاهيم تقنية المعلومات بطاقة تلو الأخرى.",
    "quick.flashLink": "افتح البطاقات",
    "quick.quizTitle": "اختبار تدريبي",
    "quick.quizText": "أجب عن أسئلة الاختيار من متعدد واحصل على نتيجتك فورًا.",
    "quick.quizLink": "ابدأ الاختبار",
    "quick.planTitle": "مخطط الدراسة",
    "quick.planText": "خطّط لأسبوعك، وأنجز مهامك، وحافظ على انتظامك.",
    "quick.planLink": "افتح المخطط",
    "quick.timerTitle": "مؤقّت التركيز",
    "quick.timerText": "اعمل في جلسات تركيز مدتها 25 دقيقة مع فترات راحة قصيرة.",
    "quick.timerLink": "ابدأ التركيز",
    "cta.title": "اجعل هذا الأسبوع مثمرًا.",
    "cta.text": "خطّط لثلاث جلسات مركّزة ولاحظ الفرق في اختبارك القادم.",
    "cta.btn": "افتح مخطط الدراسة",

    /* Shared course labels */
    "cat.programming": "البرمجة",
    "cat.web": "تطوير الويب",
    "cat.database": "قواعد البيانات",
    "cat.networks": "الشبكات",
    "level.beginner": "مبتدئ",
    "level.intermediate": "متوسط",
    "level.advanced": "متقدّم",

    /* Courses page */
    "coursesPage.eyebrow": "موادي",
    "coursesPage.title": "مواد مصمّمة لطلاب تقنية المعلومات وعلوم الحاسب",
    "coursesPage.lead": "تصفّح موادك الأساسية الخمس، وابحث بكلمة مفتاحية، وصفِّ حسب المسار، وافتح المحاضرات والملاحظات.",
    "coursesPage.searchPh": "ابحث في المواد أو المواضيع أو الرموز…",
    "coursesPage.searchAria": "البحث في المواد",
    "coursesPage.filterAria": "تصفية المواد حسب المسار",
    "coursesPage.filterAll": "كل المواد",
    "coursesPage.resultsOne": "تم العثور على مادة واحدة",
    "coursesPage.resultsMany": "تم العثور على {n} مواد",
    "coursesPage.resultsZero": "لا توجد مواد",
    "coursesPage.emptyTitle": "لا توجد مواد تطابق بحثك",
    "coursesPage.emptyText": "جرّب كلمة مختلفة أو اختر «كل المواد».",
    "coursesPage.emptyBtn": "مسح عوامل التصفية",
    "coursesPage.showLectures": "المحاضرات والملاحظات",
    "coursesPage.hideLectures": "إخفاء المحاضرات",
    "coursesPage.lecturesTitle": "المحاضرات والملاحظات",
    "coursesPage.lectureCount": "{n} محاضرة",
    "coursesPage.hours": "{n} ساعة دراسة",
    "type.video": "فيديو · {meta}",
    "type.notes": "ملاحظات · {meta}",
    "type.slides": "شرائح · {meta}",
    "type.practice": "تدريب · {meta}",

    /* Revision page */
    "rev.eyebrow": "المراجعة الذكية",
    "rev.title": "راجع أسرع وتذكّر أكثر",
    "rev.lead": "تنقّل بين البطاقات التعليمية، ثم اختبر نفسك باختبار قصير. تُصحَّح كل إجابة فورًا، وتُحفظ نتيجة كل اختبار في صفحة تقدّمك.",
    "fc.eyebrow": "البطاقات التعليمية",
    "fc.title": "البطاقات التعليمية",
    "fc.lead": "اقرأ السؤال، واسترجع الإجابة، ثم اكشفها للتأكد.",
    "fc.card": "البطاقة {current} من {total}",
    "fc.question": "السؤال",
    "fc.answer": "الإجابة",
    "fc.reveal": "أظهر الإجابة",
    "fc.hide": "أخفِ الإجابة",
    "fc.prev": "السابق",
    "fc.next": "التالي",
    "tip.eyebrow": "نصائح للدراسة",
    "tip.title": "ثلاث خطوات لجلسة مراجعة فعّالة",
    "tip.1t": "استرجع أولًا",
    "tip.1d": "قل الإجابة بصوت مسموع قبل أن تكشف البطاقة. الاسترجاع النشط يبني ذاكرة أقوى.",
    "tip.2t": "اختبر نفسك بسرعة",
    "tip.2d": "أجب عن الاختبار دون ملاحظات، ثم اقرأ كل تفسير لتصحيح أخطائك.",
    "tip.3t": "راجع أخطاءك",
    "tip.3d": "عُد إلى البطاقات التي أخطأت فيها في اليوم التالي وراجعها مرة أخرى.",
    "tip.imgAlt": "طالب يكتب ملاحظات المراجعة بجانب كوب قهوة",
    "quiz.eyebrow": "اختبار تدريبي",
    "quiz.title": "اختبار سريع في تقنية المعلومات",
    "quiz.lead": "ثمانية أسئلة اختيار من متعدد. اختر إجابة وستُصحَّح فورًا.",
    "quiz.questionOf": "السؤال {current} من {total}",
    "quiz.score": "النتيجة: {score}",
    "quiz.correct": "إجابة صحيحة!",
    "quiz.incorrect": "إجابة غير صحيحة.",
    "quiz.correctAnswer": "الإجابة الصحيحة: {answer}",
    "quiz.next": "السؤال التالي",
    "quiz.finish": "اعرض نتيجتي",
    "quiz.restart": "أعد الاختبار",
    "quiz.resultEyebrow": "انتهى الاختبار",
    "quiz.resultTitle": "نتيجتك",
    "quiz.percent": "{percent}% من الإجابات صحيحة",
    "quiz.resultSaved": "تم حفظ هذه النتيجة في صفحة تقدّمك.",
    "quiz.review": "مراجعة الإجابات",
    "quiz.yourAnswer": "إجابتك: {answer}",
    "quiz.msgGood": "عمل ممتاز! تُتقن المفاهيم الأساسية جيدًا. أعد المحاولة لتبقيها راسخة.",
    "quiz.msgOk": "عمل جيد. راجع الأسئلة التي أخطأت فيها وحاول مرة أخرى.",
    "quiz.msgLow": "واصل التدريب. اقرأ التفسيرات أعلاه وأعد الاختبار.",

    /* Planner page */
    "pl.eyebrow": "مخطط الدراسة",
    "pl.title": "خطّط لأسبوعك واحمِ تركيزك",
    "pl.lead": "أضف مهامك الدراسية بالعنوان والمادة والتاريخ والوقت. حدّدها كمكتملة عند إنجازها، واستخدم مؤقّت التركيز لجلسات عمل مركّز مدتها 25 دقيقة.",
    "taskForm.title": "أضف مهمة دراسية",
    "taskForm.titleLabel": "عنوان المهمة",
    "taskForm.titlePh": "مثال: راجع تخطيط CSS Grid",
    "taskForm.subjectLabel": "المادة",
    "taskForm.subjectPh": "اختر مادة",
    "taskForm.dateLabel": "التاريخ",
    "taskForm.timeLabel": "الوقت",
    "taskForm.submit": "أضف المهمة",
    "taskForm.success": "تمت إضافة المهمة إلى مخططك.",
    "err.titleRequired": "يرجى إدخال عنوان المهمة.",
    "err.titleShort": "يجب أن يتكوّن العنوان من حرفين على الأقل.",
    "err.subjectRequired": "يرجى اختيار مادة.",
    "err.dateRequired": "يرجى اختيار التاريخ.",
    "err.timeRequired": "يرجى اختيار الوقت.",
    "timer.title": "مؤقّت التركيز",
    "timer.subtitle": "جلسة تركيز لمدة 25 دقيقة",
    "timer.start": "ابدأ",
    "timer.pause": "إيقاف مؤقت",
    "timer.resume": "متابعة",
    "timer.reset": "إعادة الضبط",
    "timer.idle": "جاهز عندما تكون مستعدًا.",
    "timer.running": "ركّز على مهمة واحدة حتى ينتهي المؤقّت.",
    "timer.paused": "متوقف مؤقتًا. تابع عندما تكون مستعدًا.",
    "timer.done": "اكتملت الجلسة! خذ راحة لمدة 5 دقائق.",
    "timer.sessions": "جلسات التركيز المكتملة: {n}",
    "timer.progressAria": "تقدّم جلسة التركيز",
    "week.title": "المخطط الأسبوعي",
    "week.prev": "الأسبوع السابق",
    "week.next": "الأسبوع التالي",
    "week.today": "اليوم",
    "week.summary": "أكملت {done} من {total} مهمة هذا الأسبوع",
    "week.summaryEmpty": "لا توجد مهام مخططة لهذا الأسبوع بعد.",
    "week.dayEmpty": "لا مهام",
    "week.markDone": "تحديد كمكتملة",
    "week.markUndone": "تحديد كغير مكتملة",
    "week.delete": "حذف المهمة",
    "task.default.1": "راجع تخطيط CSS Grid",
    "task.default.2": "تدرّب على استعلامات SQL JOIN",
    "task.default.3": "مراجعة: المتغيرات وأنواع البيانات",
    "task.default.4": "شاهد: عنونة IP والتقسيم الشبكي",

    /* Progress page */
    "pr.eyebrow": "تقدّمي",
    "pr.title": "شاهد مدى تقدّمك",
    "pr.lead": "إحصاءاتك مأخوذة من هذا الجهاز: مهام المخطط، ومحاولات الاختبارات، وجلسات التركيز. كلما تدرّبت أكثر، اتضح تقدّمك أكثر.",
    "pr.completed": "المهام المكتملة",
    "pr.avg": "متوسط نتيجة الاختبارات",
    "pr.quizzes": "الاختبارات المنجزة",
    "pr.sessions": "جلسات التركيز",
    "pr.ofTotal": "{done} من {total}",
    "pr.noneYet": "لا توجد بيانات بعد",
    "pr.best": "أفضل نتيجة: {percent}%",
    "pr.sessionsSub": "25 دقيقة لكل جلسة",
    "pr.goalTitle": "هدف الدراسة الأسبوعي",
    "pr.goalText": "{done} من {goal} مهمة مكتملة هذا الأسبوع",
    "pr.goalHint": "الهدف: 8 مهام أسبوعيًا. الجلسات القصيرة المنتظمة أفضل من الحفظ المكثّف.",
    "pr.subjectTitle": "التقدّم حسب المادة",
    "pr.subjectVal": "{done} من {total} · {percent}%",
    "pr.subjectNone": "لا توجد مهام بعد",
    "pr.quizTitle": "سجل الاختبارات",
    "pr.quizEmpty": "لم تُكمل أي اختبار بعد. ابدأ الاختبار المكوّن من 8 أسئلة لتظهر نتائجك هنا.",
    "pr.quizEmptyCta": "ابدأ الاختبار",
    "pr.tasksTitle": "المهام الدراسية المكتملة",
    "pr.tasksEmpty": "لا توجد مهام مكتملة بعد. حدّد مهمة كمكتملة في المخطط وستظهر هنا.",
    "pr.tasksEmptyCta": "افتح المخطط",
    "contact.eyebrow": "التواصل والملاحظات",
    "contact.title": "لديك سؤال أو ملاحظة؟ راسلنا.",
    "contact.lead": "هل وجدت خطأ في اختبار، أو تريد إضافة مادة جديدة؟ أرسل رسالة قصيرة وسيرد عليك فريق ستادي ميت عبر البريد الإلكتروني.",
    "contact.info1Label": "راسلنا عبر البريد",
    "contact.info1Value": "support@studymate.example",
    "contact.info2Label": "ساعات مكتب المساعدة",
    "contact.info2Value": "الأحد إلى الخميس، 9:00 – 16:00",
    "contact.info3Label": "زُرنا",
    "contact.info3Value": "مكتب مساعدة الطلاب، كلية تقنية المعلومات، قاعة 204",
    "contactForm.name": "اسم الطالب",
    "contactForm.namePh": "مثال: سارة أحمد",
    "contactForm.email": "البريد الإلكتروني",
    "contactForm.emailPh": "name@example.com",
    "contactForm.subject": "الموضوع",
    "contactForm.subjectPh": "مثال: سؤال عن اختبار SQL",
    "contactForm.message": "الرسالة",
    "contactForm.messagePh": "اكتب رسالتك هنا…",
    "contactForm.send": "أرسل الرسالة",
    "contactForm.note": "هذا النموذج يعمل دون خادم. يتم التحقق من رسالتك وحفظها في هذا المتصفح فقط.",
    "contactForm.success": "شكرًا لك يا {name}! تم تسجيل رسالتك. سنرد على {email} خلال يومَي عمل.",
    "err.nameRequired": "يرجى إدخال اسمك.",
    "err.nameShort": "يجب أن يتكوّن الاسم من حرفين على الأقل.",
    "err.emailRequired": "يرجى إدخال بريدك الإلكتروني.",
    "err.emailInvalid": "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.",
    "err.subjectRequired": "يرجى إدخال الموضوع.",
    "err.subjectShort": "يجب أن يتكوّن الموضوع من 3 أحرف على الأقل.",
    "err.messageRequired": "يرجى كتابة الرسالة.",
    "err.messageShort": "يجب أن تتكوّن الرسالة من 10 أحرف على الأقل."
  }
};

/* ---------------------------------------------------------
   2. LANGUAGE STATE AND HELPERS
--------------------------------------------------------- */
const STORAGE_KEYS = {
  lang: "studymate_lang",
  tasks: "studymate_tasks",
  quiz: "studymate_quiz_results",
  focus: "studymate_focus_sessions",
  feedback: "studymate_feedback"
};

const WEEKLY_GOAL = 8;      /* tasks per week */
const FOCUS_MINUTES = 25;   /* length of one focus session */

/* Current language: "en" or "ar" */
let currentLang = "en";

/* Weekday names, Monday first (index 0 = Monday) */
const WEEKDAYS = {
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  ar: ["إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت", "أحد"]
};

/* Read a translation. Returns the key itself if it is missing. */
function t(key) {
  const langTable = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  if (langTable[key] !== undefined) {
    return langTable[key];
  }
  return TRANSLATIONS.en[key] !== undefined ? TRANSLATIONS.en[key] : key;
}

/* Replace {placeholders} in a translated text. */
function fillText(text, values) {
  let result = text;
  Object.keys(values).forEach(function (name) {
    result = result.split("{" + name + "}").join(String(values[name]));
  });
  return result;
}

/* Escape user text before it goes into innerHTML. */
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (ch) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[ch];
  });
}

/* Locale for date formatting. Latin digits are used in both languages. */
function dateLocale() {
  return currentLang === "ar" ? "ar-u-nu-latn" : "en-GB";
}

/* Apply a language to the whole page. */
function applyLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";

  /* Save the choice for the next visit */
  try {
    localStorage.setItem(STORAGE_KEYS.lang, currentLang);
  } catch (error) {
    /* localStorage can be blocked by the browser. The page still works. */
  }

  const html = document.documentElement;
  html.lang = currentLang;
  html.dir = currentLang === "ar" ? "rtl" : "ltr";

  /* Title and meta description (keys are on the <html> tag) */
  const titleKey = html.getAttribute("data-title-key");
  const descKey = html.getAttribute("data-desc-key");
  if (titleKey) {
    document.title = t(titleKey);
  }
  if (descKey) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", t(descKey));
    }
  }

  /* Simple text */
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t(el.getAttribute("data-i18n"));
  });

  /* Text with a small piece of HTML (for example the highlighted word) */
  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });

  /* Placeholders, labels and image text */
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
    el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
  });

  /* Language button label shows the other language */
  const langLabel = document.getElementById("langLabel");
  if (langLabel) {
    langLabel.textContent = t("lang.switch");
  }

  /* Tell the page scripts that the language changed */
  document.dispatchEvent(new CustomEvent("languagechange"));
}

/* ---------------------------------------------------------
   3. MOBILE NAVIGATION MENU
--------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) {
    return;
  }

  function setMenu(open) {
    links.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", t(open ? "nav.closeMenuAria" : "nav.menuAria"));
  }

  toggle.addEventListener("click", function () {
    setMenu(!links.classList.contains("open"));
  });

  /* Close the menu after the user picks a page */
  links.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  /* Close with Escape */
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });

  /* Close when the screen becomes wide (desktop layout) */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      setMenu(false);
    }
  });

  /* Keep the button label in the current language */
  document.addEventListener("languagechange", function () {
    toggle.setAttribute("aria-label", t(links.classList.contains("open") ? "nav.closeMenuAria" : "nav.menuAria"));
  });
}

/* ---------------------------------------------------------
   4. SHARED DATA AND STORAGE HELPERS
--------------------------------------------------------- */

/* The five courses. Used by the home page, courses page, planner and progress page. */
const COURSES = [
  {
    id: "pf",
    code: "CS101",
    category: "programming",
    icon: "code",
    level: "beginner",
    hours: 24,
    lecturesCount: 12,
    name: { en: "Programming Fundamentals", ar: "أساسيات البرمجة" },
    summary: {
      en: "Learn how to think like a programmer: variables, conditions, loops and functions with hands-on practice.",
      ar: "تعلّم كيف تفكّر كالمبرمج: المتغيرات والشروط والحلقات والدوال مع تدريب عملي."
    },
    lectures: [
      {
        title: { en: "Variables, types and input/output", ar: "المتغيرات وأنواع البيانات والإدخال والإخراج" },
        type: "video",
        meta: { en: "18 min", ar: "18 دقيقة" }
      },
      {
        title: { en: "Conditions and decision making", ar: "الشروط واتخاذ القرار" },
        type: "video",
        meta: { en: "22 min", ar: "22 دقيقة" }
      },
      {
        title: { en: "Loops and repetition", ar: "الحلقات والتكرار" },
        type: "video",
        meta: { en: "25 min", ar: "25 دقيقة" }
      },
      {
        title: { en: "Functions and scope", ar: "الدوال ونطاق المتغيرات" },
        type: "notes",
        meta: { en: "6 pages", ar: "6 صفحات" }
      },
      {
        title: { en: "Practice set: problem solving basics", ar: "مجموعة تدريب: أساسيات حل المسائل" },
        type: "practice",
        meta: { en: "10 problems", ar: "10 مسائل" }
      }
    ]
  },
  {
    id: "web",
    code: "CS205",
    category: "web",
    icon: "globe",
    level: "intermediate",
    hours: 28,
    lecturesCount: 14,
    name: { en: "Web Development", ar: "تطوير الويب" },
    summary: {
      en: "Build real pages with HTML5, modern CSS layouts and JavaScript that responds to the user.",
      ar: "ابنِ صفحات حقيقية باستخدام HTML5 وتخطيطات CSS الحديثة وجافاسكربت تستجيب للمستخدم."
    },
    lectures: [
      {
        title: { en: "How the web works: HTTP and browsers", ar: "كيف يعمل الويب: HTTP والمتصفحات" },
        type: "video",
        meta: { en: "15 min", ar: "15 دقيقة" }
      },
      {
        title: { en: "Semantic HTML5 structure", ar: "بنية HTML5 الدلالية" },
        type: "video",
        meta: { en: "20 min", ar: "20 دقيقة" }
      },
      {
        title: { en: "CSS layout with Flexbox and Grid", ar: "تخطيط CSS باستخدام Flexbox وGrid" },
        type: "video",
        meta: { en: "30 min", ar: "30 دقيقة" }
      },
      {
        title: { en: "JavaScript basics and the DOM", ar: "أساسيات جافاسكربت وDOM" },
        type: "video",
        meta: { en: "28 min", ar: "28 دقيقة" }
      },
      {
        title: { en: "Project: build a responsive landing page", ar: "مشروع: ابنِ صفحة هبوط متجاوبة" },
        type: "practice",
        meta: { en: "2 hours", ar: "ساعتان" }
      }
    ]
  },
  {
    id: "db",
    code: "CS210",
    category: "database",
    icon: "database",
    level: "intermediate",
    hours: 22,
    lecturesCount: 11,
    name: { en: "Database Systems", ar: "أنظمة قواعد البيانات" },
    summary: {
      en: "Design clean relational databases and write SQL queries that answer real questions.",
      ar: "صمّم قواعد بيانات علائقية منظّمة واكتب استعلامات SQL تجيب عن أسئلة حقيقية."
    },
    lectures: [
      {
        title: { en: "From data to the relational model", ar: "من البيانات إلى النموذج العلائقي" },
        type: "video",
        meta: { en: "20 min", ar: "20 دقيقة" }
      },
      {
        title: { en: "SQL SELECT, WHERE and JOIN", ar: "استعلامات SQL: SELECT وWHERE وJOIN" },
        type: "video",
        meta: { en: "32 min", ar: "32 دقيقة" }
      },
      {
        title: { en: "Normalization: 1NF to 3NF", ar: "التطبيع: من 1NF إلى 3NF" },
        type: "notes",
        meta: { en: "8 pages", ar: "8 صفحات" }
      },
      {
        title: { en: "Transactions and ACID properties", ar: "المعاملات وخصائص ACID" },
        type: "video",
        meta: { en: "18 min", ar: "18 دقيقة" }
      },
      {
        title: { en: "Lab: design a university database", ar: "مختبر: صمّم قاعدة بيانات لجامعة" },
        type: "practice",
        meta: { en: "90 min", ar: "90 دقيقة" }
      }
    ]
  },
  {
    id: "net",
    code: "CS220",
    category: "networks",
    icon: "network",
    level: "intermediate",
    hours: 20,
    lecturesCount: 10,
    name: { en: "Computer Networks", ar: "شبكات الحاسوب" },
    summary: {
      en: "Understand how data moves between devices: models, IP addressing, routing and core protocols.",
      ar: "افهم كيف تنتقل البيانات بين الأجهزة: النماذج وعنونة IP والتوجيه والبروتوكولات الأساسية."
    },
    lectures: [
      {
        title: { en: "The OSI and TCP/IP models", ar: "نموذجا OSI وTCP/IP" },
        type: "video",
        meta: { en: "17 min", ar: "17 دقيقة" }
      },
      {
        title: { en: "IP addressing and subnetting", ar: "عنونة IP والتقسيم الشبكي" },
        type: "video",
        meta: { en: "26 min", ar: "26 دقيقة" }
      },
      {
        title: { en: "Routing and switching basics", ar: "أساسيات التوجيه والتبديل" },
        type: "slides",
        meta: { en: "24 slides", ar: "24 شريحة" }
      },
      {
        title: { en: "DNS, HTTP and the application layer", ar: "DNS وHTTP وطبقة التطبيقات" },
        type: "video",
        meta: { en: "21 min", ar: "21 دقيقة" }
      },
      {
        title: { en: "Lab: capture packets with Wireshark", ar: "مختبر: التقط الحزم باستخدام Wireshark" },
        type: "practice",
        meta: { en: "45 min", ar: "45 دقيقة" }
      }
    ]
  },
  {
    id: "ds",
    code: "CS230",
    category: "programming",
    icon: "layers",
    level: "advanced",
    hours: 30,
    lecturesCount: 13,
    name: { en: "Data Structures", ar: "هياكل البيانات" },
    summary: {
      en: "Store, search and sort data efficiently with arrays, stacks, queues, trees and graphs.",
      ar: "خزّن البيانات وابحث فيها ورتّبها بكفاءة باستخدام المصفوفات والمكدّسات والطوابير والأشجار والرسوم البيانية."
    },
    lectures: [
      {
        title: { en: "Arrays, lists and Big-O notation", ar: "المصفوفات والقوائم وترميز Big-O" },
        type: "video",
        meta: { en: "23 min", ar: "23 دقيقة" }
      },
      {
        title: { en: "Stacks and queues in practice", ar: "المكدّسات والطوابير عمليًا" },
        type: "video",
        meta: { en: "19 min", ar: "19 دقيقة" }
      },
      {
        title: { en: "Trees and binary search trees", ar: "الأشجار وأشجار البحث الثنائية" },
        type: "video",
        meta: { en: "27 min", ar: "27 دقيقة" }
      },
      {
        title: { en: "Graphs: BFS and DFS", ar: "الرسوم البيانية: BFS وDFS" },
        type: "slides",
        meta: { en: "30 slides", ar: "30 شريحة" }
      },
      {
        title: { en: "Practice set: sorting and searching", ar: "مجموعة تدريب: الترتيب والبحث" },
        type: "practice",
        meta: { en: "12 problems", ar: "12 مسألة" }
      }
    ]
  }
];

/* Simple line icons. Each item holds the SVG shapes only. */
const ICONS = {
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  network: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><polyline points="16 9 10.5 14.5 8 12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  rotate: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  chevronDown: '<polyline points="6 9 12 15 18 9"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.1L7 22l5-3 5 3-1.2-8.9"/>',
  cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v12"/>'
};

/* Build an SVG icon string for dynamic content. */
function icon(name, className) {
  return (
    '<svg class="' + (className || "icon") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICONS[name] || "") + "</svg>"
  );
}

/* Find a course by its id. */
function findCourse(id) {
  for (let i = 0; i < COURSES.length; i++) {
    if (COURSES[i].id === id) {
      return COURSES[i];
    }
  }
  return null;
}

/* Localized course name for a course id. */
function subjectName(id) {
  const course = findCourse(id);
  return course ? course.name[currentLang] : id;
}

/* ---------- localStorage helpers (safe when storage is blocked) ---------- */
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* Storage is full or blocked. The page still works for this visit. */
  }
}

/* ---------- Date helpers (all dates are local time) ---------- */
function pad2(number) {
  return number < 10 ? "0" + number : String(number);
}

function toDateString(date) {
  return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
}

function parseDate(dateStr) {
  const parts = String(dateStr).split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/* Monday is the first day of the week. */
function startOfWeek(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const offset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offset);
  return d;
}

/* Example: "24 Dec" or "24 ديسمبر" */
function formatDayMonth(date) {
  return new Intl.DateTimeFormat(dateLocale(), { day: "numeric", month: "short" }).format(date);
}

/* Example: "Thu 24 Dec" or "خميس، 24 ديسمبر" */
function formatWeekdayDate(dateStr) {
  const date = parseDate(dateStr);
  const weekday = WEEKDAYS[currentLang][(date.getDay() + 6) % 7];
  const dayMonth = formatDayMonth(date);
  return currentLang === "ar" ? weekday + "، " + dayMonth : weekday + " " + dayMonth;
}

/* Example: "24 Dec 2026" for an ISO date string from a quiz result */
function formatFullDate(isoString) {
  return new Intl.DateTimeFormat(dateLocale(), { day: "numeric", month: "short", year: "numeric" }).format(new Date(isoString));
}

/* ---------- Task helpers ---------- */
/* Four sample tasks are added on the first visit. Each one has a translation key. */
function createDefaultTasks() {
  const today = new Date();
  return [
    { id: "demo-3", defaultKey: "task.default.3", subject: "pf", date: toDateString(addDays(today, -1)), time: "10:00", completed: true },
    { id: "demo-4", defaultKey: "task.default.4", subject: "net", date: toDateString(today), time: "19:00", completed: false },
    { id: "demo-1", defaultKey: "task.default.1", subject: "web", date: toDateString(addDays(today, 1)), time: "17:00", completed: false },
    { id: "demo-2", defaultKey: "task.default.2", subject: "db", date: toDateString(addDays(today, 2)), time: "18:30", completed: false }
  ];
}

function getTasks() {
  let tasks = readStorage(STORAGE_KEYS.tasks, null);
  if (!Array.isArray(tasks)) {
    tasks = createDefaultTasks();
    writeStorage(STORAGE_KEYS.tasks, tasks);
  }
  return tasks;
}

function saveTasks(tasks) {
  writeStorage(STORAGE_KEYS.tasks, tasks);
}

/* Title of a task in the current language. */
function taskTitle(task) {
  return task.defaultKey ? t(task.defaultKey) : task.title;
}

/* Quiz results: newest first. */
function getQuizResults() {
  const results = readStorage(STORAGE_KEYS.quiz, []);
  return Array.isArray(results) ? results : [];
}

function saveQuizResult(result) {
  const results = getQuizResults();
  results.unshift(result);
  writeStorage(STORAGE_KEYS.quiz, results.slice(0, 20));
}

/* Number of completed focus sessions. */
function getFocusSessions() {
  const value = readStorage(STORAGE_KEYS.focus, 0);
  return Number(value) > 0 ? Number(value) : 0;
}

function setFocusSessions(value) {
  writeStorage(STORAGE_KEYS.focus, value);
}

/* One object with all numbers used by the home and progress pages. */
function getStudyStats() {
  const tasks = getTasks();
  const done = tasks.filter(function (task) { return task.completed; });
  const results = getQuizResults();

  /* Weekly numbers (Monday to Sunday) */
  const weekStart = startOfWeek(new Date());
  const weekStartStr = toDateString(weekStart);
  const weekEndStr = toDateString(addDays(weekStart, 6));
  const weekTasks = tasks.filter(function (task) {
    return task.date >= weekStartStr && task.date <= weekEndStr;
  });
  const weekDone = weekTasks.filter(function (task) { return task.completed; }).length;

  /* Quiz numbers */
  let average = null;
  if (results.length > 0) {
    const sum = results.reduce(function (total, item) { return total + item.percent; }, 0);
    average = Math.round(sum / results.length);
  }
  const best = results.length > 0
    ? results.reduce(function (top, item) { return Math.max(top, item.percent); }, 0)
    : null;

  return {
    tasks: tasks,
    totalTasks: tasks.length,
    completedTasks: done.length,
    completionRate: tasks.length > 0 ? Math.round((done.length / tasks.length) * 100) : 0,
    quizResults: results,
    quizAverage: average,
    quizBest: best,
    focusSessions: getFocusSessions(),
    weekStart: weekStart,
    weekDone: weekDone,
    weekTotal: weekTasks.length,
    weekPercent: Math.min(100, Math.round((weekDone / WEEKLY_GOAL) * 100))
  };
}

/* ---------------------------------------------------------
   5. HOME PAGE DASHBOARD
--------------------------------------------------------- */
function setBar(id, percent) {
  const bar = document.getElementById(id);
  if (bar) {
    bar.style.width = Math.max(0, Math.min(100, percent)) + "%";
  }
}

function renderHome() {
  const statsCard = document.getElementById("homeStatTasks");
  if (!statsCard) {
    return; /* This is not the home page. */
  }

  const stats = getStudyStats();

  /* Floating cards over the hero image */
  const floatGoalText = document.getElementById("floatGoalText");
  if (floatGoalText) {
    floatGoalText.textContent = t("pr.ofTotal")
      .replace("{done}", stats.weekDone)
      .replace("{total}", WEEKLY_GOAL);
  }
  setBar("floatGoalBar", stats.weekPercent);

  const floatAvgText = document.getElementById("floatAvgText");
  const floatAvgSub = document.getElementById("floatAvgSub");
  if (floatAvgText) {
    floatAvgText.textContent = stats.quizAverage === null ? "—" : stats.quizAverage + "%";
  }
  if (floatAvgSub) {
    floatAvgSub.textContent = stats.quizAverage === null ? t("float.avgEmpty") : t("pr.quizzes") + ": " + stats.quizResults.length;
  }

  /* Four dashboard stat cards */
  document.getElementById("homeStatTasks").textContent = stats.completedTasks + " / " + stats.totalTasks;
  document.getElementById("homeStatRate").textContent = stats.completionRate + "%";
  document.getElementById("homeStatAvg").textContent = stats.quizAverage === null ? "—" : stats.quizAverage + "%";
  document.getElementById("homeStatSessions").textContent = String(stats.focusSessions);
  setBar("homeBarTasks", stats.completionRate);
  setBar("homeBarRate", stats.completionRate);
  setBar("homeBarAvg", stats.quizAverage === null ? 0 : stats.quizAverage);

  /* Weekly goal panel */
  document.getElementById("homeWeeklyPercent").textContent = stats.weekPercent + "%";
  document.getElementById("homeWeeklyText").textContent = fillText(t("dash.weeklyText"), {
    done: stats.weekDone,
    goal: WEEKLY_GOAL
  });
  setBar("homeWeeklyBar", stats.weekPercent);

  /* Next study session panel */
  const nextBox = document.getElementById("nextSessionBox");
  if (nextBox) {
    const todayStr = toDateString(new Date());
    const upcoming = stats.tasks
      .filter(function (task) { return !task.completed && task.date >= todayStr; })
      .sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });

    if (upcoming.length > 0) {
      const next = upcoming[0];
      const nextDate = parseDate(next.date);
      nextBox.innerHTML =
        '<div class="next-task">' +
          '<span class="date-tile"><strong>' + nextDate.getDate() + "</strong><span>" +
            escapeHTML(new Intl.DateTimeFormat(dateLocale(), { month: "short" }).format(nextDate)) + "</span></span>" +
          '<div class="next-body">' +
            '<p class="next-title">' + escapeHTML(taskTitle(next)) + "</p>" +
            '<p class="next-meta">' +
              '<span class="chip chip-sm">' + escapeHTML(subjectName(next.subject)) + "</span>" +
              '<span class="meta-item">' + icon("calendar") + escapeHTML(formatWeekdayDate(next.date)) + "</span>" +
              '<span class="meta-item">' + icon("clock") + escapeHTML(next.time) + "</span>" +
            "</p>" +
          "</div>" +
        "</div>";
    } else {
      nextBox.innerHTML =
        '<div class="empty-inline">' +
          '<span class="icon-tile">' + icon("calendar") + "</span>" +
          '<p class="empty-title">' + escapeHTML(t("dash.nextEmptyTitle")) + "</p>" +
          '<p class="empty-text">' + escapeHTML(t("dash.nextEmptyText")) + "</p>" +
          '<a class="btn btn-outline btn-sm" href="planner.html">' + escapeHTML(t("dash.nextLink")) + "</a>" +
        "</div>";
    }
  }

  /* Course summary cards */
  const courseGrid = document.getElementById("homeCourseGrid");
  if (courseGrid) {
    courseGrid.innerHTML = COURSES.map(function (course) {
      return (
        '<a class="course-summary" href="courses.html#course-' + course.id + '">' +
          '<span class="icon-tile icon-tile-dark">' + icon(course.icon) + "</span>" +
          '<h3 class="course-summary-title">' + escapeHTML(course.name[currentLang]) + "</h3>" +
          '<p class="course-summary-text">' + escapeHTML(course.summary[currentLang]) + "</p>" +
          '<span class="course-summary-meta">' +
            escapeHTML(t("coursesPage.lectureCount").replace("{n}", course.lecturesCount)) + " · " +
            escapeHTML(t("level." + course.level)) +
          "</span>" +
          '<span class="course-summary-link">' + escapeHTML(t("courseSec.open")) +
            icon("arrowRight", "icon flip-rtl") +
          "</span>" +
        "</a>"
      );
    }).join("");
  }

  /* Upcoming study tasks list */
  const upcomingBox = document.getElementById("homeUpcoming");
  if (upcomingBox) {
    const todayStr = toDateString(new Date());
    const upcoming = stats.tasks
      .filter(function (task) { return !task.completed && task.date >= todayStr; })
      .sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });

    if (upcoming.length === 0) {
      upcomingBox.innerHTML =
        '<div class="empty-state">' +
          '<span class="icon-tile">' + icon("calendar") + "</span>" +
          "<h3>" + escapeHTML(t("upcoming.emptyTitle")) + "</h3>" +
          "<p>" + escapeHTML(t("upcoming.emptyText")) + "</p>" +
          '<a class="btn" href="planner.html">' + escapeHTML(t("upcoming.emptyCta")) + "</a>" +
        "</div>";
    } else {
      const shown = upcoming.slice(0, 4);
      let html = '<ul class="task-list">';
      shown.forEach(function (task) {
        const date = parseDate(task.date);
        html +=
          '<li class="home-task">' +
            '<span class="date-tile"><strong>' + date.getDate() + "</strong><span>" +
              escapeHTML(new Intl.DateTimeFormat(dateLocale(), { month: "short" }).format(date)) + "</span></span>" +
            '<div class="home-task-body">' +
              '<p class="home-task-title">' + escapeHTML(taskTitle(task)) + "</p>" +
              '<p class="home-task-meta">' +
                '<span class="chip chip-sm">' + escapeHTML(subjectName(task.subject)) + "</span>" +
                '<span class="meta-item">' + icon("calendar") + escapeHTML(formatWeekdayDate(task.date)) + "</span>" +
                '<span class="meta-item">' + icon("clock") + escapeHTML(task.time) + "</span>" +
              "</p>" +
            "</div>" +
          "</li>";
      });
      html += "</ul>";
      if (upcoming.length > shown.length) {
        html +=
          '<div class="upcoming-more">' +
            '<p class="upcoming-note">' + escapeHTML(t("upcoming.more")) + "</p>" +
            '<a class="section-link" href="planner.html">' + escapeHTML(t("upcoming.viewAll")) +
              icon("arrowRight", "icon flip-rtl") + "</a>" +
          "</div>";
      }
      upcomingBox.innerHTML = html;
    }
  }
}

/* ---------------------------------------------------------
   START THE SHARED CODE
--------------------------------------------------------- */
function startStudyMate() {
  /* 1. Language from localStorage (default English) */
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem(STORAGE_KEYS.lang) || "en";
  } catch (error) {
    savedLang = "en";
  }
  applyLanguage(savedLang);

  /* 2. Mobile menu */
  initMobileNav();

  /* 3. Language button */
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });
  }

  /* 4. Footer year */
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* 5. Home dashboard (only runs when the home page elements exist) */
  renderHome();
  document.addEventListener("languagechange", renderHome);
}

startStudyMate();
