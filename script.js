
// script.js

// ============= HAMBURGER MENU =============
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ============= SMOOTH SCROLL & ACTIVE LINK =============
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 70,
            behavior: 'smooth'
        });

        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ============= FADE-IN ANIMATION =============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

const fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(element => {
    observer.observe(element);
});

// ============= PROGRESS BAR ANIMATION =============
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressFills = entry.target.querySelectorAll('.progress-fill');
            progressFills.forEach(fill => {
                const progress = fill.getAttribute('data-progress');
                setTimeout(() => {
                    fill.style.width = progress + '%';
                }, 200);
            });
            progressObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const skillsSection = document.getElementById('keahlian');
if (skillsSection) {
    progressObserver.observe(skillsSection);
}

// ============= TAB FUNCTIONALITY =============
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        // Show corresponding tab content
        const tabId = button.getAttribute('data-tab');
        const targetContent = document.getElementById(tabId);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});

// ============= COMPETENCY MODAL =============
const competencyModal = document.getElementById('competencyModal');
const modalDescription = document.getElementById('modalDescription');
const competencyCards = document.querySelectorAll('.competency-card');

competencyCards.forEach(card => {
    card.addEventListener('click', () => {
        const info = card.getAttribute('data-info');
        modalDescription.textContent = info;
        competencyModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

function closeCompetencyModal() {
    competencyModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.addEventListener('click', (e) => {
    if (e.target === competencyModal) {
        closeCompetencyModal();
    }
});

// ============= CERTIFICATE MODAL =============
const certificateModal = document.getElementById('certificateModal');
const certificateImage = document.getElementById('certificateImage');
const certificateTitle = document.getElementById('certificateTitle');
const certificateDescription = document.getElementById('certificateDescription');

// Data sertifikat
const certificates = {
    cert1: {
        title: 'Mikrotik Certified Network Associate (MTCNA)',
        description: 'Sertifikasi resmi dari Mikrotik untuk konfigurasi dan management router Mikrotik. Mencakup routing, firewall, bandwidth management, wireless, dan troubleshooting jaringan. Sertifikat ini diakui secara internasional dan menunjukkan kompetensi dalam mengelola infrastruktur jaringan menggunakan RouterOS.',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI0U4QjRCOCIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHRleHQgeD0iNDAwIiB5PSIyNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNFOEI0QjgiIGZvbnQtc2l6ZT0iNDgiIGZvbnQtd2VpZ2h0PSJib2xkIj5TRVJUSUZJS0FUPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjRDg5Q0EwIiBmb250LXNpemU9IjMyIj5NaWtyb3RpayBNVENOQTwvdGV4dD48dGV4dCB4PSI0MDAiIHk9IjM4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzRBNEE0QSIgZm9udC1zaXplPSIyMCI+Q2VydGlmaWVkIE5ldHdvcmsgQXNzb2NpYXRlPC90ZXh0Pjwvc3ZnPg=='
    },
    cert2: {
        title: 'Sertifikat Ahli Fiber Optik',
        description: 'Kompetensi profesional dalam instalasi, splicing, testing, dan maintenance jaringan fiber optik. Menguasai penggunaan fusion splicer, OTDR, power meter, dan berbagai peralatan fiber optik lainnya. Berpengalaman dalam pemasangan jaringan FTTH (Fiber To The Home) dan FTTx dengan standar internasional.',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI0U4QjRCOCIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHRleHQgeD0iNDAwIiB5PSIyNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNFOEI0QjgiIGZvbnQtc2l6ZT0iNDgiIGZvbnQtd2VpZ2h0PSJib2xkIj5TRVJUSUZJS0FUPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjRDg5Q0EwIiBmb250LXNpemU9IjMyIj5GaWJlciBPcHRpazwvdGV4dD48dGV4dCB4PSI0MDAiIHk9IjM4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzRBNEE0QSIgZm9udC1zaXplPSIyMCI+QWhsaSBJbnN0YWxhc2kgJmFtcDsgTWFpbnRlbmFuY2U8L3RleHQ+PC9zdmc+'
    },
    cert3: {
        title: 'Linux System Administration',
        description: 'Certified dalam management dan konfigurasi Linux server dengan berbagai distribusi (Ubuntu, CentOS, Debian). Menguasai shell scripting, system security, user management, service configuration, dan automation. Berpengalaman dalam setup web server, database server, dan aplikasi enterprise.',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI0U4QjRCOCIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHRleHQgeD0iNDAwIiB5PSIyNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNFOEI0QjgiIGZvbnQtc2l6ZT0iNDgiIGZvbnQtd2VpZ2h0PSJib2xkIj5TRVJUSUZJS0FUPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjRDg5Q0EwIiBmb250LXNpemU9IjMyIj5MaW51eCBTZXJ2ZXI8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSIzODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM0QTRBNEEIIGG9udC1zaXplPSIyMCI+U3lzdGVtIEFkbWluaXN0cmF0aW9uPC90ZXh0Pjwvc3ZnPg=='
    },
    cert4: {
        title: 'Network Security Specialist',
        description: 'Keahlian komprehensif dalam securing network infrastructure dan cyber security. Menguasai firewall configuration, intrusion detection/prevention systems (IDS/IPS), VPN implementation, security auditing, dan vulnerability assessment. Berpengalaman dalam mendesain dan mengimplementasikan solusi keamanan jaringan enterprise.',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI0U4QjRCOCIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHRleHQgeD0iNDAwIiB5PSIyNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNFOEI0QjgiIGZvbnQtc2l6ZT0iNDgiIGZvbnQtd2VpZ2h0PSJib2xkIj5TRVJUSUZJS0FUPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjRDg5Q0EwIiBmb250LXNpemU9IjMyIj5OZXR3b3JrIFNlY3VyaXR5PC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iMzgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNEE0QTRBIGG9udC1zaXplPSIyMCI+U3BlY2lhbGlzdCBDZXJ0aWZpY2F0aW9uPC90ZXh0Pjwvc3ZnPg=='
    },
    cert5: {
        title: 'Internet of Things (IoT) Developer',
        description: 'Pengembangan aplikasi IoT menggunakan microcontroller (Arduino, ESP32, Raspberry Pi) dan integrasi dengan cloud platforms. Menguasai sensor integration, wireless communication (WiFi, Bluetooth, LoRa), data analytics, dan IoT security. Berpengalaman dalam membuat solusi smart home, industrial IoT, dan monitoring systems.',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI0U4QjRCOCIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHRleHQgeD0iNDAwIiB5PSIyNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNFOEI0QjgiIGZvbnQtc2l6ZT0iNDgiIGZvbnQtd2VpZ2h0PSJib2xkIj5TRVJUSUZJS0FUPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjRDg5Q0EwIiBmb250LXNpemU9IjMyIj5Jb1QgRGV2ZWxvcG1lbnQ8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSIzODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM0QTRBNEEIIGG9udC1zaXplPSIyMCI+SW50ZXJuZXQgb2YgVGhpbmdzPC90ZXh0Pjwvc3ZnPg=='
    },
    cert6: {
        title: 'Cloud Infrastructure Specialist',
        description: 'Certified dalam deployment dan management cloud infrastructure pada berbagai platform (AWS, Google Cloud, Azure). Menguasai cloud architecture design, containerization (Docker, Kubernetes), CI/CD pipelines, cloud security, dan cost optimization. Berpengalaman dalam migrasi aplikasi legacy ke cloud dan implementing DevOps practices.',
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgdmlld0JveD0iMCAwIDgwMCA2MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI0U4QjRCOCIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHRleHQgeD0iNDAwIiB5PSIyNTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNFOEI0QjgiIGZvbnQtc2l6ZT0iNDgiIGZvbnQtd2VpZ2h0PSJib2xkIj5TRVJUSUZJS0FUPC90ZXh0Pjx0ZXh0IHg9IjQwMCIgeT0iMzIwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjRDg5Q0EwIiBmb250LXNpemU9IjMyIj5DbG91ZCBDb21wdXRpbmc8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSIzODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM0QTRBNEEIIGG9udC1zaXplPSIyMCI+SW5mcmFzdHJ1Y3R1cmUgU3BlY2lhbGlzdDwvdGV4dD48L3N2Zz4='
    }
};

function openCertificateModal(certId) {
    const cert = certificates[certId];
    if (cert) {
        certificateImage.src = cert.image;
        certificateTitle.textContent = cert.title;
        certificateDescription.textContent = cert.description;
        certificateModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeCertificateModal() {
    certificateModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.addEventListener('click', (e) => {
    if (e.target === certificateModal) {
        closeCertificateModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (competencyModal.style.display === 'block') {
            closeCompetencyModal();
        }
        if (certificateModal.style.display === 'block') {
            closeCertificateModal();
        }
    }
});

// ============= NAVBAR SCROLL EFFECT =============
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.backgroundColor = '#FFFFFF';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});