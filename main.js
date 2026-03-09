import { practiceAreas, testimonials } from './data.js';
import { setupBookingForm } from './booking.js';
import { setupPortal } from './portal.js';
import { renderBlogGrid } from './blog.js';
import { setupAdmin } from './admin.js';

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    
    renderPracticeAreas();
    renderTestimonials();
    renderBlogGrid();
    setupAnimations();
    setupBookingForm();
    setupPortal();
    setupAdmin();
    setupMobileMenu();

    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('py-2', 'bg-[#1B263B]/100', 'shadow-xl');
            nav.classList.remove('py-4', 'bg-[#1B263B]/95');
        } else {
            nav.classList.add('py-4', 'bg-[#1B263B]/95');
            nav.classList.remove('py-2', 'bg-[#1B263B]/100', 'shadow-xl');
        }
    });
});

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const overlay = document.getElementById('mobile-overlay');
    const closeBtn = document.getElementById('close-mobile');
    const links = overlay.querySelectorAll('a');

    const toggle = () => overlay.classList.toggle('hidden');

    btn.addEventListener('click', toggle);
    closeBtn.addEventListener('click', toggle);
    links.forEach(l => l.addEventListener('click', toggle));
}

function renderPracticeAreas() {
    const grid = document.getElementById('practice-grid');
    if (!grid) return;
    practiceAreas.forEach((area) => {
        const card = document.createElement('div');
        card.className = 'practice-card p-8 group cursor-default reveal';
        card.innerHTML = `
            <div class="practice-icon"><i data-lucide="${area.icon}" class="w-10 h-10"></i></div>
            <h3 class="text-xl font-bold mb-4 font-serif text-[#C5A021]">${area.title}</h3>
            <p class="text-white/60 text-sm leading-relaxed">${area.desc}</p>
        `;
        grid.appendChild(card);
    });
    lucide.createIcons();
}

function renderTestimonials() {
    const grid = document.getElementById('testimonials-grid');
    if (!grid) return;
    
    testimonials.forEach(t => {
        const card = document.createElement('div');
        card.className = 'bg-white p-8 border-l-2 border-[#C5A021] shadow-sm reveal';
        card.innerHTML = `
            <div class="flex text-[#C5A021] mb-4">
                ${Array(t.rating).fill('<i data-lucide="star" class="fill-current w-3 h-3"></i>').join('')}
            </div>
            <p class="text-slate-600 mb-6 italic leading-relaxed">"${t.content}"</p>
            <div>
                <h4 class="font-bold text-[#1B263B]">${t.name}</h4>
                <p class="text-xs text-[#C5A021] uppercase tracking-widest">${t.role}</p>
            </div>
        `;
        grid.appendChild(card);
    });
    lucide.createIcons();
}

function setupAnimations() {

    gsap.to("#hero-tagline", { opacity: 1, y: 0, duration: 1, delay: 0.2 });
    gsap.to("#hero-title", { opacity: 1, y: 0, duration: 1, delay: 0.4 });
    gsap.to("#hero-desc", { opacity: 1, y: 0, duration: 1, delay: 0.6 });
    gsap.to("#hero-cta", { opacity: 1, y: 0, duration: 1, delay: 0.8 });


    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.to(entry.target, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out"
                });
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(r => {
        gsap.set(r, { opacity: 0, y: 40 });
        observer.observe(r);
    });


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#portal' || targetId === '#admin') return;
            
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}
