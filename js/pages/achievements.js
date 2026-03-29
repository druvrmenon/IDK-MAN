// Achievements Page
const AchievementsPage = {
    render(data) {
        const earned = data.achievements || [];
        const levelInfo = Utils.getLevelFromXP(data.xp);

        return `
            <div class="page achievements-page">
                ${Components.pageHeader('🏆 Achievements', true)}
                
                <div class="streak-display animate-scale-pop">
                    <div class="streak-fire">🔥</div>
                    <div class="streak-count">${data.streak.current}</div>
                    <div class="streak-text">Day Streak</div>
                    <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:var(--space-sm);">Best: ${data.streak.max} days</div>
                </div>

                <div class="card card-gradient" style="text-align:center;margin-bottom:var(--space-lg);">
                    <div style="font-size:var(--text-sm);color:var(--text-muted);margin-bottom:4px;">LEVEL ${data.level}</div>
                    <div style="font-size:var(--text-2xl);font-weight:800;font-family:var(--font-mono);">${data.xp} XP</div>
                    ${Components.progressBar(Math.round((levelInfo.currentXP / levelInfo.requiredXP) * 100))}
                    <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:4px;">${levelInfo.currentXP} / ${levelInfo.requiredXP} XP to Level ${data.level + 1}</div>
                </div>

                <div class="section-header">
                    <span class="section-title">Badges</span>
                    <span style="font-size:var(--text-xs);color:var(--text-muted);">${earned.length}/${ACHIEVEMENTS.length} unlocked</span>
                </div>

                <div class="achievement-grid">
                    ${ACHIEVEMENTS.map(a => {
                        const unlocked = earned.includes(a.id);
                        return `
                            <div class="achievement-item ${unlocked ? '' : 'locked'} ${unlocked ? 'animate-bounce-in' : ''}">
                                <div class="achievement-icon">${a.icon}</div>
                                <div class="achievement-name">${a.name}</div>
                                <div style="font-size:10px;color:var(--text-muted);margin-top:2px;">${a.desc}</div>
                            </div>`;
                    }).join('')}
                </div>
            </div>`;
    },
};
