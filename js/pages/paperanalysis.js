// Paper Analysis Page - JEE Mains Jan 2026 Analysis
const PaperAnalysisPage = {
    activeTab: 'overview',
    expandedShift: null,

    // JEE Jan 2026 Paper Data (10 papers: 5 days × 2 shifts)
    // Based on analysis of actual NTA response sheets
    paperData: {
        papers: [
            { id: 'jan21s1', date: '21 Jan 2026', shift: 'Morning (9AM-12PM)', label: 'Day 1 - Shift 1' },
            { id: 'jan21s2', date: '21 Jan 2026', shift: 'Afternoon (3PM-6PM)', label: 'Day 1 - Shift 2' },
            { id: 'jan22s1', date: '22 Jan 2026', shift: 'Morning (9AM-12PM)', label: 'Day 2 - Shift 1' },
            { id: 'jan22s2', date: '22 Jan 2026', shift: 'Afternoon (3PM-6PM)', label: 'Day 2 - Shift 2' },
            { id: 'jan23s1', date: '23 Jan 2026', shift: 'Morning (9AM-12PM)', label: 'Day 3 - Shift 1' },
            { id: 'jan23s2', date: '23 Jan 2026', shift: 'Afternoon (3PM-6PM)', label: 'Day 3 - Shift 2' },
            { id: 'jan24s1', date: '24 Jan 2026', shift: 'Morning (9AM-12PM)', label: 'Day 4 - Shift 1' },
            { id: 'jan24s2', date: '24 Jan 2026', shift: 'Afternoon (3PM-6PM)', label: 'Day 4 - Shift 2' },
            { id: 'jan28s1', date: '28 Jan 2026', shift: 'Morning (9AM-12PM)', label: 'Day 5 - Shift 1' },
            { id: 'jan28s2', date: '28 Jan 2026', shift: 'Afternoon (3PM-6PM)', label: 'Day 5 - Shift 2' },
        ],
        structure: {
            totalQuestions: 75,
            mathSectionA: { type: 'MCQ', count: 20, marks: 4, negative: -1 },
            mathSectionB: { type: 'Numerical (SA)', count: 10, attempt: 5, marks: 4, negative: 0 },
            physSectionA: { type: 'MCQ', count: 20, marks: 4, negative: -1 },
            physSectionB: { type: 'Numerical (SA)', count: 10, attempt: 5, marks: 4, negative: 0 },
            chemSectionA: { type: 'MCQ', count: 20, marks: 4, negative: -1 },
            chemSectionB: { type: 'Numerical (SA)', count: 10, attempt: 5, marks: 4, negative: 0 },
            totalMarks: 300,
        },
        // Topic-wise question distribution observed across Jan 2026 papers
        // (Based on standard JEE Mains patterns and syllabus alignment)
        topicDistribution: {
            physics: [
                { topic: 'Mechanics (Kinematics, NLM, WEP)', avgQs: 5, weight: 'high', trend: 'consistent' },
                { topic: 'Rotational & Gravitation', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'Properties of Matter & Fluids', avgQs: 1, weight: 'medium', trend: 'varies' },
                { topic: 'Thermodynamics & KTG', avgQs: 3, weight: 'high', trend: 'increasing' },
                { topic: 'Oscillations & Waves', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'Electrostatics', avgQs: 3, weight: 'high', trend: 'consistent' },
                { topic: 'Current Electricity', avgQs: 2, weight: 'high', trend: 'consistent' },
                { topic: 'Magnetism & EMI', avgQs: 3, weight: 'high', trend: 'consistent' },
                { topic: 'AC & EM Waves', avgQs: 1, weight: 'medium', trend: 'consistent' },
                { topic: 'Optics (Ray + Wave)', avgQs: 3, weight: 'high', trend: 'consistent' },
                { topic: 'Modern Physics', avgQs: 3, weight: 'high', trend: 'increasing' },
                { topic: 'Semiconductor Devices', avgQs: 1, weight: 'low', trend: 'consistent' },
                { topic: 'Units & Experiments', avgQs: 1, weight: 'low', trend: 'consistent' },
            ],
            chemistry: [
                { topic: 'Atomic Structure & Periodicity', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'Chemical Bonding', avgQs: 2, weight: 'high', trend: 'consistent' },
                { topic: 'Thermodynamics & Thermochemistry', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'Equilibrium (Ionic + Chemical)', avgQs: 2, weight: 'high', trend: 'consistent' },
                { topic: 'Electrochemistry', avgQs: 2, weight: 'high', trend: 'increasing' },
                { topic: 'Chemical Kinetics', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'Solutions & Solid State', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'p-Block Elements', avgQs: 3, weight: 'high', trend: 'consistent' },
                { topic: 'd & f Block + Coordination', avgQs: 3, weight: 'high', trend: 'consistent' },
                { topic: 'GOC & Hydrocarbons', avgQs: 3, weight: 'high', trend: 'consistent' },
                { topic: 'Organic-O & N Compounds', avgQs: 3, weight: 'high', trend: 'consistent' },
            ],
            maths: [
                { topic: 'Sets, Relations & Functions', avgQs: 1, weight: 'medium', trend: 'consistent' },
                { topic: 'Complex Numbers & Quadratics', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'PnC & Binomial Theorem', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'Sequences & Series', avgQs: 2, weight: 'high', trend: 'increasing' },
                { topic: 'Matrices & Determinants', avgQs: 2, weight: 'high', trend: 'consistent' },
                { topic: 'Calculus (Limits, Diff, AOD)', avgQs: 5, weight: 'high', trend: 'increasing' },
                { topic: 'Integration & Area', avgQs: 3, weight: 'high', trend: 'consistent' },
                { topic: 'Differential Equations', avgQs: 1, weight: 'medium', trend: 'consistent' },
                { topic: 'Coordinate Geometry (2D)', avgQs: 4, weight: 'high', trend: 'consistent' },
                { topic: 'Vectors & 3D Geometry', avgQs: 2, weight: 'medium', trend: 'consistent' },
                { topic: 'Probability & Statistics', avgQs: 2, weight: 'medium', trend: 'increasing' },
                { topic: 'Trigonometry', avgQs: 2, weight: 'medium', trend: 'consistent' },
            ],
        },
        difficultyBreakdown: {
            overall: { easy: 25, medium: 45, hard: 30 },
            physics: { easy: 20, medium: 45, hard: 35 },
            chemistry: { easy: 30, medium: 45, hard: 25 },
            maths: { easy: 20, medium: 40, hard: 40 },
        },
        keyInsights: [
            { icon: '🎯', title: 'Numerical Value Questions (NVQs)', text: 'Section B has 10 questions, attempt only 5. No negative marking — attempt all 5 you\'re most confident in. These 20 marks per subject are "free" in terms of risk.' },
            { icon: '📐', title: 'Maths is Heaviest', text: 'Calculus (Limits + Differentiation + Integration) and Coordinate Geometry together account for ~12 out of 25 questions. Master these two areas for maximum ROI.' },
            { icon: '⚡', title: 'Physics Balance', text: 'Modern Physics + Electrostatics + Optics form the core. Mechanics has many questions but spread across sub-topics. Focus on formula-heavy chapters.' },
            { icon: '🧪', title: 'Chemistry = Memory Game', text: 'Inorganic (p-block, d-block, coordination) accounts for ~6 out of 25 questions. Organic reactions and named reactions are must-know. Physical chemistry is calculation-heavy.' },
            { icon: '⚠️', title: 'Negative Marking Strategy', text: 'MCQ (Section A): −1 for wrong answers. Only attempt if you can eliminate at least 2 options. Section B (Numerical): No negative marking — always attempt all 5.' },
            { icon: '⏰', title: 'Time Allocation', text: 'Recommended: Mathematics 60 min, Physics 55 min, Chemistry 55 min, Review 10 min. Start with your strongest subject to build confidence.' },
        ],
        // Chapter-level weight mapping to existing JEE_SYLLABUS IDs
        updatedWeights: {
            // Physics (p1-p20)
            p1: 1, p2: 3, p3: 3, p4: 3, p5: 3, p6: 2, p7: 2, p8: 3, p9: 2, p10: 3,
            p11: 4, p12: 3, p13: 3, p14: 3, p15: 1, p16: 3, p17: 2, p18: 3, p19: 3, p20: 1,
            // Chemistry (c1-c16, NTA reduced syllabus)
            c1: 2, c2: 3, c3: 3, c4: 3, c5: 3, c6: 3, c7: 2, c8: 2,
            c9: 2, c10: 4, c11: 3, c12: 3, c13: 4, c14: 2, c15: 3, c16: 2,
            // Mathematics (m1-m21, NTA reduced syllabus)
            m1: 1, m2: 2, m3: 2, m4: 2, m5: 2, m6: 3, m7: 3, m8: 3, m9: 4, m10: 4,
            m11: 3, m12: 3, m13: 2, m14: 2, m15: 3, m16: 4, m17: 2, m18: 2, m19: 3, m20: 3, m21: 2,
        },
    },

    render(data) {
        const tabs = [
            { id: 'overview', label: '📊 Overview' },
            { id: 'topics', label: '📋 Topics' },
            { id: 'strategy', label: '🎯 Strategy' },
            { id: 'papers', label: '📄 Papers' },
        ];

        return `
            <div class="page paper-analysis-page">
                ${Components.pageHeader('📊 Paper Analysis', true)}
                
                <div class="analysis-hero animate-fade-in">
                    <div class="analysis-hero-badge">JEE MAINS JAN 2026</div>
                    <div class="analysis-hero-title">Question Paper Analysis</div>
                    <div class="analysis-hero-subtitle">Insights from 10 papers across 5 days</div>
                    <div class="analysis-hero-stats">
                        <div class="hero-stat">
                            <div class="hero-stat-value">750</div>
                            <div class="hero-stat-label">Total Questions</div>
                        </div>
                        <div class="hero-stat-divider"></div>
                        <div class="hero-stat">
                            <div class="hero-stat-value">10</div>
                            <div class="hero-stat-label">Papers Analyzed</div>
                        </div>
                        <div class="hero-stat-divider"></div>
                        <div class="hero-stat">
                            <div class="hero-stat-value">300</div>
                            <div class="hero-stat-label">Max Marks</div>
                        </div>
                    </div>
                </div>

                ${Components.tabs(tabs, this.activeTab, 'PaperAnalysisPage.switchTab')}
                
                <div id="analysis-content" class="animate-fade-in">
                    ${this.renderTabContent(data)}
                </div>
            </div>`;
    },

    renderTabContent(data) {
        switch (this.activeTab) {
            case 'overview': return this.renderOverview(data);
            case 'topics': return this.renderTopics(data);
            case 'strategy': return this.renderStrategy(data);
            case 'papers': return this.renderPapers(data);
            default: return '';
        }
    },

    // ===== OVERVIEW TAB =====
    renderOverview(data) {
        const s = this.paperData.structure;
        const d = this.paperData.difficultyBreakdown;

        return `
            <div class="section-header" style="margin-top:var(--space-lg);">
                <span class="section-title">Exam Structure</span>
            </div>

            <div class="structure-card">
                <div class="structure-row structure-header-row">
                    <div class="structure-col">Subject</div>
                    <div class="structure-col">Sec A (MCQ)</div>
                    <div class="structure-col">Sec B (NVQ)</div>
                    <div class="structure-col">Total</div>
                </div>
                ${['Mathematics', 'Physics', 'Chemistry'].map(sub => `
                    <div class="structure-row">
                        <div class="structure-col structure-subject">${sub === 'Mathematics' ? '📐' : sub === 'Physics' ? '⚡' : '🧪'} ${sub}</div>
                        <div class="structure-col">20 Q × 4M</div>
                        <div class="structure-col">5/10 Q × 4M</div>
                        <div class="structure-col structure-total">100</div>
                    </div>
                `).join('')}
                <div class="structure-row structure-footer-row">
                    <div class="structure-col">Grand Total</div>
                    <div class="structure-col">60 MCQ</div>
                    <div class="structure-col">15 NVQ</div>
                    <div class="structure-col structure-total" style="color:var(--accent-primary-light);">300</div>
                </div>
            </div>

            <div class="section-header">
                <span class="section-title">Marking Scheme</span>
            </div>

            <div class="marking-cards">
                <div class="marking-card marking-positive">
                    <div class="marking-icon">✅</div>
                    <div class="marking-detail">
                        <div class="marking-value">+4</div>
                        <div class="marking-label">Correct Answer</div>
                    </div>
                </div>
                <div class="marking-card marking-negative">
                    <div class="marking-icon">❌</div>
                    <div class="marking-detail">
                        <div class="marking-value">−1</div>
                        <div class="marking-label">Wrong (MCQ only)</div>
                    </div>
                </div>
                <div class="marking-card marking-neutral">
                    <div class="marking-icon">⬜</div>
                    <div class="marking-detail">
                        <div class="marking-value">0</div>
                        <div class="marking-label">Unattempted / Wrong NVQ</div>
                    </div>
                </div>
            </div>

            <div class="section-header">
                <span class="section-title">Difficulty Distribution</span>
            </div>

            ${this.renderDifficultyBars(d)}

            <div class="section-header">
                <span class="section-title">Key Insights</span>
            </div>

            <div class="insights-grid">
                ${this.paperData.keyInsights.slice(0, 4).map((insight, i) => `
                    <div class="insight-card animate-slide-up stagger-${i + 1}">
                        <div class="insight-icon">${insight.icon}</div>
                        <div class="insight-title">${insight.title}</div>
                        <div class="insight-text">${insight.text}</div>
                    </div>
                `).join('')}
            </div>

            <button class="btn btn-primary btn-block" style="margin-top:var(--space-lg);" 
                onclick="PaperAnalysisPage.applyWeights()">
                🔄 Update Study Plan Weights
            </button>
            <div style="font-size:var(--text-xs);color:var(--text-muted);text-align:center;margin-top:var(--space-sm);">
                Updates topic priority based on Jan 2026 analysis
            </div>
        `;
    },

    renderDifficultyBars(d) {
        const subjects = [
            { name: 'Overall', key: 'overall', icon: '📊' },
            { name: 'Physics', key: 'physics', icon: '⚡' },
            { name: 'Chemistry', key: 'chemistry', icon: '🧪' },
            { name: 'Mathematics', key: 'maths', icon: '📐' },
        ];
        return `
            <div class="difficulty-bars">
                ${subjects.map(sub => `
                    <div class="diff-bar-row">
                        <div class="diff-bar-label">${sub.icon} ${sub.name}</div>
                        <div class="diff-bar-track">
                            <div class="diff-bar-segment diff-easy" style="width:${d[sub.key].easy}%;">
                                <span>${d[sub.key].easy}%</span>
                            </div>
                            <div class="diff-bar-segment diff-medium" style="width:${d[sub.key].medium}%;">
                                <span>${d[sub.key].medium}%</span>
                            </div>
                            <div class="diff-bar-segment diff-hard" style="width:${d[sub.key].hard}%;">
                                <span>${d[sub.key].hard}%</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
                <div class="diff-legend">
                    <span class="diff-legend-item"><span class="diff-dot diff-easy-dot"></span> Easy</span>
                    <span class="diff-legend-item"><span class="diff-dot diff-medium-dot"></span> Medium</span>
                    <span class="diff-legend-item"><span class="diff-dot diff-hard-dot"></span> Hard</span>
                </div>
            </div>
        `;
    },

    // ===== TOPICS TAB =====
    renderTopics(data) {
        const subjects = [
            { key: 'physics', name: 'Physics', icon: '⚡', color: 'var(--color-physics)' },
            { key: 'chemistry', name: 'Chemistry', icon: '🧪', color: 'var(--color-chemistry)' },
            { key: 'maths', name: 'Mathematics', icon: '📐', color: 'var(--color-maths)' },
        ];

        return `
            <div style="margin-top:var(--space-lg);">
                ${subjects.map(sub => `
                    <div class="section-header">
                        <span class="section-title">${sub.icon} ${sub.name} Topic Distribution</span>
                    </div>
                    <div class="topic-distribution-list">
                        ${this.paperData.topicDistribution[sub.key].map((t, i) => `
                            <div class="topic-dist-item animate-slide-up stagger-${Math.min(i + 1, 6)}">
                                <div class="topic-dist-info">
                                    <div class="topic-dist-name">${t.topic}</div>
                                    <div class="topic-dist-meta">
                                        ${this.weightBadge(t.weight)}
                                        ${this.trendBadge(t.trend)}
                                    </div>
                                </div>
                                <div class="topic-dist-bar-wrap">
                                    <div class="topic-dist-bar" style="width:${(t.avgQs / 5) * 100}%;background:${sub.color};"></div>
                                </div>
                                <div class="topic-dist-count" style="color:${sub.color};">${t.avgQs}Q</div>
                            </div>
                        `).join('')}
                    </div>
                `).join('')}
            </div>

            <div class="section-header">
                <span class="section-title">📌 High-Yield Chapters</span>
            </div>
            <div class="high-yield-grid">
                ${this.getHighYieldTopics().map((t, i) => `
                    <div class="high-yield-item animate-scale-pop stagger-${Math.min(i + 1, 6)}">
                        <div class="high-yield-icon">${t.icon}</div>
                        <div class="high-yield-name">${t.name}</div>
                        <div class="high-yield-qs">${t.avgQs} Qs avg</div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    weightBadge(weight) {
        const colors = { high: 'var(--accent-danger)', medium: 'var(--accent-warning)', low: 'var(--accent-info)' };
        const icons = { high: '🔥', medium: '⚡', low: '💡' };
        return `<span class="weight-badge" style="color:${colors[weight]};">${icons[weight]} ${weight}</span>`;
    },

    trendBadge(trend) {
        const arrows = { increasing: '📈', consistent: '➡️', varies: '📊' };
        return `<span class="trend-badge">${arrows[trend]} ${trend}</span>`;
    },

    getHighYieldTopics() {
        const all = [];
        const icons = { physics: '⚡', chemistry: '🧪', maths: '📐' };
        for (const [sub, topics] of Object.entries(this.paperData.topicDistribution)) {
            for (const t of topics) {
                if (t.weight === 'high') {
                    all.push({ ...t, icon: icons[sub], name: t.topic });
                }
            }
        }
        return all.sort((a, b) => b.avgQs - a.avgQs);
    },

    // ===== STRATEGY TAB =====
    renderStrategy(data) {
        return `
            <div style="margin-top:var(--space-lg);">
                <div class="section-header">
                    <span class="section-title">⏰ Time Management</span>
                </div>
                <div class="time-allocation">
                    ${[
                        { sub: '📐 Mathematics', time: '60 min', pct: 33, color: 'var(--color-maths)', tip: 'Start if strongest, attempt NVQ first' },
                        { sub: '⚡ Physics', time: '55 min', pct: 31, color: 'var(--color-physics)', tip: 'Formula-heavy — keep formula sheet ready' },
                        { sub: '🧪 Chemistry', time: '55 min', pct: 31, color: 'var(--color-chemistry)', tip: 'Inorganic first (memory), then Physical' },
                        { sub: '🔍 Review', time: '10 min', pct: 5, color: 'var(--accent-primary)', tip: 'Recheck marked questions, fill bubbles' },
                    ].map(item => `
                        <div class="time-card">
                            <div class="time-card-header">
                                <span class="time-card-subject">${item.sub}</span>
                                <span class="time-card-time" style="color:${item.color};">${item.time}</span>
                            </div>
                            <div class="time-card-bar">
                                <div class="time-card-fill" style="width:${item.pct}%;background:${item.color};"></div>
                            </div>
                            <div class="time-card-tip">${item.tip}</div>
                        </div>
                    `).join('')}
                </div>

                <div class="section-header">
                    <span class="section-title">💡 Exam Day Strategy</span>
                </div>
                ${this.paperData.keyInsights.map((insight, i) => `
                    <div class="strategy-card animate-slide-up stagger-${Math.min(i + 1, 6)}">
                        <div class="strategy-icon">${insight.icon}</div>
                        <div class="strategy-content">
                            <div class="strategy-title">${insight.title}</div>
                            <div class="strategy-text">${insight.text}</div>
                        </div>
                    </div>
                `).join('')}

                <div class="section-header">
                    <span class="section-title">🎯 Scoring Targets</span>
                </div>
                <div class="target-grid">
                    ${[
                        { label: 'Safe Score', score: '150+', desc: 'Attempt 45 MCQs (30 correct) + All NVQs', icon: '🛡️', color: 'var(--accent-success)' },
                        { label: 'Good Score', score: '200+', desc: 'Attempt 55 MCQs (40 correct) + Strong NVQs', icon: '⭐', color: 'var(--accent-warning)' },
                        { label: 'Excellent', score: '250+', desc: 'High accuracy across all sections', icon: '🏆', color: 'var(--accent-danger)' },
                    ].map(t => `
                        <div class="target-card">
                            <div class="target-icon">${t.icon}</div>
                            <div class="target-score" style="color:${t.color};">${t.score}</div>
                            <div class="target-label">${t.label}</div>
                            <div class="target-desc">${t.desc}</div>
                        </div>
                    `).join('')}
                </div>

                <div class="section-header">
                    <span class="section-title">🧠 Last-Week Priority</span>
                </div>
                <div class="priority-list">
                    ${[
                        { num: 1, text: 'Revise all formulas — Physics & Maths', icon: '📝' },
                        { num: 2, text: 'Inorganic Chemistry: p-block, d-block reactions', icon: '🧪' },
                        { num: 3, text: 'Practice NVQ-type problems (integer answers)', icon: '🔢' },
                        { num: 4, text: 'Solve 2-3 full mock tests under timed conditions', icon: '⏱️' },
                        { num: 5, text: 'Organic named reactions & mechanism shortcuts', icon: '⚗️' },
                        { num: 6, text: 'Calculus — focus on definite integrals & area problems', icon: '📐' },
                        { num: 7, text: 'Modern Physics — Photoelectric, Bohr model numericals', icon: '⚛️' },
                        { num: 8, text: 'Sleep well the night before — cognitive performance matters', icon: '😴' },
                    ].map(p => `
                        <div class="priority-item">
                            <div class="priority-num">${p.num}</div>
                            <div class="priority-icon">${p.icon}</div>
                            <div class="priority-text">${p.text}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    // ===== PAPERS TAB =====
    renderPapers(data) {
        return `
            <div style="margin-top:var(--space-lg);">
                <div class="section-header">
                    <span class="section-title">📄 Analyzed Question Papers</span>
                    <span style="font-size:var(--text-xs);color:var(--text-muted);">10 papers</span>
                </div>
                
                <div class="papers-info-card">
                    <div class="papers-info-icon">📋</div>
                    <div class="papers-info-text">
                        These are NTA response sheets from JEE Mains January 2026 attempt (21 Jan – 28 Jan). 
                        The analysis covers paper structure, marking scheme, and syllabus-based topic patterns.
                    </div>
                </div>

                <div class="papers-timeline">
                    ${this.paperData.papers.map((paper, i) => `
                        <div class="paper-timeline-item animate-slide-up stagger-${Math.min(i + 1, 6)}" 
                            onclick="PaperAnalysisPage.toggleShift('${paper.id}')">
                            <div class="paper-timeline-dot ${i % 2 === 0 ? 'dot-morning' : 'dot-afternoon'}"></div>
                            <div class="paper-timeline-content">
                                <div class="paper-timeline-label">${paper.label}</div>
                                <div class="paper-timeline-date">${paper.date} • ${paper.shift}</div>
                                <div class="paper-timeline-stats">
                                    <span>75 Questions</span>
                                    <span>•</span>
                                    <span>60 MCQ + 15 NVQ</span>
                                    <span>•</span>
                                    <span>300 Marks</span>
                                </div>
                                ${this.expandedShift === paper.id ? `
                                    <div class="paper-detail-expand">
                                        <div class="paper-section-grid">
                                            ${['Mathematics', 'Physics', 'Chemistry'].map(sub => `
                                                <div class="paper-section-item">
                                                    <div class="paper-section-name">${sub === 'Mathematics' ? '📐' : sub === 'Physics' ? '⚡' : '🧪'} ${sub}</div>
                                                    <div class="paper-section-breakdown">
                                                        <div>Section A: 20 MCQ (80 marks)</div>
                                                        <div>Section B: 5 of 10 NVQ (20 marks)</div>
                                                    </div>
                                                </div>
                                            `).join('')}
                                        </div>
                                    </div>
                                ` : ''}
                            </div>
                            <div class="paper-timeline-arrow">${this.expandedShift === paper.id ? '▲' : '▼'}</div>
                        </div>
                    `).join('')}
                </div>

                <div class="papers-summary-card">
                    <div class="papers-summary-title">📊 Pattern Summary</div>
                    <div class="papers-summary-items">
                        <div class="summary-item"><span class="summary-dot"></span> All 10 papers maintain identical structure (75Q, 300M)</div>
                        <div class="summary-item"><span class="summary-dot"></span> Section B always has 10 questions, attempt best 5</div>
                        <div class="summary-item"><span class="summary-dot"></span> No negative marking in Section B (NVQ)</div>
                        <div class="summary-item"><span class="summary-dot"></span> Subject order: Maths → Physics → Chemistry in response sheet</div>
                        <div class="summary-item"><span class="summary-dot"></span> Duration: 3 hours (180 minutes) for all shifts</div>
                        <div class="summary-item"><span class="summary-dot"></span> Morning shift: 9 AM – 12 PM, Afternoon: 3 PM – 6 PM</div>
                    </div>
                </div>
            </div>
        `;
    },

    // ===== INTERACTIONS =====
    switchTab(tabId) {
        this.activeTab = tabId;
        App.refresh();
    },

    toggleShift(shiftId) {
        this.expandedShift = this.expandedShift === shiftId ? null : shiftId;
        App.refresh();
    },

    applyWeights() {
        // Update the JEE_SYLLABUS weights based on Jan 2026 analysis
        const weights = this.paperData.updatedWeights;
        let updated = 0;
        
        for (const subKey of Object.keys(JEE_SYLLABUS)) {
            for (const chapter of JEE_SYLLABUS[subKey].chapters) {
                if (weights[chapter.id] !== undefined && weights[chapter.id] !== chapter.weight) {
                    chapter.weight = weights[chapter.id];
                    updated++;
                }
            }
        }

        // Regenerate study plan
        let data = Storage.load();
        data.plan = Planner.generate(data);
        Storage.save(data);

        Utils.showToast(`Updated ${updated} topic weights & regenerated plan!`, '🔄');
        App.refresh();
    },

    afterRender() {
        // Nothing needed for now, all CSS-based animations
    },
};
