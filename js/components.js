// Reusable UI Components
const Components = {
    progressRing(percent, size = 160) {
        const radius = (size / 2) - 8;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percent / 100) * circumference;

        return `
            <div class="progress-ring-container" style="width:${size}px;height:${size}px;">
                <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
                    <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#6c5ce7"/>
                            <stop offset="100%" stop-color="#a29bfe"/>
                        </linearGradient>
                    </defs>
                    <circle class="progress-ring-bg" cx="${size/2}" cy="${size/2}" r="${radius}"/>
                    <circle class="progress-ring-fill" cx="${size/2}" cy="${size/2}" r="${radius}"
                        stroke-dasharray="${circumference}"
                        stroke-dashoffset="${offset}"/>
                </svg>
                <div class="progress-ring-text">
                    <span class="progress-ring-value">${percent}%</span>
                    <span class="progress-ring-label">Complete</span>
                </div>
            </div>`;
    },

    progressBar(percent, colorClass = 'progress-primary') {
        return `
            <div class="progress-bar ${colorClass}">
                <div class="progress-fill" style="width:${percent}%"></div>
            </div>`;
    },

    badge(text, type) {
        return `<span class="badge badge-${type}">${text}</span>`;
    },

    statCard(value, label, icon = '') {
        return `
            <div class="stat-card animate-scale-pop">
                ${icon ? `<div style="font-size:24px;margin-bottom:4px;">${icon}</div>` : ''}
                <div class="stat-value">${value}</div>
                <div class="stat-label">${label}</div>
            </div>`;
    },

    checkbox(id, label, checked, onChange, subjectColor = '') {
        return `
            <div class="checkbox-wrapper" onclick="${onChange}" id="check-${id}">
                <div class="custom-checkbox ${checked ? 'checked' : ''}" style="${subjectColor ? `border-color: var(--color-${subjectColor});` : ''}"></div>
                <span class="checkbox-label ${checked ? 'completed' : ''}">${label}</span>
            </div>`;
    },

    modal(title, content, id = 'modal') {
        return `
            <div class="modal-overlay" id="${id}" onclick="if(event.target===this)this.remove()">
                <div class="modal-content">
                    <div class="modal-handle"></div>
                    <h3 style="margin-bottom:var(--space-lg);">${title}</h3>
                    ${content}
                </div>
            </div>`;
    },

    pageHeader(title, showBack = false, backPage = 'more') {
        return `
            <div class="page-header">
                ${showBack ? `<button class="back-btn" onclick="App.navigate('${backPage}')">←</button>` : ''}
                <h1>${title}</h1>
            </div>`;
    },

    emptyState(icon, text) {
        return `
            <div class="empty-state">
                <div class="empty-state-icon">${icon}</div>
                <div class="empty-state-text">${text}</div>
            </div>`;
    },

    tabs(items, activeId, onClickFn) {
        return `
            <div class="tabs">
                ${items.map(item => `
                    <button class="tab ${item.id === activeId ? 'active' : ''}" 
                        onclick="${onClickFn}('${item.id}')">${item.label}</button>
                `).join('')}
            </div>`;
    },

    toggle(id, active, onChange) {
        return `<div class="toggle ${active ? 'active' : ''}" id="toggle-${id}" onclick="${onChange}"></div>`;
    },

    drawLineChart(canvasId, data, labels, color = '#6c5ce7') {
        requestAnimationFrame(() => {
            const canvas = document.getElementById(canvasId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            const rect = canvas.parentElement.getBoundingClientRect();
            canvas.width = rect.width - 32;
            canvas.height = rect.height - 32;

            const w = canvas.width;
            const h = canvas.height;
            const padding = 30;
            const chartW = w - padding * 2;
            const chartH = h - padding * 2;

            ctx.clearRect(0, 0, w, h);

            if (data.length < 2) return;

            const max = Math.max(...data, 1);
            const min = Math.min(...data, 0);
            const range = max - min || 1;

            // Grid
            ctx.strokeStyle = 'rgba(108,92,231,0.1)';
            ctx.lineWidth = 1;
            for (let i = 0; i <= 4; i++) {
                const y = padding + (chartH / 4) * i;
                ctx.beginPath();
                ctx.moveTo(padding, y);
                ctx.lineTo(w - padding, y);
                ctx.stroke();
            }

            // Line
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';

            const points = data.map((val, i) => ({
                x: padding + (chartW / (data.length - 1)) * i,
                y: padding + chartH - ((val - min) / range) * chartH,
            }));

            ctx.moveTo(points[0].x, points[0].y);
            for (let i = 1; i < points.length; i++) {
                ctx.lineTo(points[i].x, points[i].y);
            }
            ctx.stroke();

            // Fill
            ctx.lineTo(points[points.length - 1].x, padding + chartH);
            ctx.lineTo(points[0].x, padding + chartH);
            ctx.closePath();
            const gradient = ctx.createLinearGradient(0, padding, 0, padding + chartH);
            gradient.addColorStop(0, color + '40');
            gradient.addColorStop(1, color + '00');
            ctx.fillStyle = gradient;
            ctx.fill();

            // Dots
            points.forEach((p, i) => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.fill();
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                ctx.stroke();
            });

            // Labels
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-muted');
            ctx.font = '10px Inter';
            ctx.textAlign = 'center';
            if (labels) {
                points.forEach((p, i) => {
                    if (labels[i]) ctx.fillText(labels[i], p.x, h - 5);
                });
            }
        });
    },
};
