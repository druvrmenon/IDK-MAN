// Goals Page
const GoalsPage = {
    render(data) {
        const dailyGoal = data.goals.dailyHours;
        const weeklyGoal = data.goals.weeklyHours;
        const studiedToday = Utils.getStudyHoursToday(data);
        const studiedThisWeek = Utils.getStudyHoursThisWeek(data);
        const dailyPercent = Math.min(100, Math.round(studiedToday / dailyGoal * 100));
        const weeklyPercent = Math.min(100, Math.round(studiedThisWeek / weeklyGoal * 100));

        return `
            <div class="page goals-page">
                ${Components.pageHeader('🎯 Goals', true)}
                
                <div class="goal-card animate-slide-up">
                    <div class="goal-header">
                        <div class="goal-title">📖 Daily Study Goal</div>
                        <div class="goal-value">${studiedToday}h / ${dailyGoal}h</div>
                    </div>
                    ${Components.progressBar(dailyPercent)}
                    <div style="text-align:center;margin-top:var(--space-sm);font-size:var(--text-xs);color:${dailyPercent >= 100 ? 'var(--accent-success)' : 'var(--text-muted)'};">
                        ${dailyPercent >= 100 ? '🎉 Goal reached!' : `${dailyGoal - studiedToday}h remaining`}
                    </div>
                </div>

                <div class="goal-card animate-slide-up stagger-1">
                    <div class="goal-header">
                        <div class="goal-title">📅 Weekly Study Goal</div>
                        <div class="goal-value">${studiedThisWeek}h / ${weeklyGoal}h</div>
                    </div>
                    ${Components.progressBar(weeklyPercent)}
                    <div style="text-align:center;margin-top:var(--space-sm);font-size:var(--text-xs);color:${weeklyPercent >= 100 ? 'var(--accent-success)' : 'var(--text-muted)'};">
                        ${weeklyPercent >= 100 ? '🎉 Weekly goal reached!' : `${weeklyGoal - studiedThisWeek}h remaining`}
                    </div>
                </div>

                <div class="section-header">
                    <span class="section-title">Subject Completion Goals</span>
                </div>
                ${Object.keys(JEE_SYLLABUS).map(key => {
                    const sub = JEE_SYLLABUS[key];
                    const progress = Utils.getSubjectProgress(data, key);
                    const chapters = sub.chapters;
                    const done = chapters.filter(ch => data.topicStatus[ch.id] === 'done').length;
                    return `
                        <div class="goal-card animate-slide-up">
                            <div class="goal-header">
                                <div class="goal-title">${sub.icon} ${sub.name}</div>
                                <div class="goal-value">${done}/${chapters.length}</div>
                            </div>
                            ${Components.progressBar(progress, `progress-${key}`)}
                            <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:4px;">
                                ${chapters.length - done} topics remaining
                            </div>
                        </div>`;
                }).join('')}

                <div class="section-header">
                    <span class="section-title">Adjust Goals</span>
                </div>
                <div class="card" style="margin-bottom:var(--space-md);">
                    <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-sm);">
                        <span style="font-size:var(--text-sm);font-weight:600;">Daily Hours</span>
                        <span style="font-family:var(--font-mono);font-size:var(--text-sm);">${dailyGoal}h</span>
                    </div>
                    <input type="range" min="1" max="16" value="${dailyGoal}" 
                        onchange="GoalsPage.setDaily(this.value)"
                        style="width:100%;accent-color:var(--accent-primary);">
                </div>
                <div class="card">
                    <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-sm);">
                        <span style="font-size:var(--text-sm);font-weight:600;">Weekly Hours</span>
                        <span style="font-family:var(--font-mono);font-size:var(--text-sm);">${weeklyGoal}h</span>
                    </div>
                    <input type="range" min="5" max="100" value="${weeklyGoal}" step="5"
                        onchange="GoalsPage.setWeekly(this.value)"
                        style="width:100%;accent-color:var(--accent-primary);">
                </div>
            </div>`;
    },

    setDaily(val) {
        let data = Storage.load();
        data.goals.dailyHours = parseInt(val);
        Storage.save(data);
        App.refresh();
    },

    setWeekly(val) {
        let data = Storage.load();
        data.goals.weeklyHours = parseInt(val);
        Storage.save(data);
        App.refresh();
    },
};
