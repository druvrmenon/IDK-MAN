const CACHE_NAME = 'jee-tracker-v1';
const ASSETS = [
    './',
    './index.html',
    './styles/variables.css',
    './styles/base.css',
    './styles/components.css',
    './styles/animations.css',
    './styles/pages.css',
    './js/data.js',
    './js/storage.js',
    './js/utils.js',
    './js/planner.js',
    './js/components.js',
    './js/app.js',
    './js/pages/dashboard.js',
    './js/pages/calendar.js',
    './js/pages/today.js',
    './js/pages/subjects.js',
    './js/pages/timer.js',
    './js/pages/notes.js',
    './js/pages/flashcards.js',
    './js/pages/mocktest.js',
    './js/pages/paperanalysis.js',
    './js/pages/achievements.js',
    './js/pages/settings.js',
    './js/pages/more.js',
    './js/pages/weekly-report.js',
    './js/pages/goals.js'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((res) => {
            return res || fetch(e.request);
        })
    );
});
