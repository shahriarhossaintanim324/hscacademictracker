function toggleSidebar(force) {
  const sb = document.getElementById('app-sidebar');
  if (!sb) return;
  const isClosed = sb.classList.contains('-translate-x-full');
  const shouldOpen = typeof force === 'boolean' ? force : isClosed;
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
      <div class="lg:col-span-7 bento-glass rounded-3xl p-6 relative overflow-hidden">
        <div class="text-xs font-semibold text-indigo-300 mb-1">HSC 2028 · ${escapeHtml(state.config.level || '')}</div>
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
        <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" style="width:${pct}%"></div>
        </div>
      </div>
    </div>`;
}