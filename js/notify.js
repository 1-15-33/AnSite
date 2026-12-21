(function () {
    const FORMSPREE_URL = 'https://formspree.io/f/ВСТАВЬ_СВОЙ_ID';
    const PREFIX = 'anya_seen_';

    function send(message, extra) {
        try {
            fetch(FORMSPREE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({
                    message: message,
                    page: location.pathname,
                    time: new Date().toLocaleString('ru-RU'),
                    ...extra
                })
            }).catch(() => {});
        } catch (e) {}
    }

    function isSeen(key) {
        try { return localStorage.getItem(PREFIX + key) === '1'; } catch (e) { return false; }
    }

    function markSeen(key) {
        try { localStorage.setItem(PREFIX + key, '1'); } catch (e) {}
    }

    function reportOnce(key, message) {
        if (isSeen(key)) return;
        markSeen(key);
        send(message, { event: key });
        document.querySelectorAll('.new-badge[data-key="' + key + '"]').forEach(function (b) {
            b.remove();
        });
    }

    window.anyaReportOnce = reportOnce;
    window.anyaIsSeen = isSeen;

    document.addEventListener('DOMContentLoaded', function () {
        const path = location.pathname;

        if (path.includes('gallery.html')) reportOnce('gallery', 'Аня открыла Галерею (анимированные фото/видео)');
        if (path.includes('surprise.html')) reportOnce('surprise', 'Аня открыла Сюрприз');
        if (path.includes('surprise-games.html')) reportOnce('game', 'Аня запустила игру «Небесный Проход»');
        if (path.includes('music.html')) reportOnce('music', 'Аня открыла Музыку');
        if (path.includes('privacy.html')) reportOnce('privacy', 'Аня открыла Политику конфиденциальности');
        if (path.includes('terms.html')) reportOnce('terms', 'Аня открыла Пользовательское соглашение');
        if (path.includes('quotes.html')) reportOnce('quotes', 'Аня открыла Цитаты');
        if (path.includes('achievements.html')) reportOnce('achievements', 'Аня открыла Достижения');
        if (path.includes('creativity.html')) reportOnce('creativity', 'Аня открыла Творчество');
        if (path.includes('about.html')) reportOnce('about', 'Аня открыла Обо мне');
        if (path.includes('memes.html')) reportOnce('memes', 'Аня открыла Мемы');

        const bgm = document.getElementById('bgm');
        if (bgm) {
            bgm.addEventListener('play', function () {
                reportOnce('game-music', 'Аня включила музыку в игре');
            });
        }

        document.querySelectorAll('audio').forEach(function (a, i) {
            a.addEventListener('play', function () {
                reportOnce('song-' + i, 'Аня начала слушать трек №' + (i + 1));
            });
            a.addEventListener('ended', function () {
                send('Аня дослушала трек №' + (i + 1) + ' до конца', { event: 'song-ended-' + i });
            });
        });

        document.querySelectorAll('.new-badge[data-key]').forEach(function (b) {
            if (isSeen(b.dataset.key)) b.remove();
        });
    });
})(); 
