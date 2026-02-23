import { menuData, combos, galleryImages } from './data.js';

/**
 * PRODUCTION CONFIGURATION
 * Replace the placeholders below with actual business details.
 */
const CONFIG = {
    phone: "9100000000", // Format: 91XXXXXXXXXX
    instagram: "arocaffe.hyd",
    whatsappMsg: "Hi ARO CAFFÈ! I would like to place an order."
};

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const navbar = document.getElementById('navbar');
    const menuGrid = document.getElementById('menu-grid');
    const comboGrid = document.getElementById('combo-grid');
    const galleryMasonry = document.getElementById('gallery-masonry');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenu = document.getElementById('close-menu');
    const musicBtn = document.getElementById('music-toggle');
    const themeBtn = document.getElementById('theme-toggle');
    const audio = document.getElementById('cafe-audio');


    document.querySelectorAll('a[href*="[INSERT_PHONE_HERE]"]').forEach(el => {
        el.href = el.href.replace('[INSERT_PHONE_HERE]', CONFIG.phone);
        if (el.innerText.includes('Call:')) {
            el.innerText = `Call: +91 ${CONFIG.phone}`;
        }
    });
    document.querySelectorAll('a[href*="[INSERT_HANDLE_HERE]"]').forEach(el => {
        el.href = el.href.replace('[INSERT_HANDLE_HERE]', CONFIG.instagram);
    });


    let isPlaying = false;
    musicBtn.addEventListener('click', () => {
        if (!isPlaying) {
            audio.play().catch(e => console.log("Audio play blocked by browser. User interaction required."));
            musicBtn.innerHTML = `<i data-lucide="pause" class="w-5 h-5"></i>`;
            musicBtn.classList.add('animate-pulse');
        } else {
            audio.pause();
            musicBtn.innerHTML = `<i data-lucide="music" class="w-5 h-5"></i>`;
            musicBtn.classList.remove('animate-pulse');
        }
        isPlaying = !isPlaying;
        lucide.createIcons();
    });


    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeBtn.innerHTML = isLight ? `<i data-lucide="sun"></i>` : `<i data-lucide="moon"></i>`;
        lucide.createIcons();
    });


    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });


    menuData.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'glass-card overflow-hidden group rounded-xl section-reveal';
        card.innerHTML = `
            <div class="h-56 overflow-hidden relative">
                <img src="${cat.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${cat.category}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <h3 class="absolute bottom-4 left-6 text-2xl font-serif text-[#D4AF37]">${cat.category}</h3>
            </div>
            <div class="p-6">
                <div class="space-y-5">
                    ${cat.items.map(item => `
                        <div class="group/item">
                            <div class="flex justify-between items-baseline mb-1">
                                <span class="font-semibold text-sm group-hover/item:text-[#D4AF37] transition-colors">${item.name}</span>
                                <div class="flex-grow border-b border-white/10 mx-3 border-dotted"></div>
                                <span class="text-[#D4AF37] font-serif font-bold">₹${item.price}</span>
                            </div>
                            <p class="text-[11px] text-gray-500 font-light leading-relaxed">${item.desc}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });


    combos.forEach(combo => {
        const div = document.createElement('div');
        div.className = 'glass-card p-8 relative section-reveal border-l-4 border-l-[#D4AF37]';
        div.innerHTML = `
            <span class="badge-gold absolute top-4 right-4">${combo.badge}</span>
            <h3 class="text-2xl font-serif mb-2 text-white">${combo.title}</h3>
            <p class="text-[#D4AF37] font-bold text-xl mb-4">₹${combo.price}</p>
            <p class="text-sm font-semibold mb-3 text-white/80">${combo.items}</p>
            <p class="text-xs text-gray-500 leading-relaxed italic">"${combo.desc}"</p>
        `;
        comboGrid.appendChild(div);
    });


    galleryImages.forEach((img, index) => {
        const div = document.createElement('div');
        div.className = 'masonry-item rounded-xl overflow-hidden group section-reveal';
        div.innerHTML = `
            <img src="${img}" class="w-full h-auto grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" alt="ARO Gallery ${index}">
            <div class="absolute inset-0 bg-[#D4AF37]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        `;
        galleryMasonry.appendChild(div);
    });


    mobileMenuBtn.onclick = () => mobileMenu.classList.remove('hidden');
    closeMenu.onclick = () => mobileMenu.classList.add('hidden');
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.onclick = () => mobileMenu.classList.add('hidden');
    });


    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-reveal').forEach(el => observer.observe(el));


    gsap.from("#hero-content > *", {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 1.2,
        ease: "expo.out",
        delay: 0.3
    });
});
