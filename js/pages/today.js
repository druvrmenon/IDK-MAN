// Today's Tasks Page
const TodayPage = {
    render(data) {
        const today = Utils.getTodayStr();
        const tasks = Planner.getTasksForDate(data.plan, today);
        const completed = (data.completedTasks[today] || []);
        const progress = tasks.length > 0 ? Math.round(completed.length / tasks.length * 100) : 0;
        const studyHours = Utils.getStudyHoursToday(data);

        // Group by subject
        const bySubject = {};
        tasks.forEach(t => {
            if (!bySubject[t.subject]) bySubject[t.subject] = [];
            bySubject[t.subject].push(t);
        });

        return `
            <div class="page today-page">
                <div style="text-align:center;padding:var(--space-md) 0;">
                    <div style="font-size:var(--text-sm);color:var(--text-muted);">${Utils.formatDay(today)}, ${Utils.formatDate(today)}</div>
                    <h1 style="font-size:var(--text-2xl);margin:var(--space-sm) 0;">Today's Plan</h1>
                    <div style="display:flex;align-items:center;justify-content:center;gap:var(--space-lg);margin:var(--space-md) 0;">
                        <div>
                            <div style="font-size:var(--text-xl);font-weight:800;font-family:var(--font-mono);">${completed.length}/${tasks.length}</div>
                            <div style="font-size:var(--text-xs);color:var(--text-muted);">Tasks</div>
                        </div>
                        <div style="width:1px;height:30px;background:var(--text-muted);opacity:0.3;"></div>
                        <div>
                            <div style="font-size:var(--text-xl);font-weight:800;font-family:var(--font-mono);">${studyHours}h</div>
                            <div style="font-size:var(--text-xs);color:var(--text-muted);">Studied</div>
                        </div>
                        <div style="width:1px;height:30px;background:var(--text-muted);opacity:0.3;"></div>
                        <div>
                            <div style="font-size:var(--text-xl);font-weight:800;font-family:var(--font-mono);">${progress}%</div>
                            <div style="font-size:var(--text-xs);color:var(--text-muted);">Done</div>
                        </div>
                    </div>
                    ${Components.progressBar(progress)}
                </div>

                ${tasks.length === 0 ? `
                    <div class="card card-gradient" style="text-align:center;margin-top:var(--space-xl);">
                        <div style="font-size:48px;margin-bottom:var(--space-md);">🎉</div>
                        <h3>No More Tasks!</h3>
                        <p style="color:var(--text-muted);font-size:var(--text-sm);">Enjoy your day or do some revision!</p>
                    </div>
                ` : ''}

                ${Object.keys(bySubject).map(subKey => {
                    const sub = JEE_SYLLABUS[subKey];
                    const subTasks = bySubject[subKey];
                    const subCompleted = subTasks.filter(t => completed.includes(t.id)).length;
                    return `
                        <div class="section-header">
                            <span class="section-title">${sub.icon} ${sub.name}</span>
                            <span style="font-size:var(--text-xs);color:var(--text-muted);">${subCompleted}/${subTasks.length}</span>
                        </div>
                        ${subTasks.map((task, i) => {
                            const done = completed.includes(task.id);
                            return `
                                <div class="today-preview-item animate-slide-up stagger-${Math.min(i + 1, 6)}"
                                    style="border-left-color:var(--color-${task.subjectColor});${done ? 'opacity:0.6;' : ''}"
                                    onclick="TodayPage.toggleTask('${task.id}')">
                                    <div class="custom-checkbox ${done ? 'checked' : ''}" style="border-color:var(--color-${task.subjectColor});"></div>
                                    <div style="flex:1;">
                                        <div style="font-size:var(--text-sm);font-weight:500;${done ? 'text-decoration:line-through;color:var(--text-muted);' : ''}">${task.topicName}</div>
                                        <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">${task.type === 'revision' ? '🔄 Revision' : task.type === 'final-revision' ? '📌 Final Review' : '📚 Study'}</div>
                                    </div>
                                    ${Components.badge(task.difficulty, task.difficulty)}
                                </div>`;
                        }).join('')}`;
                }).join('')}

                <div style="margin-top:var(--space-xl);text-align:center;">
                    <button class="btn btn-primary btn-block" onclick="App.navigate('timer')">
                        ⏱️ Start Pomodoro Timer
                    </button>
                </div>
            </div>`;
    },

    toggleTask(taskId) {
        const today = Utils.getTodayStr();
        let data = Storage.load();
        if (!data.completedTasks[today]) data.completedTasks[today] = [];
        const idx = data.completedTasks[today].indexOf(taskId);
        if (idx >= 0) {
            data.completedTasks[today].splice(idx, 1);
        } else {
            data.completedTasks[today].push(taskId);
            data = Utils.updateStreak(data);
            data = Utils.addXP(data, 10);
            const task = data.plan.flatMap(p => p.tasks).find(t => t.id === taskId);
            if (task && task.type === 'study') {
                data.topicStatus[task.topicId] = 'done';
            }
            Utils.showToast('+10 XP! Keep going! 💪', '✅');
        }
        data = Utils.checkAchievements(data);
        Storage.save(data);
        App.refresh();
    },
};
