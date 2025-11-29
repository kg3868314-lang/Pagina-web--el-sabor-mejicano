// Script para Sabor Mexicano - Fase 4
// Elementos dinámicos con JavaScript

// 1. Mensaje de bienvenida según la hora
function saludoHora() {
    const hora = new Date().getHours();
    let mensaje = '';
    
    if (hora >= 5 && hora < 12) {
        mensaje = '¡Buenos días! Descubre el sabor de México 🌮';
    } else if (hora >= 12 && hora < 19) {
        mensaje = '¡Buenas tardes! Disfruta nuestros platillos 🌯';
    } else {
        mensaje = '¡Buenas noches! Conoce nuestra gastronomía 🌙';
    }
    
    const heroText = document.querySelector('.hero-text');
    const saludoDiv = document.createElement('div');
    saludoDiv.style.cssText = 'background: #006847; color: white; padding: 15px; border-radius: 8px; margin-bottom: 15px;';
    saludoDiv.innerHTML = mensaje;
    heroText.insertBefore(saludoDiv, heroText.firstChild);
}


// 3. Slider de imágenes
function crearSlider() {
    const seccionPlatos = document.getElementById('platos');
    
    const slider = document.createElement('div');
    slider.style.cssText = 'max-width: 700px; margin: 30px auto; position: relative; overflow: hidden; border-radius: 10px;';
    
    const imagenes = [
        { emoji: '🌮', texto: 'Tacos - El platillo más popular', color: '#FF6B35' },
        { emoji: '🫔', texto: 'Tamales - Tradición mexicana', color: '#4ECDC4' },
        { emoji: '🌯', texto: 'Burritos - Sabor norteño', color: '#FFD93D' },
        { emoji: '🍲', texto: 'Pozole - Para celebrar', color: '#FF3366' }
    ];
    
    slider.innerHTML = `
        <div id="contenedor-slides" style="display: flex; transition: transform 0.5s;">
            ${imagenes.map(img => `
                <div style="min-width: 100%; height: 350px; display: flex; flex-direction: column; justify-content: center; align-items: center; background: ${img.color}; color: white;">
                    <div style="font-size: 100px;">${img.emoji}</div>
                    <div style="font-size: 20px; font-weight: bold; margin-top: 20px;">${img.texto}</div>
                </div>
            `).join('')}
        </div>
        <button id="btn-prev" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; font-size: 25px; width: 40px; height: 40px; border-radius: 50%; cursor: pointer;">‹</button>
        <button id="btn-next" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; font-size: 25px; width: 40px; height: 40px; border-radius: 50%; cursor: pointer;">›</button>
    `;
    
    seccionPlatos.appendChild(slider);
    
    let indice = 0;
    const totalImagenes = imagenes.length;
    const contenedor = document.getElementById('contenedor-slides');
    
    function moverSlide(direccion) {
        indice = (indice + direccion + totalImagenes) % totalImagenes;
        contenedor.style.transform = `translateX(-${indice * 100}%)`;
    }
    
    // Navegación manual
    document.getElementById('btn-next').onclick = () => moverSlide(1);
    document.getElementById('btn-prev').onclick = () => moverSlide(-1);
    
    // Auto-play cada 3 segundos
    setInterval(() => moverSlide(1), 3000);
}

// 4. Cambiar idioma
function cambiarIdioma() {
    const header = document.querySelector('header');
    const selectorIdioma = document.createElement('select');
    selectorIdioma.id = 'selector-idioma';
    selectorIdioma.style.cssText = 'padding: 8px; border: 2px solid #006847; border-radius: 5px; font-weight: bold; cursor: pointer;';
    
    selectorIdioma.innerHTML = `
        <option value="es">🇲🇽 Español</option>
        <option value="en">🇺🇸 English</option>
    `;
    
    header.appendChild(selectorIdioma);
    
    selectorIdioma.addEventListener('change', function() {
        const idioma = this.value;
        const h1 = document.querySelector('.hero-text h1');
        
        if (idioma === 'en') {
            h1.textContent = 'Do you know Mexican Cuisine?';
            alert('Language changed to English');
        } else {
            h1.textContent = '¿Conoces la Gastronomía Mexicana?';
            alert('Idioma cambiado a Español');
        }
    });
}

// 5. Reloj en tiempo real
function mostrarReloj() {
    const footer = document.querySelector('footer');
    const relojDiv = document.createElement('div');
    relojDiv.id = 'reloj';
    relojDiv.style.cssText = 'font-size: 18px; color: #FFD700; margin-top: 15px;';
    
    footer.appendChild(relojDiv);
    
    function actualizarReloj() {
        const ahora = new Date();
        const hora = String(ahora.getHours()).padStart(2, '0');
        const minutos = String(ahora.getMinutes()).padStart(2, '0');
        const segundos = String(ahora.getSeconds()).padStart(2, '0');
        relojDiv.textContent = `🕐 ${hora}:${minutos}:${segundos}`;
    }
    
    actualizarReloj();
    setInterval(actualizarReloj, 1000);
}

// 6. Contador de visitas simulado
function contadorVisitas() {
    const footer = document.querySelector('footer');
    const contadorDiv = document.createElement('div');
    contadorDiv.style.cssText = 'margin-top: 10px; color: #87CEEB;';
    
    let visitas = Math.floor(Math.random() * 1000) + 500;
    contadorDiv.textContent = `👥 Visitas hoy: ${visitas}`;
    
    footer.appendChild(contadorDiv);
    
    // Incrementar cada 5 segundos
    setInterval(() => {
        visitas++;
        contadorDiv.textContent = `👥 Visitas hoy: ${visitas}`;
    }, 5000);
}

// Inicia todo cuando cargue la página 😘
document.addEventListener('DOMContentLoaded', function() {
    saludoHora();
    menuDesplegable();
    crearSlider();
    cambiarIdioma();
    mostrarReloj();
    contadorVisitas();
    
    console.log('JavaScript cargado correctamente');
});