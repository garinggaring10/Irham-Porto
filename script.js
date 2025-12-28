document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CUSTOM CURSOR & HOVER EFFECT
    const cursor = document.getElementById('custom-cursor');
    // Hanya aktif di desktop
    if (window.innerWidth > 768 && cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Effect hover (kursor membesar)
        const interactiveElements = document.querySelectorAll('a, button, .glass-panel, .img-placeholder, .close-btn, img');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
        });
    }

    // 2. BACKGROUND SWAP ON SCROLL (FOTO 1 -> FOTO 2)
    window.addEventListener('scroll', () => {
        const bg1 = document.getElementById('bg-1');
        const bg2 = document.getElementById('bg-2');
        const scrollPosition = window.scrollY;
        const triggerPoint = window.innerHeight * 0.5; // Ganti saat scroll 50% layar

        if (bg1 && bg2) {
            if (scrollPosition > triggerPoint) {
                // Masuk ke About/Works: Tampilkan Foto 2
                bg1.classList.remove('active');
                bg2.classList.add('active');
            } else {
                // Balik ke Home: Tampilkan Foto 1
                bg1.classList.add('active');
                bg2.classList.remove('active');
            }
        }
    });

    // 3. SMOOTH BLOB MOVEMENT
    const blobsContainer = document.getElementById('blobs-container');
    if (blobsContainer) {
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX - window.innerWidth / 2;
            const mouseY = e.clientY - window.innerHeight / 2;
            const speedX = 0.02; 
            const speedY = 0.02;
            const posX = mouseX * -speedX;
            const posY = mouseY * -speedY;
            blobsContainer.style.transform = `translate(${posX}px, ${posY}px)`;
        });
    }

    // 4. SCROLL REVEAL ANIMATION
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    const hiddenElements = document.querySelectorAll('.scroll-reveal');
    hiddenElements.forEach((el) => observer.observe(el));
});

// --- BOOT SCREEN ---
window.addEventListener('load', () => {
    const bootScreen = document.getElementById('boot-screen');
    const body = document.body;

    setTimeout(() => {
        bootScreen.style.opacity = '0';
        bootScreen.style.visibility = 'hidden';
        body.classList.remove('hidden-scroll');
        body.classList.add('content-visible');
    }, 1200); 
});

// --- MODAL & LIGHTBOX FUNCTIONS ---
function openModal() {
    const modal = document.getElementById("contactModal");
    if (modal) { modal.style.display = "flex"; setTimeout(() => { modal.classList.add("active"); }, 10); }
}
function closeModal() {
    const modal = document.getElementById("contactModal");
    if (modal) { modal.classList.remove("active"); setTimeout(() => { modal.style.display = "none"; }, 400); }
}
function openPortfolio() {
    const modal = document.getElementById("portfolioModal");
    if (modal) { modal.style.display = "flex"; setTimeout(() => { modal.classList.add("active"); }, 10); }
}
function closePortfolio() {
    const modal = document.getElementById("portfolioModal");
    if (modal) { modal.classList.remove("active"); setTimeout(() => { modal.style.display = "none"; }, 400); }
}
function openLightbox(src) {
    const lightbox = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImage');
    if (lightbox && img) { img.src = src; lightbox.style.display = 'flex'; setTimeout(() => { lightbox.classList.add('active'); }, 10); }
}
function closeLightbox() {
    const lightbox = document.getElementById('lightboxModal');
    if (lightbaox) { lightbox.classList.remove('active'); setTimeout(() => { lightbox.style.display = 'none'; }, 300); }
}

window.onclick = function(event) {
    const contactModal = document.getElementById("contactModal");
    const portfolioModal = document.getElementById("portfolioModal");
    const lightboxModal = document.getElementById("lightboxModal");
    if (event.target == contactModal) closeModal();
    if (event.target == portfolioModal) closePortfolio();
    if (event.target == lightboxModal) closeLightbox();
}