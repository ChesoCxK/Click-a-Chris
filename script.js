
let chrises = Number(localStorage.getItem("chrises")) || 0;
let chrisesPorClick = 1;
let chrisesPorSegundo = 0;
let multiplicadorClick = 1;
let multiplicadorSegundo = 1;
let clicksAutomaticos = 0;
const chris = document.getElementById("chris");
const contador = document.getElementById("contador");
const sonido = new Audio("chrisburp.mp3");

const botonGuardar = document.getElementById("guardar");
const botonBorrar = document.getElementById("borrar");

// Mostrar chrises guardados
contador.textContent = chrises;

// Contar chrises y reproducir sonido
chris.addEventListener("click", function() {
    chrises += chrisesPorClick * multiplicadorClick;
    contador.textContent = chrises;

    sonido.currentTime = 0;
    sonido.play().catch(() => {});
});

// Guardar progreso
botonGuardar.addEventListener("click", function() {
    if (confirm("¿Quieres guardar tu progreso de " + chrises + " chrises?")) {

        localStorage.setItem("chrises", chrises);

        guardarTienda();

        alert("¡Progreso guardado correctamente!");
    }
});

// Eliminar progreso
botonBorrar.addEventListener("click", function() {
    if (confirm("¿Seguro que quieres eliminar tu progreso de chrises?")) {

        chrises = 0;
        contador.textContent = chrises;

        reiniciarTienda();

        localStorage.removeItem("chrises");

        alert("Progreso de chrises eliminado.");
    }
});
// Generación automática de chrises
setInterval(function() {

    chrises += chrisesPorSegundo * multiplicadorSegundo;

    chrises += clicksAutomaticos * chrisesPorClick * multiplicadorClick;

    contador.textContent = chrises;

}, 1000);