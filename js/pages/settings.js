// Settings Page
const SettingsPage = {
    render(data) {
        const s = data.settings;

        return `
            <div class="page settings-page">
                ${Components.pageHeader('⚙️ Settings', true)}

                <div class="section-header">
                    <span class="section-title">Appearance</span>
                </div>
                <div class="setting-item">
                    <div>
                        <div class="setting-label">🌙 Dark Mode</div>
                        <div class="setting-desc">Toggle dark/light theme</div>
                    </div>
                    ${Components.toggle('theme', s.theme === 'dark', 'SettingsPage.toggleTheme()')}
                </div>

                <div class="section-header">
                    <span class="section-title">Notifications</span>
                </div>
                <div class="setting-item">
                    <div>
                        <div class="setting-label">🔔 Push Notifications</div>
                        <div class="setting-desc">Get task and streak reminders</div>
                    </div>
                    ${Components.toggle('notif', s.notifications, 'SettingsPage.toggleNotifications()')}
                </div>

                <div class="section-header">
                    <span class="section-title">Pomodoro Timer</span>
                </div>
                <div class="setting-item" style="flex-direction:column;align-items:stretch;gap:var(--space-sm);">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="setting-label">Work Duration</span>
                        <span style="font-family:var(--font-mono);font-size:var(--text-sm);">${s.pomodoroWork} min</span>
                    </div>
                    <input type="range" min="15" max="60" value="${s.pomodoroWork}" 
                        onchange="SettingsPage.setPomodoroWork(this.value)"
                        style="width:100%;accent-color:var(--accent-primary);">
                </div>
                <div class="setting-item" style="flex-direction:column;align-items:stretch;gap:var(--space-sm);">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="setting-label">Break Duration</span>
                        <span style="font-family:var(--font-mono);font-size:var(--text-sm);">${s.pomodoroBreak} min</span>
                    </div>
                    <input type="range" min="3" max="15" value="${s.pomodoroBreak}" 
                        onchange="SettingsPage.setPomodoroBreak(this.value)"
                        style="width:100%;accent-color:var(--accent-primary);">
                </div>

                <div class="section-header">
                    <span class="section-title">Study Goals</span>
                </div>
                <div class="setting-item" style="flex-direction:column;align-items:stretch;gap:var(--space-sm);">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="setting-label">Daily Goal</span>
                        <span style="font-family:var(--font-mono);font-size:var(--text-sm);">${data.goals.dailyHours} hours</span>
                    </div>
                    <input type="range" min="1" max="16" value="${data.goals.dailyHours}" 
                        onchange="SettingsPage.setDailyGoal(this.value)"
                        style="width:100%;accent-color:var(--accent-primary);">
                </div>

                <div class="section-header">
                    <span class="section-title">Exam Details</span>
                </div>
                <div class="setting-item" style="flex-direction:column;align-items:stretch;gap:var(--space-sm);">
                    <div class="onboarding-field" style="margin-bottom:0;">
                        <label>Exam Name</label>
                        <input type="text" value="${data.exam.name}" onchange="SettingsPage.setExamName(this.value)">
                    </div>
                </div>
                <div class="setting-item" style="flex-direction:column;align-items:stretch;gap:var(--space-sm);">
                    <div class="onboarding-field" style="margin-bottom:0;">
                        <label>Exam Date</label>
                        <input type="date" value="${data.exam.date}" onchange="SettingsPage.setExamDate(this.value)">
                    </div>
                </div>

                <div class="section-header">
                    <span class="section-title">Data</span>
                </div>
                <div class="setting-item">
                    <div>
                        <div class="setting-label">📤 Export Data</div>
                        <div class="setting-desc">Download your data as JSON</div>
                    </div>
                    <button class="btn btn-sm btn-secondary" onclick="SettingsPage.exportData()">Export</button>
                </div>
                <div class="setting-item">
                    <div>
                        <div class="setting-label">📥 Import Data</div>
                        <div class="setting-desc">Restore from backup</div>
                    </div>
                    <button class="btn btn-sm btn-secondary" onclick="SettingsPage.importData()">Import</button>
                </div>
                <div class="setting-item">
                    <div>
                        <div class="setting-label">🗑️ Reset All Data</div>
                        <div class="setting-desc">Delete everything and start over</div>
                    </div>
                    <button class="btn btn-sm btn-danger" onclick="SettingsPage.resetData()">Reset</button>
                </div>

                <div style="text-align:center;padding:var(--space-xl);color:var(--text-muted);font-size:var(--text-xs);">
                    JEE Tracker Pro v1.0<br>
                    Made with ❤️ for JEE Aspirants
                </div>
            </div>`;
    },

    toggleTheme() {
        let data = Storage.load();
        data.settings.theme = data.settings.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', data.settings.theme);
        Storage.save(data);
        App.refresh();
    },

    toggleNotifications() {
        let data = Storage.load();
        data.settings.notifications = !data.settings.notifications;
        if (data.settings.notifications && 'Notification' in window) {
            Notification.requestPermission();
        }
        Storage.save(data);
        App.refresh();
    },

    setPomodoroWork(val) {
        let data = Storage.load();
        data.settings.pomodoroWork = parseInt(val);
        Storage.save(data);
        App.refresh();
    },

    setPomodoroBreak(val) {
        let data = Storage.load();
        data.settings.pomodoroBreak = parseInt(val);
        Storage.save(data);
        App.refresh();
    },

    setDailyGoal(val) {
        let data = Storage.load();
        data.goals.dailyHours = parseInt(val);
        Storage.save(data);
        App.refresh();
    },

    setExamName(val) {
        let data = Storage.load();
        data.exam.name = val;
        Storage.save(data);
    },

    setExamDate(val) {
        let data = Storage.load();
        data.exam.date = val;
        data.plan = Planner.generate(data);
        Storage.save(data);
        Utils.showToast('Plan regenerated!', '📅');
        App.refresh();
    },

    exportData() {
        const dataStr = Storage.export();
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'jee-tracker-backup.json';
        a.click();
        URL.revokeObjectURL(url);
        Utils.showToast('Data exported!', '📤');
    },

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                if (Storage.import(ev.target.result)) {
                    Utils.showToast('Data imported!', '📥');
                    App.refresh();
                } else {
                    Utils.showToast('Invalid file!', '⚠️');
                }
            };
            reader.readAsText(file);
        };
        input.click();
    },

    resetData() {
        if (confirm('Are you sure? This will delete ALL your data!')) {
            Storage.reset();
            Utils.showToast('Data reset!', '🗑️');
            location.reload();
        }
    },
};
