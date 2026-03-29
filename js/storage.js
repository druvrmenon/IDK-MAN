// Local Storage Engine
const Storage = {
    KEY: 'jee_tracker_pro',

    load() {
        try {
            const raw = localStorage.getItem(this.KEY);
            if (!raw) return { ...DEFAULT_DATA };
            const data = JSON.parse(raw);
            // Merge with defaults for any missing fields
            return this.merge(DEFAULT_DATA, data);
        } catch (e) {
            console.error('Storage load error:', e);
            return { ...DEFAULT_DATA };
        }
    },

    save(data) {
        try {
            localStorage.setItem(this.KEY, JSON.stringify(data));
        } catch (e) {
            console.error('Storage save error:', e);
        }
    },

    merge(defaults, data) {
        const result = { ...defaults };
        for (const key of Object.keys(data)) {
            if (data[key] !== null && typeof data[key] === 'object' && !Array.isArray(data[key]) && typeof defaults[key] === 'object' && !Array.isArray(defaults[key])) {
                result[key] = this.merge(defaults[key], data[key]);
            } else {
                result[key] = data[key];
            }
        }
        return result;
    },

    reset() {
        localStorage.removeItem(this.KEY);
        return { ...DEFAULT_DATA };
    },

    export() {
        return JSON.stringify(this.load(), null, 2);
    },

    import(jsonStr) {
        try {
            const data = JSON.parse(jsonStr);
            this.save(data);
            return true;
        } catch (e) {
            return false;
        }
    }
};
