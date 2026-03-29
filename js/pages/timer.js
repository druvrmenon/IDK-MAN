// Pomodoro Timer Page
const TimerPage = {
    interval: null,
    timeLeft: 0,
    isRunning: false,
    isBreak: false,
    sessionsInCycle: 0,

    render(data) {
        const settings = data.settings;
        const workMin = settings.pomodoroWork || 25;
        const breakMin = settings.pomodoroBreak || 5;
        
        if (this.timeLeft === 0 && !this.isRunning) {
            this.timeLeft = (this.isBreak ? breakMin : workMin) * 60;
        }

        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        const totalSessions = data.pomodoroSessions.length;
        const todaySessions = data.pomodoroSessions.filter(s => s.date === Utils.getTodayStr()).length;

        return `
            <div class="page timer-page">
                ${Components.pageHeader('⏱️ Pomodoro Timer', true)}
                
                <div class="timer-display">
                    <div class="timer-circle ${this.isRunning ? 'active' : ''}">
                        <div class="timer-time">${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}</div>
                        <div class="timer-label">${this.isBreak ? 'Break Time ☕' : 'Focus Time 🧠'}</div>
                    </div>

                    <div class="timer-controls">
                        ${!this.isRunning ? `
                            <button class="btn btn-primary btn-lg" onclick="TimerPage.start()">
                                ▶ Start
                            </button>
                        ` : `
                            <button class="btn btn-secondary btn-lg" onclick="TimerPage.pause()">
                                ⏸ Pause
                            </button>
                        `}
                        <button class="btn btn-secondary" onclick="TimerPage.reset()">
                            ↺ Reset
                        </button>
                    </div>

                    <div class="timer-sessions">
                        ${[1,2,3,4].map(i => `
                            <div class="timer-session-dot ${i <= this.sessionsInCycle ? 'completed' : ''} ${i === this.sessionsInCycle + 1 && !this.isBreak ? 'current' : ''}"></div>
                        `).join('')}
                    </div>
                </div>

                <div class="stat-grid" style="margin-top:var(--space-xl);">
                    ${Components.statCard(todaySessions, 'Today\'s Sessions', '🍅')}
                    ${Components.statCard(totalSessions, 'Total Sessions', '📊')}
                    ${Components.statCard(Math.round(totalSessions * workMin / 60) + 'h', 'Focus Hours', '⏰')}
                    ${Components.statCard(data.streak.current + 'd', 'Study Streak', '🔥')}
                </div>

                <div class="section-header">
                    <span class="section-title">Quick Settings</span>
                </div>
                <div style="display:flex;gap:var(--space-sm);">
                    <button class="btn btn-sm ${workMin === 25 ? 'btn-primary' : 'btn-secondary'}" 
                        onclick="TimerPage.setDuration(25, 5)">25/5</button>
                    <button class="btn btn-sm ${workMin === 30 ? 'btn-primary' : 'btn-secondary'}" 
                        onclick="TimerPage.setDuration(30, 5)">30/5</button>
                    <button class="btn btn-sm ${workMin === 45 ? 'btn-primary' : 'btn-secondary'}" 
                        onclick="TimerPage.setDuration(45, 10)">45/10</button>
                    <button class="btn btn-sm ${workMin === 50 ? 'btn-primary' : 'btn-secondary'}" 
                        onclick="TimerPage.setDuration(50, 10)">50/10</button>
                </div>
            </div>`;
    },

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.interval = setInterval(() => this.tick(), 1000);
        App.refresh();
    },

    pause() {
        this.isRunning = false;
        clearInterval(this.interval);
        App.refresh();
    },

    reset() {
        this.isRunning = false;
        clearInterval(this.interval);
        const data = Storage.load();
        const workMin = data.settings.pomodoroWork || 25;
        this.timeLeft = (this.isBreak ? (data.settings.pomodoroBreak || 5) : workMin) * 60;
        App.refresh();
    },

    tick() {
        this.timeLeft--;
        if (this.timeLeft <= 0) {
            clearInterval(this.interval);
            this.isRunning = false;

            if (!this.isBreak) {
                // Completed a work session
                let data = Storage.load();
                data.pomodoroSessions.push({ date: Utils.getTodayStr(), time: new Date().toISOString() });
                data = Utils.logStudyTime(data, data.settings.pomodoroWork || 25);
                data = Utils.updateStreak(data);
                data = Utils.addXP(data, 25);
                data = Utils.checkAchievements(data);
                Storage.save(data);
                
                this.sessionsInCycle++;
                Utils.showToast('🍅 Session complete! Take a break!', '🎉');
                
                // Notification
                if ('Notification' in window && Notification.permission === 'granted') {
                    new Notification('Pomodoro Complete!', { body: 'Time for a break! 🍅' });
                }

                this.isBreak = true;
                const breakMin = this.sessionsInCycle >= 4 
                    ? (data.settings.pomodoroLongBreak || 15) 
                    : (data.settings.pomodoroBreak || 5);
                
                if (this.sessionsInCycle >= 4) this.sessionsInCycle = 0;
                this.timeLeft = breakMin * 60;
            } else {
                this.isBreak = false;
                const data = Storage.load();
                this.timeLeft = (data.settings.pomodoroWork || 25) * 60;
                Utils.showToast('Break over! Let\'s focus! 💪', '🧠');
            }
        }
        // Update just the timer display for performance
        const timerEl = document.querySelector('.timer-time');
        const labelEl = document.querySelector('.timer-label');
        if (timerEl) {
            const m = Math.floor(this.timeLeft / 60);
            const s = this.timeLeft % 60;
            timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        }
        if (labelEl) {
            labelEl.textContent = this.isBreak ? 'Break Time ☕' : 'Focus Time 🧠';
        }
    },

    setDuration(work, breakMin) {
        this.pause();
        let data = Storage.load();
        data.settings.pomodoroWork = work;
        data.settings.pomodoroBreak = breakMin;
        Storage.save(data);
        this.isBreak = false;
        this.timeLeft = work * 60;
        App.refresh();
    },
};
