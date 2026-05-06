/* ===== DATA ===== */
const videos = [
    { id:1, title:"POKER MOON", sub:"", tag:"KLING · 2026", poster:"", video:"Video/VID_1.mp4", vimeoId:"1189739219" },
    { id:2, title:"DIOR SAUVAGE", sub:"AI GENERATED", tag:"SEEDANCE · 2026", poster:"", video:"Video/VID_2.mp4", vimeoId:"1189739221" },
    { id:3, title:"JUNGLE COLA", sub:"", tag:"KLING + SEEDANCE · 2026", poster:"", video:"Video/VID_3.mp4", vimeoId:"1189739220" },
    { id:4, title:"CHUPA CHUPS", sub:"", tag:"SEEDANCE · 2026", poster:"", video:"Video/VID_4.mp4", vimeoId:"1189739261" },
    { id:5, title:"UGC MASK", sub:"", tag:"KLING + SEEDANCE · 2026", poster:"", video:"Video/VID_5.mp4", vimeoId:"1189739311" },
    { id:6, title:"UGC OUTFIT", sub:"", tag:"KLING + SEEDANCE · 2026", poster:"", video:"Video/VID_6.mp4", vimeoId:"1189739319" },
    { id:7, title:"LUXURY", sub:"", tag:"SEEDANCE · 2026", poster:"", video:"Video/VID_7.mp4?v=2", vimeoId:"1189766705" }
];

const creatives = [
    { id:1, name:"PORTRAIT 001", src:"Photo/IMG_1.jpg" },
    { id:2, name:"PORTRAIT 002", src:"Photo/IMG_2.jpg" },
    { id:3, name:"STUDIO LIGHT", src:"Photo/IMG_3.jpg" },
    { id:4, name:"EDITORIAL", src:"Photo/IMG_4.jpg" },
    { id:5, name:"CINEMATIC", src:"Photo/IMG_5.jpg" },
    { id:6, name:"FASHION LOOK", src:"Photo/IMG_6.jpg" },
    { id:7, name:"CONCEPT ART", src:"Photo/IMG_7.jpg" },
    { id:8, name:"FINAL RENDER", src:"Photo/IMG_8.jpg" },
    { id:9, name:"BEAUTY SHOT", src:"Photo/IMG_9.jpg" },
    { id:10, name:"AI PORTRAIT", src:"Photo/IMG_10.jpg" },
    { id:11, name:"ELEGANCE I", src:"Photo/IMG_11.jpg" },
    { id:12, name:"ELEGANCE II", src:"Photo/IMG_12.jpg" },
    { id:13, name:"FASHION", src:"Photo/IMG_13.jpg" },
    { id:14, name:"MMA CHAMPION", src:"Photo/IMG_14.jpg" },
    { id:15, name:"DARK FANTASY", src:"Photo/IMG_15.jpg" },
    { id:16, name:"AFRO BEAUTY", src:"Photo/IMG_16.jpg" },
    { id:17, name:"ARAB BEAUTY", src:"Photo/IMG_17.jpg" },
    { id:18, name:"SITTING I", src:"Photo/IMG_18.jpg" },
    { id:19, name:"SITTING II", src:"Photo/IMG_19.jpg" }
];

/* ===== DOM ===== */
const burger = document.getElementById('burger');
const mob = document.getElementById('mob');
const socials = document.getElementById('socials');
const snapContainer = document.getElementById('snapContainer');
const imgGrid = document.getElementById('imgGrid');
const vModal = document.getElementById('vModal');
const vmClose = document.getElementById('vmClose');
const vmTitle = document.getElementById('vmTitle');
const vmTag = document.getElementById('vmTag');
const vmPosterImg = document.getElementById('vmPosterImg');
const lb = document.getElementById('lb');
const lbX = document.getElementById('lbX');
const lbImg = document.getElementById('lbImg');

/* ===== CUSTOM CURSOR ===== */
const cursorDot = document.getElementById('cursorDot');
let cx = 0, cy = 0, dx = 0, dy = 0;

document.addEventListener('mousemove', e => {
    dx = e.clientX; dy = e.clientY;
});

function animateCursor() {
    cx += (dx - cx) * 0.15;
    cy += (dy - cy) * 0.15;
    cursorDot.style.left = cx + 'px';
    cursorDot.style.top = cy + 'px';
    requestAnimationFrame(animateCursor);
}
animateCursor();

if ('ontouchstart' in window) {
    cursorDot.style.display = 'none';
    document.body.style.cursor = 'auto';
}

/* ===== SCROLL TO TOP ===== */
const scrollTopBtn = document.getElementById('scrollTop');

scrollTopBtn.addEventListener('click', () => {
    const snap = document.getElementById('snapContainer');
    if (currentPage === 'videos' && snap) {
        snap.scrollTo({ top: 0, behavior: 'smooth' });
    }
    const imgPage = document.getElementById('pageImages');
    if (currentPage === 'images' && imgPage) {
        imgPage.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

/* ===== PAGE SWITCHING ===== */
let currentPage = 'videos';

function switchPage(page) {
    if (page === currentPage) return;
    currentPage = page;

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Show target page
    const target = {
        videos: 'pageVideos',
        images: 'pageImages',
        contacts: 'pageContacts'
    }[page];
    document.getElementById(target).classList.add('active');

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.dataset.page === page);
    });

    // Hide socials & scroll-top on contacts
    socials.classList.toggle('hidden', page === 'contacts');
    scrollTopBtn.classList.toggle('page-hidden', page === 'contacts');

    // Re-trigger image animations when switching to images
    if (page === 'images') {
        setTimeout(setupImageObserver, 100);
    }

    // Close mobile menu
    burger.classList.remove('open');
    mob.classList.remove('open');
    document.body.style.overflow = '';
}

// Nav link clicks
document.querySelectorAll('.nav-link, .mob-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        switchPage(link.dataset.page);
    });
});

// Logo click -> videos
document.querySelector('.nav-name').addEventListener('click', e => {
    e.preventDefault();
    switchPage('videos');
});

/* ===== BURGER ===== */
burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mob.classList.toggle('open');
    document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
});

/* ===== RENDER VIDEOS (fullscreen snap blocks) ===== */
function renderVideos() {
    snapContainer.innerHTML = videos.map((v, i) => `
        <div class="vb" data-vid="${v.id}">
            <video class="vb-media" src="${v.video || ''}" poster="${v.poster}" muted loop playsinline preload="auto"></video>
            <div class="vb-grad"></div>
            <div class="vb-play"><svg width="26" height="26" viewBox="0 0 24 24" fill="white"><polygon points="6,3 20,12 6,21"/></svg></div>
            <span class="vb-num">${String(i+1).padStart(2,'0')}</span>
            <div class="vb-info">
                <div class="vb-title">${v.title}</div>
                <div class="vb-sub">${v.sub}</div>
                <div class="vb-tag">${v.tag}</div>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.vb').forEach(block => {
        block.addEventListener('click', () => openModal(parseInt(block.dataset.vid)));
    });

    setupVideoObserver();
}

/* ===== RENDER IMAGES ===== */
function renderImages() {
    imgGrid.innerHTML = creatives.map((c, i) => `
        <div class="img-card" data-delay="${i*50}">
            <img src="${c.src}" alt="${c.name}" loading="lazy">
            <div class="ic-ov"><span class="ic-name">${c.name}</span></div>
        </div>
    `).join('');

    document.querySelectorAll('.img-card').forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img');
            openLB(img.src, img.alt);
        });
    });
}

/* ===== VIDEO IN-VIEW OBSERVER (autoplay + Ken Burns) ===== */
function setupVideoObserver() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            const vid = e.target.querySelector('video');
            if (e.isIntersecting) {
                e.target.classList.add('in-view');
                if (vid) vid.play().catch(() => {});
            } else {
                e.target.classList.remove('in-view');
                if (vid) { vid.pause(); vid.currentTime = 0; }
            }
        });
    }, { threshold: 0.4, root: snapContainer });

    document.querySelectorAll('.vb').forEach(b => obs.observe(b));
}

/* ===== IMAGE OBSERVER ===== */
function setupImageObserver() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const d = parseInt(e.target.dataset.delay) || 0;
                setTimeout(() => e.target.classList.add('vis'), d);
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll('.img-card').forEach(c => {
        c.classList.remove('vis');
        obs.observe(c);
    });
}

/* ===== MODAL (Vimeo embed with sound) ===== */
function openModal(id) {
    const v = videos.find(x => x.id === id);
    if (!v) return;
    vmTitle.textContent = v.title;
    vmTag.textContent = v.tag;

    const modalBody = document.querySelector('.vm-body');

    if (v.vimeoId) {
        // Vimeo iframe embed — autoplay with sound, clean UI
        modalBody.innerHTML = `
            <iframe class="vm-vimeo"
                src="https://player.vimeo.com/video/${v.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&quality=1080p"
                frameborder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowfullscreen
                style="width:100%;aspect-ratio:9/16;max-height:82vh;border-radius:12px;background:#000">
            </iframe>
        `;
    } else {
        // Fallback: local video
        modalBody.innerHTML = `
            <video class="vm-video" controls playsinline autoplay style="width:100%;max-height:80vh;border-radius:12px;background:#000;outline:none">
                <source src="${v.video}" type="video/mp4">
            </video>
        `;
    }

    vModal.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    vModal.classList.remove('open');
    document.body.style.overflow = '';
    // Stop Vimeo or local video
    const modalBody = document.querySelector('.vm-body');
    modalBody.innerHTML = '';
}
vmClose.addEventListener('click', closeModal);
vModal.addEventListener('click', e => { if (e.target === vModal) closeModal(); });

/* ===== LIGHTBOX ===== */
function openLB(src, alt) {
    lbImg.src = src; lbImg.alt = alt || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeLB() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
}
lbX.addEventListener('click', closeLB);
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
document.addEventListener('keydown', e => { if (e.key==='Escape'){closeModal();closeLB()} });

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderVideos();
    renderImages();
    setupImageObserver();

    // Show scroll-top button when scrolled down
    const snap = document.getElementById('snapContainer');
    if (snap) {
        snap.addEventListener('scroll', () => {
            scrollTopBtn.classList.toggle('visible', snap.scrollTop > window.innerHeight * 0.5);
        });
    }
    const imgPage = document.getElementById('pageImages');
    if (imgPage) {
        imgPage.addEventListener('scroll', () => {
            scrollTopBtn.classList.toggle('visible', imgPage.scrollTop > 400);
        });
    }
});
