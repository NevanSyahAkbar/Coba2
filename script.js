// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('data-section');
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link and target section
            this.classList.add('active');
            document.getElementById(targetSection).classList.add('active');
            
            // Close mobile menu
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            
            // Scroll to top of the page
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Project filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remove active class from all filter buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter project cards
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Skill bars animation
    function animateSkillBars() {
        const skillFills = document.querySelectorAll('.skill-fill');
        skillFills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width + '%';
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simulate form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert(`Terima kasih ${name}! Pesan Anda telah terkirim. Saya akan segera merespons.`);
            this.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });

    // Animate skill bars when contact section is active
    const contactSection = document.getElementById('contact');
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                if (contactSection.classList.contains('active')) {
                    setTimeout(animateSkillBars, 500);
                }
            }
        });
    });
    
    observer.observe(contactSection, { attributes: true });

    // Scroll animations
    function addScrollAnimations() {
        const animatedElements = document.querySelectorAll('.about-card, .skill-category, .project-card, .org-card, .contact-card, .skills-card, .contact-form-card');
        
        animatedElements.forEach((element, index) => {
            element.classList.add('fade-in');
            element.style.transitionDelay = `${index * 0.1}s`;
        });
    }

    addScrollAnimations();

    // Trigger animations when sections become active
    sections.forEach(section => {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (section.classList.contains('active')) {
                        const animatedElements = section.querySelectorAll('.fade-in');
                        animatedElements.forEach(element => {
                            element.classList.add('visible');
                        });
                    }
                }
            });
        });
        
        observer.observe(section, { attributes: true });
    });
});

// Utility functions
function scrollToSection(sectionId) {
    const navLink = document.querySelector(`[data-section="${sectionId}"]`);
    if (navLink) {
        navLink.click();
    }
}

// Project modal functionality
const projectData = {
   kopiku: {
        title: 'KopiKu - Coffee Shop App',
        image: 'public/assets/mycup.png',
        description: 'KopiKu adalah aplikasi mobile untuk pemesanan kopi yang dirancang dengan antarmuka yang intuitif dan fitur-fitur lengkap. Aplikasi ini memungkinkan pengguna untuk menjelajahi berbagai jenis kopi, menambahkan item ke keranjang, dan melakukan pemesanan dengan mudah.',
        tech: ['Flutter', 'Dart', 'Firebase', 'Stripe API', 'Google Maps'],
        features: [
            'Katalog produk kopi dengan filter dan pencarian',
            'Sistem keranjang belanja dan wishlist',
            'Integrasi pembayaran dengan Stripe',
            'Tracking pesanan real-time',
            'Sistem rating dan review',
            'Notifikasi push untuk promo dan status pesanan',
            'Integrasi Google Maps untuk lokasi toko'
        ],
        liveLink: 'https://majestic-toffee-e81b34.netlify.app/',
        githubLink: 'https://github.com/nevansyahakbar/kopiku-app'
    },
    fertilegrow: {
        title: 'FertileGrow - Smart Farming App',
        image: 'https://drive.google.com/file/d/1MAHBIsYQ6bp2xFzSRtiYyUlyCU6plU3b/view',
        description: 'FertileGrow adalah aplikasi pertanian pintar yang membantu petani dalam monitoring tanaman dan optimalisasi hasil panen menggunakan teknologi IoT dan machine learning.',
        tech: ['Unity','C#'],
        features: [
            'Monitoring kondisi tanah secara real-time',
            'Prediksi cuaca dan rekomendasi perawatan',
            'Deteksi penyakit tanaman menggunakan AI',
            'Sistem irigasi otomatis',
            'Analytics dan laporan hasil panen',
            'Marketplace untuk jual beli hasil pertanian'
        ],
        liveLink: '#',
        githubLink: '#'
    },
    elearning: {
        title: 'FertileGrow - Smart Farming App',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Platform pembelajaran online yang komprehensif dengan fitur video streaming, quiz interaktif, dan sistem manajemen kelas yang memudahkan proses belajar mengajar.',
        tech: ['Figma'],
        features: [
            'Video streaming dengan kualitas adaptif',
            'Quiz dan assignment interaktif',
            'Live chat dan forum diskusi',
            'Progress tracking untuk siswa',
            'Dashboard analytics untuk pengajar',
            'Sistem sertifikat digital',
            'Integration dengan Zoom untuk live class'
        ],
        liveLink: '#',
        githubLink: '#'
    },
    taskmanager: {
        title: 'Task Management System',
        image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Sistem manajemen tugas untuk tim dengan fitur kolaborasi real-time, tracking progress, dan integrasi dengan berbagai tools produktivitas.',
        tech: ['Vue.js', 'Express.js', 'Socket.io', 'PostgreSQL', 'Redis'],
        features: [
            'Kanban board dengan drag & drop',
            'Real-time collaboration',
            'Time tracking dan reporting',
            'Integrasi dengan Slack dan email',
            'Gantt chart untuk project planning',
            'Custom workflows dan automation',
            'Mobile responsive design'
        ],
        liveLink: '#',
        githubLink: '#'
    },
    uidesign: {
        title: 'Mobile Banking UI Design',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Desain antarmuka untuk aplikasi mobile banking dengan fokus pada user experience, keamanan, dan aksesibilitas untuk semua kalangan pengguna.',
        tech: ['Figma', 'Adobe XD', 'Principle', 'Sketch', 'InVision'],
        features: [
            'User research dan persona development',
            'Wireframing dan prototyping',
            'Design system dan component library',
            'Accessibility compliance (WCAG 2.1)',
            'Usability testing dan iteration',
            'Responsive design untuk berbagai device',
            'Dark mode dan light mode support'
        ],
        liveLink: '#',
        githubLink: '#'
    },
    weather: {
        title: 'Weather Forecast App',
        image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
        description: 'Aplikasi cuaca dengan prediksi akurat, notifikasi cuaca ekstrem, dan interface yang intuitif untuk memberikan informasi cuaca terkini.',
        tech: ['React Native', 'Weather API', 'Redux', 'Expo', 'AsyncStorage'],
        features: [
            'Prediksi cuaca 7 hari ke depan',
            'Notifikasi cuaca ekstrem',
            'Radar cuaca interaktif',
            'Multiple location tracking',
            'Widget untuk home screen',
            'Offline data caching',
            'Customizable themes dan units'
        ],
        liveLink: '#',
        githubLink: '#'
    }
};

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const project = projectData[projectId];
    
    if (project) {
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalDescription').textContent = project.description;
        
        // Update tech tags
        const modalTech = document.getElementById('modalTech');
        modalTech.innerHTML = project.tech.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        // Update features
        const modalFeatures = document.getElementById('modalFeatures');
        modalFeatures.innerHTML = `
            <h4>Fitur Utama:</h4>
            <ul>
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        `;
        
        // Update links
        document.getElementById('modalLiveLink').href = project.liveLink;
        document.getElementById('modalGithubLink').href = project.githubLink;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        closeProjectModal();
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        const homeSection = document.getElementById('home');
        const animatedElements = homeSection.querySelectorAll('.fade-in');
        animatedElements.forEach(element => {
            element.classList.add('visible');
        });
    }, 500);
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-container');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 1000);
    }
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
});

// Add dynamic year to footer
document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-text p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    }
});

// Add smooth reveal animation for sections
function revealSection(sectionId) {
    const section = document.getElementById(sectionId);
    const elements = section.querySelectorAll('.fade-in');
    
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('visible');
        }, index * 100);
    });
}

// Performance optimization: Lazy load images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Add custom cursor effect
document.addEventListener('mousemove', function(e) {
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// Add theme toggle functionality (bonus feature)
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
}

// Load saved theme
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
    }
});