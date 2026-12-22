/* ==========================================
   RHLD 3D - GESTIÓN DEL CONSENTIMIENTO
   Bloque E - Política de cookies
========================================== */

// Identificamos los elementos del HTML
const banner = document.getElementById("banner-cookies");
const aceptar = document.getElementById("aceptar-cookies");
const rechazar = document.getElementById("rechazar-cookies");
const configurar = document.getElementById("configurar-cookies");

// Nombres de las cookies utilizadas
const COOKIE_CONSENTIMIENTO = "rhld_consentimiento";
const COOKIE_ANALITICA = "rhld_analitica";

// Ruta correspondiente al proyecto
const ruta = new URL("./", window.location.href).pathname;

// ==========================================
// 1. Crear una cookie
// ==========================================

function crearCookie(nombre, valor, dias) {

    const segundos = dias * 24 * 60 * 60;

    let cookie = `${nombre}=${valor}; ` +
                 `Max-Age=${segundos}; ` +
                 `Path=${ruta}; SameSite=Lax`;

    // Activar Secure cuando se utiliza HTTPS
    if (window.location.protocol === "https:") {
        cookie += "; Secure";
    }

    document.cookie = cookie;
}

// ==========================================
// 2. Consultar una cookie existente
// ==========================================

function obtenerCookie(nombre) {

    const cookies = document.cookie.split("; ");

    for (const cookie of cookies) {

        if (cookie.startsWith(nombre + "=")) {
            return cookie.substring(nombre.length + 1);
        }

    }

    return null;
}

// ==========================================
// 3. Eliminar una cookie
// ==========================================

function eliminarCookie(nombre) {

    let cookie = `${nombre}=; Max-Age=0; ` +
                 `Path=${ruta}; SameSite=Lax`;

    if (window.location.protocol === "https:") {
        cookie += "; Secure";
    }

    document.cookie = cookie;
}

// ==========================================
// 4. Activar la analítica simulada
// ==========================================

function activarAnalitica() {

    // Comprobar que existe consentimiento
    if (obtenerCookie(COOKIE_CONSENTIMIENTO) !== "aceptado") {
        return;
    }

    // Crear la cookie únicamente si no existe
    if (!obtenerCookie(COOKIE_ANALITICA)) {

        crearCookie(COOKIE_ANALITICA, "activa", 30);

    }
}

// ==========================================
// 5. Mostrar y ocultar el banner
// ==========================================

function mostrarBanner() {
    banner.hidden = false;
}

function ocultarBanner() {
    banner.hidden = true;
}

// ==========================================
// 6. Aceptar las cookies
// ==========================================

aceptar.addEventListener("click", function () {

    crearCookie(COOKIE_CONSENTIMIENTO, "aceptado", 180);

    activarAnalitica();

    ocultarBanner();
});

// ==========================================
// 7. Rechazar las cookies
// ==========================================

rechazar.addEventListener("click", function () {

    crearCookie(COOKIE_CONSENTIMIENTO, "rechazado", 180);

    eliminarCookie(COOKIE_ANALITICA);

    ocultarBanner();
});

// ==========================================
// 8. Modificar las preferencias
// ==========================================

configurar.addEventListener("click", function () {

    mostrarBanner();

    aceptar.focus();
});

// ==========================================
// 9. Comprobar la decisión del usuario
// ==========================================

function comprobarConsentimiento() {

    const decision = obtenerCookie(COOKIE_CONSENTIMIENTO);

    if (decision === "aceptado") {

        activarAnalitica();
        ocultarBanner();

    } else if (decision === "rechazado") {

        eliminarCookie(COOKIE_ANALITICA);
        ocultarBanner();

    } else {

        // Primera visita o consentimiento caducado
        eliminarCookie(COOKIE_ANALITICA);
        mostrarBanner();
    }
}

// ==========================================
// 10. Acceso desde la política de cookies
// ==========================================

function comprobarConfiguracion() {

    if (window.location.hash === "#configurar-cookies") {

        mostrarBanner();

        aceptar.focus();

        history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
        );
    }
}

// ==========================================
// 11. Inicialización
// ==========================================

comprobarConsentimiento();

comprobarConfiguracion();

window.addEventListener(
    "hashchange",
    comprobarConfiguracion
);