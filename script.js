document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Smooth Scroll untuk Navigasi
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            if (targetId !== "#") {
                const targetSection = document.querySelector(targetId);
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 2. Efek Interaktif pada Lingkaran Kategori (Hover Zoom)
    const categoryCircles = document.querySelectorAll('.circle-img');
    
    categoryCircles.forEach(circle => {
        circle.addEventListener('mouseenter', () => {
            circle.style.transform = 'scale(1.1) rotate(5deg)';
            circle.style.transition = 'all 0.4s ease';
            circle.style.borderColor = '#ffd700'; // Berubah jadi warna emas saat hover
        });
        
        circle.addEventListener('mouseleave', () => {
            circle.style.transform = 'scale(1) rotate(0deg)';
            circle.style.borderColor = 'rgba(255,255,255,0.3)';
        });
    });

    // 3. Simple Counter untuk "What's New" (Opsional)
    // Memberikan efek fade-in saat halaman di-scroll
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const widgets = document.querySelectorAll('.widget, .cat-item');
    widgets.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // 4. Alert untuk Tombol Contact/Call (Simulasi)
    const phoneInfo = document.querySelector('.contact-info');
    phoneInfo.addEventListener('click', () => {
        alert("Menghubungi layanan pelanggan Mile...");
    });
});