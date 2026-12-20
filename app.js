// =========================================================
    // 1. LOCALIZATION DICTIONARY (BANGLA DEFAULT + ENGLISH)
    // =========================================================
    const I18N = {
      bn: {
        appTitle: "HSC জীবন কাউন্টডাউন",
        coreMotto: "“প্রতিটি অতিবাহিত দিন মানে আমার HSC যাত্রার একটি দিন কমে যাওয়া।”",
        settingsBtn: "সেটিংস",
        helpBtn: "নির্দেশনা",
        guideTitle: "স্বাগতম! কীভাবে ব্যবহার করবেন",
        guideSub: "HSC Life Countdown & Academic Tracker — সংক্ষিপ্ত নির্দেশনা",
        guideHowTitle: "কীভাবে ব্যবহার করবেন",
        guideStep1: "সেটিংস থেকে পরীক্ষার তারিখ, একাডেমিক লক্ষ্য ও বিষয়সমূহ সেট করুন।",
        guideStep2: "লাইফ গ্রিডে আজকের দিনে ক্লিক করে পড়ার সময়, অধ্যায় ও নোট লগ করুন।",
        guideStep3: "Overview পেজে সিলেবাস অগ্রগতি, সাপ্তাহিক চার্ট ও রিভিশন রিমাইন্ডার দেখুন।",
        guideStep4: "ফোকাস টাইমার ও ডায়েরি ব্যবহার করে নিয়মিত অভ্যাস গড়ুন।",
        guidePrivacyTitle: "আপনার ডেটা কোথায় থাকে?",
        guidePrivacyBody: "লগইন ছাড়া ব্যবহার করলে আপনার ডেটা শুধুমাত্র এই ব্রাউজারের localStorage-এ সংরক্ষিত থাকে। ব্রাউজারের ক্যাশ বা সাইট ডেটা মুছে ফেললে লোকাল ডেটা হারিয়ে যেতে পারে — তাই সেটিংস থেকে ব্যাকআপ (JSON) ডাউনলোড করে রাখুন।",
        guideCloudTitle: "ক্লাউড সিঙ্ক সম্পর্কে",
        guideCloudBody: "ক্লাউড সিঙ্ক ও AI সুবিধাটি সাবস্ক্রিপশন-ভিত্তিক। পেমেন্ট সম্পন্ন হলে অ্যাকাউন্টে অ্যাক্সেস চালু করা হয়, এবং লগইন করলে প্রত্যেকে নিজ নিজ আলাদা Google Drive JSON ফাইলে ডেটা সংরক্ষণ করতে পারেন—একজনের ডেটা অন্যজন দেখতে পান না। সাধারণ ভিজিটরদের ডেটা ক্লাউডে আপলোড হয় না; সাবস্ক্রিপশন নিতে চাইলে নিচের নির্দেশনা অনুসরণ করে অ্যাডমিনকে মেসেজ করুন।",
        guideContactTitle: "যোগাযোগ / Contact",
        guideDontShow: "আর দেখাবেন না",
        guideGotIt: "বুঝেছি, শুরু করি",
        liveCountdownLabel: "লাইভ HSC পরীক্ষার কাউন্টডাউন",
        examTargetTitle: "লক্ষ্য: HSC বোর্ড পরীক্ষা",
        daysUnit: "দিন",
        hoursUnit: "ঘণ্টা",
        minsUnit: "মিনিট",
        secsUnit: "সেকেন্ড",
        totalDaysLabel: "মোট প্রস্তুতির দিন",
        passedDaysLabel: "অতিবাহিত দিন",
        passedSub: "ক্যালেন্ডার অনুযায়ী স্বয়ংক্রিয়",
        remainingDaysLabel: "বাকি দিন",
        remainingSub: "প্রতিটি দিন মূল্যবান",
        streakLabel: "টানা পড়ার রেকর্ড",
        lifeGridTitle: "HSC জীবন গ্রিড (প্রতিটি ঘর = জীবনের ১টি দিন)",
        lifeGridSubtitle: "অতীতের বা আজকের যেকোনো ঘরে ক্লিক করে সেই দিনের পড়াশোনার রেকর্ড দেখুন বা আপডেট করুন।",
        markTodayTodo: "আজকের দিনটি সম্পন্ন চিহ্নিত করুন",
        markTodayDone: "আজকের দিনটি সম্পন্ন হয়েছে ✓",
        legendPassedEmpty: "অতিবাহিত (০ ঘণ্টা)",
        legendToday: "আজকের দিন",
        legendFuture: "ভবিষ্যৎ দিন",
        backToToday: "আজকে ফিরে যান",
        dailyStudyTotal: "মোট পড়াশোনার সময়",
        subjectsDoneLabel: "সম্পন্ন বিষয়সমূহ",
        dailyGoalLabel: "দৈনিক লক্ষ্য",
        editGoalBtn: "এডিট",
        dailyReflectionTitle: "দিনের সারসংক্ষেপ ও আত্মপর্যালোচনা (Daily Reflection)",
        focusTimerTitle: "ফোকাস স্টাডি টাইমার",
        timerHint: "পড়া শেষে “যোগ করুন” চাপলে নির্বাচিত বিষয়ে সময় যুক্ত হবে",
        logBtn: "যোগ করুন",
        resetTimer: "টাইমার রিসেট",
        weeklyChartTitle: "গত ৭ দিনের ধারাবাহিকতা",
        syllabusOverviewTitle: "বিষয়ভিত্তিক সিলেবাস ও মোট সময়",
        editChaptersLink: "অধ্যায় আপডেট",
        settingsModalTitle: "ব্যক্তিগত কনফিগারেশন ও লক্ষ্য",
        settingsModalSub: "আপনার HSC পরীক্ষার তারিখ, লক্ষ্য এবং বিষয়সমূহ কাস্টমাইজ করুন",
        cfgLevelLabel: "শিক্ষার্থীর স্তর",
        cfgAcademicGoalLabel: "একাডেমিক লক্ষ্য",
        cfgDreamGoalLabel: "দীর্ঘমেয়াদী স্বপ্ন / ভর্তি লক্ষ্য",
        cfgDailyGoalLabel: "দৈনিক পড়ার লক্ষ্য (ঘণ্টা)",
        cfgStartDateLabel: "কাউন্টডাউন শুরুর তারিখ",
        cfgExamDateLabel: "সম্ভাব্য HSC পরীক্ষার তারিখ",
        cfgRemainingDaysLabel: "বাকি প্রস্তুতির দিন (আজ থেকে)",
        cfgSubjectsHeader: "বিষয়সমূহ ও সিলেবাস অধ্যায় সংখ্যা",
        addSubjectBtn: "নতুন বিষয় যোগ",
        colSubName: "বিষয়ের নাম",
        colDoneChap: "সম্পন্ন অধ্যায়",
        colTotalChap: "মোট অধ্যায়",
        colAction: "মুছুন",
        backupSectionTitle: "ডেটা ব্যাকআপ ও রিস্টোর (JSON)",
        backupSectionSub: "অন্য ডিভাইস বা ব্রাউজারে ডেটা নিতে ব্যাকআপ ফাইল ডাউনলোড বা আপলোড করুন।",
        exportBtn: "ব্যাকআপ ডাউনলোড",
        importBtn: "রিস্টোর ফাইল",
        resetDefaultsBtn: "ডিফল্ট সেটিংসে ফিরে যান",
        cancelBtn: "বাতিল",
        saveBtn: "সংরক্ষণ করুন",
        futureToast: "ভবিষ্যতের দিন এখনো আসেনি! আজকের দিনের ওপর মনোযোগ দাও।",
        savedToast: "সফলভাবে সংরক্ষণ করা হয়েছে!",
        todayMarkedToast: "দারুণ! আজকের দিনটি সফলভাবে সম্পন্ন হিসেবে চিহ্নিত হয়েছে।",
        chapterPlaceholder: "সম্পন্ন অধ্যায় বা টপিক (যেমন: ভেক্টর, জৈব রসায়ন...)",
        notePlaceholder: "সংক্ষিপ্ত নোট বা গুরুত্বপূর্ণ সূত্র...",
        todayBadge: "আজকের রেকর্ড",
        pastBadge: "অতীতের রেকর্ড",
        journalTodayTitle: "আজকের ডায়েরি",
        journalTodaySub: "দিন শেষে নিজের সঙ্গে একটু কথা বলো",
        journalLearned: "আজ কী শিখলাম?",
        journalUnfinished: "কী শেষ করতে পারিনি?",
        journalTomorrow: "আগামীকাল কী করব?",
        journalProductivity: "আজকের উৎপাদনশীলতা",
        journalPastTitle: "আগের দিনের ডায়েরি",
        journalPastHint: "তারিখ নির্বাচন করে দেখো।",
        journalPastIntro: "আগের দিনের এন্ট্রি দেখতে ক্যালেন্ডারের দিনেও ক্লিক করতে পারো।",
        journalPickTitle: "কোনো দিন নির্বাচন করা হয়নি",
        journalPickDesc: "একটি অতীতের তারিখ বেছে নিলে সেই দিনের ডায়েরি এখানে দেখা যাবে।",
        journalEmptyTitle: "এই দিনে কোনো ডায়েরি লেখা হয়নি",
        journalEmptyDesc: "অন্য একটি তারিখ বেছে নিয়ে দেখতে পারো।",
        journalPastProductivity: "উৎপাদনশীলতা",
        journalLegacy: "দিনের সারসংক্ষেপ",
      },
      en: {
        appTitle: "HSC Life Countdown",
        coreMotto: "“Every day that passes is one less day of my HSC journey.”",
        settingsBtn: "Settings",
        helpBtn: "Help",
        guideTitle: "Welcome! How to use this app",
        guideSub: "HSC Life Countdown & Academic Tracker — quick guide",
        guideHowTitle: "How to use",
        guideStep1: "Open Settings to set your exam date, academic goals and subjects.",
        guideStep2: "Click today’s square on the Life Grid to log study time, chapters and notes.",
        guideStep3: "Use the Overview page for syllabus progress, weekly chart and revision reminders.",
        guideStep4: "Build a habit with the focus timer and daily journal.",
        guidePrivacyTitle: "Where is your data stored?",
        guidePrivacyBody: "Everything you create or save here lives only in this browser’s localStorage. No other user can see it. Clearing browser cache or site data will erase it — download a JSON backup from Settings if you want a copy.",
        guideCloudTitle: "About cloud sync",
        guideCloudBody: "The Google Drive cloud backup / sync feature is reserved for the app owner (Admin) only. Regular visitors’ data is never uploaded or synced to the cloud.",
        guideContactTitle: "Contact",
        guideDontShow: "Don’t show again",
        guideGotIt: "Got it, let’s start",
        liveCountdownLabel: "LIVE HSC EXAM COUNTDOWN",
        examTargetTitle: "Target: HSC Board Exam",
        daysUnit: "Days",
        hoursUnit: "Hours",
        minsUnit: "Mins",
        secsUnit: "Secs",
        totalDaysLabel: "Total Journey Days",
        passedDaysLabel: "Days Passed",
        passedSub: "Auto-updated by calendar",
        remainingDaysLabel: "Days Remaining",
        remainingSub: "Make every single day count",
        streakLabel: "Study Streak",
        lifeGridTitle: "HSC Life Grid (1 Square = 1 Day of Your Journey)",
        lifeGridSubtitle: "Click any past day or today to inspect or update your daily academic log.",
        markTodayTodo: "Mark Today as Passed",
        markTodayDone: "Today Marked Complete ✓",
        legendPassedEmpty: "Passed (0 hrs)",
        legendToday: "Today",
        legendFuture: "Future Day",
        backToToday: "Back to Today",
        dailyStudyTotal: "Total Study Time",
        subjectsDoneLabel: "Subjects Completed",
        dailyGoalLabel: "Daily Target",
        editGoalBtn: "Edit",
        dailyReflectionTitle: "Daily Reflection & Mistake Log",
        focusTimerTitle: "FOCUS STUDY TIMER",
        timerHint: "Click 'Log' to add elapsed minutes to the selected subject",
        logBtn: "Log",
        resetTimer: "Reset Timer",
        weeklyChartTitle: "Last 7 Days Consistency",
        syllabusOverviewTitle: "Syllabus & Total Hours Invested",
        editChaptersLink: "Update Chapters",
        settingsModalTitle: "Personal Configuration & Goals",
        settingsModalSub: "Customize your HSC exam date, goals, and subjects",
        cfgLevelLabel: "Student Level",
        cfgAcademicGoalLabel: "Academic Goal",
        cfgDreamGoalLabel: "Long-term / Admission Goal",
        cfgDailyGoalLabel: "Daily Study Goal (Hours)",
        cfgStartDateLabel: "Countdown Start Date",
        cfgExamDateLabel: "Expected HSC Exam Date",
        cfgRemainingDaysLabel: "Remaining Days (from Today)",
        cfgSubjectsHeader: "Subjects & Syllabus Chapter Counts",
        addSubjectBtn: "Add Subject",
        colSubName: "Subject Name",
        colDoneChap: "Completed",
        colTotalChap: "Total",
        colAction: "Remove",
        backupSectionTitle: "Data Backup & Restore (JSON)",
        backupSectionSub: "Download or upload your backup file to move data across devices or browsers.",
        exportBtn: "Export Backup",
        importBtn: "Import File",
        resetDefaultsBtn: "Reset to Defaults",
        cancelBtn: "Cancel",
        saveBtn: "Save Changes",
        futureToast: "That day hasn't arrived yet! Stay focused on today.",
        savedToast: "Saved successfully!",
        todayMarkedToast: "Awesome! Today has been marked as completed.",
        chapterPlaceholder: "Completed chapters/topics (e.g., Vector, Organic Chem...)",
        notePlaceholder: "Quick notes or key formulas...",
        todayBadge: "Today's Record",
        pastBadge: "Past Record",
        journalTodayTitle: "Today's Journal",
        journalTodaySub: "Take a moment to talk with yourself at the end of the day",
        journalLearned: "What did I learn today?",
        journalUnfinished: "What couldn't I finish?",
        journalTomorrow: "What will I do tomorrow?",
        journalProductivity: "Today's productivity",
        journalPastTitle: "Previous Journal",
        journalPastHint: "Pick a date to view.",
        journalPastIntro: "You can also click a day on the calendar grid to open an earlier entry.",
        journalPickTitle: "No day selected",
        journalPickDesc: "Choose a past date and that day's journal will appear here.",
        journalEmptyTitle: "No journal was written on this day",
        journalEmptyDesc: "Try picking another date.",
        journalPastProductivity: "Productivity",
        journalLegacy: "Day summary",
      }
    };

    // =========================================================
    // 2. DATE HELPERS (LOCAL CALENDAR DATE SAFE)
    // =========================================================
    function getLocalTodayStr() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }

    function parseLocalDate(dateStr) {
      const [y, m, d] = dateStr.split('-').map(Number);
      return new Date(y, m - 1, d, 0, 0, 0, 0);
    }

    function formatDateStr(dateObj) {
      const y = dateObj.getFullYear();
      const m = String(dateObj.getMonth() + 1).padStart(2, '0');
      const d = String(dateObj.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }

    function addDaysToDateStr(dateStr, days) {
      const dt = parseLocalDate(dateStr);
      dt.setDate(dt.getDate() + days);
      return formatDateStr(dt);
    }

    function diffDays(startStr, endStr) {
      const s = parseLocalDate(startStr);
      const e = parseLocalDate(endStr);
      return Math.round((e - s) / (1000 * 60 * 60 * 24));
    }

    const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    function toLocalizedNum(num) {
      if (state.lang === 'en') return String(num);
      return String(num).replace(/\d/g, d => BN_DIGITS[d]);
    }

    function formatReadableDate(dateStr) {
      const dt = parseLocalDate(dateStr);
      if (state.lang === 'bn') {
        const monthsBn = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
        const daysBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
        return `${toLocalizedNum(dt.getDate())} ${monthsBn[dt.getMonth()]}, ${toLocalizedNum(dt.getFullYear())} (${daysBn[dt.getDay()]})`;
      } else {
        return dt.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
      }
    }

    function formatShortDate(dateStr) {
      const dt = parseLocalDate(dateStr);
      if (state.lang === 'bn') {
        const monthsBn = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
        return `${toLocalizedNum(dt.getDate())} ${monthsBn[dt.getMonth()]}`;
      }
      return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    // =========================================================
    // 3. STATE MANAGEMENT & PERSISTENCE
    // =========================================================
    const STORAGE_KEY = 'hsc_life_tracker_v1';

    function createDefaultState() {
      const todayStr = getLocalTodayStr();
      const defaultStart = '2026-10-26';
      const defaultExam = '2028-05-08';

      const defaultSubjects = [
        { id: 'phy', name: 'পদার্থবিজ্ঞান (Physics)', color: 'sky', completedChapters: 3, totalChapters: 21 },
        { id: 'chem', name: 'রসায়ন (Chemistry)', color: 'purple', completedChapters: 2, totalChapters: 10 },
        { id: 'math', name: 'উচ্চতর গণিত (Higher Math)', color: 'emerald', completedChapters: 4, totalChapters: 20 },
        { id: 'bio', name: 'জীববিজ্ঞান (Biology)', color: 'rose', completedChapters: 3, totalChapters: 24 },
        { id: 'eng', name: 'ইংরেজি (English)', color: 'amber', completedChapters: 4, totalChapters: 15 },
        { id: 'ict', name: 'আইসিটি (ICT)', color: 'cyan', completedChapters: 2, totalChapters: 6 },
        { id: 'ban', name: 'বাংলা (Bangla)', color: 'orange', completedChapters: 5, totalChapters: 24 },
      ];

      const logs = {};
      const sampleDays = [
        { offset: -6, marked: true, subs: { math: { done: true, mins: 120, ch: 'ভেক্টর অনুশীলনী', note: 'ডট ও ক্রস গুণন শেষ' }, phy: { done: true, mins: 90, ch: 'গতিবিদ্যা', note: 'প্রাসের গাণিতিক সমস্যা' } } },
        { offset: -5, marked: true, subs: { chem: { done: true, mins: 135, ch: 'গুণগত রসায়ন', note: 'কোয়ান্টাম সংখ্যা' }, ict: { done: true, mins: 60, ch: 'সংখ্যা পদ্ধতি', note: 'বাইনারি রূপান্তর' } } },
        { offset: -4, marked: false, subs: { bio: { done: true, mins: 90, ch: 'কোষ ও এর গঠন', note: 'মাইটোকন্ড্রিয়া চিত্র' } } },
        { offset: -3, marked: true, subs: { math: { done: true, mins: 150, ch: 'সরলরেখা', note: 'ঢাল ও সমীকরণ' }, phy: { done: true, mins: 120, ch: 'নিউটনিয়ান বলবিদ্যা', note: 'কৌণিক ভরবেগ' }, eng: { done: true, mins: 60, ch: 'Modifiers', note: 'Board questions' } } },
        { offset: -2, marked: true, subs: { chem: { done: true, mins: 110, ch: 'মৌলের পর্যায়বৃত্ত ধর্ম', note: 'আয়নিকরণ শক্তি' }, ban: { done: true, mins: 60, ch: 'অপরিচিতা', note: 'সৃজনশীল প্রশ্ন' } } },
        { offset: -1, marked: true, subs: { phy: { done: true, mins: 140, ch: 'কাজ, শক্তি ও ক্ষমতা', note: 'কর্মদক্ষতা ম্যাথ' }, math: { done: true, mins: 130, ch: 'ত্রিকোণমিতি', note: 'সূত্র রিভিশন' }, bio: { done: true, mins: 80, ch: 'কোষ বিভাজন', note: 'মাইটোসিস ধাপসমূহ' } } },
      ];

      sampleDays.forEach(s => {
        const dStr = addDaysToDateStr(todayStr, s.offset);
        logs[dStr] = { markedComplete: s.marked, reflection: '', subjects: s.subs };
      });

      return {
        lang: 'bn',
        theme: 'dark',
        config: {
          level: 'HSC প্রথম বর্ষ',
          academicGoal: 'HSC GPA 5.00',
          dreamGoal: 'বুয়েট (BUET) অথবা সরকারি মেডিকেল কলেজ',
          dailyGoalHours: 5,
          startDate: defaultStart,
          examDate: defaultExam,
          subjects: defaultSubjects
        },
        selectedDate: todayStr,
        logs
      };
    }

    let storageAvailable = true;
    let storageWarningShown = false;

    function checkStorageAvailability() {
      try {
        const testKey = '__hsc_storage_test__';
        window.localStorage.setItem(testKey, '1');
        window.localStorage.removeItem(testKey);
        storageAvailable = true;
        return true;
      } catch (e) {
        storageAvailable = false;
        return false;
      }
    }

    function notifyStorageBlocked() {
      if (storageWarningShown) return;
      storageWarningShown = true;
      showToast(
        state && state.lang === 'en'
          ? 'Browser storage is blocked or private. Your changes may not stay saved after reload.'
          : 'ব্রাউজারের লোকাল স্টোরেজ ব্লক করা বা প্রাইভেট মোডে আছে। পেজ রিলোড করলে ডেটা সেভ নাও থাকতে পারে।',
        'warning'
      );
    }

    let state = loadState();

    function loadState() {
      const canStore = checkStorageAvailability();
      try {
        if (canStore) {
          const raw = window.localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.config && parsed.logs) {
              parsed.selectedDate = getLocalTodayStr();
              if (!parsed.config.dailyGoalHours) parsed.config.dailyGoalHours = 5;
              return parsed;
            }
          }
        }
      } catch (e) {
        console.error('Failed to load state:', e);
      }

      const initialState = createDefaultState();
      if (canStore) {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
        } catch (e) {
          storageAvailable = false;
        }
      }
      return initialState;
    }

    function saveState() {
      if (!checkStorageAvailability()) {
        notifyStorageBlocked();
        return;
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        storageAvailable = false;
        notifyStorageBlocked();
      }
    }

    // =========================================================
    // 4. CORE RENDERING & AUTO-CALENDAR ENGINE
    // =========================================================
    function initApp() {
      applyTheme();
      applyLanguage();
      if (!storageAvailable) notifyStorageBlocked();
      renderAll();
      startLiveCountdown();
      if (window.lucide) lucide.createIcons();
      maybeShowGuideOnFirstVisit();
    }

    function renderAll() {
      renderHeaderGoals();
      renderMetricsAndProgress();
      renderLifeGrid();
      renderDailyTracker();
      renderJournal();
      renderTimerSubjects();
      renderWeeklyChart();
      renderSyllabusOverview();
      renderOverview();
      if (window.lucide) lucide.createIcons();
    }

    function setTextIfExists(id, value) {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    }

    function renderHeaderGoals() {
      setTextIfExists('header-level-badge', state.config.level);
      setTextIfExists('header-academic-goal', state.config.academicGoal);
      setTextIfExists('header-dream-goal', state.config.dreamGoal);
      setTextIfExists('mobile-academic-goal', state.config.academicGoal);
      setTextIfExists('mobile-dream-goal', state.config.dreamGoal);
      setTextIfExists('sidebar-dream-goal', state.config.dreamGoal);
    }

    function renderMetricsAndProgress() {
      const todayStr = getLocalTodayStr();
      const { startDate, examDate } = state.config;

      const totalDays = Math.max(1, diffDays(startDate, examDate));
      const rawPassed = diffDays(startDate, todayStr);
      const passedDays = Math.min(totalDays, Math.max(0, rawPassed));
      const remainingDays = Math.max(0, diffDays(todayStr, examDate));

      const elapsedPct = Math.min(100, Math.max(0, ((passedDays / totalDays) * 100))).toFixed(1);
      const remainingPct = Math.max(0, (100 - parseFloat(elapsedPct))).toFixed(1);

      setTextIfExists('display-exam-date', formatReadableDate(examDate));
      setTextIfExists(
        'journey-range-subtitle',
        state.lang === 'bn'
          ? `প্রস্তুতি শুরু: ${formatReadableDate(startDate)} → পরীক্ষা: ${formatReadableDate(examDate)}`
          : `Started: ${formatReadableDate(startDate)} → Exam: ${formatReadableDate(examDate)}`
      );

      setTextIfExists('stat-total-days', toLocalizedNum(totalDays));
      const approxMonths = (remainingDays / 30).toFixed(1);
      setTextIfExists(
        'stat-months-approx',
        state.lang === 'bn' ? `বাকি ~${toLocalizedNum(approxMonths)} মাস` : `~${approxMonths} months left`
      );

      setTextIfExists('stat-passed-days', toLocalizedNum(passedDays));
      setTextIfExists('stat-passed-pct', `${toLocalizedNum(elapsedPct)}%`);

      setTextIfExists('stat-remaining-days', toLocalizedNum(remainingDays));
      setTextIfExists('stat-remaining-pct', `${toLocalizedNum(remainingPct)}%`);

      setTextIfExists(
        'bar-elapsed-text',
        state.lang === 'bn' ? `সময় অতিবাহিত: ${toLocalizedNum(elapsedPct)}%` : `Time Elapsed: ${elapsedPct}%`
      );
      setTextIfExists(
        'bar-remaining-text',
        state.lang === 'bn' ? `বাকি সময়: ${toLocalizedNum(remainingPct)}%` : `Time Remaining: ${remainingPct}%`
      );
      const fillEl = document.getElementById('journey-progress-fill');
      if (fillEl) fillEl.style.width = `${elapsedPct}%`;

      const streak = calculateStudyStreak();
      setTextIfExists('stat-streak', toLocalizedNum(streak));

      let totalMinsAllTime = 0;
      Object.values(state.logs).forEach(dayLog => {
        if (dayLog && dayLog.subjects) {
          Object.values(dayLog.subjects).forEach(sub => {
            totalMinsAllTime += (Number(sub.mins) || 0);
          });
        }
      });
      const totalHrsAllTime = (totalMinsAllTime / 60).toFixed(1);
      setTextIfExists(
        'stat-total-logged-hours',
        state.lang === 'bn' ? `মোট পড়া: ${toLocalizedNum(totalHrsAllTime)} ঘণ্টা` : `Total Studied: ${totalHrsAllTime} hrs`
      );
    }

    function getDayTotalMinutes(dateStr) {
      const log = state.logs[dateStr];
      if (!log || !log.subjects) return 0;
      return Object.values(log.subjects).reduce((acc, s) => acc + (Number(s.mins) || 0), 0);
    }

    function getDayCompletedSubjectsCount(dateStr) {
      const log = state.logs[dateStr];
      if (!log || !log.subjects) return 0;
      return Object.values(log.subjects).filter(s => s.done).length;
    }

    function calculateStudyStreak() {
      const todayStr = getLocalTodayStr();
      let streak = 0;
      let cursor = todayStr;
      if (getDayTotalMinutes(cursor) === 0 && !(state.logs[cursor]?.markedComplete)) {
        cursor = addDaysToDateStr(todayStr, -1);
      }
      while (true) {
        const mins = getDayTotalMinutes(cursor);
        const marked = state.logs[cursor]?.markedComplete;
        if (mins > 0 || marked) {
          streak++;
          cursor = addDaysToDateStr(cursor, -1);
        } else {
          break;
        }
      }
      return streak;
    }

    // =========================================================
    // 5. GITHUB-STYLE HSC LIFE GRID
    // =========================================================
    function renderLifeGrid() {
      const gridEl = document.getElementById('life-grid');
      if (!gridEl) return;
      gridEl.innerHTML = '';

      const todayStr = getLocalTodayStr();
      const { startDate, examDate } = state.config;
      const totalDays = Math.min(1600, Math.max(1, diffDays(startDate, examDate)));

      let activeLoggedDays = 0;

      for (let i = 0; i <= totalDays; i++) {
        const cellDateStr = addDaysToDateStr(startDate, i);
        const isToday = cellDateStr === todayStr;
        const isPast = cellDateStr < todayStr;
        const isFuture = cellDateStr > todayStr;
        const isSelected = cellDateStr === state.selectedDate;

        const mins = getDayTotalMinutes(cellDateStr);
        const hrs = mins / 60;
        const isMarked = Boolean(state.logs[cellDateStr]?.markedComplete);

        if ((isPast || isToday) && (mins > 0 || isMarked)) activeLoggedDays++;

        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'life-cell w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[4px] relative focus:outline-none cursor-pointer ';

        if (isFuture) {
          cell.className += 'border border-dashed border-slate-300 dark:border-slate-700/80 bg-transparent opacity-55 hover:opacity-90';
        } else if (isToday) {
          cell.className += 'today-cell ';
          if (isMarked || hrs >= 7) cell.className += 'bg-emerald-400 ring-2 ring-amber-400';
          else if (hrs > 0) cell.className += 'bg-emerald-500 ring-2 ring-amber-400';
          else cell.className += 'bg-amber-400 ring-2 ring-amber-400/60';
        } else {
          if (hrs >= 7 || (isMarked && hrs >= 4)) cell.className += 'bg-emerald-500 dark:bg-emerald-400 shadow-sm shadow-emerald-500/30';
          else if (hrs >= 4) cell.className += 'bg-emerald-400 dark:bg-emerald-500';
          else if (hrs > 0 || isMarked) cell.className += 'bg-emerald-300 dark:bg-emerald-800 border border-emerald-500/40';
          else cell.className += 'bg-slate-300/80 dark:bg-slate-700/75';
        }

        if (isSelected && !isFuture) cell.className += ' ring-2 ring-indigo-500 dark:ring-white scale-110 z-10';

        cell.addEventListener('mouseenter', (e) => showGridTooltip(e, cellDateStr, i + 1, totalDays + 1, isToday, isFuture, hrs, isMarked));
        cell.addEventListener('mousemove', moveGridTooltip);
        cell.addEventListener('mouseleave', hideGridTooltip);

        cell.addEventListener('click', () => {
          if (isFuture) {
            showToast(I18N[state.lang].futureToast, 'warning');
            return;
          }
          state.selectedDate = cellDateStr;
          saveState();
          renderLifeGrid();
          renderDailyTracker();
        });

        gridEl.appendChild(cell);
      }

      const todayMarked = Boolean(state.logs[todayStr]?.markedComplete);
      const markBtn = document.getElementById('mark-today-btn');
      if (markBtn) {
        markBtn.className = todayMarked
          ? 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/40'
          : 'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 cursor-pointer bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20';
      }
      setTextIfExists('mark-today-btn-text', todayMarked ? I18N[state.lang].markTodayDone : I18N[state.lang].markTodayTodo);
      setTextIfExists(
        'grid-summary-caption',
        state.lang === 'bn'
          ? `সক্রিয় পড়াশোনার দিন: ${toLocalizedNum(activeLoggedDays)} দিন`
          : `Active Study Days: ${activeLoggedDays}`
      );
    }

    function toggleTodayPassed() {
      const todayStr = getLocalTodayStr();
      if (!state.logs[todayStr]) state.logs[todayStr] = { markedComplete: false, reflection: '', subjects: {} };
      state.logs[todayStr].markedComplete = !state.logs[todayStr].markedComplete;
      state.selectedDate = todayStr;
      saveState();
      renderAll();
      if (state.logs[todayStr].markedComplete) showToast(I18N[state.lang].todayMarkedToast, 'success');
    }

    function showGridTooltip(e, dateStr, dayIndex, totalDays, isToday, isFuture, hrs, isMarked) {
      const tooltip = document.getElementById('grid-tooltip');
      if (!tooltip) return;
      setTextIfExists('tooltip-date', formatReadableDate(dateStr));
      setTextIfExists(
        'tooltip-daynum',
        state.lang === 'bn'
          ? `যাত্রার ${toLocalizedNum(dayIndex)}তম দিন (মোট ${toLocalizedNum(totalDays)})`
          : `Day ${dayIndex} of ${totalDays}`
      );
      if (isFuture) {
        setTextIfExists('tooltip-stats', state.lang === 'bn' ? 'অনাগত ভবিষ্যৎ দিন' : 'Upcoming future day');
        setTextIfExists('tooltip-hint', state.lang === 'bn' ? 'ভবিষ্যতের দিন চিহ্নিত করা যাবে না' : 'Cannot mark future days');
      } else {
        const hrsText = state.lang === 'bn' ? `পড়া হয়েছে: ${toLocalizedNum(hrs.toFixed(1))} ঘণ্টা` : `Studied: ${hrs.toFixed(1)} hrs`;
        const statusText = isMarked ? (state.lang === 'bn' ? '• সম্পন্ন ✓' : '• Completed ✓') : '';
        setTextIfExists('tooltip-stats', `${hrsText} ${statusText}`);
        setTextIfExists('tooltip-hint', isToday
          ? (state.lang === 'bn' ? 'আজকের দিন — ক্লিক করে রেকর্ড দেখুন' : 'Today — Click to view/edit log')
          : (state.lang === 'bn' ? 'ক্লিক করে এই দিনের রেকর্ড দেখুন' : 'Click to inspect this day'));
      }
      tooltip.classList.remove('hidden');
      moveGridTooltip(e);
    }

    function moveGridTooltip(e) {
      const tooltip = document.getElementById('grid-tooltip');
      if (!tooltip) return;
      tooltip.style.left = `${Math.min(window.innerWidth - 230, e.clientX + 14)}px`;
      tooltip.style.top = `${Math.max(12, e.clientY - 75)}px`;
    }

    function hideGridTooltip() {
      const tooltip = document.getElementById('grid-tooltip');
      if (tooltip) tooltip.classList.add('hidden');
    }

    // =========================================================
    // 6. DAILY ACADEMIC TRACKER
    // =========================================================
    function ensureDayLog(dateStr) {
      if (!state.logs[dateStr]) state.logs[dateStr] = { markedComplete: false, reflection: '', subjects: {} };
      return state.logs[dateStr];
    }

    function renderDailyTracker() {
      const container = document.getElementById('subject-checklist-container');
      if (!container) return;

      const todayStr = getLocalTodayStr();
      const selStr = state.selectedDate;
      const isToday = selStr === todayStr;

      const badgeEl = document.getElementById('selected-day-badge');
      if (badgeEl) {
        badgeEl.textContent = isToday ? I18N[state.lang].todayBadge : I18N[state.lang].pastBadge;
      }

      const dayNum = diffDays(state.config.startDate, selStr) + 1;
      setTextIfExists('selected-day-number', dayNum > 0 ? (state.lang === 'bn' ? `HSC যাত্রার ${toLocalizedNum(dayNum)}তম দিন` : `Journey Day #${dayNum}`) : '');
      setTextIfExists('selected-date-heading', formatReadableDate(selStr));

      const backBtn = document.getElementById('back-to-today-btn');
      if (backBtn) {
        backBtn.classList.toggle('hidden', isToday);
        backBtn.classList.toggle('flex', !isToday);
      }

      const nextBtn = document.getElementById('next-day-btn');
      if (nextBtn) {
        nextBtn.disabled = selStr >= todayStr;
        nextBtn.classList.toggle('opacity-40', selStr >= todayStr);
        nextBtn.classList.toggle('cursor-not-allowed', selStr >= todayStr);
      }

      const totalMins = getDayTotalMinutes(selStr);
      const hrs = Math.floor(totalMins / 60);
      const remMins = totalMins % 60;
      setTextIfExists(
        'daily-total-hours-display',
        state.lang === 'bn' ? `${toLocalizedNum(hrs)} ঘণ্টা ${toLocalizedNum(remMins)} মিনিট` : `${hrs}h ${remMins}m`
      );

      const doneCount = getDayCompletedSubjectsCount(selStr);
      const totalSubs = state.config.subjects.length;
      setTextIfExists('daily-subjects-count', `${toLocalizedNum(doneCount)} / ${toLocalizedNum(totalSubs)}`);

      const goalHours = Math.max(0.5, Number(state.config.dailyGoalHours) || 5);
      const goalMins = goalHours * 60;
      setTextIfExists(
        'daily-goal-label-text',
        state.lang === 'bn' ? `দৈনিক লক্ষ্য (${toLocalizedNum(goalHours)} ঘণ্টা)` : `Daily Target (${goalHours} hrs)`
      );
      const quickGoalInput = document.getElementById('quick-goal-input');
      if (quickGoalInput) quickGoalInput.value = goalHours;

      const goalPct = Math.min(100, Math.round((totalMins / goalMins) * 100));
      setTextIfExists('daily-goal-pct', `${toLocalizedNum(goalPct)}%`);
      const bar = document.getElementById('daily-goal-bar');
      if (bar) bar.style.width = `${goalPct}%`;

      container.innerHTML = '';
      const dayLog = ensureDayLog(selStr);

      state.config.subjects.forEach(sub => {
        const entry = dayLog.subjects[sub.id] || { done: false, mins: 0, ch: '', note: '' };
        const subHrs = Math.floor((entry.mins || 0) / 60);
        const subMins = (entry.mins || 0) % 60;

        const card = document.createElement('div');
        card.className = `rounded-2xl p-4 border transition-all ${
          entry.done
            ? 'bg-emerald-500/[0.06] border-emerald-500/35'
            : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
        }`;

        card.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label class="flex items-center gap-3 cursor-pointer select-none">
              <input type="checkbox" ${entry.done ? 'checked' : ''} onchange="toggleSubjectDone('${sub.id}', this.checked)" class="w-5 h-5 rounded-lg accent-emerald-500 cursor-pointer shrink-0" />
              <div>
                <span class="font-bold text-sm sm:text-base ${entry.done ? 'text-emerald-300' : 'text-slate-100'}">${escapeHtml(sub.name)}</span>
                <span class="ml-2 text-xs font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">${toLocalizedNum(subHrs)}h ${toLocalizedNum(subMins)}m</span>
              </div>
            </label>
            <div class="flex items-center gap-1.5 flex-wrap">
              <button type="button" onclick="adjustSubjectMinutes('${sub.id}', -30)" class="px-2 py-1 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer">-30m</button>
              <button type="button" onclick="adjustSubjectMinutes('${sub.id}', 30)" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 cursor-pointer">+30m</button>
              <button type="button" onclick="adjustSubjectMinutes('${sub.id}', 60)" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 cursor-pointer">+1h</button>
              <div class="flex items-center gap-1 ml-1 bg-slate-950 border border-slate-700 rounded-lg px-2 py-0.5">
                <input type="number" min="0" max="1440" value="${entry.mins || 0}" onchange="setSubjectMinutes('${sub.id}', this.value)" class="w-12 text-xs font-mono text-center bg-transparent focus:outline-none text-slate-100" />
                <span class="text-[10px] text-slate-400">min</span>
              </div>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3 pt-3 border-t border-slate-800/80">
            <input type="text" value="${escapeHtml(entry.ch || '')}" onchange="updateSubjectField('${sub.id}', 'ch', this.value)" placeholder="${I18N[state.lang].chapterPlaceholder}" class="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-1.5 text-xs text-slate-100" />
            <input type="text" value="${escapeHtml(entry.note || '')}" onchange="updateSubjectField('${sub.id}', 'note', this.value)" placeholder="${I18N[state.lang].notePlaceholder}" class="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-1.5 text-xs text-slate-100" />
          </div>
        `;
        container.appendChild(card);
      });

      renderJournalPast();
    }

    function toggleSubjectDone(subId, isDone) {
      const dayLog = ensureDayLog(state.selectedDate);
      if (!dayLog.subjects[subId]) dayLog.subjects[subId] = { done: false, mins: 0, ch: '', note: '' };
      dayLog.subjects[subId].done = isDone;
      if (isDone && (!dayLog.subjects[subId].mins || dayLog.subjects[subId].mins === 0)) dayLog.subjects[subId].mins = 60;
      saveState();
      renderAll();
    }

    function adjustSubjectMinutes(subId, delta) {
      const dayLog = ensureDayLog(state.selectedDate);
      if (!dayLog.subjects[subId]) dayLog.subjects[subId] = { done: false, mins: 0, ch: '', note: '' };
      const nextMins = Math.max(0, (Number(dayLog.subjects[subId].mins) || 0) + delta);
      dayLog.subjects[subId].mins = nextMins;
      if (nextMins > 0) dayLog.subjects[subId].done = true;
      saveState();
      renderAll();
    }

    function setSubjectMinutes(subId, val) {
      const dayLog = ensureDayLog(state.selectedDate);
      if (!dayLog.subjects[subId]) dayLog.subjects[subId] = { done: false, mins: 0, ch: '', note: '' };
      const parsed = Math.max(0, Math.min(1440, parseInt(val, 10) || 0));
      dayLog.subjects[subId].mins = parsed;
      if (parsed > 0) dayLog.subjects[subId].done = true;
      saveState();
      renderAll();
    }

    function updateSubjectField(subId, field, value) {
      const dayLog = ensureDayLog(state.selectedDate);
      if (!dayLog.subjects[subId]) dayLog.subjects[subId] = { done: false, mins: 0, ch: '', note: '' };
      dayLog.subjects[subId][field] = value;
      saveState();
    }

    // =========================================================
    // 6b. DAILY JOURNAL
    // =========================================================
    const JOURNAL_FIELDS = ['learned', 'unfinished', 'tomorrow'];
    let journalFormDate = null;

    function getJournal(dateStr) {
      const log = state.logs && state.logs[dateStr];
      return log && log.journal && typeof log.journal === 'object' ? log.journal : null;
    }

    function journalHasContent(j) {
      if (!j) return false;
      return JOURNAL_FIELDS.some(k => String(j[k] || '').trim() !== '') || typeof j.productivity === 'number';
    }

    function clampRating(v) {
      const n = Math.round(Number(v));
      return Math.min(5, Math.max(1, Number.isFinite(n) ? n : 3));
    }

    function updateProductivityLabel() {
      const slider = document.getElementById('journal-productivity');
      if (!slider) return;
      setTextIfExists('journal-prod-label', `${I18N[state.lang].journalProductivity}: ${toLocalizedNum(slider.value)}/${toLocalizedNum(5)}`);
    }

    function renderJournal() {
      const todayStr = getLocalTodayStr();
      journalFormDate = todayStr;
      setTextIfExists('journal-today-date', formatReadableDate(todayStr));

      const j = getJournal(todayStr) || {};
      JOURNAL_FIELDS.forEach(k => {
        const el = document.getElementById('journal-' + k);
        if (!el) return;
        const v = typeof j[k] === 'string' ? j[k] : '';
        if (el.value !== v) el.value = v;
      });

      const slider = document.getElementById('journal-productivity');
      if (slider) {
        const hasRating = typeof j.productivity === 'number';
        slider.value = hasRating ? clampRating(j.productivity) : 3;
        slider.dataset.touched = hasRating ? '1' : '0';
        updateProductivityLabel();
      }
    }

    function onJournalSlider() {
      updateProductivityLabel();
      saveTodayJournal(true);
    }

    function saveTodayJournal(fromSlider) {
      const dateStr = journalFormDate || getLocalTodayStr();
      const slider = document.getElementById('journal-productivity');
      if (!slider) return;
      if (fromSlider) slider.dataset.touched = '1';

      const data = {};
      JOURNAL_FIELDS.forEach(k => {
        const el = document.getElementById('journal-' + k);
        data[k] = el ? el.value : '';
      });
      const hasText = JOURNAL_FIELDS.some(k => data[k].trim() !== '');
      const touched = slider.dataset.touched === '1';

      const dayLog = ensureDayLog(dateStr);
      if (!hasText && !touched) delete dayLog.journal;
      else dayLog.journal = { ...data, productivity: clampRating(slider.value) };
      saveState();
    }

    function renderJournalPast() {
      const body = document.getElementById('journal-past-body');
      const picker = document.getElementById('journal-date-picker');
      if (!body || !picker) return;

      const t = I18N[state.lang];
      const todayStr = getLocalTodayStr();
      const sel = state.selectedDate;

      picker.max = addDaysToDateStr(todayStr, -1);
      picker.value = sel < todayStr ? sel : '';

      const emptyState = (title, desc) => `
        <div class="flex-1 flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-slate-700/80 px-6 py-8">
          <div class="text-sm font-semibold text-slate-200">${escapeHtml(title)}</div>
          <div class="text-sm text-slate-400 mt-1.5 leading-relaxed">${escapeHtml(desc)}</div>
        </div>`;

      if (sel >= todayStr) {
        body.innerHTML = emptyState(t.journalPickTitle, t.journalPickDesc);
        return;
      }

      const j = getJournal(sel);
      const legacy = String((state.logs[sel] && state.logs[sel].reflection) || '').trim();
      if (!journalHasContent(j) && !legacy) {
        body.innerHTML = emptyState(t.journalEmptyTitle, t.journalEmptyDesc);
        return;
      }

      const block = (label, text) => `
        <div>
          <div class="text-xs font-semibold text-slate-400 mb-1.5">${escapeHtml(label)}</div>
          <div class="rounded-2xl bg-slate-900 border border-slate-700/80 px-4 py-3 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap break-words">${escapeHtml(text)}</div>
        </div>`;

      let html = `<div class="text-sm font-semibold text-slate-100 mb-3">${escapeHtml(formatReadableDate(sel))}</div><div class="space-y-3.5">`;
      if (j) {
        if (String(j.learned || '').trim()) html += block(t.journalLearned, j.learned);
        if (String(j.unfinished || '').trim()) html += block(t.journalUnfinished, j.unfinished);
        if (String(j.tomorrow || '').trim()) html += block(t.journalTomorrow, j.tomorrow);
      }
      if (legacy) html += block(t.journalLegacy, legacy);
      if (j && typeof j.productivity === 'number') {
        html += `<div class="text-sm font-semibold text-slate-200 pt-1">${escapeHtml(t.journalPastProductivity)}: ${toLocalizedNum(clampRating(j.productivity))}/${toLocalizedNum(5)}</div>`;
      }
      html += '</div>';
      body.innerHTML = html;
    }

    function selectJournalDate(val) {
      if (!val) return;
      if (val >= getLocalTodayStr()) {
        showToast(I18N[state.lang].futureToast, 'warning');
        renderJournalPast();
        return;
      }
      state.selectedDate = val;
      saveState();
      renderLifeGrid();
      renderDailyTracker();
    }

    function navigateSelectedDate(offset) {
      const target = addDaysToDateStr(state.selectedDate, offset);
      if (target > getLocalTodayStr()) {
        showToast(I18N[state.lang].futureToast, 'warning');
        return;
      }
      state.selectedDate = target;
      saveState();
      renderLifeGrid();
      renderDailyTracker();
    }

    function selectToday() {
      state.selectedDate = getLocalTodayStr();
      saveState();
      renderLifeGrid();
      renderDailyTracker();
    }

    function toggleQuickGoalEditor(forceState) {
      const editor = document.getElementById('quick-goal-editor');
      if (!editor) return;
      const shouldShow = typeof forceState === 'boolean' ? forceState : editor.classList.contains('hidden');
      editor.classList.toggle('hidden', !shouldShow);
      editor.classList.toggle('flex', shouldShow);
      if (shouldShow) {
        const inp = document.getElementById('quick-goal-input');
        if (inp) { inp.value = state.config.dailyGoalHours || 5; inp.focus(); }
      }
    }

    function adjustDailyGoalHours(delta) {
      setDailyGoalHours((Number(state.config.dailyGoalHours) || 5) + delta);
    }

    function setDailyGoalHours(val) {
      const parsed = Math.min(16, Math.max(1, Math.round((parseFloat(val) || 5) * 2) / 2));
      state.config.dailyGoalHours = parsed;
      saveState();
      renderDailyTracker();
      renderWeeklyChart();
      showToast(state.lang === 'bn' ? `দৈনিক লক্ষ্য ${toLocalizedNum(parsed)} ঘণ্টায় সেট করা হয়েছে!` : `Daily study goal updated to ${parsed} hrs!`, 'success');
    }

    // =========================================================
    // 7. LIVE COUNTDOWN & FOCUS STUDY STOPWATCH
    // =========================================================
    let countdownInterval = null;
    let lastCheckedDateStr = getLocalTodayStr();

    function startLiveCountdown() {
      if (countdownInterval) clearInterval(countdownInterval);
      updateCountdownTick();
      countdownInterval = setInterval(updateCountdownTick, 1000);
    }

    function updateCountdownTick() {
      const currentTodayStr = getLocalTodayStr();
      if (currentTodayStr !== lastCheckedDateStr) {
        lastCheckedDateStr = currentTodayStr;
        state.selectedDate = currentTodayStr;
        renderAll();
      }
      const diffMs = Math.max(0, parseLocalDate(state.config.examDate) - new Date());
      setTextIfExists('cd-days', toLocalizedNum(String(Math.floor(diffMs / 86400000)).padStart(3, '0')));
      setTextIfExists('cd-hours', toLocalizedNum(String(Math.floor((diffMs / 3600000) % 24)).padStart(2, '0')));
      setTextIfExists('cd-mins', toLocalizedNum(String(Math.floor((diffMs / 60000) % 60)).padStart(2, '0')));
      setTextIfExists('cd-secs', toLocalizedNum(String(Math.floor((diffMs / 1000) % 60)).padStart(2, '0')));
    }

    let swSeconds = 0;
    let swInterval = null;
    let swRunning = false;

    function renderTimerSubjects() {
      const select = document.getElementById('timer-subject-select');
      if (!select) return;
      const prev = select.value;
      select.innerHTML = '';
      state.config.subjects.forEach(sub => {
        const opt = document.createElement('option');
        opt.value = sub.id;
        opt.textContent = sub.name;
        opt.className = 'bg-slate-900 text-white';
        select.appendChild(opt);
      });
      if (prev && state.config.subjects.some(s => s.id === prev)) select.value = prev;
    }

    function toggleStopwatch() {
      if (swRunning) {
        clearInterval(swInterval);
        swRunning = false;
        setTextIfExists('timer-start-label', state.lang === 'bn' ? 'চালু করুন' : 'Resume');
        setTextIfExists('timer-status-pill', state.lang === 'bn' ? 'বিরতি' : 'Paused');
      } else {
        swRunning = true;
        setTextIfExists('timer-start-label', state.lang === 'bn' ? 'বিরতি' : 'Pause');
        setTextIfExists('timer-status-pill', state.lang === 'bn' ? 'চলছে...' : 'Running');
        swInterval = setInterval(() => { swSeconds++; updateStopwatchDisplay(); }, 1000);
      }
    }

    function updateStopwatchDisplay() {
      const h = String(Math.floor(swSeconds / 3600)).padStart(2, '0');
      const m = String(Math.floor((swSeconds % 3600) / 60)).padStart(2, '0');
      const s = String(swSeconds % 60).padStart(2, '0');
      setTextIfExists('stopwatch-display', `${h}:${m}:${s}`);
    }

    function saveStopwatchToSubject() {
      if (swSeconds < 10) {
        showToast(state.lang === 'bn' ? 'অন্তত ১০ সেকেন্ড টাইমার চালান!' : 'Run timer for at least 10 seconds!', 'warning');
        return;
      }
      const minsLogged = Math.max(1, Math.round(swSeconds / 60));
      const subId = document.getElementById('timer-subject-select').value;
      adjustSubjectMinutes(subId, minsLogged);
      resetStopwatch();
      showToast(state.lang === 'bn' ? `${toLocalizedNum(minsLogged)} মিনিট পড়াশোনার রেকর্ডে যুক্ত হয়েছে!` : `Added ${minsLogged} mins to study log!`, 'success');
    }

    function resetStopwatch() {
      clearInterval(swInterval);
      swRunning = false;
      swSeconds = 0;
      updateStopwatchDisplay();
      setTextIfExists('timer-start-label', state.lang === 'bn' ? 'শুরু করুন' : 'Start');
      setTextIfExists('timer-status-pill', state.lang === 'bn' ? 'প্রস্তুত' : 'Ready');
    }

    // =========================================================
    // 8. WEEKLY CONSISTENCY CHART & SYLLABUS OVERVIEW
    // =========================================================
    function renderWeeklyChart() {
      const container = document.getElementById('weekly-bars-container');
      if (!container) return;
      container.innerHTML = '';
      const todayStr = getLocalTodayStr();

      let totalMins7Days = 0;
      const daysData = [];
      for (let i = 6; i >= 0; i--) {
        const dStr = addDaysToDateStr(todayStr, -i);
        const mins = getDayTotalMinutes(dStr);
        totalMins7Days += mins;
        daysData.push({ dStr, mins, hrs: (mins / 60).toFixed(1), isToday: i === 0 });
      }
      const goalTargetMins = Math.max(60, (Number(state.config.dailyGoalHours) || 5) * 60);
      const maxMins = Math.max(goalTargetMins, ...daysData.map(d => d.mins));
      const avgHrs = (totalMins7Days / 7 / 60).toFixed(1);
      setTextIfExists('weekly-avg-label', state.lang === 'bn' ? `গড়: ${toLocalizedNum(avgHrs)} ঘণ্টা/দিন` : `Avg: ${avgHrs} hrs/day`);

      daysData.forEach(d => {
        const heightPct = Math.max(6, Math.round((d.mins / maxMins) * 100));
        const col = document.createElement('div');
        col.className = 'flex flex-col items-center h-full justify-end gap-1.5 group cursor-pointer';
        col.onclick = () => { state.selectedDate = d.dStr; saveState(); renderLifeGrid(); renderDailyTracker(); };
        col.innerHTML = `
          <span class="text-[10px] font-mono text-slate-400">${toLocalizedNum(d.hrs)}h</span>
          <div class="w-full max-w-[26px] bg-slate-800 rounded-lg h-24 flex items-end overflow-hidden p-0.5">
            <div class="w-full rounded-md ${d.isToday ? 'bg-gradient-to-t from-amber-500 to-amber-300' : d.mins > 0 ? 'bg-gradient-to-t from-emerald-600 to-emerald-400' : 'bg-slate-700'}" style="height:${heightPct}%"></div>
          </div>
          <span class="text-[10px] ${d.isToday ? 'text-amber-400 font-bold' : 'text-slate-400'}">${formatShortDate(d.dStr)}</span>
        `;
        container.appendChild(col);
      });
    }

    function renderSyllabusOverview() {
      const listEl = document.getElementById('syllabus-progress-list');
      if (!listEl) return;
      listEl.innerHTML = '';

      const subTotals = {};
      state.config.subjects.forEach(s => subTotals[s.id] = 0);
      Object.values(state.logs).forEach(dayLog => {
        if (dayLog && dayLog.subjects) {
          Object.entries(dayLog.subjects).forEach(([subId, entry]) => {
            if (subTotals[subId] !== undefined) subTotals[subId] += (Number(entry.mins) || 0);
          });
        }
      });

      state.config.subjects.forEach(sub => {
        const total = Math.max(1, Number(sub.totalChapters) || 1);
        const done = Math.min(total, Math.max(0, Number(sub.completedChapters) || 0));
        const pct = Math.round((done / total) * 100);
        const investedHrs = ((subTotals[sub.id] || 0) / 60).toFixed(1);

        const item = document.createElement('div');
        item.className = 'space-y-1';
        item.innerHTML = `
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-slate-200 truncate pr-2">${escapeHtml(sub.name)}</span>
            <div class="flex items-center gap-2 shrink-0 text-[11px] text-slate-400">
              <span>${toLocalizedNum(investedHrs)}h</span>
              <span class="font-bold text-indigo-400">${toLocalizedNum(done)}/${toLocalizedNum(total)} (${toLocalizedNum(pct)}%)</span>
            </div>
          </div>
          <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style="width:${pct}%"></div>
          </div>
        `;
        listEl.appendChild(item);
      });
    }

    // =========================================================
    // 9. SETTINGS MODAL & CONFIGURATION
    // =========================================================
    let draftSubjects = [];

    function openSettingsModal() {
      document.getElementById('cfg-level').value = state.config.level || '';
      document.getElementById('cfg-academic-goal').value = state.config.academicGoal || '';
      document.getElementById('cfg-dream-goal').value = state.config.dreamGoal || '';
      document.getElementById('cfg-daily-goal').value = state.config.dailyGoalHours || 5;
      document.getElementById('cfg-start-date').value = state.config.startDate;
      document.getElementById('cfg-exam-date').value = state.config.examDate;
      document.getElementById('cfg-remaining-days').value = Math.max(1, diffDays(getLocalTodayStr(), state.config.examDate));

      draftSubjects = JSON.parse(JSON.stringify(state.config.subjects || []));
      renderSettingsSubjects();

      const modal = document.getElementById('settings-modal');
      if (modal) { modal.classList.remove('hidden'); modal.classList.add('flex'); }
      if (window.lucide) lucide.createIcons();
    }

    function closeSettingsModal() {
      const modal = document.getElementById('settings-modal');
      if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
    }

    const GUIDE_DISMISS_KEY = 'hsc_guide_dismissed';

    function openGuideModal() {
      const modal = document.getElementById('guide-modal');
      if (!modal) return;
      const cb = document.getElementById('guide-dont-show');
      if (cb) cb.checked = false;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }

    function closeGuideModal(permanent) {
      const modal = document.getElementById('guide-modal');
      if (!modal) return;
      const cb = document.getElementById('guide-dont-show');
      if (permanent === true || (cb && cb.checked)) {
        try { localStorage.setItem(GUIDE_DISMISS_KEY, '1'); } catch (e) {}
      }
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function maybeShowGuideOnFirstVisit() {
      try { if (localStorage.getItem(GUIDE_DISMISS_KEY) === '1') return; } catch (e) { return; }
      setTimeout(() => openGuideModal(), 600);
    }

    function syncRemainingFromExamDate() {
      const examVal = document.getElementById('cfg-exam-date').value;
      if (!examVal) return;
      document.getElementById('cfg-remaining-days').value = Math.max(1, diffDays(getLocalTodayStr(), examVal));
    }

    function applyRemainingDaysInput() {
      const rem = parseInt(document.getElementById('cfg-remaining-days').value, 10);
      if (!rem || rem < 1) return;
      document.getElementById('cfg-exam-date').value = addDaysToDateStr(getLocalTodayStr(), rem);
    }

    function syncExamDateFromRemaining() { syncRemainingFromExamDate(); }

    function renderSettingsSubjects() {
      const container = document.getElementById('settings-subjects-list');
      container.innerHTML = '';
      draftSubjects.forEach((sub, idx) => {
        const row = document.createElement('div');
        row.className = 'grid grid-cols-12 gap-2 items-center bg-slate-900 p-2 rounded-xl border border-slate-800';
        row.innerHTML = `
          <input type="text" value="${escapeHtml(sub.name)}" onchange="draftSubjects[${idx}].name = this.value" required class="col-span-6 rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-xs text-white" />
          <input type="number" min="0" max="100" value="${sub.completedChapters}" onchange="draftSubjects[${idx}].completedChapters = parseInt(this.value,10)||0" class="col-span-2 rounded-lg bg-slate-950 border border-slate-700 px-2 py-1.5 text-xs text-center text-white" />
          <input type="number" min="1" max="100" value="${sub.totalChapters}" onchange="draftSubjects[${idx}].totalChapters = Math.max(1, parseInt(this.value,10)||1)" class="col-span-2 rounded-lg bg-slate-950 border border-slate-700 px-2 py-1.5 text-xs text-center text-white" />
          <div class="col-span-2 flex justify-end"><button type="button" onclick="removeDraftSubject(${idx})" class="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"><i data-lucide="trash-2" class="w-4 h-4"></i></button></div>
        `;
        container.appendChild(row);
      });
      if (window.lucide) lucide.createIcons();
    }

    function addNewSubjectRow() {
      draftSubjects.push({ id: 'sub_' + Date.now(), name: state.lang === 'bn' ? 'নতুন বিষয়' : 'New Subject', color: 'emerald', completedChapters: 0, totalChapters: 12 });
      renderSettingsSubjects();
    }

    function removeDraftSubject(idx) {
      if (draftSubjects.length <= 1) {
        showToast(state.lang === 'bn' ? 'অন্তত ১টি বিষয় থাকতে হবে!' : 'At least 1 subject required!', 'warning');
        return;
      }
      draftSubjects.splice(idx, 1);
      renderSettingsSubjects();
    }

    function saveSettings(e) {
      e.preventDefault();
      const startDate = document.getElementById('cfg-start-date').value;
      const examDate = document.getElementById('cfg-exam-date').value;
      if (examDate <= startDate) {
        showToast(state.lang === 'bn' ? 'পরীক্ষার তারিখ শুরুর তারিখের পরে হতে হবে!' : 'Exam date must be after start date!', 'warning');
        return;
      }
      state.config.level = document.getElementById('cfg-level').value.trim();
      state.config.academicGoal = document.getElementById('cfg-academic-goal').value.trim();
      state.config.dreamGoal = document.getElementById('cfg-dream-goal').value.trim();
      const parsedGoal = parseFloat(document.getElementById('cfg-daily-goal').value);
      state.config.dailyGoalHours = Math.min(16, Math.max(1, isNaN(parsedGoal) ? 5 : parsedGoal));
      state.config.startDate = startDate;
      state.config.examDate = examDate;
      state.config.subjects = draftSubjects.filter(s => s.name.trim() !== '');
      saveState();
      closeSettingsModal();
      renderAll();
      showToast(I18N[state.lang].savedToast, 'success');
    }

    function exportBackupData() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hsc-life-tracker-backup-${getLocalTodayStr()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(state.lang === 'bn' ? 'ব্যাকআপ ফাইল ডাউনলোড হয়েছে!' : 'Backup file downloaded!', 'success');
    }

    function importBackupData(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (e) {
        try {
          const imported = JSON.parse(e.target.result);
          if (!imported || !imported.config || !imported.logs) throw new Error('Invalid');
          if (!imported.config.dailyGoalHours) imported.config.dailyGoalHours = 5;
          imported.selectedDate = getLocalTodayStr();
          state = imported;
          saveState();
          closeSettingsModal();
          applyTheme();
          applyLanguage();
          renderAll();
          showToast(state.lang === 'bn' ? 'ব্যাকআপ সফলভাবে রিস্টোর হয়েছে!' : 'Backup restored!', 'success');
        } catch (err) {
          showToast(state.lang === 'bn' ? 'সঠিক ব্যাকআপ JSON ফাইল নির্বাচন করুন।' : 'Invalid JSON backup file.', 'warning');
        } finally {
          event.target.value = '';
        }
      };
      reader.readAsText(file);
    }

    function resetToDefaultDemoData() {
      localStorage.removeItem(STORAGE_KEY);
      state = createDefaultState();
      saveState();
      closeSettingsModal();
      applyTheme();
      applyLanguage();
      renderAll();
      showToast(I18N[state.lang].savedToast, 'success');
    }

    // =========================================================
    // 10. THEME, LANGUAGE, SIDEBAR & TOAST UTILITIES
    // =========================================================
    function toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    }

    function applyTheme() {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
    }

    function toggleLanguage() {
      state.lang = state.lang === 'bn' ? 'en' : 'bn';
      saveState();
      applyLanguage();
      renderAll();
    }

    function applyLanguage() {
      document.documentElement.lang = state.lang;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
      });
    }

    function toggleSidebar(force) {
      const sb = document.getElementById('app-sidebar');
      if (!sb) return;
      const shouldOpen = typeof force === 'boolean' ? force : sb.classList.contains('-translate-x-full');
      sb.classList.toggle('-translate-x-full', !shouldOpen);
    }

    function goToSection(page, sectionId) {
      switchPage(page);
      toggleSidebar(false);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      const colors = type === 'success'
        ? 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200'
        : type === 'warning'
          ? 'bg-amber-950/95 border-amber-500/50 text-amber-200'
          : 'bg-slate-900/95 border-slate-700 text-slate-100';
      toast.className = `pointer-events-auto border ${colors} px-4 py-3 rounded-2xl shadow-2xl text-xs sm:text-sm font-medium backdrop-blur-md`;
      toast.textContent = message;
      container.appendChild(toast);
      setTimeout(() => toast.remove(), 3200);
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"');
    }

    // =========================================================
    // 11. OVERVIEW PAGE (BENTO HERO + QUOTES + SYLLABUS + WEEKLY + REVISION)
    // =========================================================
    const OV = {
      bn: {
        navOverview: 'ওভারভিউ', navTracker: 'আমার ট্র্যাকার',
        quoteLabel: 'আজকের অনুপ্রেরণা', quoteNext: 'আরেকটি উক্তি',
        sumSyllabus: 'সিলেবাস সম্পন্ন', sumTotalHours: 'মোট পড়ার সময়', sumStreak: 'বর্তমান স্ট্রিক',
        sumWeek: 'এই সপ্তাহের পড়া', sumPending: 'বাকি রিভিশন', sumChapters: 'সম্পন্ন অধ্যায়',
        unitDays: 'দিন', unitHours: 'ঘণ্টা', sumPendingSub: 'আজ ও বিলম্বিত: {n}',
        sylTitle: 'HSC সিলেবাস সম্পন্নের হার', sylSub: 'আপনার বিষয়ভিত্তিক অধ্যায়ের তথ্য থেকে গণনা করা',
        sylTotal: 'মোট অধ্যায়', sylDone: 'সম্পন্ন', sylLeft: 'বাকি', sylComplete: 'সম্পন্ন',
        sylNoSubjects: 'কোনো বিষয় যোগ করা নেই।', sylNoChapters: 'অধ্যায় যোগ করা হয়নি',
        wkTitle: 'এই সপ্তাহে আমার পারফরম্যান্স', wkSub: 'গত ৭ দিন (আজসহ)',
        wkEmptyTitle: 'এই সপ্তাহের কোনো পড়ার রেকর্ড নেই', wkEmptyDesc: 'ট্র্যাকার পেজে পড়ার সময় যোগ করুন।',
        wkTime: 'পড়ার সময়', wkSubjects: 'সম্পন্ন বিষয়', wkRate: 'সম্পন্নের হার', wkSessions: 'পড়ার সেশন',
        wkVsPrev: 'আগের দিনের সঙ্গে তুলনা', wkTimeDiff: 'পড়ার সময়ের পার্থক্য', wkSubjDiff: 'সম্পন্ন বিষয়ের পার্থক্য',
        wkTrend: 'প্রবণতা', trendUp: 'উন্নতি', trendDown: 'অবনতি', trendFlat: 'পরিবর্তন নেই',
        wkNoPrev: 'আগের দিনের রেকর্ড নেই।', wkTotal: 'সাপ্তাহিক মোট', wkAvg: 'দৈনিক গড়', wkBest: 'সেরা দিন',
        wkWeekRate: 'বিষয় সম্পন্নের হার', wkGoal: 'দৈনিক লক্ষ্য', wkSessionNote: 'সেশন = যে বিষয়ে সময় যোগ হয়েছে',
        subjUnit: 'টি বিষয়', wkToday: 'আজ',
        rvTitle: 'Revision Reminder — আজকের রিভিশন', rvSub: '১, ৩ ও ৭ দিন পর রিভিশন',
        rvTabDue: 'আজ ও বিলম্বিত', rvTabUp: 'আসন্ন', rvTabDone: 'সম্পন্ন',
        rvRemain: 'বাকি', rvOverdue: 'বিলম্বিত', rvStudied: 'পড়া হয়েছে', rvDue: 'ডিউ',
        rvMark: 'সম্পন্ন করুন', rvUndo: 'ফিরিয়ে নিন', rvOpen: 'মূল দিন দেখুন', rvRevision: 'রিভিশন',
        rvStToday: 'আজ ডিউ', rvStOver: '{n} দিন বিলম্বিত', rvStUp: '{n} দিন পরে', rvStDone: 'সম্পন্ন · {d}',
        rvEmptyDueT: 'আজ কোনো রিভিশন বাকি নেই', rvEmptyDueD: 'নতুন অধ্যায় পড়ে ট্র্যাকারে নাম লিখুন।',
        rvEmptyUpT: 'কোনো আসন্ন রিভিশন নেই', rvEmptyUpD: 'নতুন অধ্যায় পড়লে এখানে দেখা যাবে।',
        rvEmptyDoneT: 'এখনো কোনো রিভিশন সম্পন্ন হয়নি', rvEmptyDoneD: 'সম্পন্ন রিভিশন এখানে থাকবে।',
        rvHow: 'ট্র্যাকারে অধ্যায়ের নাম লিখলে রিভিশন তৈরি হয়।', rvMore: 'আরও {n}টি আছে',
        rvOrd: ['১ম', '২য়', '৩য়'], unknownSubject: 'অজানা বিষয়',
        weekdaysShort: ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি'],
        weekdaysLong: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার']
      },
      en: {
        navOverview: 'Overview', navTracker: 'My Tracker',
        quoteLabel: "TODAY'S INSPIRATION", quoteNext: 'Another quote',
        sumSyllabus: 'Syllabus done', sumTotalHours: 'Total study time', sumStreak: 'Current streak',
        sumWeek: 'This week', sumPending: 'Pending revisions', sumChapters: 'Chapters done',
        unitDays: 'days', unitHours: 'hrs', sumPendingSub: 'Due today & overdue: {n}',
        sylTitle: 'HSC Syllabus Completion', sylSub: 'Calculated from your subject chapter data',
        sylTotal: 'Total chapters', sylDone: 'Completed', sylLeft: 'Remaining', sylComplete: 'complete',
        sylNoSubjects: 'No subjects added.', sylNoChapters: 'No chapters added',
        wkTitle: 'My Performance This Week', wkSub: 'Last 7 days (including today)',
        wkEmptyTitle: 'No study records this week', wkEmptyDesc: 'Add study time in the tracker.',
        wkTime: 'Study time', wkSubjects: 'Subjects done', wkRate: 'Completion rate', wkSessions: 'Study sessions',
        wkVsPrev: 'Compared with previous day', wkTimeDiff: 'Study time difference', wkSubjDiff: 'Completed subjects difference',
        wkTrend: 'Trend', trendUp: 'Improved', trendDown: 'Declined', trendFlat: 'No change',
        wkNoPrev: 'No previous day record.', wkTotal: 'Weekly total', wkAvg: 'Daily average', wkBest: 'Best day',
        wkWeekRate: 'Subject completion rate', wkGoal: 'Daily goal', wkSessionNote: 'Session = subject with time logged',
        subjUnit: ' subjects', wkToday: 'Today',
        rvTitle: "Revision Reminder — Today's Revision", rvSub: '1, 3 and 7 days after study',
        rvTabDue: 'Today & overdue', rvTabUp: 'Upcoming', rvTabDone: 'Completed',
        rvRemain: 'Remaining', rvOverdue: 'Overdue', rvStudied: 'Studied', rvDue: 'Due',
        rvMark: 'Mark done', rvUndo: 'Undo', rvOpen: 'View original day', rvRevision: 'revision',
        rvStToday: 'Due today', rvStOver: '{n} day(s) overdue', rvStUp: 'In {n} day(s)', rvStDone: 'Done · {d}',
        rvEmptyDueT: 'No revisions due today', rvEmptyDueD: 'Write a chapter name in the tracker.',
        rvEmptyUpT: 'No upcoming revisions', rvEmptyUpD: 'Next revisions appear here.',
        rvEmptyDoneT: 'No revisions completed yet', rvEmptyDoneD: 'Completed revisions stay here.',
        rvHow: 'Write a chapter name in the tracker to generate revisions.', rvMore: '{n} more not shown',
        rvOrd: ['1st', '2nd', '3rd'], unknownSubject: 'Unknown subject',
        weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        weekdaysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      }
    };

    const OV_QUOTES = [
      'প্রতিদিনের ছোট ছোট প্রচেষ্টাই একদিন অসাধারণ সাফল্যে পরিণত হয়।',
      'ধারাবাহিকতা প্রতিভার চেয়ে অনেক বেশি দূর নিয়ে যায়।',
      'রিভিশন মানে নতুন করে শেখা নয়, শেখাকে স্থায়ী করা।',
      'আজকের পড়াটুকু আজই শেষ করো; কালকের তুমি তোমাকে ধন্যবাদ দেবে।'
    ];

    const OV_REV_OFFSETS = [1, 3, 7];
    let currentPage = 'overview';
    let ovSelectedDay = null;
    let ovRevTab = 'due';
    let ovQuoteOffset = 0;
    let ovAnimate = true;

    function ovT() { return OV[state.lang] || OV.bn; }
    function ovFill(str, vars) { return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : '')); }
    function ovNum(n) { return toLocalizedNum(n); }
    function ovPct1(p) { return ovNum(Math.round(p * 10) / 10); }
    function ovFmtMins(mins, signed) {
      const sign = mins < 0 ? '-' : (signed && mins > 0 ? '+' : '');
      const a = Math.abs(Math.round(mins));
      const h = Math.floor(a / 60), m = a % 60;
      if (state.lang === 'en') return `${sign}${h}h ${m}m`;
      const parts = [];
      if (h) parts.push(`${ovNum(h)} ঘণ্টা`);
      if (m) parts.push(`${ovNum(m)} মিনিট`);
      if (!parts.length) parts.push('০ ঘণ্টা');
      return sign + parts.join(' ');
    }
    function ovHrs(mins) { return ovNum((mins / 60).toFixed(1)); }
    function ensureRevisionState() {
      if (!state.revisions || typeof state.revisions !== 'object') state.revisions = {};
      if (!state.revisions.done || typeof state.revisions.done !== 'object') state.revisions.done = {};
      return state.revisions;
    }

    function renderPageNav() {
      const t = ovT();
      const active = 'bg-slate-800 text-emerald-300 shadow-sm';
      const idle = 'text-slate-400 hover:text-slate-200';
      [['nav-overview', 'overview', t.navOverview], ['nav-tracker', 'tracker', t.navTracker]].forEach(([id, page, label]) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.textContent = label;
        el.className = `flex-1 sm:flex-none px-5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${currentPage === page ? active : idle}`;
      });
    }

    function switchPage(page) {
      currentPage = page === 'tracker' ? 'tracker' : 'overview';
      document.getElementById('page-overview').classList.toggle('hidden', currentPage !== 'overview');
      document.getElementById('page-tracker').classList.toggle('hidden', currentPage !== 'tracker');
      hideGridTooltip();
      if (currentPage === 'overview') { ovAnimate = true; renderOverview(); }
      else renderPageNav();
      window.scrollTo({ top: 0 });
    }

    function openStudyDay(dateStr) {
      if (!dateStr) return;
      switchPage('tracker');
      state.selectedDate = dateStr;
      saveState();
      renderLifeGrid();
      renderDailyTracker();
    }

    function ovCard(inner, anim) {
      return `<section class="bento-glass rounded-3xl p-5 sm:p-6 ${anim ? 'ov-fade' : ''}">${inner}</section>`;
    }
    function ovEmpty(title, desc) {
      return `<div class="flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-slate-700/80 px-6 py-8"><div class="text-sm font-semibold text-slate-200">${escapeHtml(title)}</div><div class="text-sm text-slate-400 mt-1.5">${escapeHtml(desc)}</div></div>`;
    }
    function ovTitle(title, sub) {
      return `<div class="min-w-0"><h3 class="text-lg font-bold text-white">${escapeHtml(title)}</h3>${sub ? `<p class="text-sm text-slate-400 mt-0.5">${escapeHtml(sub)}</p>` : ''}</div>`;
    }

    function renderOvBentoHero() {
      const el = document.getElementById('ov-bento-hero');
      if (!el) return;
      const todayStr = getLocalTodayStr();
      const remDays = Math.max(0, diffDays(todayStr, state.config.examDate));
      const goalMins = Math.max(30, (Number(state.config.dailyGoalHours) || 5) * 60);
      const todayMins = getDayTotalMinutes(todayStr);
      const pct = Math.min(100, Math.round((todayMins / goalMins) * 100));

      el.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-7 bento-glass rounded-3xl p-6">
            <div class="text-xs font-semibold text-indigo-300 mb-1">HSC · ${escapeHtml(state.config.level || '')}</div>
            <div class="text-2xl sm:text-3xl font-bold text-white">HSC পরীক্ষার আর বাকি <span class="text-emerald-400 font-mono">${toLocalizedNum(remDays)}</span> দিন</div>
            <p class="text-xs sm:text-sm text-slate-400 mt-2">লক্ষ্য: ${escapeHtml(state.config.academicGoal)} | ${escapeHtml(state.config.dreamGoal)}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <button type="button" onclick="switchPage('tracker')" class="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer">ট্র্যাকারে যান</button>
              <button type="button" onclick="goToSection('tracker', 'focus-timer-card')" class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer">Focus Timer</button>
            </div>
          </div>
          <div class="lg:col-span-5 bento-glass rounded-3xl p-6 flex flex-col justify-between">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-400">আজকের পড়াশোনা</span>
              <span class="text-lg font-bold text-emerald-400">${toLocalizedNum(pct)}%</span>
            </div>
            <div class="my-3 text-xl font-bold text-white">${ovFmtMins(todayMins)} <span class="text-xs font-normal text-slate-400">/ ${ovFmtMins(goalMins)}</span></div>
            <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" style="width:${pct}%"></div></div>
          </div>
        </div>`;
    }

    function renderOverview() {
      ensureRevisionState();
      renderPageNav();
      renderOvBentoHero();
      renderOvQuote();
      renderOvSummary();
      renderOvSyllabus();
      renderOvWeekly();
      renderOvRevisions();
      ovAnimate = false;
    }

    function renderOvQuote() {
      const t = ovT();
      const idx = ((diffDays('2026-01-01', getLocalTodayStr()) + ovQuoteOffset) % OV_QUOTES.length + OV_QUOTES.length) % OV_QUOTES.length;
      document.getElementById('ov-quote').innerHTML = `
        <section class="bento-glass rounded-3xl p-6 ${ovAnimate ? 'ov-fade' : ''}">
          <div class="text-xs font-semibold text-emerald-400">${escapeHtml(t.quoteLabel)}</div>
          <blockquote class="mt-2 font-serifBangla text-xl sm:text-2xl text-slate-100">“${escapeHtml(OV_QUOTES[idx])}”</blockquote>
          <div class="mt-4 flex justify-end"><button type="button" onclick="nextOvQuote()" class="text-xs font-semibold text-emerald-400 hover:underline cursor-pointer">${escapeHtml(t.quoteNext)} →</button></div>
        </section>`;
    }

    function nextOvQuote() { ovQuoteOffset++; ovAnimate = true; renderOvQuote(); ovAnimate = false; }

    function ovSyllabusData() {
      const subjects = (state.config.subjects || []).map(s => {
        const total = Math.max(0, Math.floor(Number(s.totalChapters) || 0));
        const done = Math.min(total, Math.max(0, Math.floor(Number(s.completedChapters) || 0)));
        return { id: s.id, name: s.name, total, done, remaining: total - done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
      });
      const total = subjects.reduce((a, s) => a + s.total, 0);
      const done = subjects.reduce((a, s) => a + s.done, 0);
      return { subjects, total, done, remaining: total - done, pct: total > 0 ? (done / total) * 100 : 0 };
    }

    function ovTotalMinutesAllTime() {
      let m = 0;
      Object.values(state.logs || {}).forEach(l => { if (l && l.subjects) Object.values(l.subjects).forEach(s => { m += Number(s.mins) || 0; }); });
      return m;
    }

    function ovWeekDays() {
      const today = getLocalTodayStr();
      return Array.from({ length: 7 }, (_, idx) => ovDayStats(addDaysToDateStr(today, -(6 - idx))));
    }

    function renderOvSummary() {
      const t = ovT();
      const syl = ovSyllabusData();
      const weekMins = ovWeekDays().reduce((a, d) => a + d.mins, 0);
      const rev = ovBuildRevisions();
      const tiles = [
        { label: t.sumSyllabus, value: `${ovPct1(syl.pct)}%`, accent: true },
        { label: t.sumTotalHours, value: `${ovHrs(ovTotalMinutesAllTime())} ${t.unitHours}` },
        { label: t.sumStreak, value: `${ovNum(calculateStudyStreak())} ${t.unitDays}` },
        { label: t.sumWeek, value: `${ovHrs(weekMins)} ${t.unitHours}` },
        { label: t.sumPending, value: ovNum(rev.dueList.length + rev.upList.length) },
        { label: t.sumChapters, value: `${ovNum(syl.done)} / ${ovNum(syl.total)}` }
      ];
      document.getElementById('ov-summary').innerHTML = `
        <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
          ${tiles.map(x => `<div class="bento-glass rounded-2xl p-4"><div class="text-xs text-slate-400">${escapeHtml(x.label)}</div><div class="mt-1.5 text-2xl font-bold ${x.accent ? 'text-emerald-400' : 'text-white'}">${x.value}</div></div>`).join('')}
        </div>`;
    }

    function renderOvSyllabus() {
      const t = ovT();
      const syl = ovSyllabusData();
      const rows = syl.subjects.map(s => `
        <div>
          <div class="flex justify-between text-sm"><span class="font-semibold text-slate-200 truncate">${escapeHtml(s.name)}</span><span class="text-xs text-emerald-400">${ovNum(s.done)}/${ovNum(s.total)} · ${ovNum(s.pct)}%</span></div>
          <div class="mt-1.5 w-full h-2 rounded-full bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-emerald-500" style="width:${s.pct}%"></div></div>
        </div>`).join('');
      document.getElementById('ov-syllabus').innerHTML = ovCard(`${ovTitle(t.sylTitle, t.sylSub)}<div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">${rows || ovEmpty(t.sylTitle, t.sylNoSubjects)}</div>`, ovAnimate);
    }

    function ovDayStats(dateStr) {
      const total = (state.config.subjects || []).length;
      const log = state.logs[dateStr];
      const subs = log && log.subjects ? Object.values(log.subjects) : [];
      const done = getDayCompletedSubjectsCount(dateStr);
      return { date: dateStr, mins: getDayTotalMinutes(dateStr), done, total, pct: total > 0 ? Math.round((done / total) * 100) : 0, sessions: subs.filter(s => (Number(s.mins) || 0) > 0).length, hasRecord: dateStr >= state.config.startDate };
    }

    function selectOvDay(dateStr) { ovSelectedDay = dateStr; renderOvWeekly(); }

    function renderOvWeekly() {
      const t = ovT();
      const today = getLocalTodayStr();
      const days = ovWeekDays();
      if (!ovSelectedDay || !days.some(d => d.date === ovSelectedDay)) ovSelectedDay = today;
      const maxMins = Math.max(60, ...days.map(d => d.mins));
      const bars = days.map(d => {
        const h = d.mins > 0 ? Math.max(8, Math.round((d.mins / maxMins) * 100)) : 4;
        const sel = d.date === ovSelectedDay;
        return `<button type="button" onclick='selectOvDay(${JSON.stringify(d.date)})' class="flex flex-col items-center gap-1.5 cursor-pointer"><span class="text-[10px] text-slate-400">${ovHrs(d.mins)}h</span><div class="w-full h-28 bg-slate-800 rounded-xl flex items-end p-1"><div class="w-full rounded-lg ${sel ? 'bg-emerald-400' : 'bg-indigo-500/70'}" style="height:${h}%"></div></div><span class="text-[10px] ${sel ? 'text-emerald-300 font-bold' : 'text-slate-400'}">${formatShortDate(d.date)}</span></button>`;
      }).join('');
      const cur = days.find(d => d.date === ovSelectedDay) || days[days.length - 1];
      document.getElementById('ov-weekly').innerHTML = ovCard(`${ovTitle(t.wkTitle, t.wkSub)}<div class="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6"><div class="lg:col-span-7 grid grid-cols-7 gap-2 items-end">${bars}</div><div class="lg:col-span-5 rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-2"><div class="font-bold text-white">${escapeHtml(formatReadableDate(cur.date))}</div><div class="text-sm text-emerald-400">${t.wkTime}: ${ovFmtMins(cur.mins)}</div><div class="text-sm text-slate-300">${t.wkSubjects}: ${ovNum(cur.done)}/${ovNum(cur.total)}</div></div></div>`, ovAnimate);
    }

    function ovCollectStudyEvents() {
      const today = getLocalTodayStr();
      const out = [];
      Object.entries(state.logs || {}).forEach(([date, log]) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today || !log || !log.subjects) return;
        Object.entries(log.subjects).forEach(([subId, e]) => {
          const ch = String((e && e.ch) || '').trim();
          if (ch && (e.done || (Number(e.mins) || 0) > 0)) out.push({ studyDate: date, subId, chapter: ch });
        });
      });
      return out;
    }

    function ovSubjectName(subId, fallback) {
      const s = (state.config.subjects || []).find(x => x.id === subId);
      return s ? s.name : (fallback || ovT().unknownSubject);
    }

    function ovBuildRevisions() {
      const done = ensureRevisionState().done;
      const today = getLocalTodayStr();
      const seen = new Set();
      const items = [];
      ovCollectStudyEvents().forEach(ev => {
        OV_REV_OFFSETS.forEach((off, i) => {
          const n = i + 1;
          const key = `${ev.studyDate}|${ev.subId}|${n}`;
          if (seen.has(key)) return;
          seen.add(key);
          const rec = done[key];
          items.push({ key, studyDate: ev.studyDate, subId: ev.subId, n, chapter: rec && rec.chapter ? rec.chapter : ev.chapter, subjectName: ovSubjectName(ev.subId, rec && rec.subjectName), due: addDaysToDateStr(ev.studyDate, off), completedOn: rec ? rec.completedOn : null });
        });
      });
      items.forEach(it => { it.status = it.completedOn ? 'done' : it.due < today ? 'overdue' : it.due === today ? 'today' : 'upcoming'; });
      return {
        dueList: items.filter(i => i.status === 'overdue' || i.status === 'today'),
        upList: items.filter(i => i.status === 'upcoming'),
        doneList: items.filter(i => i.status === 'done'),
        overdueCount: items.filter(i => i.status === 'overdue').length
      };
    }

    function completeRevision(key) {
      const it = [...ovBuildRevisions().dueList, ...ovBuildRevisions().upList].find(x => x.key === key);
      if (!it) return;
      ensureRevisionState().done[key] = { studyDate: it.studyDate, subId: it.subId, subjectName: it.subjectName, chapter: it.chapter, n: it.n, due: it.due, completedOn: getLocalTodayStr() };
      saveState(); renderOvSummary(); renderOvRevisions();
    }

    function undoRevision(key) {
      delete ensureRevisionState().done[key];
      saveState(); renderOvSummary(); renderOvRevisions();
    }

    function setRevTab(tab) { ovRevTab = tab; renderOvRevisions(); }

    function renderOvRevisions() {
      const t = ovT();
      const rev = ovBuildRevisions();
      const tabs = [
        { id: 'due', label: t.rvTabDue, list: rev.dueList, et: t.rvEmptyDueT, ed: t.rvEmptyDueD },
        { id: 'up', label: t.rvTabUp, list: rev.upList, et: t.rvEmptyUpT, ed: t.rvEmptyUpD },
        { id: 'done', label: t.rvTabDone, list: rev.doneList, et: t.rvEmptyDoneT, ed: t.rvEmptyDoneD }
      ];
      const cur = tabs.find(x => x.id === ovRevTab) || tabs[0];
      const tabBtns = tabs.map(x => `<button type="button" onclick="setRevTab('${x.id}')" class="px-3.5 py-1.5 rounded-xl text-sm font-semibold cursor-pointer ${x.id === cur.id ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'text-slate-400'}">${escapeHtml(x.label)} (${ovNum(x.list.length)})</button>`).join('');
      const itemsHtml = cur.list.length ? cur.list.slice(0, 20).map(it => `
        <div class="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div><div class="text-xs text-emerald-400 font-semibold">${escapeHtml(it.subjectName)}</div><div class="font-bold text-white">${escapeHtml(it.chapter)}</div><div class="text-xs text-slate-400">${escapeHtml(formatShortDate(it.due))}</div></div>
          <div class="flex gap-2">
            ${it.status === 'done'
              ? `<button type="button" onclick='undoRevision(${JSON.stringify(it.key)})' class="px-3 py-1.5 rounded-xl text-xs bg-slate-800 text-slate-200 cursor-pointer">${escapeHtml(t.rvUndo)}</button>`
              : `<button type="button" onclick='completeRevision(${JSON.stringify(it.key)})' class="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 cursor-pointer">${escapeHtml(t.rvMark)}</button>`}
            <button type="button" onclick='openStudyDay(${JSON.stringify(it.studyDate)})' class="px-3 py-1.5 rounded-xl text-xs border border-slate-700 text-slate-300 cursor-pointer">${escapeHtml(t.rvOpen)}</button>
          </div>
        </div>`).join('') : ovEmpty(cur.et, cur.ed);
      document.getElementById('ov-revision').innerHTML = ovCard(`${ovTitle(t.rvTitle, t.rvSub)}<div class="flex flex-wrap gap-2 my-4">${tabBtns}</div><div class="space-y-2.5">${itemsHtml}</div>`, ovAnimate);
    }

    // =========================================================
    // 12. DRIVE SYNC via fetch() & AI ASSISTANT
    // =========================================================
    const CLOUD_URL = 'https://script.google.com/macros/s/AKfycbxj_fI_VlS1vJqjEK45zDfq0RhaO_9IYbQzjOFazCgX8AhtBL1Y7Zbca8TimQMHHz5zkQ/exec';
    const ADMIN_SESSION_STORAGE_KEY = 'hsc_admin_session_v1';
    const ADMIN_CONTACT_URL = 'https://web.facebook.com/shahriarhossaintanim324';
    const BKASH_NUMBER = '01988280435';
    const SUBSCRIPTION_FEE_TEXT = '২০ টাকা / মাস';
    const CLOUD = { enabled: false, loaded: false, timer: null, saving: false, dirty: false, token: null, userId: null };

    function getSavedAdminToken() {
      try {
        const parsed = JSON.parse(localStorage.getItem(ADMIN_SESSION_STORAGE_KEY) || 'null');
        if (!parsed || !parsed.token) return null;
        if (parsed.expiresAt && Date.now() > Number(parsed.expiresAt)) {
          localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
          return null;
        }
        return parsed.token;
      } catch (e) { return null; }
    }

    function getSavedUserId() {
      try {
        const parsed = JSON.parse(localStorage.getItem(ADMIN_SESSION_STORAGE_KEY) || 'null');
        return parsed && parsed.token ? (parsed.userId || null) : null;
      } catch (e) { return null; }
    }

    function saveAdminToken(token, expiresAt, userId) {
      try {
        localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify({
          token,
          userId: userId || getSavedUserId() || null,
          expiresAt: expiresAt || (Date.now() + 30 * 24 * 60 * 60 * 1000)
        }));
      } catch (e) {}
    }

    function clearAdminToken() {
      try { localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY); } catch (e) {}
    }

    async function cloudCall(action, data, extraPayload) {
      const payload = Object.assign({ action }, extraPayload || {});
      if (action !== 'signup' && action !== 'login' && action !== 'reset_password') {
        payload.token = CLOUD.token;
        if (data !== undefined) payload.data = data;
      }
      const res = await fetch(CLOUD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const out = await res.json();
      if (!out.ok) {
        const err = new Error(out.error || 'request_failed');
        if (out.access) err.access = out.access;
        throw err;
      }
      return out;
    }

    let pendingAiSuggestion = null;
    let pendingAiDiary = null;
    let previousDiaryBackup = null;

    function updateAiBadge() {
      const badge = document.getElementById('ai-auth-badge');
      if (!badge) return;
      const uid = CLOUD.userId || getSavedUserId();
      badge.textContent = CLOUD.enabled ? `AI প্রস্তুত ✓ · ${uid || 'user'}` : 'লগইন প্রয়োজন';
    }

    async function askTrackerAi(overridePrompt) {
      if (!CLOUD.enabled || !CLOUD.token) {
        showSubscriptionModal(window.__lastAccessNotice || { mode: 'locked' }, CLOUD.userId || getSavedUserId());
        return;
      }
      const input = document.getElementById('ai-prompt-input');
      const box = document.getElementById('ai-output-box');
      const replyEl = document.getElementById('ai-reply-text');
      const prompt = overridePrompt !== undefined ? String(overridePrompt).trim() : (input.value || '').trim();
      if (!prompt) return;

      box.classList.remove('hidden');
      replyEl.textContent = 'উত্তর তৈরি হচ্ছে...';
      try {
        const res = await fetch(CLOUD_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'ask_ai', token: CLOUD.token, prompt })
        });
        const out = await res.json();
        if (!out.ok) throw new Error(out.error || 'ai_failed');
        replyEl.textContent = String(out.reply || '');
        if (!overridePrompt && input) input.value = '';
      } catch (e) {
        replyEl.textContent = 'AI উত্তর আনতে সমস্যা হয়েছে।';
      }
    }

    function applyAiSuggestion() { dismissAiSuggestion(); }
    function dismissAiSuggestion() { pendingAiSuggestion = null; document.getElementById('ai-suggestion-box')?.classList.add('hidden'); }
    function applyAiDiary() { dismissAiDiary(); }
    function undoAiDiary() { dismissAiDiary(); }
    function dismissAiDiary() { pendingAiDiary = null; document.getElementById('ai-diary-box')?.classList.add('hidden'); }

    function setCloudStatus(kind) {
      let el = document.getElementById('cloud-status');
      if (!el) {
        const nav = document.getElementById('page-nav');
        if (!nav) return;
        nav.style.display = 'flex'; nav.style.flexWrap = 'wrap'; nav.style.alignItems = 'center'; nav.style.gap = '12px';
        el = document.createElement('span'); el.id = 'cloud-status'; el.className = 'text-xs text-slate-400';
        const btn = document.createElement('button'); btn.id = 'cloud-btn'; btn.type = 'button'; btn.onclick = cloudToggleLogin;
        btn.className = 'text-xs font-semibold text-emerald-400 hover:underline cursor-pointer';
        nav.append(el, btn);
      }
      const bn = state.lang === 'bn';
      const map = {
        off: bn ? 'শুধু এই ডিভাইসে সংরক্ষিত' : 'Saved on this device only',
        locked: bn ? 'লকড — Drive-এ সংরক্ষিত হচ্ছে না' : 'Locked',
        loading: bn ? 'Drive থেকে লোড হচ্ছে…' : 'Loading…',
        pending: bn ? 'সংরক্ষণের অপেক্ষায়…' : 'Pending…',
        saving: bn ? 'Drive-এ সংরক্ষণ হচ্ছে…' : 'Saving…',
        saved: bn ? 'Drive-এ সংরক্ষিত ✓' : 'Saved ✓',
        error: bn ? 'সংরক্ষণ ব্যর্থ' : 'Save failed'
      };
      el.textContent = map[kind] || '';
      document.getElementById('cloud-btn').textContent = (CLOUD.enabled || getSavedAdminToken()) ? (bn ? 'লগআউট' : 'Log out') : (bn ? 'লগইন / সাইন আপ' : 'Login / Sign up');
      updateAiBadge();
    }

    const __localSaveState = saveState;
    saveState = function () { __localSaveState(); cloudScheduleSave(); };

    function cloudScheduleSave() {
      if (!CLOUD.enabled || !CLOUD.loaded) return;
      CLOUD.dirty = true;
      clearTimeout(CLOUD.timer);
      setCloudStatus('pending');
      CLOUD.timer = setTimeout(cloudPush, 1500);
    }

    async function cloudPush() {
      if (CLOUD.saving) return;
      CLOUD.saving = true; CLOUD.dirty = false; setCloudStatus('saving');
      try {
        await cloudCall('save', JSON.stringify(state));
        setCloudStatus('saved');
      } catch (e) {
        CLOUD.dirty = true; setCloudStatus('error');
      } finally { CLOUD.saving = false; }
    }

    function showSubscriptionModal(access, userId) {
      let modal = document.getElementById('sub-paywall-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'sub-paywall-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4';
        document.body.appendChild(modal);
      }
      modal.innerHTML = `
        <div class="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 text-slate-100 shadow-2xl">
          <div class="flex items-center justify-between mb-3">
            <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300">লোকাল ভার্সন ফ্রি${userId ? ' · ' + escapeHtml(userId) : ''}</span>
            <button type="button" onclick="document.getElementById('sub-paywall-modal').remove()" class="text-slate-400 hover:text-white cursor-pointer">✕</button>
          </div>
          <p class="text-xs text-slate-300 mb-3">বিকাশ: <strong>${escapeHtml(BKASH_NUMBER)}</strong> · ফি: <strong>${escapeHtml(SUBSCRIPTION_FEE_TEXT)}</strong></p>
          <div class="flex gap-2">
            <a href="${ADMIN_CONTACT_URL}" target="_blank" rel="noopener" class="flex-1 text-center py-2.5 rounded-xl bg-blue-600 text-white text-xs font-semibold">Facebook-এ মেসেজ দিন</a>
            <button type="button" onclick="document.getElementById('sub-paywall-modal').remove()" class="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold cursor-pointer">বন্ধ করুন</button>
          </div>
        </div>`;
    }

    async function cloudLogin(silent) {
      const token = getSavedAdminToken();
      if (!token) { setCloudStatus('off'); if (!silent) showSubscriptionModal({ mode: 'info' }, null); return; }
      CLOUD.token = token;
      setCloudStatus('loading');
      try {
        const loadRes = await cloudCall('load');
        CLOUD.userId = loadRes.userId || 'owner';
        const access = loadRes.access || { allowed: true };
        if (access.allowed === false) {
          CLOUD.enabled = false; setCloudStatus('locked');
          if (!silent) showSubscriptionModal(access, CLOUD.userId);
          return;
        }
        CLOUD.enabled = true;
        if (loadRes.data) {
          const parsed = JSON.parse(loadRes.data);
          if (parsed && parsed.config && parsed.logs) {
            parsed.selectedDate = getLocalTodayStr();
            state = parsed; __localSaveState(); renderAll();
          }
        }
        CLOUD.loaded = true;
        setCloudStatus('saved');
      } catch (e) {
        CLOUD.enabled = false; setCloudStatus('off');
      }
    }

    async function cloudToggleLogin() {
      if (CLOUD.enabled || getSavedAdminToken()) {
        CLOUD.enabled = false; CLOUD.loaded = false; CLOUD.token = null;
        clearAdminToken(); setCloudStatus('off');
      } else {
        showSubscriptionModal({ mode: 'info' }, null);
      }
    }

    window.addEventListener('DOMContentLoaded', () => {
      initApp();
      setCloudStatus('off');
      if (getSavedAdminToken()) cloudLogin(true);
    });
