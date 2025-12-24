// messages.js - Funcionalidades para el panel de administración de mensajes

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const loginContainer = document.getElementById('loginContainer');
    const messagesContainer = document.getElementById('messagesContainer');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const refreshBtn = document.getElementById('refreshBtn');
    const deleteAllBtn = document.getElementById('deleteAllBtn');
    const selectAllCheckbox = document.getElementById('selectAll');
    const filterStatus = document.getElementById('filterStatus');
    const searchMessages = document.getElementById('searchMessages');
    const messagesTableBody = document.getElementById('messagesTableBody');
    
    // Elementos de estadísticas
    const totalMessagesEl = document.getElementById('totalMessages');
    const unreadMessagesEl = document.getElementById('unreadMessages');
    const todayMessagesEl = document.getElementById('todayMessages');
    
    // Modales
    const messageDetailModal = document.getElementById('messageDetailModal');
    const confirmModal = document.getElementById('confirmModal');
    
    // Estado de la aplicación
    let messages = [];
    let isAuthenticated = false;
    const PASSWORD = 'admin123'; // Solo para demostración
    
    // Datos de ejemplo (en producción vendrían de una API)
    const sampleMessages = [
        {
            id: 1,
            name: 'Juan Pérez',
            email: 'juan@email.com',
            message: '¡Excelente proyecto! Me gustaría saber más sobre Python.',
            date: '2024-01-15 14:30',
            read: false,
            subject: 'Consulta sobre Python'
        },
        {
            id: 2,
            name: 'María García',
            email: 'maria@email.com',
            message: '¿Tienen material sobre desarrollo web con JavaScript?',
            date: '2024-01-14 10:15',
            read: true,
            subject: 'Material JavaScript'
        },
        {
            id: 3,
            name: 'Carlos López',
            email: 'carlos@email.com',
            message: 'Me interesa colaborar en el proyecto. ¿Cómo puedo ayudar?',
            date: '2024-01-13 16:45',
            read: false,
            subject: 'Colaboración'
        }
    ];
    
    // Inicializar
    function init() {
        // Cargar mensajes del localStorage o usar datos de ejemplo
        const savedMessages = localStorage.getItem('codemaster_messages');
        if (savedMessages) {
            messages = JSON.parse(savedMessages);
        } else {
            messages = [...sampleMessages];
            saveMessages();
        }
        
        // Verificar autenticación
        const auth = localStorage.getItem('codemaster_auth');
        if (auth === 'true') {
            isAuthenticated = true;
            showMessagesPanel();
        } else {
            showLoginPanel();
        }
        
        // Actualizar estadísticas
        updateStats();
    }
    
    // Mostrar panel de login
    function showLoginPanel() {
        if (loginContainer) loginContainer.style.display = 'flex';
        if (messagesContainer) messagesContainer.style.display = 'none';
        isAuthenticated = false;
        localStorage.removeItem('codemaster_auth');
    }
    
    // Mostrar panel de mensajes
    function showMessagesPanel() {
        if (loginContainer) loginContainer.style.display = 'none';
        if (messagesContainer) messagesContainer.style.display = 'block';
        isAuthenticated = true;
        localStorage.setItem('codemaster_auth', 'true');
        renderMessages();
    }
    
    // Guardar mensajes en localStorage
    function saveMessages() {
        localStorage.setItem('codemaster_messages', JSON.stringify(messages));
        updateStats();
    }
    
    // Actualizar estadísticas
    function updateStats() {
        if (!totalMessagesEl || !unreadMessagesEl || !todayMessagesEl) return;
        
        const today = new Date().toISOString().split('T')[0];
        const todayCount = messages.filter(msg => msg.date.startsWith(today)).length;
        const unreadCount = messages.filter(msg => !msg.read).length;
        
        // Animar contadores
        animateCounter(totalMessagesEl, messages.length);
        animateCounter(unreadMessagesEl, unreadCount);
        animateCounter(todayMessagesEl, todayCount);
    }
    
    // Animación de contadores
    function animateCounter(element, target) {
        const current = parseInt(element.textContent) || 0;
        const diff = target - current;
        const steps = 20;
        const increment = diff / steps;
        let currentValue = current;
        
        const timer = setInterval(() => {
            currentValue += increment;
            if ((increment > 0 && currentValue >= target) || 
                (increment < 0 && currentValue <= target)) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.round(currentValue);
            }
        }, 50);
    }
    
    // Renderizar mensajes en la tabla
    function renderMessages(filter = 'all', searchTerm = '') {
        if (!messagesTableBody) return;
        
        let filteredMessages = [...messages];
        
        // Aplicar filtro de estado
        if (filter === 'unread') {
            filteredMessages = filteredMessages.filter(msg => !msg.read);
        } else if (filter === 'read') {
            filteredMessages = filteredMessages.filter(msg => msg.read);
        }
        
        // Aplicar búsqueda
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            filteredMessages = filteredMessages.filter(msg => 
                msg.name.toLowerCase().includes(term) ||
                msg.email.toLowerCase().includes(term) ||
                msg.message.toLowerCase().includes(term) ||
                msg.subject?.toLowerCase().includes(term)
            );
        }
        
        // Limpiar tabla
        messagesTableBody.innerHTML = '';
        
        if (filteredMessages.length === 0) {
            messagesTableBody.innerHTML = `
                <tr class="empty-row">
                    <td colspan="7">
                        <div class="empty-state">
                            <div class="empty-icon">📭</div>
                            <h3>No hay mensajes</h3>
                            <p>${searchTerm ? 'No se encontraron mensajes con ese criterio' : 'Los mensajes enviados desde el formulario aparecerán aquí'}</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }
        
        // Agregar filas
        filteredMessages.forEach((msg, index) => {
            const row = document.createElement('tr');
            if (!msg.read) row.classList.add('unread');
            
            // Formatear fecha
            const date = new Date(msg.date);
            const formattedDate = date.toLocaleDateString('es-ES', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            // Vista previa del mensaje (primeros 80 caracteres)
            const preview = msg.message.length > 80 
                ? msg.message.substring(0, 80) + '...' 
                : msg.message;
            
            row.innerHTML = `
                <td>
                    <input type="checkbox" class="message-checkbox" data-id="${msg.id}">
                </td>
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td class="message-preview" title="${msg.message}">${preview}</td>
                <td class="message-date">${formattedDate}</td>
                <td>
                    <span class="message-status ${msg.read ? 'status-read' : 'status-unread'}">
                        ${msg.read ? 'Leído' : 'No leído'}
                    </span>
                </td>
                <td>
                    <div class="message-actions">
                        <button class="view-btn" data-id="${msg.id}">👁️</button>
                        <button class="delete-btn" data-id="${msg.id}">🗑️</button>
                    </div>
                </td>
            `;
            
            messagesTableBody.appendChild(row);
        });
        
        // Agregar event listeners a los botones de acción
        addMessageActionListeners();
    }
    
    // Agregar listeners a los botones de acción
    function addMessageActionListeners() {
        // Botones de vista
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                showMessageDetail(id);
            });
        });
        
        // Botones de eliminar
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                showConfirmDelete(id);
            });
        });
        
        // Checkboxes individuales
        document.querySelectorAll('.message-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                updateSelectAllCheckbox();
            });
        });
    }
    
    // Mostrar detalles del mensaje
    function showMessageDetail(id) {
        const message = messages.find(msg => msg.id === id);
        if (!message) return;
        
        // Marcar como leído
        if (!message.read) {
            message.read = true;
            saveMessages();
        }
        
        // Formatear fecha
        const date = new Date(message.date);
        const formattedDate = date.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // Actualizar modal
        document.getElementById('modalMessageSubject').textContent = message.subject || 'Sin asunto';
        document.getElementById('modalMessageFrom').textContent = `${message.name} (${message.email})`;
        document.getElementById('modalMessageDate').textContent = formattedDate;
        document.getElementById('modalMessageContent').textContent = message.message;
        
        // Mostrar modal
        messageDetailModal.style.display = 'flex';
        
        // Configurar botones del modal
        setupModalButtons(message);
    }
    
    // Configurar botones del modal de detalle
    function setupModalButtons(message) {
        // Marcar como leído/no leído
        const markBtn = document.getElementById('markAsReadBtn');
        if (markBtn) {
            markBtn.textContent = message.read ? 'Marcar como No Leído' : 'Marcar como Leído';
            markBtn.onclick = function() {
                message.read = !message.read;
                saveMessages();
                renderMessages();
                messageDetailModal.style.display = 'none';
            };
        }
        
        // Responder
        const replyBtn = document.getElementById('replyBtn');
        if (replyBtn) {
            replyBtn.onclick = function() {
                window.location.href = `mailto:${message.email}?subject=Re: ${message.subject || 'Consulta'}`;
            };
        }
        
        // Eliminar
        const deleteBtn = document.getElementById('deleteMessageBtn');
        if (deleteBtn) {
            deleteBtn.onclick = function() {
                showConfirmDelete(message.id, true);
            };
        }
        
        // Cerrar modal
        const closeBtn = messageDetailModal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.onclick = function() {
                messageDetailModal.style.display = 'none';
            };
        }
    }
    
    // Mostrar confirmación de eliminación
    function showConfirmDelete(id, fromModal = false) {
        const message = messages.find(msg => msg.id === id);
        if (!message) return;
        
        const confirmMessage = document.getElementById('confirmMessage');
        if (confirmMessage) {
            confirmMessage.textContent = `¿Estás seguro de que deseas eliminar el mensaje de ${message.name}? Esta acción no se puede deshacer.`;
        }
        
        confirmModal.style.display = 'flex';
        
        // Configurar botón de confirmación
        const confirmBtn = document.getElementById('confirmBtn');
        if (confirmBtn) {
            confirmBtn.onclick = function() {
                deleteMessage(id);
                confirmModal.style.display = 'none';
                if (fromModal) {
                    messageDetailModal.style.display = 'none';
                }
            };
        }
        
        // Configurar botón de cancelar
        const cancelBtn = document.getElementById('cancelBtn');
        if (cancelBtn) {
            cancelBtn.onclick = function() {
                confirmModal.style.display = 'none';
            };
        }
        
        // Cerrar modal al hacer clic fuera
        window.addEventListener('click', function closeModalOnOutsideClick(event) {
            if (event.target === confirmModal) {
                confirmModal.style.display = 'none';
                window.removeEventListener('click', closeModalOnOutsideClick);
            }
        });
    }
    
    // Eliminar mensaje
    function deleteMessage(id) {
        messages = messages.filter(msg => msg.id !== id);
        saveMessages();
        renderMessages();
    }
    
    // Eliminar todos los mensajes seleccionados
    function deleteSelectedMessages() {
        const checkboxes = document.querySelectorAll('.message-checkbox:checked');
        const ids = Array.from(checkboxes).map(cb => parseInt(cb.getAttribute('data-id')));
        
        if (ids.length === 0) return;
        
        messages = messages.filter(msg => !ids.includes(msg.id));
        saveMessages();
        renderMessages();
        selectAllCheckbox.checked = false;
    }
    
    // Actualizar estado del checkbox "Seleccionar todos"
    function updateSelectAllCheckbox() {
        const checkboxes = document.querySelectorAll('.message-checkbox');
        const allChecked = checkboxes.length > 0 && 
                          Array.from(checkboxes).every(cb => cb.checked);
        selectAllCheckbox.checked = allChecked;
    }
    
    // Event Listeners
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const password = document.getElementById('password').value;
            
            if (password === PASSWORD) {
                showMessagesPanel();
            } else {
                const loginError = document.getElementById('loginError');
                if (loginError) {
                    loginError.textContent = 'Contraseña incorrecta';
                }
            }
        });
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', showLoginPanel);
    }
    
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            renderMessages();
        });
    }
    
    if (deleteAllBtn) {
        deleteAllBtn.addEventListener('click', function() {
            if (messages.length === 0) return;
            
            if (confirm('¿Estás seguro de que deseas eliminar TODOS los mensajes? Esta acción no se puede deshacer.')) {
                messages = [];
                saveMessages();
                renderMessages();
            }
        });
    }
    
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.message-checkbox');
            checkboxes.forEach(cb => {
                cb.checked = this.checked;
            });
        });
    }
    
    if (filterStatus) {
        filterStatus.addEventListener('change', function() {
            renderMessages(this.value, searchMessages?.value || '');
        });
    }
    
    if (searchMessages) {
        searchMessages.addEventListener('input', function() {
            const filterValue = filterStatus?.value || 'all';
            renderMessages(filterValue, this.value);
        });
    }
    
    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target === messageDetailModal) {
            messageDetailModal.style.display = 'none';
        }
        if (event.target === confirmModal) {
            confirmModal.style.display = 'none';
        }
    });
    
    // Inicializar la aplicación
    init();
});