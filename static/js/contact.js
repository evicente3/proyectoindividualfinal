// contact.js - Funcionalidades para el formulario de contacto

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const contactForm = document.getElementById('contactForm');
    const messageTextarea = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    const successModal = document.getElementById('successModal');
    const closeSuccessModal = document.getElementById('closeSuccessModal');
    
    // Elementos de error
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const privacyError = document.getElementById('privacyError');
    
    // Validación en tiempo real del contador de caracteres
    if (messageTextarea && charCount) {
        messageTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            charCount.textContent = currentLength;
            
            // Cambiar color según la longitud
            if (currentLength > 900) {
                charCount.style.color = '#ef4444';
            } else if (currentLength > 700) {
                charCount.style.color = '#f59e0b';
            } else {
                charCount.style.color = '#6b7280';
            }
        });
    }
    
    // Validación del formulario
    function validateForm(formData) {
        let isValid = true;
        
        // Limpiar errores previos
        clearErrors();
        
        // Validar nombre
        const name = formData.get('name');
        if (!name || name.trim().length < 2) {
            nameError.textContent = 'El nombre debe tener al menos 2 caracteres';
            isValid = false;
        }
        
        // Validar email
        const email = formData.get('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            emailError.textContent = 'Por favor ingresa un email válido';
            isValid = false;
        }
        
        // Validar mensaje
        const message = formData.get('message');
        if (!message || message.trim().length < 10) {
            messageError.textContent = 'El mensaje debe tener al menos 10 caracteres';
            isValid = false;
        } else if (message.length > 1000) {
            messageError.textContent = 'El mensaje no puede exceder los 1000 caracteres';
            isValid = false;
        }
        
        // Validar política de privacidad
        const privacy = formData.get('privacy');
        if (!privacy) {
            privacyError.textContent = 'Debes aceptar la política de privacidad';
            isValid = false;
        }
        
        return isValid;
    }
    
    // Limpiar errores
    function clearErrors() {
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';
        privacyError.textContent = '';
    }
    
    // Mostrar modal de éxito
    function showSuccessModal() {
        successModal.style.display = 'flex';
        
        // Reiniciar formulario después de mostrar el modal
        setTimeout(() => {
            if (contactForm) contactForm.reset();
            if (charCount) charCount.textContent = '0';
        }, 500);
    }
    
    // Cerrar modal de éxito
    function closeModal() {
        successModal.style.display = 'none';
    }
    
    // Manejar envío del formulario
    if (contactForm) {
        contactForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            // Mostrar estado de carga
            const submitBtn = this.querySelector('.btn-submit');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoader = submitBtn.querySelector('.btn-loader');
            
            if (btnText && btnLoader) {
                btnText.textContent = 'Enviando...';
                btnLoader.style.display = 'inline-block';
                submitBtn.disabled = true;
            }
            
            // Crear FormData
            const formData = new FormData(this);
            
            // Validar
            if (!validateForm(formData)) {
                if (btnText && btnLoader) {
                    btnText.textContent = 'Enviar Mensaje';
                    btnLoader.style.display = 'none';
                    submitBtn.disabled = false;
                }
                return;
            }
            
            // Simular envío al servidor (en producción, enviarías a un endpoint real)
            try {
                // Aquí iría la llamada real al servidor
                // const response = await fetch('/api/contact', {
                //     method: 'POST',
                //     body: formData
                // });
                
                // Simular delay de red
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Mostrar modal de éxito
                showSuccessModal();
                
            } catch (error) {
                console.error('Error al enviar el formulario:', error);
                alert('Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.');
            } finally {
                // Restaurar botón
                if (btnText && btnLoader) {
                    btnText.textContent = 'Enviar Mensaje';
                    btnLoader.style.display = 'none';
                    submitBtn.disabled = false;
                }
            }
        });
    }
    
    // Cerrar modal al hacer clic en el botón
    if (closeSuccessModal) {
        closeSuccessModal.addEventListener('click', closeModal);
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target === successModal) {
            closeModal();
        }
    });
    
    // Validación en tiempo real para mejor UX
    const inputs = contactForm?.querySelectorAll('input[required], textarea[required]');
    if (inputs) {
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
    
    // Validar campo individual
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        
        switch(fieldName) {
            case 'name':
                if (value.length < 2) {
                    nameError.textContent = 'El nombre debe tener al menos 2 caracteres';
                } else {
                    nameError.textContent = '';
                }
                break;
                
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    emailError.textContent = 'Por favor ingresa un email válido';
                } else {
                    emailError.textContent = '';
                }
                break;
                
            case 'message':
                if (value.length < 10) {
                    messageError.textContent = 'El mensaje debe tener al menos 10 caracteres';
                } else if (value.length > 1000) {
                    messageError.textContent = 'El mensaje no puede exceder los 1000 caracteres';
                } else {
                    messageError.textContent = '';
                }
                break;
        }
    }
    
    // Efecto de focus para campos del formulario
    const formControls = contactForm?.querySelectorAll('input, textarea, select');
    if (formControls) {
        formControls.forEach(control => {
            control.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            control.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
        });
    }
});