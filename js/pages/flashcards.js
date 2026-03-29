// Flashcards Page
const FlashcardsPage = {
    currentIndex: 0,
    isFlipped: false,
    mode: 'browse', // browse, review, create

    render(data) {
        const cards = data.flashcards || [];

        return `
            <div class="page flashcards-page">
                ${Components.pageHeader('🃏 Flashcards', true)}
                
                ${Components.tabs([
                    { id: 'browse', label: 'Browse' },
                    { id: 'review', label: 'Review' },
                    { id: 'create', label: '+ Create' },
                ], this.mode, 'FlashcardsPage.setMode')}

                ${this.mode === 'create' ? this.renderCreate() : ''}
                ${this.mode === 'browse' ? this.renderBrowse(cards) : ''}
                ${this.mode === 'review' ? this.renderReview(cards) : ''}
            </div>`;
    },

    setMode(mode) {
        this.mode = mode;
        this.currentIndex = 0;
        this.isFlipped = false;
        App.refresh();
    },

    renderCreate() {
        return `
            <div class="card">
                <div class="onboarding-field">
                    <label>Subject</label>
                    <select id="fc-subject">
                        <option value="physics">⚡ Physics</option>
                        <option value="chemistry">🧪 Chemistry</option>
                        <option value="maths">📐 Mathematics</option>
                    </select>
                </div>
                <div class="onboarding-field">
                    <label>Question / Front</label>
                    <textarea id="fc-front" rows="3" placeholder="What is Newton's first law?"></textarea>
                </div>
                <div class="onboarding-field">
                    <label>Answer / Back</label>
                    <textarea id="fc-back" rows="3" placeholder="An object at rest stays at rest..."></textarea>
                </div>
                <button class="btn btn-primary btn-block" onclick="FlashcardsPage.createCard()">
                    ✨ Create Flashcard
                </button>
            </div>`;
    },

    renderBrowse(cards) {
        if (cards.length === 0) return Components.emptyState('🃏', 'No flashcards yet. Create some!');

        return `
            <div style="margin-bottom:var(--space-md);font-size:var(--text-sm);color:var(--text-muted);text-align:center;">
                ${cards.length} cards total
            </div>
            ${cards.map((card, i) => `
                <div class="note-card" style="border-left-color:var(--color-${card.subject});" onclick="FlashcardsPage.startReview(${i})">
                    <div style="display:flex;justify-content:space-between;align-items:start;">
                        <div class="note-title">${card.front.substring(0, 50)}${card.front.length > 50 ? '...' : ''}</div>
                        ${Components.badge(JEE_SYLLABUS[card.subject]?.name || card.subject, card.subject)}
                    </div>
                    <div class="note-meta">
                        Reviewed ${card.reviewCount || 0} times
                        <span style="float:right;cursor:pointer;" onclick="event.stopPropagation();FlashcardsPage.deleteCard('${card.id}')">🗑️</span>
                    </div>
                </div>
            `).join('')}`;
    },

    renderReview(cards) {
        if (cards.length === 0) return Components.emptyState('🃏', 'No cards to review. Create some first!');

        const card = cards[this.currentIndex % cards.length];
        return `
            <div style="text-align:center;margin-bottom:var(--space-md);">
                <span style="font-size:var(--text-sm);color:var(--text-muted);">
                    Card ${(this.currentIndex % cards.length) + 1} of ${cards.length}
                </span>
            </div>

            <div class="flashcard ${this.isFlipped ? 'flipped' : ''}" onclick="FlashcardsPage.flip()">
                <div class="flashcard-inner">
                    <div class="flashcard-front">
                        <div style="font-size:var(--text-xs);color:var(--text-muted);margin-bottom:var(--space-md);">
                            ${JEE_SYLLABUS[card.subject]?.icon || ''} ${JEE_SYLLABUS[card.subject]?.name || ''}
                        </div>
                        <div style="font-size:var(--text-lg);font-weight:600;">${card.front}</div>
                        <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:var(--space-lg);">Tap to reveal</div>
                    </div>
                    <div class="flashcard-back">
                        <div style="font-size:var(--text-xs);color:var(--accent-success);margin-bottom:var(--space-md);">ANSWER</div>
                        <div style="font-size:var(--text-base);">${card.back}</div>
                    </div>
                </div>
            </div>

            <div style="display:flex;gap:var(--space-md);margin-top:var(--space-lg);">
                <button class="btn btn-secondary btn-block" onclick="FlashcardsPage.prev()">← Prev</button>
                <button class="btn btn-primary btn-block" onclick="FlashcardsPage.next()">Next →</button>
            </div>`;
    },

    flip() {
        this.isFlipped = !this.isFlipped;
        if (this.isFlipped) {
            let data = Storage.load();
            const card = data.flashcards[this.currentIndex % data.flashcards.length];
            if (card) {
                card.reviewCount = (card.reviewCount || 0) + 1;
                card.lastReviewed = new Date().toISOString();
                Storage.save(data);
            }
        }
        App.refresh();
    },

    next() {
        const data = Storage.load();
        this.currentIndex = (this.currentIndex + 1) % data.flashcards.length;
        this.isFlipped = false;
        App.refresh();
    },

    prev() {
        const data = Storage.load();
        this.currentIndex = (this.currentIndex - 1 + data.flashcards.length) % data.flashcards.length;
        this.isFlipped = false;
        App.refresh();
    },

    startReview(index) {
        this.currentIndex = index;
        this.isFlipped = false;
        this.mode = 'review';
        App.refresh();
    },

    createCard() {
        const subject = document.getElementById('fc-subject').value;
        const front = document.getElementById('fc-front').value.trim();
        const back = document.getElementById('fc-back').value.trim();

        if (!front || !back) { Utils.showToast('Fill in both sides!', '⚠️'); return; }

        let data = Storage.load();
        data.flashcards.push({
            id: Utils.uid(),
            subject,
            front,
            back,
            reviewCount: 0,
            createdAt: new Date().toISOString(),
        });
        data = Utils.addXP(data, 10);
        data = Utils.checkAchievements(data);
        Storage.save(data);
        Utils.showToast('Flashcard created! +10 XP', '🃏');
        App.refresh();
    },

    deleteCard(id) {
        let data = Storage.load();
        data.flashcards = data.flashcards.filter(c => c.id !== id);
        Storage.save(data);
        Utils.showToast('Card deleted', '🗑️');
        App.refresh();
    },
};
