// LISTA DE CANCIONES

const canciones = [
    {
        nombre: "Sarniezz",
        artista: "Angine De Poitrine",
        audio: "musica/sarniezz.mp4",
        portada: "portadas/sarniezz.png"
    },
    {
        nombre: "QLOO",
        artista: "Young Cister",
        audio: "musica/qloo.mp4",
        portada: "portadas/qloo.png"
    },
    {
        nombre: "Suzuki",
        artista: "Fuerza Regida",
        audio: "musica/suzuki.mp4",
        portada: "portadas/suzuki.png"
    }
];

let cancionActual = 0;

const musica = new Audio();
musica.volume = 0.5;

const reproductor = document.getElementById("reproductor");
const nombreCancion = document.getElementById("nombreCancion");
const portadaAlbum = document.getElementById("portadaAlbum");

const cancionAnterior = document.getElementById("cancionAnterior");
const cancionSiguiente = document.getElementById("cancionSiguiente");


// REPRODUCIR CANCIÓN

function reproducirCancion() {

    const cancion = canciones[cancionActual];

    musica.src = cancion.audio;

    nombreCancion.textContent =
        cancion.nombre + " - " + cancion.artista;

    portadaAlbum.src = cancion.portada;

    musica.play().catch(() => {
        console.log("El navegador espera una interacción.");
    });

}


// SIGUIENTE CANCIÓN

function siguienteCancion() {

    cancionActual++;

    if (cancionActual >= canciones.length) {
        cancionActual = 0;
    }

    reproducirCancion();

}


// CANCIÓN ANTERIOR

function anteriorCancion() {

    cancionActual--;

    if (cancionActual < 0) {
        cancionActual = canciones.length - 1;
    }

    reproducirCancion();

}


// CONTROLES

cancionSiguiente.addEventListener("click", siguienteCancion);

cancionAnterior.addEventListener("click", anteriorCancion);

musica.addEventListener("ended", siguienteCancion);


// DESBLOQUEAR MÚSICA

function desbloquearMusica() {

    reproductor.hidden = false;
    reproducirCancion();

}


// BLOQUEAR MÚSICA

function bloquearMusica() {

    musica.pause();
    musica.currentTime = 0;

    cancionActual = 0;
    reproductor.hidden = true;

}