// Utility functions
const Utils = {
    // Date helpers
    formatDate(dateStr) {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    },

    formatDateShort(dateStr) {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    },

    formatDay(dateStr) {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { weekday: 'short' });
    },

    toDateStr(date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    },

    getTodayStr() {
        return this.toDateStr(new Date());
    },

    daysBetween(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        d1.setHours(0, 0, 0, 0);
        d2.setHours(0, 0, 0, 0);
        return Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    },

    daysUntilExam(examDate) {
        return this.daysBetween(this.getTodayStr(), examDate);
    },

    addDays(dateStr, days) {
        const d = new Date(dateStr);
        d.setDate(d.getDate() + days);
        return this.toDateStr(d);
    },

    getCalendarDays(year, month) {
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDow = firstDay.getDay(); // 0=Sun
        const totalDays = lastDay.getDate();
        
        const days = [];
        // Previous month padding
        const prevMonthDays = new Date(year, month, 0).getDate();
        for (let i = startDow - 1; i >= 0; i--) {
            const d = new Date(year, month - 1, prevMonthDays - i);
            days.push({ date: this.toDateStr(d), day: prevMonthDays - i, outside: true });
        }
        // Current month
        for (let i = 1; i <= totalDays; i++) {
            const d = new Date(year, month, i);
            days.push({ date: this.toDateStr(d), day: i, outside: false });
        }
        // Next month padding
        const remaining = 42 - days.length;
        for (let i = 1; i <= remaining; i++) {
            const d = new Date(year, month + 1, i);
            days.push({ date: this.toDateStr(d), day: i, outside: true });
        }
        return days;
    },

    getMonthName(month) {
        const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        return names[month];
    },

    // XP helpers
    xpForLevel(level) {
        return level * 100;
    },

    getLevelFromXP(xp) {
        let level = 1;
        let required = 100;
        let total = 0;
        while (total + required <= xp) {
            total += required;
            level++;
            required = level * 100;
        }
        return { level, currentXP: xp - total, requiredXP: required };
    },

    // Progress helpers
    getOverallProgress(data) {
        let total = 0;
        let completed = 0;
        for (const subKey of Object.keys(JEE_SYLLABUS)) {
            const chapters = JEE_SYLLABUS[subKey].chapters;
            total += chapters.length;
            for (const ch of chapters) {
                if (data.topicStatus[ch.id] === 'done') completed++;
            }
        }
        return total === 0 ? 0 : Math.round((completed / total) * 100);
    },

    getSubjectProgress(data, subjectKey) {
        const chapters = JEE_SYLLABUS[subjectKey].chapters;
        let completed = 0;
        for (const ch of chapters) {
            if (data.topicStatus[ch.id] === 'done') completed++;
        }
        return chapters.length === 0 ? 0 : Math.round((completed / chapters.length) * 100);
    },

    // Toast notification
    showToast(message, icon = '✨') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    },

    // Unique ID
    uid() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    },

    // Check & update streak
    updateStreak(data) {
        const today = this.getTodayStr();
        const yesterday = this.addDays(today, -1);
        
        if (data.streak.lastStudyDate === today) return data;
        
        if (data.streak.lastStudyDate === yesterday) {
            data.streak.current += 1;
        } else if (data.streak.lastStudyDate !== today) {
            data.streak.current = 1;
        }
        
        data.streak.lastStudyDate = today;
        if (data.streak.current > data.streak.max) {
            data.streak.max = data.streak.current;
        }
        return data;
    },

    // Add XP
    addXP(data, amount) {
        data.xp += amount;
        const levelInfo = this.getLevelFromXP(data.xp);
        if (levelInfo.level > data.level) {
            data.level = levelInfo.level;
            this.showToast(`🎉 Level Up! You're now Level ${data.level}!`, '🎉');
        }
        return data;
    },

    // Check achievements
    checkAchievements(data) {
        const stats = this.getAchievementStats(data);
        let newAchievements = false;
        for (const a of ACHIEVEMENTS) {
            if (!data.achievements.includes(a.id) && a.condition(stats)) {
                data.achievements.push(a.id);
                this.showToast(`Achievement Unlocked: ${a.name}!`, a.icon);
                data = this.addXP(data, 50);
                newAchievements = true;
            }
        }
        return data;
    },

    getAchievementStats(data) {
        return {
            tasksCompleted: Object.values(data.completedTasks).flat().length,
            maxStreak: data.streak.max,
            pomodorosCompleted: data.pomodoroSessions.length,
            notesCreated: data.notes.length,
            flashcardsCreated: data.flashcards.length,
            mockTestsLogged: data.mockTests.length,
            subjectsStudied: this.countSubjectsStudied(data),
            physicsProgress: this.getSubjectProgress(data, 'physics'),
            chemistryProgress: this.getSubjectProgress(data, 'chemistry'),
            mathsProgress: this.getSubjectProgress(data, 'maths'),
        };
    },

    countSubjectsStudied(data) {
        let count = 0;
        for (const sub of ['physics', 'chemistry', 'maths']) {
            if (this.getSubjectProgress(data, sub) > 0) count++;
        }
        return count;
    },

    // Log study time
    logStudyTime(data, minutes) {
        const today = this.getTodayStr();
        if (!data.studyLog[today]) data.studyLog[today] = 0;
        data.studyLog[today] += minutes;
        return data;
    },

    getStudyHoursToday(data) {
        const today = this.getTodayStr();
        return Math.round((data.studyLog[today] || 0) / 60 * 10) / 10;
    },

    getStudyHoursThisWeek(data) {
        let total = 0;
        const today = new Date();
        for (let i = 0; i < 7; i++) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = this.toDateStr(d);
            total += (data.studyLog[key] || 0);
        }
        return Math.round(total / 60 * 10) / 10;
    },
};
