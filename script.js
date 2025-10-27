document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA PARA EL SCROLL SUAVE ---

    // Selecciona todos los enlaces que empiezan con '#'
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Previene el comportamiento por defecto (el salto brusco)
            e.preventDefault();

            // Obtiene el ID de la sección a la que queremos ir
            const targetId = this.getAttribute('href');
            
            // Si el ID es solo '#', no hagas nada (en caso de que haya uno)
            if (targetId === '#') return;

            // Selecciona la sección de destino
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Hace el scroll suave hacia esa sección
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});