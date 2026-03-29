// Weekly Report Page
const WeeklyReportPage = {
    render(data) {
        const today = new Date();
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        
        // Calculate weekly stats
        let tasksCompleted = 0;
        let totalTasks = 0;
        let studyMinutes = 0;
        const dailyData = [];
        const dailyLabels = [];

        for (let i = 0; i < 7; i++) {
            const d = new Date(weekStart);
            d.setDate(weekStart.getDate() + i);
            const dateStr = Utils.toDateStr(d);
            const dayTasks = Planner.getTasksForDate(data.plan, dateStr);
            const dayCompleted = (data.completedTasks[dateStr] || []).length;
            
            totalTasks += dayTasks.length;
            tasksCompleted += dayCompleted;
            studyMinutes += (data.studyLog[dateStr] || 0);
            dailyData.push(data.studyLog[dateStr] || 0);
            dailyLabels.push(Utils.formatDay(dateStr));
        }

        const studyHours = Math.round(studyMinutes / 60 * 10) / 10;
        const completionRate = totalTasks > 0 ? Math.round(tasksCompleted / totalTasks * 100) : 0;
        const physProgress = Utils.getSubjectProgress(data, 'physics');
        const chemProgress = Utils.getSubjectProgress(data, 'chemistry');
        const mathProgress = Utils.getSubjectProgress(data, 'maths');

        // Recommendations
        const recs = [];
        if (physProgress < chemProgress && physProgress < mathProgress) recs.push('⚡ Focus more on Physics — it\'s your weakest subject');
        else if (chemProgress < physProgress && chemProgress < mathProgress) recs.push('🧪 Chemistry needs more attention this week');
        if (data.streak.current === 0) recs.push('🔥 Start a study streak today!');
        if (studyHours < data.goals.weeklyHours * 0.5) recs.push('⏰ Increase study hours to meet your weekly goal');
        if (data.pomodoroSessions.length < 5) recs.push('🍅 Use the Pomodoro timer to stay focused');
        if (data.flashcards.length < 5) recs.push('🃏 Create flashcards for quick revision');
        if (recs.length === 0) recs.push('🌟 You\'re doing great! Keep it up!');

        return `
            <div class="page weekly-report-page">
                ${Components.pageHeader('📈 Weekly Report', true)}
                
                <div class="report-card animate-slide-up">
                    <div style="text-align:center;margin-bottom:var(--space-md);">
                        <div style="font-size:var(--text-xs);color:var(--text-muted);text-transform:uppercase;">Week of</div>
                        <div style="font-size:var(--text-lg);font-weight:700;">${Utils.formatDate(Utils.toDateStr(weekStart))}</div>
                    </div>

                    <div class="stat-grid" style="margin-bottom:var(--space-lg);">
                        ${Components.statCard(studyHours + 'h', 'Study Hours', '📖')}
                        ${Components.statCard(tasksCompleted, 'Tasks Done', '✅')}
                        ${Components.statCard(completionRate + '%', 'Completion', '📊')}
                        ${Components.statCard(data.streak.current + 'd', 'Streak', '🔥')}
                    </div>
                </div>

                <div class="section-header">
                    <span class="section-title">Daily Study Time</span>
                </div>
                <div class="chart-container">
                    <canvas id="weekly-chart"></canvas>
                </div>

                <div class="section-header">
                    <span class="section-title">Subject Progress</span>
                </div>
                <div class="report-card">
                    <div style="margin-bottom:var(--space-md);">
                        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                            <span style="font-size:var(--text-sm);">⚡ Physics</span>
                            <span style="font-size:var(--text-sm);font-family:var(--font-mono);">${physProgress}%</span>
                        </div>
                        ${Components.progressBar(physProgress, 'progress-physics')}
                    </div>
                    <div style="margin-bottom:var(--space-md);">
                        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                            <span style="font-size:var(--text-sm);">🧪 Chemistry</span>
                            <span style="font-size:var(--text-sm);font-family:var(--font-mono);">${chemProgress}%</span>
                        </div>
                        ${Components.progressBar(chemProgress, 'progress-chemistry')}
                    </div>
                    <div>
                        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                            <span style="font-size:var(--text-sm);">📐 Mathematics</span>
                            <span style="font-size:var(--text-sm);font-family:var(--font-mono);">${mathProgress}%</span>
                        </div>
                        ${Components.progressBar(mathProgress, 'progress-maths')}
                    </div>
                </div>

                <div class="section-header">
                    <span class="section-title">💡 Recommendations</span>
                </div>
                ${recs.map(r => `
                    <div class="note-card" style="border-left-color:var(--accent-warning);cursor:default;">
                        <div style="font-size:var(--text-sm);">${r}</div>
                    </div>
                `).join('')}
            </div>`;
    },

    afterRender() {
        const data = Storage.load();
        const today = new Date();
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        const dailyData = [];
        const dailyLabels = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(weekStart);
            d.setDate(weekStart.getDate() + i);
            const dateStr = Utils.toDateStr(d);
            dailyData.push(Math.round((data.studyLog[dateStr] || 0) / 60 * 10) / 10);
            dailyLabels.push(Utils.formatDay(dateStr));
        }
        setTimeout(() => {
            Components.drawLineChart('weekly-chart', dailyData, dailyLabels, '#00cec9');
        }, 100);
    },
};
