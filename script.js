document.addEventListener('DOMContentLoaded', function() {
    const header = document.getElementById('main-header');
    const isAboutPage = document.body.classList.contains('about-page');
    const isProjectPage = document.body.classList.contains('project-page');
    const hero = document.querySelector('.hero');

    if (!header) {
        console.error('No se encontró el header');
        return;
    }

    let lastScrollY = window.scrollY;
    const heroHeight = hero ? hero.offsetHeight : 0;

    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;

        if (isAboutPage) {
            if (currentScrollY > lastScrollY && currentScrollY > 20) {
                header.classList.add('header-hidden');
            } else if (currentScrollY < lastScrollY) {
                header.classList.remove('header-hidden');
            }
        } else if (hero) {
            if (currentScrollY > heroHeight) {
                header.classList.add('header-hidden');
            } else {
                header.classList.remove('header-hidden');
            }
        }

        lastScrollY = currentScrollY;
    });

    if (isProjectPage && window.innerWidth <= 768) {
        const sidebar = document.querySelector('.sidebar');
        let projectLastScrollY = window.scrollY;

        if (sidebar) {
            window.addEventListener('scroll', function() {
                const currentScrollY = window.scrollY;
                if (currentScrollY > projectLastScrollY && currentScrollY > 100) {
                    sidebar.classList.add('sidebar-hidden');
                } else if (currentScrollY < projectLastScrollY) {
                    sidebar.classList.remove('sidebar-hidden');
                }
                projectLastScrollY = currentScrollY;
            });
        }
    }
});

// --- Texto deslizable: sincroniza un input[type=range] con el scroll de un contenedor ---
document.addEventListener('DOMContentLoaded', function() {
    const textScroll = document.getElementById('retos-text');
    const slider = document.getElementById('retos-slider');

    if (!textScroll || !slider) return;

    function updateSliderMax() {
        const max = Math.max(0, textScroll.scrollHeight - textScroll.clientHeight);
        slider.max = Math.ceil(max);
    }

    // Inicializar
    updateSliderMax();
    slider.value = textScroll.scrollTop;

    // Al desplazar el contenedor, actualizar el control
    textScroll.addEventListener('scroll', function() {
        slider.value = Math.round(textScroll.scrollTop);
    });

    // Al mover el control, desplazar el contenedor
    slider.addEventListener('input', function() {
        textScroll.scrollTop = Number(slider.value);
    });

    // Recalcular si cambia tamaño de ventana o contenido
    window.addEventListener('resize', updateSliderMax);
    // También observa cambios de contenido que afecten la altura
    const ro = new ResizeObserver(updateSliderMax);
    ro.observe(textScroll);
});
