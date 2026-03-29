// More Menu Page
const MorePage = {
    render(data) {
        return `
            <div class="page more-page">
                ${Components.pageHeader('📱 More')}
                
                <div class="more-menu">
                    <div class="more-item animate-scale-pop stagger-1" onclick="App.navigate('timer')">
                        <div class="more-item-icon">⏱️</div>
                        <div class="more-item-name">Pomodoro Timer</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-2" onclick="App.navigate('notes')">
                        <div class="more-item-icon">📓</div>
                        <div class="more-item-name">Notes</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-3" onclick="App.navigate('flashcards')">
                        <div class="more-item-icon">🃏</div>
                        <div class="more-item-name">Flashcards</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-4" onclick="App.navigate('mocktest')">
                        <div class="more-item-icon">📝</div>
                        <div class="more-item-name">Mock Tests</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-5" onclick="App.navigate('paperanalysis')" style="border:1px solid rgba(108,92,231,0.25);background:var(--gradient-card);">
                        <div class="more-item-icon">📊</div>
                        <div class="more-item-name">Paper Analysis</div>
                        <div style="font-size:9px;color:var(--accent-primary-light);font-weight:700;letter-spacing:0.5px;">JAN 2026</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-6" onclick="App.navigate('achievements')">
                        <div class="more-item-icon">🏆</div>
                        <div class="more-item-name">Achievements</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-6" onclick="App.navigate('weekly-report')">
                        <div class="more-item-icon">📈</div>
                        <div class="more-item-name">Weekly Report</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-5" onclick="App.navigate('goals')">
                        <div class="more-item-icon">🎯</div>
                        <div class="more-item-name">Goals</div>
                    </div>
                    <div class="more-item animate-scale-pop stagger-6" onclick="App.navigate('settings')">
                        <div class="more-item-icon">⚙️</div>
                        <div class="more-item-name">Settings</div>
                    </div>
                </div>

                <div class="card card-gradient" style="margin-top:var(--space-xl);text-align:center;">
                    <div style="font-size:var(--text-sm);color:var(--text-muted);margin-bottom:4px;">Study Streak</div>
                    <div style="font-size:36px;">🔥</div>
                    <div style="font-size:var(--text-2xl);font-weight:800;font-family:var(--font-mono);">${data.streak.current} days</div>
                    <div style="font-size:var(--text-xs);color:var(--text-muted);">Keep it going!</div>
                </div>
            </div>`;
    },
};
