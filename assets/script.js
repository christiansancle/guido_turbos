/**
 * Función para abrir y cerrar el menú en dispositivos móviles
 */
function toggleMenu() {
    const nav = document.getElementById('main-nav');
    
    // Solo ejecutamos la lógica si estamos en una pantalla pequeña
    if (window.innerWidth <= 768) {
        nav.classList.toggle('active');
    }
}

// Opcional: Cerrar el menú si se redimensiona la pantalla a desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const nav = document.getElementById('main-nav');
        nav.classList.remove('active');
    }
});
