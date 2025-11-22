// --- 1. Функціонал Перемикача Теми (Dark/Light Mode) ---
const themeToggle = document.getElementById('theme-toggle-checkbox');
const docHtml = document.documentElement; // Отримуємо <html>

// А. Функція для застосування теми
function applyTheme(theme) {
    docHtml.setAttribute('data-theme', theme);
    // ВИПРАВЛЕННЯ:
    // Перевіряємо, чи існує themeToggle, ПЕРЕД тим як звертатись до .checked
    if (themeToggle) {
        themeToggle.checked = (theme === 'light');
    }
}

// Б. Перевіряємо збережену тему при завантаженні
// Робимо 'dark' темою за замовчуванням, якщо нічого не збережено
const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

// В. Додаємо слухача на перемикач
if (themeToggle) {
    themeToggle.addEventListener('change', () => {
        let newTheme = themeToggle.checked ? 'light' : 'dark';
        docHtml.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// --- 2. Функціонал Мобільного Меню (Бургер) ---
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {
    burger.addEventListener('click', () => {
        // Перемикаємо клас 'nav-active' для .nav-links
        navLinks.classList.toggle('nav-active');

        // Анімація іконки (змінюємо 'bars' на 'times' (хрестик))
        const icon = burger.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// --- 3. Анімація появи елементів при прокрутці ---
const fadeElements = document.querySelectorAll('.fade-in');

if (fadeElements.length > 0) {
    const observerOptions = {
        root: null,
        threshold: 0.1, // спрацює раніше
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// --- 4. Кнопка "Нагору" ---
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
    window.onscroll = function() {
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    };

    scrollTopBtn.addEventListener('click', () => {
        // Використовуємо 'smooth' для плавної прокрутки
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}