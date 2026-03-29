// Calendar Page
const CalendarPage = {
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth(),
    selectedDate: null,

    render(data) {
        this.selectedDate = this.selectedDate || Utils.getTodayStr();
        const days = Utils.getCalendarDays(this.currentYear, this.currentMonth);
        const today = Utils.getTodayStr();
        const examDate = data.exam.date;

        return `
            <div class="page calendar-page">
                <div class="calendar-header">
                    <button class="calendar-nav-btn" onclick="CalendarPage.prevMonth()">‹</button>
                    <span class="calendar-month">${Utils.getMonthName(this.currentMonth)} ${this.currentYear}</span>
                    <button class="calendar-nav-btn" onclick="CalendarPage.nextMonth()">›</button>
                </div>
                <div class="calendar-weekdays">
                    ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="calendar-weekday">${d}</div>`).join('')}
                </div>
                <div class="calendar-grid">
                    ${days.map(d => this.renderDay(d, data, today, examDate)).join('')}
                </div>
                ${this.renderDayDetail(data)}
            </div>`;
    },

    renderDay(day, data, today, examDate) {
        const tasks = Planner.getTasksForDate(data.plan, day.date);
        const completedTasks = (data.completedTasks[day.date] || []);
        const hasTasks = tasks.length > 0;
        const allDone = hasTasks && completedTasks.length >= tasks.length;
        const someDone = hasTasks && completedTasks.length > 0 && !allDone;

        let classes = 'calendar-day';
        if (day.outside) classes += ' outside';
        if (day.date === today) classes += ' today';
        if (day.date === examDate) classes += ' exam-day';
        if (hasTasks) classes += ' has-tasks';
        if (allDone) classes += ' completed';
        else if (someDone) classes += ' partial';
        if (day.date === this.selectedDate) classes += ' active';

        const selectedStyle = day.date === this.selectedDate ? 'background:rgba(108,92,231,0.2);font-weight:700;' : '';

        return `<div class="${classes}" style="${selectedStyle}" onclick="CalendarPage.selectDate('${day.date}')">${day.day}</div>`;
    },

    renderDayDetail(data) {
        if (!this.selectedDate) return '';
        const tasks = Planner.getTasksForDate(data.plan, this.selectedDate);
        const completedTasks = (data.completedTasks[this.selectedDate] || []);
        const isExamDay = this.selectedDate === data.exam.date;
        const dayOfWeek = Utils.formatDay(this.selectedDate);
        const dateStr = Utils.formatDate(this.selectedDate);

        if (isExamDay) {
            return `
                <div class="calendar-day-detail">
                    <div class="card card-gradient" style="text-align:center;">
                        <div style="font-size:48px;margin-bottom:var(--space-sm);">🎯</div>
                        <h3>Exam Day!</h3>
                        <p style="color:var(--text-muted);font-size:var(--text-sm);">JEE Mains - ${dateStr}</p>
                        <p style="color:var(--accent-success);font-size:var(--text-sm);margin-top:var(--space-sm);">You've got this! 💪</p>
                    </div>
                </div>`;
        }

        return `
            <div class="calendar-day-detail">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-md);">
                    <div>
                        <div style="font-size:var(--text-lg);font-weight:700;">${dayOfWeek}, ${dateStr}</div>
                        <div style="font-size:var(--text-xs);color:var(--text-muted);">${completedTasks.length}/${tasks.length} tasks completed</div>
                    </div>
                    ${tasks.length > 0 ? Components.progressBar(Math.round(completedTasks.length / tasks.length * 100)) : ''}
                </div>
                ${tasks.length === 0 
                    ? '<div style="text-align:center;padding:var(--space-lg);color:var(--text-muted);">No tasks scheduled</div>'
                    : tasks.map(task => {
                        const done = completedTasks.includes(task.id);
                        return `
                            <div class="today-preview-item" style="border-left-color:var(--color-${task.subjectColor});${done ? 'opacity:0.5;' : ''}"
                                onclick="CalendarPage.toggleTask('${this.selectedDate}', '${task.id}')">
                                <div class="custom-checkbox ${done ? 'checked' : ''}" style="width:20px;height:20px;border-radius:5px;"></div>
                                <div style="flex:1;">
                                    <div style="font-size:11px;text-transform:uppercase;color:var(--color-${task.subjectColor});font-weight:600;">${task.subjectIcon} ${task.subjectName}</div>
                                    <div style="font-size:var(--text-sm);${done ? 'text-decoration:line-through;color:var(--text-muted);' : ''}">${task.topicName}</div>
                                </div>
                                ${Components.badge(task.difficulty, task.difficulty)}
                            </div>`;
                    }).join('')
                }
            </div>`;
    },

    selectDate(dateStr) {
        this.selectedDate = dateStr;
        App.refresh();
    },

    toggleTask(date, taskId) {
        let data = Storage.load();
        if (!data.completedTasks[date]) data.completedTasks[date] = [];
        const idx = data.completedTasks[date].indexOf(taskId);
        if (idx >= 0) {
            data.completedTasks[date].splice(idx, 1);
        } else {
            data.completedTasks[date].push(taskId);
            data = Utils.updateStreak(data);
            data = Utils.addXP(data, 10);
            // Mark topic as done if it's in the syllabus
            const task = data.plan.flatMap(p => p.tasks).find(t => t.id === taskId);
            if (task && task.type === 'study') {
                data.topicStatus[task.topicId] = 'done';
            }
            Utils.showToast('+10 XP! Task completed', '✅');
        }
        data = Utils.checkAchievements(data);
        Storage.save(data);
        App.refresh();
    },

    prevMonth() {
        this.currentMonth--;
        if (this.currentMonth < 0) { this.currentMonth = 11; this.currentYear--; }
        App.refresh();
    },

    nextMonth() {
        this.currentMonth++;
        if (this.currentMonth > 11) { this.currentMonth = 0; this.currentYear++; }
        App.refresh();
    },
};
