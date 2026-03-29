// Mock Test Tracker Page
const MockTestPage = {
    render(data) {
        const tests = data.mockTests || [];
        tests.sort((a, b) => new Date(b.date) - new Date(a.date));

        // Chart data
        const chartData = tests.slice().reverse().map(t => t.score);
        const chartLabels = tests.slice().reverse().map(t => Utils.formatDateShort(t.date));

        return `
            <div class="page mocktest-page">
                ${Components.pageHeader('📝 Mock Tests', true)}
                
                <button class="btn btn-primary btn-block" onclick="MockTestPage.showAdd()" style="margin-bottom:var(--space-lg);">
                    ➕ Log New Test
                </button>

                ${tests.length >= 2 ? `
                    <div class="section-header">
                        <span class="section-title">Score Trend</span>
                    </div>
                    <div class="chart-container">
                        <canvas id="mock-chart"></canvas>
                    </div>
                ` : ''}

                ${tests.length === 0 
                    ? Components.emptyState('📝', 'No mock tests logged yet. Take a test and log your score!')
                    : `
                        <div class="section-header">
                            <span class="section-title">Test History</span>
                            <span style="font-size:var(--text-xs);color:var(--text-muted);">${tests.length} tests</span>
                        </div>
                        ${tests.map(test => `
                            <div class="score-entry">
                                <div>
                                    <div style="font-weight:600;font-size:var(--text-sm);">${test.name || 'Mock Test'}</div>
                                    <div class="score-date">${Utils.formatDate(test.date)}</div>
                                </div>
                                <div style="text-align:right;">
                                    <div class="score-value" style="color:${test.score >= 180 ? 'var(--accent-success)' : test.score >= 120 ? 'var(--accent-warning)' : 'var(--accent-danger)'};">
                                        ${test.score}/${test.totalMarks || 300}
                                    </div>
                                    <div style="font-size:11px;color:var(--text-muted);">${Math.round(test.score / (test.totalMarks || 300) * 100)}%</div>
                                </div>
                            </div>
                        `).join('')}
                    `
                }
            </div>`;
    },

    afterRender() {
        const data = Storage.load();
        const tests = (data.mockTests || []).slice().reverse();
        if (tests.length >= 2) {
            setTimeout(() => {
                Components.drawLineChart(
                    'mock-chart',
                    tests.map(t => t.score),
                    tests.map(t => Utils.formatDateShort(t.date)),
                    '#6c5ce7'
                );
            }, 100);
        }
    },

    showAdd() {
        const content = Components.modal('Log Mock Test', `
            <div class="onboarding-field">
                <label>Test Name</label>
                <input type="text" id="mock-name" value="JEE Mock Test" placeholder="e.g., Allen Test Series #1">
            </div>
            <div class="onboarding-field">
                <label>Score</label>
                <input type="number" id="mock-score" placeholder="Your score" min="0" max="300">
            </div>
            <div class="onboarding-field">
                <label>Total Marks</label>
                <input type="number" id="mock-total" value="300" placeholder="300">
            </div>
            <div class="onboarding-field">
                <label>Date</label>
                <input type="date" id="mock-date" value="${Utils.getTodayStr()}">
            </div>
            <button class="btn btn-primary btn-block" onclick="MockTestPage.saveTest()">
                💾 Save Test
            </button>
        `, 'mock-modal');
        document.body.insertAdjacentHTML('beforeend', content);
    },

    saveTest() {
        const name = document.getElementById('mock-name').value.trim();
        const score = parseInt(document.getElementById('mock-score').value);
        const totalMarks = parseInt(document.getElementById('mock-total').value) || 300;
        const date = document.getElementById('mock-date').value;

        if (isNaN(score)) { Utils.showToast('Enter a valid score!', '⚠️'); return; }

        let data = Storage.load();
        data.mockTests.push({ id: Utils.uid(), name, score, totalMarks, date });
        data = Utils.addXP(data, 20);
        data = Utils.checkAchievements(data);
        Storage.save(data);
        document.getElementById('mock-modal')?.remove();
        Utils.showToast('Test logged! +20 XP', '📝');
        App.refresh();
    },
};
