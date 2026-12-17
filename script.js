document.addEventListener('DOMContentLoaded', () => {
    // 1. Año dinámico en el footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Menú móvil
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            const icon = menuToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-xmark');
        });
    });

    // 3. Resaltar enlace activo al hacer scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 120;
        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    });

    // 4. Filtro de la galería
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            galleryItems.forEach((item) => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // 5. Autoseleccionar servicio en el formulario al dar clic en "Cotizar este servicio"
    const serviceLinks = document.querySelectorAll('.service-link');
    const serviceSelect = document.getElementById('servicio');

    serviceLinks.forEach((link) => {
        link.addEventListener('click', () => {
            const selectedService = link.getAttribute('data-service');
            if (serviceSelect && selectedService) {
                serviceSelect.value = selectedService;
            }
        });
    });

    // 6. Envío del formulario de cotización a WhatsApp
    const quoteForm = document.getElementById('quote-form');
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const ciudad = document.getElementById('ciudad').value;
        const tipo = document.getElementById('tipo').value;
        const servicio = document.getElementById('servicio').value;
        const detalles = document.getElementById('detalles').value.trim() || 'Sin detalles adicionales';

        const mensaje =
            `Hola *CAP Canceles*, me gustaría solicitar una cotización:\n\n` +
            `• *Nombre:* ${nombre}\n` +
            `• *Teléfono:* ${telefono}\n` +
            `• *Ciudad:* ${ciudad}\n` +
            `• *Tipo de proyecto:* ${tipo}\n` +
            `• *Servicio:* ${servicio}\n` +
            `• *Detalles / Medidas:* ${detalles}`;

        const numeroWhatsApp = '5218125898768';
        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank', 'noopener');
    });
});