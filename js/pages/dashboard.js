// Dashboard Page
const DashboardPage = {
    render(data) {
        const progress = Utils.getOverallProgress(data);
        const daysLeft = Utils.daysUntilExam(data.exam.date);
        const today = Utils.getTodayStr();
        const todayTasks = Planner.getTasksForDate(data.plan, today);
        const completedToday = (data.completedTasks[today] || []);
        const streakData = data.streak;
        const levelInfo = Utils.getLevelFromXP(data.xp);
        const studyHoursToday = Utils.getStudyHoursToday(data);

        let urgencyClass = '';
        let urgencyText = '';
        if (daysLeft <= 2) { urgencyClass = 'color:var(--accent-danger);'; urgencyText = '⚠️ FINAL PUSH!'; }
        else if (daysLeft <= 5) { urgencyClass = 'color:var(--accent-warning);'; urgencyText = '🔥 Crunch Time!'; }
        else { urgencyText = '💪 Stay Focused!'; }

        return `
            <div class="page dashboard-page">
                <div id="pwa-install-banner" class="card" style="display:none;margin-bottom:var(--space-md);background:var(--gradient-primary);border:none;padding:var(--space-md);">
                    <div style="display:flex;align-items:center;gap:var(--space-md);">
                        <div style="font-size:32px;">📱</div>
                        <div style="flex:1;">
                            <div style="font-weight:700;color:white;">Install JEE Tracker</div>
                            <div style="font-size:11px;color:rgba(255,255,255,0.8);">Add to home screen for offline access</div>
                        </div>
                        <button class="btn btn-sm" onclick="App.installPWA()" style="background:white;color:var(--accent-primary);font-weight:700;padding:6px 12px;border-radius:20px;">Install</button>
                    </div>
                </div>

                <div class="dashboard-hero">
                    <div class="exam-name">${data.exam.name}</div>
                    <div class="days-left" style="${urgencyClass}">${Math.max(0, daysLeft)}</div>
                    <div class="days-label">${daysLeft <= 0 ? 'Exam Day! 🎯' : 'Days Left'}</div>
                    <div style="margin-top:8px;font-size:var(--text-sm);color:var(--text-muted);">${urgencyText}</div>
                    ${Components.progressRing(progress)}
                </div>

                <!-- Level & XP -->
                <div class="card card-gradient" style="text-align:center;margin-bottom:var(--space-md);">
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                        <div>
                            <span style="font-size:var(--text-xs);color:var(--text-muted);">LEVEL</span>
                            <div style="font-size:var(--text-xl);font-weight:800;font-family:var(--font-mono);">${data.level}</div>
                        </div>
                        <div style="flex:1;margin:0 var(--space-md);">
                            ${Components.progressBar(Math.round((levelInfo.currentXP / levelInfo.requiredXP) * 100))}
                            <div style="font-size:10px;color:var(--text-muted);margin-top:4px;">${levelInfo.currentXP} / ${levelInfo.requiredXP} XP</div>
                        </div>
                        <div>
                            <span style="font-size:24px;">🔥</span>
                            <div style="font-size:var(--text-sm);font-weight:700;">${streakData.current}d</div>
                        </div>
                    </div>
                </div>

                <!-- Quick Stats -->
                <div class="stat-grid">
                    ${Components.statCard(studyHoursToday + 'h', 'Studied Today', '📖')}
                    ${Components.statCard(`${completedToday.length}/${todayTasks.length}`, 'Tasks Done', '✅')}
                    ${Components.statCard(Utils.getSubjectProgress(data, 'physics') + '%', 'Physics', '⚡')}
                    ${Components.statCard(Utils.getSubjectProgress(data, 'chemistry') + '%', 'Chemistry', '🧪')}
                </div>

                <!-- Subject Progress -->
                <div class="section-header">
                    <span class="section-title">Subject Progress</span>
                </div>
                ${this.renderSubjectBars(data)}

                <!-- Today's Tasks Preview -->
                <div class="section-header">
                    <span class="section-title">Today's Tasks</span>
                    <span class="section-action" onclick="App.navigate('today')">View All →</span>
                </div>
                ${todayTasks.length === 0 
                    ? '<div style="text-align:center;padding:var(--space-lg);color:var(--text-muted);font-size:var(--text-sm);">No tasks for today 🎉</div>'
                    : todayTasks.slice(0, 4).map((task, i) => this.renderTaskPreview(task, completedToday.includes(task.id), i)).join('')
                }
                ${todayTasks.length > 4 ? `<div style="text-align:center;padding:var(--space-sm);"><span class="section-action" onclick="App.navigate('today')">+${todayTasks.length - 4} more tasks</span></div>` : ''}
            </div>`;
    },

    renderSubjectBars(data) {
        return Object.keys(JEE_SYLLABUS).map(key => {
            const sub = JEE_SYLLABUS[key];
            const progress = Utils.getSubjectProgress(data, key);
            return `
                <div style="margin-bottom:var(--space-md);" class="animate-slide-up">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                        <span style="font-size:var(--text-sm);font-weight:600;">${sub.icon} ${sub.name}</span>
                        <span style="font-size:var(--text-xs);font-family:var(--font-mono);color:var(--text-muted);">${progress}%</span>
                    </div>
                    ${Components.progressBar(progress, `progress-${key}`)}
                </div>`;
        }).join('');
    },

    renderTaskPreview(task, completed, index) {
        const borderColor = `var(--color-${task.subjectColor})`;
        return `
            <div class="today-preview-item animate-slide-up stagger-${index + 1}" 
                style="border-left-color:${borderColor};${completed ? 'opacity:0.5;' : ''}">
                <div style="flex:1;">
                    <div class="today-preview-subject" style="color:${borderColor}">
                        ${task.subjectIcon} ${task.subjectName}
                    </div>
                    <div class="today-preview-topic" style="${completed ? 'text-decoration:line-through;' : ''}">${task.topicName}</div>
                </div>
                ${completed ? '<span style="color:var(--accent-success);">✓</span>' : Components.badge(task.difficulty, task.difficulty)}
            </div>`;
    },
};
