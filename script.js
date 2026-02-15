/**
 * Lógica de validación y simulación de envío de correo
 */

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Captura de datos
            const name = document.getElementById('userName').value;
            const email = document.getElementById('userEmail').value;
            const message = document.getElementById('userMessage').value;

            // Validación básica de Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailRegex.test(email)) {
                alert('Por favor, ingresa un correo electrónico válido.');
                return;
            }

            // Construir el enlace mailto
            const subject = encodeURIComponent(`Consulta de ${name}`);
            const body = encodeURIComponent(`Hola, mi nombre es ${name}.\nMi correo es: ${email}\n\nMensaje: ${message}`);
            const mailtoLink = `mailto:info@vetcare.com.do?subject=${subject}&body=${body}`;

            // Abrir el cliente de correo
            window.location.href = mailtoLink;

            // Detectar el cambio de foco para mostrar la modal
            // Cuando el usuario hace clic en el enlace mailto, el navegador a menudo pierde el foco
            // hacia la aplicación de correo. Al volver o procesar el clic, mostramos el éxito.
            setTimeout(() => {
                confirmModal.show();
                contactForm.reset();
            }, 1000);
        });
    }

    // Efecto de scroll suave para los enlaces de la navbar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});