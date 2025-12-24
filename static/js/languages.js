// languages.js - Funcionalidades para la página de lenguajes

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    const filterTags = document.querySelectorAll('.filter-tag');
    const languageCards = document.querySelectorAll('.language-card');
    const moreInfoBtns = document.querySelectorAll('.btn-more-info');
    const modal = document.getElementById('languageModal');
    const modalClose = modal?.querySelector('.modal-close');
    const modalBody = document.getElementById('modalBody');
    
    // Datos de los lenguajes para el modal
    const languagesData = {
        'Python': {
            description: 'Python es un lenguaje de programación interpretado, de alto nivel y con semántica dinámica. Su filosofía de diseño enfatiza la legibilidad del código.',
            features: ['Fácil de aprender', 'Multipropósito', 'Gran comunidad', 'Amplias librerías'],
            useCases: ['Desarrollo web (Django, Flask)', 'Ciencia de datos', 'Inteligencia artificial', 'Automatización'],
            salary: '$110,000 - $150,000'
        },
        'JavaScript': {
            description: 'JavaScript es el lenguaje de programación de la Web. Junto con HTML y CSS, es una tecnología central de la World Wide Web.',
            features: ['Interpretado', 'Orientado a objetos', 'Basado en prototipos', 'Multiplataforma'],
            useCases: ['Desarrollo web frontend', 'Backend con Node.js', 'Aplicaciones móviles', 'Desarrollo de juegos'],
            salary: '$105,000 - $140,000'
        },
        'Java': {
            description: 'Java es un lenguaje de programación orientado a objetos diseñado para tener las menos dependencias de implementación posibles.',
            features: ['Orientado a objetos', 'Multiplataforma', 'Robusto', 'Seguro'],
            useCases: ['Aplicaciones empresariales', 'Android development', 'Sistemas embebidos', 'Big Data'],
            salary: '$115,000 - $160,000'
        },
        'C++': {
            description: 'C++ es un lenguaje de programación diseñado en 1979 por Bjarne Stroustrup. Es un lenguaje multiparadigma que admite programación estructurada, orientada a objetos y genérica.',
            features: ['Alto rendimiento', 'Bajo nivel', 'Compilado', 'Sistemas'],
            useCases: ['Videojuegos', 'Sistemas operativos', 'Software embebido', 'Aplicaciones científicas'],
            salary: '$120,000 - $170,000'
        }
    };

    // Función de búsqueda
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        languageCards.forEach(card => {
            const languageName = card.querySelector('.language-name').textContent.toLowerCase();
            const description = card.querySelector('.language-description').textContent.toLowerCase();
            
            if (searchTerm === '' || languageName.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Función de filtrado
    function filterByCategory(category) {
        languageCards.forEach(card => {
            const categories = card.getAttribute('data-categories');
            
            if (category === 'all' || categories.includes(category)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Mostrar detalles del lenguaje en modal
    function showLanguageDetails(languageName) {
        const data = languagesData[languageName];
        
        if (!data) {
            modalBody.innerHTML = `
                <h2>${languageName}</h2>
                <p>Información detallada no disponible.</p>
            `;
        } else {
            modalBody.innerHTML = `
                <div class="modal-header">
                    <h2>${languageName}</h2>
                </div>
                <div class="modal-content-details">
                    <div class="detail-section">
                        <h3>Descripción</h3>
                        <p>${data.description}</p>
                    </div>
                    
                    <div class="detail-section">
                        <h3>Características Principales</h3>
                        <ul class="features-list">
                            ${data.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="detail-section">
                        <h3>Casos de Uso Comunes</h3>
                        <ul class="usecases-list">
                            ${data.useCases.map(useCase => `<li>${useCase}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="detail-section">
                        <h3>Salario Promedio (EE.UU.)</h3>
                        <p class="salary">${data.salary}</p>
                    </div>
                </div>
            `;
            
            // Agregar estilos al modal
            const style = document.createElement('style');
            style.textContent = `
                .modal-content-details {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }
                
                .detail-section h3 {
                    color: #3b82f6;
                    margin-bottom: 0.5rem;
                    font-size: 1.1rem;
                }
                
                .features-list, .usecases-list {
                    padding-left: 1.5rem;
                    margin: 0;
                }
                
                .features-list li, .usecases-list li {
                    margin-bottom: 0.5rem;
                    color: #4b5563;
                }
                
                .salary {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: #059669;
                    text-align: center;
                    padding: 0.5rem;
                    background: #d1fae5;
                    border-radius: 0.5rem;
                }
            `;
            modalBody.appendChild(style);
        }
        
        modal.style.display = 'flex';
    }

    // Event Listeners
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                performSearch();
            }
        });
    }

    if (filterTags) {
        filterTags.forEach(tag => {
            tag.addEventListener('click', function() {
                // Remover clase active de todos
                filterTags.forEach(t => t.classList.remove('active'));
                // Agregar clase active al clickeado
                this.classList.add('active');
                // Filtrar por categoría
                const filter = this.getAttribute('data-filter');
                filterByCategory(filter);
            });
        });
    }

    if (moreInfoBtns) {
        moreInfoBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const card = this.closest('.language-card');
                const languageName = card.querySelector('.language-name').textContent;
                showLanguageDetails(languageName);
            });
        });
    }

    // Cerrar modal
    if (modalClose) {
        modalClose.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Animación de entrada para las tarjetas
    function animateCards() {
        languageCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Iniciar animación cuando las tarjetas sean visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCards();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const languagesGrid = document.querySelector('.languages-grid');
    if (languagesGrid) {
        observer.observe(languagesGrid);
    }
});