// Main App Controller
const App = {
    currentPage: 'dashboard',
    deferredInstallPrompt: null,

    init() {
        let data = Storage.load();
        
        // Apply saved theme
        document.documentElement.setAttribute('data-theme', data.settings.theme || 'dark');

        // Check if onboarding is needed
        if (!data.onboardingDone) {
            this.showOnboarding();
            return;
        }

        // Generate plan if empty
        if (!data.plan || data.plan.length === 0) {
            data.plan = Planner.generate(data);
            Storage.save(data);
        }

        // Show nav and render current page
        document.getElementById('bottom-nav').classList.remove('hidden');
        this.navigate('dashboard');

        // Request notification permission
        if (data.settings.notifications && 'Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }

        // Schedule reminders
        this.scheduleReminders(data);
    },

    showOnboarding() {
        document.getElementById('bottom-nav').classList.add('hidden');
        const container = document.getElementById('page-container');
        container.innerHTML = `
            <div class="onboarding-page animate-fade-in">
                <div style="text-align:center;margin-bottom:var(--space-xl);">
                    <div style="font-size:64px;margin-bottom:var(--space-md);">🎯</div>
                    <div class="onboarding-title">JEE Tracker Pro</div>
                    <div class="onboarding-subtitle">Your personal JEE study companion. Let's create your study plan!</div>
                </div>

                <div class="onboarding-field">
                    <label>Exam Name</label>
                    <input type="text" id="ob-exam-name" value="JEE Mains" placeholder="e.g., JEE Mains 2026">
                </div>

                <div class="onboarding-field">
                    <label>Exam Date</label>
                    <input type="date" id="ob-exam-date" value="2026-04-06">
                </div>

                <div class="onboarding-field">
                    <label>⚡ Physics Strength</label>
                    <div class="strength-selector">
                        <div class="strength-option" data-subject="physics" data-val="weak" onclick="App.selectStrength(this)">😰 Weak</div>
                        <div class="strength-option selected" data-subject="physics" data-val="decent" onclick="App.selectStrength(this)">😊 Decent</div>
                        <div class="strength-option" data-subject="physics" data-val="strong" onclick="App.selectStrength(this)">💪 Strong</div>
                    </div>
                </div>

                <div class="onboarding-field">
                    <label>🧪 Chemistry Strength</label>
                    <div class="strength-selector">
                        <div class="strength-option" data-subject="chemistry" data-val="weak" onclick="App.selectStrength(this)">😰 Weak</div>
                        <div class="strength-option selected" data-subject="chemistry" data-val="decent" onclick="App.selectStrength(this)">😊 Decent</div>
                        <div class="strength-option" data-subject="chemistry" data-val="strong" onclick="App.selectStrength(this)">💪 Strong</div>
                    </div>
                </div>

                <div class="onboarding-field">
                    <label>📐 Mathematics Strength</label>
                    <div class="strength-selector">
                        <div class="strength-option" data-subject="maths" data-val="weak" onclick="App.selectStrength(this)">😰 Weak</div>
                        <div class="strength-option selected" data-subject="maths" data-val="decent" onclick="App.selectStrength(this)">😊 Decent</div>
                        <div class="strength-option" data-subject="maths" data-val="strong" onclick="App.selectStrength(this)">💪 Strong</div>
                    </div>
                </div>

                <button class="btn btn-primary btn-lg btn-block" onclick="App.completeOnboarding()" style="margin-top:var(--space-xl);">
                    🚀 Generate My Study Plan
                </button>
            </div>`;

        // Pre-select user's known strengths
        setTimeout(() => {
            // Physics weak
            const physWeak = document.querySelector('[data-subject="physics"][data-val="weak"]');
            if (physWeak) App.selectStrength(physWeak);
            // Chemistry weak
            const chemWeak = document.querySelector('[data-subject="chemistry"][data-val="weak"]');
            if (chemWeak) App.selectStrength(chemWeak);
            // Maths decent
            const mathDecent = document.querySelector('[data-subject="maths"][data-val="decent"]');
            if (mathDecent) App.selectStrength(mathDecent);
        }, 100);
    },

    selectStrength(el) {
        const subject = el.dataset.subject;
        const parent = el.parentElement;
        parent.querySelectorAll('.strength-option').forEach(opt => opt.classList.remove('selected'));
        el.classList.add('selected');
    },

    completeOnboarding() {
        const examName = document.getElementById('ob-exam-name').value.trim() || 'JEE Mains';
        const examDate = document.getElementById('ob-exam-date').value;

        if (!examDate) {
            Utils.showToast('Please select an exam date!', '⚠️');
            return;
        }

        const strengths = {};
        document.querySelectorAll('.strength-selector').forEach(selector => {
            const selected = selector.querySelector('.selected');
            if (selected) {
                strengths[selected.dataset.subject] = { strength: selected.dataset.val };
            }
        });

        let data = Storage.load();
        data.exam.name = examName;
        data.exam.date = examDate;
        data.exam.startDate = Utils.getTodayStr();
        data.subjects = {
            physics: strengths.physics || { strength: 'weak' },
            chemistry: strengths.chemistry || { strength: 'weak' },
            maths: strengths.maths || { strength: 'decent' },
        };
        data.onboardingDone = true;
        data.plan = Planner.generate(data);
        Storage.save(data);

        Utils.showToast('Study plan generated! 🎉', '🚀');
        
        document.getElementById('bottom-nav').classList.remove('hidden');
        this.navigate('dashboard');
    },

    navigate(page) {
        this.currentPage = page;
        
        // Update nav
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });

        this.refresh();
    },

    refresh() {
        const data = Storage.load();
        const container = document.getElementById('page-container');
        
        const pages = {
            dashboard: DashboardPage,
            calendar: CalendarPage,
            today: TodayPage,
            subjects: SubjectsPage,
            more: MorePage,
            timer: TimerPage,
            notes: NotesPage,
            flashcards: FlashcardsPage,
            mocktest: MockTestPage,
            achievements: AchievementsPage,
            settings: SettingsPage,
            'weekly-report': WeeklyReportPage,
            goals: GoalsPage,
            paperanalysis: PaperAnalysisPage,
        };

        const page = pages[this.currentPage];
        if (page) {
            container.innerHTML = page.render(data);
            
            // Check for PWA install banner
            if (this.currentPage === 'dashboard' && this.deferredInstallPrompt) {
                setTimeout(() => {
                    const banner = document.getElementById('pwa-install-banner');
                    if (banner) banner.style.display = 'block';
                }, 100);
            }

            // Call afterRender for charts etc.
            if (page.afterRender) {
                page.afterRender();
            }
        }
    },

    installPWA() {
        if (!this.deferredInstallPrompt) return;
        this.deferredInstallPrompt.prompt();
        this.deferredInstallPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the PWA install');
                const banner = document.getElementById('pwa-install-banner');
                if (banner) banner.style.display = 'none';
            }
            this.deferredInstallPrompt = null;
        });
    },

    scheduleReminders(data) {
        if (!data.settings.notifications || !('Notification' in window) || Notification.permission !== 'granted') return;

        // Reminder every 2 hours during study time
        setInterval(() => {
            const hour = new Date().getHours();
            if (hour >= 9 && hour <= 22) {
                const d = Storage.load();
                const todayTasks = Planner.getTasksForDate(d.plan, Utils.getTodayStr());
                const completed = (d.completedTasks[Utils.getTodayStr()] || []).length;
                const remaining = todayTasks.length - completed;
                
                if (remaining > 0) {
                    new Notification('📚 JEE Tracker', { 
                        body: `${remaining} tasks remaining today. Keep grinding! 💪`,
                        icon: '🎯'
                    });
                }
            }
        }, 2 * 60 * 60 * 1000); // Every 2 hours
    },
};

// Setup nav event listeners
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => App.navigate(item.dataset.page));
    });

    // Register PWA Service Worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker Registered!'))
            .catch(err => console.log('SW registration failed', err));
    }

    // Capture PWA install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        App.deferredInstallPrompt = e;
        const banner = document.getElementById('pwa-install-banner');
        if (banner) banner.style.display = 'block';
    });
    
    App.init();
});

// Also init immediately if DOM is already loaded
if (document.readyState !== 'loading') {
    setTimeout(() => App.init(), 0);
}
