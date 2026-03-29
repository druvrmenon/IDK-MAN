// Notes Page
const NotesPage = {
    editing: null,
    filter: 'all',

    render(data) {
        let notes = data.notes || [];
        if (this.filter !== 'all') {
            notes = notes.filter(n => n.subject === this.filter);
        }
        notes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

        return `
            <div class="page notes-page">
                ${Components.pageHeader('📓 Notes', true)}
                
                ${Components.tabs([
                    { id: 'all', label: 'All' },
                    { id: 'physics', label: '⚡ Phy' },
                    { id: 'chemistry', label: '🧪 Chem' },
                    { id: 'maths', label: '📐 Math' },
                ], this.filter, 'NotesPage.setFilter')}

                <button class="btn btn-primary btn-block" onclick="NotesPage.showEditor()" style="margin-bottom:var(--space-lg);">
                    ✏️ New Note
                </button>

                ${notes.length === 0 
                    ? Components.emptyState('📝', 'No notes yet. Create your first note!')
                    : notes.map(note => `
                        <div class="note-card" onclick="NotesPage.showEditor('${note.id}')">
                            <div style="display:flex;justify-content:space-between;align-items:start;">
                                <div class="note-title">${note.title || 'Untitled'}</div>
                                ${Components.badge(JEE_SYLLABUS[note.subject]?.name || note.subject, note.subject)}
                            </div>
                            <div class="note-preview">${note.content.substring(0, 80)}${note.content.length > 80 ? '...' : ''}</div>
                            <div class="note-meta">${Utils.formatDate(note.updatedAt)}</div>
                        </div>
                    `).join('')
                }
            </div>`;
    },

    setFilter(filter) {
        this.filter = filter;
        App.refresh();
    },

    showEditor(noteId = null) {
        let data = Storage.load();
        let note = noteId ? data.notes.find(n => n.id === noteId) : null;
        
        const content = Components.modal('Note Editor', `
            <div class="onboarding-field">
                <label>Title</label>
                <input type="text" id="note-title" value="${note ? note.title : ''}" placeholder="Note title...">
            </div>
            <div class="onboarding-field">
                <label>Subject</label>
                <select id="note-subject">
                    <option value="physics" ${note?.subject === 'physics' ? 'selected' : ''}>⚡ Physics</option>
                    <option value="chemistry" ${note?.subject === 'chemistry' ? 'selected' : ''}>🧪 Chemistry</option>
                    <option value="maths" ${note?.subject === 'maths' ? 'selected' : ''}>📐 Mathematics</option>
                </select>
            </div>
            <div class="onboarding-field">
                <label>Content</label>
                <textarea id="note-content" rows="8" placeholder="Write your note here...">${note ? note.content : ''}</textarea>
            </div>
            <div style="display:flex;gap:var(--space-sm);">
                <button class="btn btn-primary btn-block" onclick="NotesPage.saveNote('${noteId || ''}')">💾 Save</button>
                ${noteId ? `<button class="btn btn-danger" onclick="NotesPage.deleteNote('${noteId}')">🗑️</button>` : ''}
            </div>
        `, 'note-modal');

        document.body.insertAdjacentHTML('beforeend', content);
    },

    saveNote(noteId) {
        const title = document.getElementById('note-title').value.trim();
        const subject = document.getElementById('note-subject').value;
        const content = document.getElementById('note-content').value.trim();

        if (!content) { Utils.showToast('Please write something!', '⚠️'); return; }

        let data = Storage.load();
        if (noteId) {
            const note = data.notes.find(n => n.id === noteId);
            if (note) {
                note.title = title || 'Untitled';
                note.subject = subject;
                note.content = content;
                note.updatedAt = new Date().toISOString();
            }
        } else {
            data.notes.push({
                id: Utils.uid(),
                title: title || 'Untitled',
                subject,
                content,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            });
            data = Utils.addXP(data, 10);
        }
        data = Utils.checkAchievements(data);
        Storage.save(data);
        document.getElementById('note-modal')?.remove();
        Utils.showToast('Note saved!', '📝');
        App.refresh();
    },

    deleteNote(noteId) {
        let data = Storage.load();
        data.notes = data.notes.filter(n => n.id !== noteId);
        Storage.save(data);
        document.getElementById('note-modal')?.remove();
        Utils.showToast('Note deleted', '🗑️');
        App.refresh();
    },
};
