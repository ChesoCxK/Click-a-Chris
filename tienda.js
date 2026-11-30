const comprarGalletita = document.getElementById("comprarGalletita");

let galletitaComprada = localStorage.getItem("galletitaComprada") === "true";

comprarGalletita.addEventListener("click", function() {

    if (galletitaComprada) {
        return;
    }

    if (chrises >= 10) {

        chrises -= 10;
        chrisesPorClick += 1;

        galletitaComprada = true;

        contador.textContent = chrises;

        comprarGalletita.textContent = "Comprado";
        comprarGalletita.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// Reiniciar todos los productos de la tienda
function reiniciarTienda() {

    chrisesPorClick = 1;
    chrisesPorSegundo = 0;

    // Galletita
    galletitaComprada = false;
    comprarGalletita.textContent = "Comprar (10 chrises)";
    comprarGalletita.disabled = false;
    localStorage.removeItem("galletitaComprada");

    // Baño
    banoComprado = false;
    comprarBano.textContent = "Comprar (50 chrises)";
    comprarBano.disabled = false;
    localStorage.removeItem("banoComprado");

    // Crikopeso
    crikopesoComprado = false;
    comprarCrikopeso.textContent = "Comprar (70 chrises)";
    comprarCrikopeso.disabled = false;
    localStorage.removeItem("crikopesoComprado");

    // Craxkerin
    craxkerinComprado = false;
    comprarCraxkerin.textContent = "Comprar (70 chrises)";
    comprarCraxkerin.disabled = false;
    localStorage.removeItem("craxkerinComprado");

    // Michi semanal
    michiSemanalComprado = false;
    comprarMichiSemanal.textContent = "Comprar (150 chrises)";
    comprarMichiSemanal.disabled = false;
    localStorage.removeItem("michiSemanalComprado");

    // Discord
   discordComprado = false;
   comprarDiscord.textContent = "Comprar (200 chrises)";
   comprarDiscord.disabled = false;
   localStorage.removeItem("discordComprado");
  
  // Soundtrack
   soundtrackComprado = false;

   comprarSoundtrack.textContent = "Comprar (70 chrises)";
   comprarSoundtrack.disabled = false;
  localStorage.removeItem("soundtrackComprado");
bloquearMusica();
   //Follow
followComprado = false;
comprarFollow.textContent = "Comprar (300 chrises)";
comprarFollow.disabled = false;
localStorage.removeItem("followComprado");
// Gameplay
gameplayComprado = false;
comprarGameplay.textContent = "Comprar (700 chrises)";
comprarGameplay.disabled = false;
localStorage.removeItem("gameplayComprado")
// Sub
subComprada = false;

multiplicadorClick = 1;

comprarSub.textContent = "Comprar (1500 chrises)";
comprarSub.disabled = false;

localStorage.removeItem("subComprada");
// Michiland
michilandComprado = false;
comprarMichiland.textContent = "Comprar (10000 chrises)";
comprarMichiland.disabled = false;
localStorage.removeItem("michilandComprado");
// VIP
vipComprado = false;

multiplicadorSegundo = 1;
clicksAutomaticos = 0;

comprarVIP.textContent = "Comprar (100000 chrises)";
comprarVIP.disabled = false;

localStorage.removeItem("vipComprado");
// Platanita
platanitaComprada = false;
comprarPlatanita.textContent = "Comprar (1000 chrises)";
comprarPlatanita.disabled = false;
localStorage.removeItem("platanitaComprada");
}
// Guardar los productos comprados
function guardarTienda() {
    localStorage.setItem("galletitaComprada", galletitaComprada);
    localStorage.setItem("banoComprado", banoComprado);
    localStorage.setItem("crikopesoComprado", crikopesoComprado);
    localStorage.setItem("craxkerinComprado", craxkerinComprado);
    localStorage.setItem("michiSemanalComprado", michiSemanalComprado);
    localStorage.setItem("discordComprado", discordComprado);
    localStorage.setItem("soundtrackComprado", soundtrackComprado);
    localStorage.setItem("followComprado", followComprado);
    localStorage.setItem("gameplayComprado", gameplayComprado);
    localStorage.setItem("subComprada", subComprada);
    localStorage.setItem("michilandComprado", michilandComprado);
    localStorage.setItem("vipComprado", vipComprado);
    localStorage.setItem("platanitaComprada", platanitaComprada);
}
// Recuperar la mejora guardada
if (galletitaComprada) {
    chrisesPorClick += 1;
    comprarGalletita.textContent = "Comprado";
    comprarGalletita.disabled = true;
}
// PRODUCTO 02 - BAÑO

const comprarBano = document.getElementById("comprarBano");

let banoComprado = localStorage.getItem("banoComprado") === "true";

// Recuperar la mejora guardada
if (banoComprado) {
    chrisesPorClick += 3;
    comprarBano.textContent = "Comprado";
    comprarBano.disabled = true;
}

// Comprar el baño
comprarBano.addEventListener("click", function() {

    if (banoComprado) {
        return;
    }

    if (chrises >= 50) {

        chrises -= 50;
        chrisesPorClick += 3;

        banoComprado = true;

        contador.textContent = chrises;

        comprarBano.textContent = "Comprado";
        comprarBano.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 03 - CRIKOPESO

const comprarCrikopeso = document.getElementById("comprarCrikopeso");

let crikopesoComprado = localStorage.getItem("crikopesoComprado") === "true";

// Recuperar la mejora guardada
if (crikopesoComprado) {
    chrisesPorClick += 5;
    comprarCrikopeso.textContent = "Comprado";
    comprarCrikopeso.disabled = true;
}

// Comprar el Crikopeso
comprarCrikopeso.addEventListener("click", function() {

    if (crikopesoComprado) {
        return;
    }

    if (chrises >= 70) {

        chrises -= 70;
        chrisesPorClick += 5;

        crikopesoComprado = true;

        contador.textContent = chrises;

        comprarCrikopeso.textContent = "Comprado";
        comprarCrikopeso.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 04 - CRAXKERIN

const comprarCraxkerin = document.getElementById("comprarCraxkerin");

let craxkerinComprado = localStorage.getItem("craxkerinComprado") === "true";

// Recuperar la mejora guardada
if (craxkerinComprado) {
    chrisesPorSegundo += 3;
    comprarCraxkerin.textContent = "Comprado";
    comprarCraxkerin.disabled = true;
}

// Comprar el Craxkerin
comprarCraxkerin.addEventListener("click", function() {

    if (craxkerinComprado) {
        return;
    }

    if (chrises >= 70) {

        chrises -= 70;
        chrisesPorSegundo += 3;

        craxkerinComprado = true;

        contador.textContent = chrises;

        comprarCraxkerin.textContent = "Comprado";
        comprarCraxkerin.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 06 - MICHI SEMANAL

const comprarMichiSemanal = document.getElementById("comprarMichiSemanal");

let michiSemanalComprado = localStorage.getItem("michiSemanalComprado") === "true";

// Recuperar la mejora guardada
if (michiSemanalComprado) {
    chrisesPorClick += 15;
    comprarMichiSemanal.textContent = "Comprado";
    comprarMichiSemanal.disabled = true;
}

// Comprar el Michi semanal
comprarMichiSemanal.addEventListener("click", function() {

    if (michiSemanalComprado) {
        return;
    }

    if (chrises >= 150) {

        chrises -= 150;
        chrisesPorClick += 15;

        michiSemanalComprado = true;

        contador.textContent = chrises;

        comprarMichiSemanal.textContent = "Comprado";
        comprarMichiSemanal.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 07 - DISCORD

const comprarDiscord = document.getElementById("comprarDiscord");

let discordComprado = localStorage.getItem("discordComprado") === "true";

// Recuperar la mejora guardada
if (discordComprado) {
    chrisesPorSegundo += 10;
    comprarDiscord.textContent = "Comprado";
    comprarDiscord.disabled = true;
}

// Comprar Discord
comprarDiscord.addEventListener("click", function() {

    if (discordComprado) {
        return;
    }

    if (chrises >= 200) {

        chrises -= 200;
        chrisesPorSegundo += 10;

        discordComprado = true;

        contador.textContent = chrises;

        comprarDiscord.textContent = "Comprado";
        comprarDiscord.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 05 - SOUNDTRACK

const comprarSoundtrack = document.getElementById("comprarSoundtrack");

let soundtrackComprado = localStorage.getItem("soundtrackComprado") === "true";


// RECUPERAR COMPRA GUARDADA

if (soundtrackComprado) {

    comprarSoundtrack.textContent = "Comprado";
    comprarSoundtrack.disabled = true;

    desbloquearMusica();

}


// COMPRAR SOUNDTRACK

comprarSoundtrack.addEventListener("click", function() {

    if (soundtrackComprado) {
        return;
    }

    if (chrises >= 70) {

        chrises -= 70;

        soundtrackComprado = true;

        contador.textContent = chrises;

        comprarSoundtrack.textContent = "Comprado";
        comprarSoundtrack.disabled = true;

        desbloquearMusica();

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 08 - FOLLOW

const comprarFollow = document.getElementById("comprarFollow");

let followComprado = localStorage.getItem("followComprado") === "true";

// Recuperar la mejora guardada
if (followComprado) {

    chrisesPorClick += 30;

    comprarFollow.textContent = "Comprado";
    comprarFollow.disabled = true;

}

// Comprar Follow
comprarFollow.addEventListener("click", function() {

    if (followComprado) {
        return;
    }

    if (chrises >= 300) {

        chrises -= 300;
        chrisesPorClick += 30;

        followComprado = true;

        contador.textContent = chrises;

        comprarFollow.textContent = "Comprado";
        comprarFollow.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 09 - GAMEPLAY

const comprarGameplay = document.getElementById("comprarGameplay");

let gameplayComprado = localStorage.getItem("gameplayComprado") === "true";

// Recuperar la mejora guardada
if (gameplayComprado) {

    chrisesPorClick += 50;

    comprarGameplay.textContent = "Comprado";
    comprarGameplay.disabled = true;

}

// Comprar Gameplay
comprarGameplay.addEventListener("click", function() {

    if (gameplayComprado) {
        return;
    }

    if (chrises >= 700) {

        chrises -= 700;
        chrisesPorClick += 50;

        gameplayComprado = true;

        contador.textContent = chrises;

        comprarGameplay.textContent = "Comprado";
        comprarGameplay.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 11 - SUB

const comprarSub = document.getElementById("comprarSub");

let subComprada = localStorage.getItem("subComprada") === "true";

// Recuperar la mejora guardada
if (subComprada) {

    multiplicadorClick = 10;

    comprarSub.textContent = "Comprado";
    comprarSub.disabled = true;

}

// Comprar Sub
comprarSub.addEventListener("click", function() {

    if (subComprada) {
        return;
    }

    if (chrises >= 1500) {

        chrises -= 1500;

        multiplicadorClick = 2;

        subComprada = true;

        contador.textContent = chrises;

        comprarSub.textContent = "Comprado";
        comprarSub.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 12 - MICHILAND

const comprarMichiland = document.getElementById("comprarMichiland");

let michilandComprado = localStorage.getItem("michilandComprado") === "true";

// Recuperar la mejora guardada
if (michilandComprado) {

    chrisesPorSegundo += 100;

    comprarMichiland.textContent = "Comprado";
    comprarMichiland.disabled = true;

}

// Comprar Michiland
comprarMichiland.addEventListener("click", function() {

    if (michilandComprado) {
        return;
    }

    if (chrises >= 10000) {

        chrises -= 10000;
        chrisesPorSegundo += 100;

        michilandComprado = true;

        contador.textContent = chrises;

        comprarMichiland.textContent = "Comprado";
        comprarMichiland.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 13 - VIP

const comprarVIP = document.getElementById("comprarVIP");

let vipComprado = localStorage.getItem("vipComprado") === "true";

// Recuperar la mejora guardada
if (vipComprado) {

    multiplicadorSegundo = 10;
    clicksAutomaticos = 2;

    comprarVIP.textContent = "Comprado";
    comprarVIP.disabled = true;

}

// Comprar VIP
comprarVIP.addEventListener("click", function() {

    if (vipComprado) {
        return;
    }

    if (chrises >= 100000) {

        chrises -= 100000;

        multiplicadorSegundo = 10;
        clicksAutomaticos = 2;

        vipComprado = true;

        contador.textContent = chrises;

        comprarVIP.textContent = "Comprado";
        comprarVIP.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});
// PRODUCTO 10 - PLATANITA

const comprarPlatanita = document.getElementById("comprarPlatanita");

let platanitaComprada = localStorage.getItem("platanitaComprada") === "true";

// Recuperar la mejora guardada
if (platanitaComprada) {

    chrisesPorSegundo += 50;

    comprarPlatanita.textContent = "Comprado";
    comprarPlatanita.disabled = true;

}

// Comprar Platanita
comprarPlatanita.addEventListener("click", function() {

    if (platanitaComprada) {
        return;
    }

    if (chrises >= 1000) {

        chrises -= 1000;
        chrisesPorSegundo += 50;

        platanitaComprada = true;

        contador.textContent = chrises;

        comprarPlatanita.textContent = "Comprado";
        comprarPlatanita.disabled = true;

    } else {
        alert("¡No tienes suficientes chrises!");
    }

});