// about.js - Funcionalidades para la página "Sobre Mí"

document.addEventListener('DOMContentLoaded', function() {
    // Animación de barras de habilidades
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-level');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const level = skillBar.getAttribute('data-level') || '0';
                    
                    // Animar desde 0 hasta el nivel especificado
                    skillBar.style.width = '0%';
                    
                    setTimeout(() => {
                        skillBar.style.width = level + '%';
                    }, 300);
                    
                    observer.unobserve(skillBar);
                }
            });
        }, { threshold: 0.5 });
        
        skillBars.forEach(bar => {
            observer.observe(bar);
        });
    }
    
    // Efecto de hover en tarjetas de objetivos
    function setupGoalCards() {
        const goalCards = document.querySelectorAll('.goal-card');
        
        goalCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px)';
                this.style.boxShadow = '0 12px 20px rgba(0,0,0,0.15)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            });
        });
    }
    
    // Contador animado de estadísticas
    function animateProfileStats() {
        const stats = document.querySelectorAll('.profile-stat .stat-value');
        
        stats.forEach(stat => {
            const target = parseInt(stat.textContent.replace('+', ''));
            let current = 0;
            
            const counter = setInterval(() => {
                if (current >= target) {
                    clearInterval(counter);
                    stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
                } else {
                    current++;
                    stat.textContent = current + (stat.textContent.includes('+') ? '+' : '');
                }
            }, 1000 / target); // Hace que tome 1 segundo en total
        });
    }
    
    // Efecto de scroll para el header
    function setupScrollEffects() {
        const pageHeader = document.querySelector('.page-header');
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            
            if (pageHeader && scrolled > 50) {
                pageHeader.style.transform = `translateY(${scrolled * 0.1}px)`;
                pageHeader.style.opacity = `${1 - scrolled * 0.002}`;
            }
        });
    }
    
    // Inicializar todas las funcionalidades
    function init() {
        animateSkillBars();
        setupGoalCards();
        animateProfileStats();
        setupScrollEffects();
        
        // Observar cuando las estadísticas sean visibles
        const profileStats = document.querySelector('.profile-stats');
        if (profileStats) {
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    animateProfileStats();
                    observer.disconnect();
                }
            }, { threshold: 0.5 });
            
            observer.observe(profileStats);
        }
    }
    
    // Iniciar
    init();
});