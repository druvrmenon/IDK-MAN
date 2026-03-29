// Subjects Page
const SubjectsPage = {
    expandedSubject: null,

    render(data) {
        return `
            <div class="page subjects-page">
                ${Components.pageHeader('📚 Subjects')}
                ${Object.keys(JEE_SYLLABUS).map(key => this.renderSubjectCard(key, data)).join('')}
            </div>`;
    },

    renderSubjectCard(subKey, data) {
        const sub = JEE_SYLLABUS[subKey];
        const progress = Utils.getSubjectProgress(data, subKey);
        const strength = data.subjects[subKey]?.strength || 'decent';
        const expanded = this.expandedSubject === subKey;
        const completedCount = sub.chapters.filter(ch => data.topicStatus[ch.id] === 'done').length;

        return `
            <div class="subject-card animate-slide-up" onclick="SubjectsPage.toggle('${subKey}')">
                <div class="subject-card-header">
                    <div class="subject-card-name">
                        <div class="subject-card-icon" style="background:${sub.gradient};color:white;">${sub.icon}</div>
                        ${sub.name}
                    </div>
                    <div style="text-align:right;">
                        <div style="font-size:var(--text-lg);font-weight:800;font-family:var(--font-mono);color:var(--color-${sub.color});">${progress}%</div>
                        <div style="font-size:var(--text-xs);color:var(--text-muted);">${completedCount}/${sub.chapters.length} topics</div>
                    </div>
                </div>
                ${Components.progressBar(progress, `progress-${subKey}`)}
                <div style="display:flex;gap:var(--space-sm);margin-top:var(--space-sm);">
                    ${Components.badge(strength, strength === 'weak' ? 'hard' : strength === 'decent' ? 'medium' : 'easy')}
                    <span style="font-size:11px;color:var(--text-muted);line-height:2;">
                        ${expanded ? '▲ Collapse' : '▼ View Topics'}
                    </span>
                </div>
                ${expanded ? this.renderTopics(sub, data) : ''}
            </div>`;
    },

    renderTopics(sub, data) {
        return `
            <div class="topic-list" onclick="event.stopPropagation();">
                ${sub.chapters.map(ch => {
                    const done = data.topicStatus[ch.id] === 'done';
                    const diff = data.topicDifficulty[ch.id] || ch.difficulty;
                    return `
                        <div class="topic-item">
                            <div class="custom-checkbox ${done ? 'checked' : ''}" 
                                style="width:18px;height:18px;border-radius:4px;margin-right:var(--space-sm);flex-shrink:0;"
                                onclick="SubjectsPage.toggleTopic('${ch.id}')"></div>
                            <span class="topic-name" style="${done ? 'text-decoration:line-through;color:var(--text-muted);' : ''}">${ch.name}</span>
                            <div style="display:flex;gap:4px;align-items:center;">
                                <select class="topic-difficulty" style="background:transparent;border:none;font-size:10px;color:var(--text-muted);padding:2px;width:65px;"
                                    onchange="SubjectsPage.setDifficulty('${ch.id}', this.value)" onclick="event.stopPropagation();">
                                    <option value="easy" ${diff === 'easy' ? 'selected' : ''}>Easy</option>
                                    <option value="medium" ${diff === 'medium' ? 'selected' : ''}>Medium</option>
                                    <option value="hard" ${diff === 'hard' ? 'selected' : ''}>Hard</option>
                                </select>
                                ${Components.badge(diff, diff)}
                            </div>
                        </div>`;
                }).join('')}
            </div>`;
    },

    toggle(subKey) {
        this.expandedSubject = this.expandedSubject === subKey ? null : subKey;
        App.refresh();
    },

    toggleTopic(topicId) {
        let data = Storage.load();
        if (data.topicStatus[topicId] === 'done') {
            delete data.topicStatus[topicId];
        } else {
            data.topicStatus[topicId] = 'done';
            data = Utils.updateStreak(data);
            data = Utils.addXP(data, 15);
            Utils.showToast('+15 XP! Topic mastered!', '🎯');
        }
        data = Utils.checkAchievements(data);
        Storage.save(data);
        App.refresh();
    },

    setDifficulty(topicId, difficulty) {
        let data = Storage.load();
        data.topicDifficulty[topicId] = difficulty;
        Storage.save(data);
        Utils.showToast(`Difficulty updated to ${difficulty}`, '📊');
    },
};
