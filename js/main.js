// ============================================
// PARTE 1. SELECCIÓN DE ELEMENTOS DEL DOM
// ============================================

// Seleccionamos el botón para cambiar el tema
const btnTheme = document.querySelector("#btn-theme");

// Seleccionamos el body
const body = document.querySelector("body");

// Seleccionamos el formulario
const formulario = document.querySelector("#form-incidencias");

// Seleccionamos los campos del formulario
const nom = document.querySelector("#nom");
const correu = document.querySelector("#correu");
const descripcio = document.querySelector("#descripcio");

// Seleccionamos los mensajes de error
const errorNom = document.querySelector("#error-nom");
const errorCorreu = document.querySelector("#error-correu");
const errorDescripcio = document.querySelector("#error-descripcio");

// Seleccionamos el mensaje general
const mensajeResultado = document.querySelector("#mensaje-resultado");

// Comprobamos que los elementos se han seleccionado correctamente
console.log("Botón del tema:", btnTheme);
console.log("Elemento body:", body);
console.log("Formulario:", formulario);


// ============================================
// PARTE 2. MODO CLARO Y MODO OSCURO
// ============================================

// Escuchamos el evento click del botón
btnTheme.addEventListener("click", function () {

    console.log("Se ha hecho clic en el botón del tema.");

    // Alternamos la clase dark-mode del body
    body.classList.toggle("dark-mode");

    // Comprobamos si el modo oscuro está activado
    if (body.classList.contains("dark-mode")) {

        // Cambiamos el icono para indicar que se puede volver al modo claro
        btnTheme.textContent = "☀️";

        // Actualizamos la descripción accesible del botón
        btnTheme.setAttribute("aria-label", "Activar modo claro");

        console.log("Modo oscuro activado.");

    } else {

        // Recuperamos el icono de la luna
        btnTheme.textContent = "🌙";

        // Actualizamos la descripción accesible del botón
        btnTheme.setAttribute("aria-label", "Activar modo oscuro");

        console.log("Modo claro activado.");
    }

});


// ============================================
// PARTE 3. FUNCIONES PARA MOSTRAR ERRORES
// ============================================

// Función para mostrar un error en un campo
function mostrarError(campo, mensajeElemento, mensaje) {

    // Añadimos la clase que pone el borde rojo
    campo.classList.add("campo-error");

    // Indicamos que el campo contiene un error
    campo.setAttribute("aria-invalid", "true");

    // Mostramos el mensaje de error
    mensajeElemento.textContent = mensaje;
}


// Función para eliminar un error
function quitarError(campo, mensajeElemento) {

    // Eliminamos la clase del borde rojo
    campo.classList.remove("campo-error");

    // Indicamos que el campo ya no tiene un error
    campo.removeAttribute("aria-invalid");

    // Borramos el mensaje de error
    mensajeElemento.textContent = "";
}


// Función para limpiar el mensaje general
function limpiarMensajeResultado() {

    mensajeResultado.textContent = "";

    mensajeResultado.classList.remove(
        "mensaje-exito",
        "mensaje-fallo"
    );
}


// ============================================
// PARTE 4. VALIDACIÓN DEL NOMBRE
// ============================================

function validarNombre() {

    // Obtenemos el valor y eliminamos los espacios exteriores
    const valorNom = nom.value.trim();

    // Comprobamos si el campo está vacío
    if (valorNom === "") {

        mostrarError(
            nom,
            errorNom,
            "El nombre y los apellidos son obligatorios."
        );

        return false;

    } else {

        quitarError(nom, errorNom);

        return true;
    }

}


// ============================================
// PARTE 5. VALIDACIÓN DEL CORREO ELECTRÓNICO
// ============================================

function validarCorreo() {

    // Obtenemos el valor y eliminamos los espacios exteriores
    const valorCorreu = correu.value.trim();

    // Comprobamos si el campo está vacío
    if (valorCorreu === "") {

        mostrarError(
            correu,
            errorCorreu,
            "El correo electrónico es obligatorio."
        );

        return false;
    }

    // Buscamos la posición del símbolo @
    const posicionArroba = valorCorreu.indexOf("@");

    // Comprobamos que haya un símbolo @
    const tieneArroba = valorCorreu.includes("@");

    // Comprobamos que haya un punto después de la @
    const posicionPunto = valorCorreu.indexOf(".", posicionArroba + 1);

    const tienePuntoDespuesArroba = posicionPunto > posicionArroba + 1;

    // Comprobamos que haya texto después del punto
    const tieneTextoDespuesPunto =
        posicionPunto !== -1 &&
        posicionPunto < valorCorreu.length - 1;

    // Comprobamos también que haya texto antes de la @
    const tieneTextoAntesArroba = posicionArroba > 0;

    // Verificamos todas las condiciones
    const formatoCorrecto =
        tieneArroba &&
        tieneTextoAntesArroba &&
        tienePuntoDespuesArroba &&
        tieneTextoDespuesPunto;

    // Si el formato no es correcto, mostramos un error
    if (!formatoCorrecto) {

        mostrarError(
            correu,
            errorCorreu,
            "Introduce un correo válido, por ejemplo usuario@taller.com."
        );

        return false;

    } else {

        quitarError(correu, errorCorreu);

        return true;
    }

}


// ============================================
// PARTE 6. VALIDACIÓN DE LA DESCRIPCIÓN
// ============================================

function validarDescripcion() {

    // Obtenemos el valor y eliminamos los espacios exteriores
    const valorDescripcio = descripcio.value.trim();

    // Comprobamos si el campo está vacío
    if (valorDescripcio === "") {

        mostrarError(
            descripcio,
            errorDescripcio,
            "La descripción de la incidencia es obligatoria."
        );

        return false;

    } else {

        quitarError(descripcio, errorDescripcio);

        return true;
    }

}


// ============================================
// PARTE 7. VALIDACIÓN EN TIEMPO REAL
// ============================================

// Validamos el nombre cuando el usuario escribe
nom.addEventListener("input", function () {

    validarNombre();

    limpiarMensajeResultado();

});


// Validamos el correo cuando el usuario escribe
correu.addEventListener("input", function () {

    validarCorreo();

    limpiarMensajeResultado();

});


// Validamos la descripción cuando el usuario escribe
descripcio.addEventListener("input", function () {

    validarDescripcion();

    limpiarMensajeResultado();

});


// ============================================
// PARTE 8. INTERCEPTAR EL ENVÍO DEL FORMULARIO
// ============================================

// Escuchamos el evento submit
formulario.addEventListener("submit", function (event) {

    // Evitamos que el navegador recargue la página
    event.preventDefault();

    // Mensaje de control para comprobar la interceptación
    console.log(
        "Envío del formulario interceptado. ¡La página NO se ha recargado!"
    );

    // Limpiamos los mensajes generales anteriores
    limpiarMensajeResultado();

    // Validamos todos los campos obligatorios
    const nombreCorrecto = validarNombre();

    const correoCorrecto = validarCorreo();

    const descripcionCorrecta = validarDescripcion();

    // Comprobamos si todas las validaciones son correctas
    if (
        nombreCorrecto &&
        correoCorrecto &&
        descripcionCorrecta
    ) {

        // Mostramos el mensaje de éxito
        mensajeResultado.textContent =
            "¡Formulario validado correctamente!";

        mensajeResultado.classList.add("mensaje-exito");

        console.log("Todos los campos son correctos.");

        console.log("Nombre:", nom.value.trim());

        console.log("Correo electrónico:", correu.value.trim());

        console.log("Descripción:", descripcio.value.trim());

        // Mostramos también los datos opcionales
        console.log("Fecha preferida:", document.querySelector("#fecha").value);

        console.log(
            "Tipo de equipo:",
            document.querySelector('input[name="equipo"]:checked').value
        );

    } else {

        // Mostramos un mensaje general de error
        mensajeResultado.textContent =
            "Hay errores en el formulario. Revisa los campos marcados en rojo.";

        mensajeResultado.classList.add("mensaje-fallo");

        console.warn(
            "Formulario no válido. Revisa los campos obligatorios."
        );

    }

});