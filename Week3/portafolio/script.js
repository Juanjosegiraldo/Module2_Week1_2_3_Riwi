// 1. Mensaje de bienvenida (se ejecuta solo al cargar)
window.onload = function() {
    alert("¡Bienvenido a mi portafolio interactivo!");
    console.log("Página cargada y lista.");
};

// --- CONFIGURACIÓN DE ELEMENTOS ---

// Elementos para el cambio de texto
const btnTexto = document.getElementById('btn-cambiar-texto');
const parrafo = document.getElementById('parrafo-interactivo');
const textoOriginal = "Soy coder de RIWI, me gusta la programación y la tecnología.";
const textoNuevo = "¡He cambiado! Ahora soy una descripción interactiva gracias a JavaScript.";

// Elementos para mostrar/ocultar
const btnToggle = document.getElementById('btn-toggle');
const contenido = document.getElementById('contenido-extra');


// --- LÓGICA DE INTERACTIVIDAD ---

// 2. Cambiar descripción (Botón reversible)
btnTexto.addEventListener('click', () => {
    if (parrafo.innerText === textoOriginal) {
        parrafo.innerText = textoNuevo;
        parrafo.style.color = "#4f46e5"; 
        btnTexto.innerText = "Descripción anterior";
    } else {
        parrafo.innerText = textoOriginal;
        parrafo.style.color = "black";
        btnTexto.innerText = "Cambiar descripción";
    }
});

// 3. Efecto dinámico: Mostrar/Ocultar contenido
btnToggle.addEventListener('click', () => {
    if (contenido.style.display === "none" || contenido.style.display === "") {
        contenido.style.display = "block";
        btnToggle.innerText = "Ocultar detalles";
    } else {
        contenido.style.display = "none";
        btnToggle.innerText = "Mostrar detalles";
    }
});