// base.js - Navegación básica y funcional

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const currentYear = document.getElementById('current-year');
    
    // 1. Menú móvil
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            
            // Cambiar ícono
            const icon = this.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.className = 'fas fa-times';
            } else {
                icon.className = 'fas fa-bars';
            }
        });
        
        // Cerrar menú al hacer clic en enlace (móvil)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove('active');
                    menuToggle.querySelector('i').className = 'fas fa-bars';
                }
            });
        });
    }
    
    // 2. Año actual en footer
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
    
    // 3. Resaltar enlace activo
    function highlightActiveLink() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            const href = link.getAttribute('href');
            
            if (href === currentPath) {
                link.classList.add('active');
            } else if (currentPath === '/' && href === '/') {
                link.classList.add('active');
            } else if (currentPath.includes(href) && href !== '/') {
                link.classList.add('active');
            }
        });
    }
    
    highlightActiveLink();
    
    // 4. Cerrar menú al hacer clic fuera (solo móvil)
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768 && 
            mainNav && mainNav.classList.contains('active') &&
            !mainNav.contains(event.target) && 
            !menuToggle.contains(event.target)) {
            
            mainNav.classList.remove('active');
            if (menuToggle) {
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }
        }
    });
    
    // 5. Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                event.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});