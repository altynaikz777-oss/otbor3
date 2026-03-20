/* ============================================
   CinemaHub — JavaScript Starter
   API Config + Helper Functions + TODO blocks
   ============================================ */

// ============================================
// API CONFIGURATION
// ============================================
const CONFIG = {
    API_KEY: 'def197fd36dd23cd1dae1280e65e2087',  // ⚠️ TMDB API Key
    BASE_URL: 'https://api.themoviedb.org/3',
    IMG_BASE: 'https://image.tmdb.org/t/p',
    POSTER_SIZE: 'w500',
    BACKDROP_SIZE: 'w1280',
    PROFILE_SIZE: 'w185',
};

// ============================================
// 💡 ПОДСКАЗКА: Как делать запросы к API
// ============================================
//
// Пример 1 — Получить популярные фильмы:
//
//   fetch(`${CONFIG.BASE_URL}/movie/popular?api_key=${CONFIG.API_KEY}`)
//     .then(res => res.json())
//     .then(data => {
//       console.log(data.results);  // массив фильмов
//     });
//
// Пример 2 — Поиск по названию:
//
//   fetch(`${CONFIG.BASE_URL}/search/multi?api_key=${CONFIG.API_KEY}&query=batman`)
//     .then(res => res.json())
//     .then(data => console.log(data.results));
//
// Пример 3 — Получить постер:
//
//   const posterURL = `${CONFIG.IMG_BASE}/${CONFIG.POSTER_SIZE}${movie.poster_path}`;
//   // → https://image.tmdb.org/t/p/w500/abc123.jpg
//
// ============================================

// ============================================
// ✍️ ПИШИ КОД НИЖЕ
// ============================================
// С этого момента всю логику (fetch, render, events) ты пишешь сам.
// Удачи! 🚀

console.log('🎬 Задание WorldSkills CinemaHub запущено!');
