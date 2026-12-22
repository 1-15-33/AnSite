document.addEventListener('DOMContentLoaded', function() {
    const cube = document.getElementById('cube');
    if (cube) {
        let isHovering = false;
        function startAutoRotate() { cube.style.animation = 'spin 24s infinite linear'; cube.style.transform = ''; }
        function stopAutoRotate() { cube.style.animation = 'none'; }
        cube.addEventListener('mouseenter', () => { isHovering = true; stopAutoRotate(); });
        cube.addEventListener('mouseleave', () => { isHovering = false; startAutoRotate(); });
        document.addEventListener('mousemove', function(e) {
            if (!isHovering) return;
            const rect = cube.getBoundingClientRect();
            const cubeX = rect.left + rect.width / 2;
            const cubeY = rect.top + rect.height / 2;
            cube.style.transform = `rotateX(${-(e.clientY - cubeY) / rect.height * 40}deg) rotateY(${(e.clientX - cubeX) / rect.width * 40}deg)`;
        });
        startAutoRotate();
    }

    const gear = document.getElementById('supportGear');
    const popup = document.getElementById('supportPopup');
    if (gear && popup) {
        gear.addEventListener('click', function(e) { e.stopPropagation(); popup.classList.toggle('active'); });
        document.addEventListener('click', function(e) { if (!gear.contains(e.target)) popup.classList.remove('active'); });
    }

    const pageOrder = [
        'index.html', 'about.html', 'quotes.html', 'memes.html',
        'creativity.html', 'achievements.html', 'music.html',
        'surprise.html', 'gallery.html', 'updates.html', 
        'photos.html', 'gifts.html'
    ];

    const path = window.location.pathname;
    let currentPage = path.substring(path.lastIndexOf('/') + 1);
    if (currentPage === '' || currentPage === '/') currentPage = 'index.html';

    let currentIndex = pageOrder.indexOf(currentPage);

    if (currentIndex !== -1) {
        document.querySelectorAll('nav a').forEach(link => {
            const href = link.getAttribute('href');
            if (href && (href.includes(currentPage) || (currentPage === 'index.html' && href === 'index.html'))) {
                link.style.color = '#d4c5a0';
                link.style.borderBottomColor = '#d4c5a0';
            }
        });

        let isAnimating = false;
        function goToPage(direction) {
            if (isAnimating) return;
            const nextIndex = currentIndex + direction;
            if (nextIndex < 0 || nextIndex >= pageOrder.length) return;
            isAnimating = true;
            const target = pageOrder[nextIndex];

            let link = target;
            if (currentPage === 'index.html' && target !== 'index.html') link = 'pages/' + target;
            else if (currentPage !== 'index.html' && target === 'index.html') link = '../index.html';
            else if (currentPage !== 'index.html' && target !== 'index.html') link = target;

            document.body.style.transition = 'opacity 0.3s ease';
            document.body.style.opacity = '0';
            setTimeout(() => { window.location.href = link; }, 300);
        }

        const side = document.createElement('div');
        side.className = 'side-nav';
        side.innerHTML = `
            <button id="sideUp" title="Назад">↑</button>
            <div class="side-line"></div>
            <button id="sideDown" title="Вперёд">↓</button>
        `;
        document.body.appendChild(side);

        const upBtn = document.getElementById('sideUp');
        const downBtn = document.getElementById('sideDown');

        function updateSide() {
            if (upBtn) upBtn.disabled = currentIndex <= 0;
            if (downBtn) downBtn.disabled = currentIndex >= pageOrder.length - 1;
        }
        updateSide();

        if (upBtn) upBtn.addEventListener('click', () => goToPage(-1));
        if (downBtn) downBtn.addEventListener('click', () => goToPage(1));

        let touchStartY = 0;
        let touchStartTime = 0;

        document.body.style.touchAction = 'pan-y';

        window.addEventListener('touchstart', e => {
            touchStartY = e.changedTouches[0].screenY;
            touchStartTime = Date.now();
        }, { passive: true });

        window.addEventListener('touchend', e => {
            if (document.querySelector('.lightbox-overlay.active')) return;
            const touchEndY = e.changedTouches[0].screenY;
            const swipeDist = touchStartY - touchEndY;
            const swipeTime = Date.now() - touchStartTime;

            if (swipeTime > 500) return;
            if (Math.abs(swipeDist) < 50) return;

            const isAtBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
            const isAtTop = window.scrollY <= 20;
            const noScroll = document.body.scrollHeight <= window.innerHeight + 10;

            if (swipeDist > 0 && (isAtBottom || noScroll)) {
                goToPage(1);
            } else if (swipeDist < 0 && (isAtTop || noScroll)) {
                goToPage(-1);
            }
        }, { passive: true });

        let lastScrollTime = 0;
        window.addEventListener('wheel', function(e) {
            if (document.querySelector('.lightbox-overlay.active')) return;
            const now = Date.now();
            if (now - lastScrollTime < 1000) return;
            const isAtBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
            const isAtTop = window.scrollY <= 20;
            const noScroll = document.body.scrollHeight <= window.innerHeight + 10;

            if (e.deltaY > 0 && (isAtBottom || noScroll)) { lastScrollTime = now; goToPage(1); }
            else if (e.deltaY < 0 && (isAtTop || noScroll)) { lastScrollTime = now; goToPage(-1); }
        }, { passive: false });
    }

    try {
        if (window.innerWidth <= 768 && currentPage !== 'surprise.html') {
            const nav = document.querySelector('header nav');
            if (nav) {
                const btn = document.createElement('button');
                btn.textContent = '☰';
                btn.style.cssText = 'margin-left:auto;background:none;border:1px solid #2e3643;color:#d4c5a0;border-radius:10px;font-size:22px;padding:6px 12px;cursor:pointer;';
                nav.parentNode.insertBefore(btn, nav);

                nav.style.display = 'none';
                nav.style.flexDirection = 'column';
                nav.style.width = '100%';
                nav.style.gap = '10px';
                nav.style.padding = '10px 0';

                btn.addEventListener('click', function () {
                    nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
                });
            }
        }
    } catch (e) {}
});
