/* ==========================================
   RHLD 3D - FORMULARIO DE CONTACTO
   Bloque F - Protección de datos
========================================== */

// Identificar los elementos del formulario
const formulario = document.getElementById("formulario-contacto");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");
const privacidad = document.getElementById("privacidad");
const resultado = document.getElementById("resultado-formulario");

const botonEnviar = formulario.querySelector(
    'button[type="submit"]'
);

// ==========================================
// 1. Controlar la aceptación de privacidad
// ==========================================

function actualizarBoton() {

    botonEnviar.disabled = !privacidad.checked;

}

// Comprobar el estado inicial de la casilla
actualizarBoton();

// Detectar los cambios en la casilla
privacidad.addEventListener("change", actualizarBoton);

// ==========================================
// 2. Mostrar mensajes al usuario
// ==========================================

function mostrarMensaje(texto, tipo) {

    resultado.textContent = texto;

    resultado.style.marginTop = "15px";
    resultado.style.fontWeight = "600";

    if (tipo === "error") {

        resultado.style.color = "#ff8585";

    } else {

        resultado.style.color = "#4ade80";

    }
}

// ==========================================
// 3. Limpiar mensajes anteriores
// ==========================================

formulario.addEventListener("input", function () {

    resultado.textContent = "";

});

// Gestionar manualmente los mensajes de validación
formulario.noValidate = true;

// ==========================================
// 4. Validar el formulario
// ==========================================

formulario.addEventListener("submit", function (evento) {

    // Impedir cualquier envío real al servidor
    evento.preventDefault();

    // Eliminar espacios innecesarios
    const nombreUsuario = nombre.value.trim();
    const correoUsuario = correo.value.trim();
    const descripcion = mensaje.value.trim();

    // Comprobar la aceptación de privacidad
    if (!privacidad.checked) {

        mostrarMensaje(
            "Debes aceptar la política de privacidad.",
            "error"
        );

        privacidad.focus();
        return;
    }

    // Validar el nombre
    if (nombreUsuario.length < 2 ||
        nombreUsuario.length > 50) {

        mostrarMensaje(
            "El nombre debe contener entre 2 y 50 caracteres.",
            "error"
        );

        nombre.focus();
        return;
    }

    // Validar el correo electrónico
    if (correoUsuario === "" ||
        correoUsuario.length > 150 ||
        !correo.validity.valid) {

        mostrarMensaje(
            "Introduce una dirección de correo electrónico válida.",
            "error"
        );

        correo.focus();
        return;
    }

    // Validar la descripción de la pieza
    if (descripcion.length < 10 ||
        descripcion.length > 1000) {

        mostrarMensaje(
            "La descripción debe contener entre 10 y 1000 caracteres.",
            "error"
        );

        mensaje.focus();
        return;
    }

    // ======================================
    // 5. Confirmación de la validación
    // ======================================

    // No se realizan conexiones al servidor.
    // No se guardan datos en cookies.
    // No se utiliza localStorage ni sessionStorage.

    formulario.reset();

    actualizarBoton();

    mostrarMensaje(
        "Formulario validado correctamente. No se han enviado ni almacenado datos.",
        "exito"
    );

});