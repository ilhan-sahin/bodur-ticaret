/* ==========================================================================
   BODUR TİCARET — Etkileşimler: açılış sayacı, sayfa geçişleri, scroll reveal,
   parallax, 3B kart eğimi, manyetik butonlar, lightbox, mobil menü
   ========================================================================== */
document.documentElement.classList.remove('no-js');

document.addEventListener('DOMContentLoaded', () => {
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Hero başlığındaki kelimelere sıra numarası ver (kademeli açılış)
    $$('.split .word').forEach((w, i) => w.style.setProperty('--i', i));

    /* 1. Açılış sayacı */
    const pre = $('#preloader'), cnt = $('#preCount'), bar = $('.pre-bar i');
    let n = 0, loaded = document.readyState === 'complete';
    window.addEventListener('load', () => (loaded = true));
    const finish = () => {
        pre.classList.add('hidden');
        setTimeout(() => document.body.classList.remove('is-loading'), 350);
    };
    const tick = () => {
        // yüklenmediyse %90'da bekle, yüklendiyse hızla tamamla
        const cap = loaded ? 100 : 90;
        n = Math.min(cap, n + (loaded ? 4 : 1.6));
        cnt.textContent = Math.round(n);
        bar.style.width = n + '%';
        if (n >= 100) return setTimeout(finish, 250);
        requestAnimationFrame(tick);
    };
    if (reduce) { cnt.textContent = 100; finish(); } else tick();
    setTimeout(() => { if (!pre.classList.contains('hidden')) finish(); }, 6000); // güvenlik

    /* 2. Header: gizle/göster + scroll çizgisi */
    const header = $('#siteHeader'), prog = $('.scroll-progress');
    let lastY = 0, ticking = false;
    const onScroll = () => {
        const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
        prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        header.classList.toggle('scrolled', y > 40);
        const menuOpen = $('.main-nav').classList.contains('active');
        header.classList.toggle('hide', y > lastY && y > 400 && !menuOpen);
        lastY = y;
        parallax(y);
        ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

    /* 3. Parallax */
    const pBg = $('[data-parallax]'), pImg = $('[data-parallax-img]');
    function parallax(y) {
        if (reduce) return;
        if (pBg && y < innerHeight * 1.2) pBg.style.transform = `translate3d(0,${y * parseFloat(pBg.dataset.parallax)}px,0)`;
        if (pImg) {
            const r = pImg.parentElement.getBoundingClientRect();
            if (r.bottom > 0 && r.top < innerHeight) {
                const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
                pImg.style.transform = `translate3d(0,${p * -40 - 20}px,0)`;
            }
        }
    }

    /* 4. Scroll reveal */
    const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal, .reveal-left').forEach((el) => io.observe(el));

    /* 5. Aktif menü bağlantısı */
    const links = $$('.nav-link');
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => {
            const on = l.getAttribute('href') === '#' + e.target.id;
            l.classList.toggle('active', on);
            on ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current');
        });
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => spy.observe(s));

    /* 6. Mobil menü */
    const btn = $('.mobile-menu-btn'), nav = $('.main-nav');
    const setMenu = (open) => {
        nav.classList.toggle('active', open);
        btn.setAttribute('aria-expanded', open);
        btn.setAttribute('aria-label', open ? 'Menüyü Kapat' : 'Menüyü Aç');
    };
    btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

    /* 7. Sayfa içi geçişler: perde + kaydırma */
    const curtain = $('.curtain');
    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        const target = id.length > 1 && $(id);
        if (!target) return;
        e.preventDefault();
        setMenu(false);
        if (reduce) return target.scrollIntoView();
        curtain.className = 'curtain in';
        setTimeout(() => {
            target.scrollIntoView({ behavior: 'instant' });
            history.replaceState(null, '', id);
            curtain.className = 'curtain out';
            setTimeout(() => (curtain.className = 'curtain'), 700);
        }, 560);
    }));

    /* 8. Ürün kartları: 3B eğim + ışık takibi */
    if (fine && !reduce) {
        $$('.tilt').forEach((c) => {
            c.addEventListener('pointerenter', () => c.classList.add('tilting'));
            c.addEventListener('pointermove', (e) => {
                const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                c.style.transform = `rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 9}deg) translateY(-6px)`;
                c.style.setProperty('--mx', x * 100 + '%');
                c.style.setProperty('--my', y * 100 + '%');
            });
            c.addEventListener('pointerleave', () => { c.classList.remove('tilting'); c.style.transform = ''; });
        });

        /* 9. Manyetik butonlar */
        $$('.magnetic').forEach((b) => {
            b.addEventListener('pointermove', (e) => {
                const r = b.getBoundingClientRect();
                b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
            });
            b.addEventListener('pointerleave', () => (b.style.transform = ''));
        });

        /* 10. İmleç ışığı */
        const glow = $('.cursor-glow');
        let gx = 0, gy = 0, tx = 0, ty = 0;
        addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; glow.classList.add('on'); }, { passive: true });
        (function loop() { gx += (tx - gx) * .12; gy += (ty - gy) * .12; glow.style.transform = `translate3d(${gx}px,${gy}px,0)`; requestAnimationFrame(loop); })();
    }

    /* 12. Lightbox */
    const lb = $('#lightbox'), lbImg = $('img', lb);
    const closeLb = () => { lb.classList.remove('open'); setTimeout(() => (lb.hidden = true), 350); };
    $$('[data-lightbox]').forEach((a) => a.addEventListener('click', (e) => {
        e.preventDefault();
        lbImg.src = a.href;
        lbImg.alt = $('img', a).alt;
        lb.hidden = false;
        requestAnimationFrame(() => lb.classList.add('open'));
    }));
    lb.addEventListener('click', (e) => { if (e.target !== lbImg) closeLb(); });
    addEventListener('keydown', (e) => e.key === 'Escape' && !lb.hidden && closeLb());
});
