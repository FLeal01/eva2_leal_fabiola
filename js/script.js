// Modo claro y oscuro
const toggle = document.getElementById("modo");
const label = document.getElementById("labelModo");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    toggle.checked = true;
    label.textContent = "Modo oscuro";
} else {
    label.textContent = "Modo claro";
}

toggle.addEventListener("change", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        label.textContent = "Modo oscuro";
        localStorage.setItem("theme", "light");
    } else {
        label.textContent = "Modo claro";
        localStorage.setItem("theme", "dark");
    }
});

// Botón para dispositivos de pantallas limitadas
const hamburguesa = document.getElementById("hamburguesa");
const nav = document.getElementById("nav");
const links = document.querySelectorAll(".nav-link");

hamburguesa.addEventListener("click", () => {
    hamburguesa.classList.toggle("activo");
    nav.classList.toggle("activo");
});
// Cerrar botón tipo hamburguesa
links.forEach(link => {
    link.addEventListener("click", () => {
        hamburguesa.classList.remove("activo");
        nav.classList.remove("activo");
    });
});



// Formulario
const form = document.getElementById("formulario");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");

const btnEnviar = document.getElementById("btnEnviar");

// Validación en tiempo real
nombre.addEventListener("input", () => {
    validarNombre();
    validarFormulario();
});

correo.addEventListener("input", () => {
    validarCorreo();
    validarFormulario();
});

mensaje.addEventListener("input", () => {
    validarMensaje();
    validarFormulario();
});

function validarNombre() {
    if (nombre.value.trim().length < 2) {
        setError(nombre, "error-nombre", "Debe tener al menos 2 caracteres");
        return false;
    }
    clearError(nombre, "error-nombre");
    return true;
}

// Validaciones formulario
function validarCorreo() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(correo.value.trim())) {
        setError(correo, "error-correo", "Correo inválido");
        return false;
    }
    clearError(correo, "error-correo");
    return true;
}

function validarMensaje() {
    if (mensaje.value.trim().length < 10) {
        setError(mensaje, "error-mensaje", "Mínimo 10 caracteres");
        return false;
    }
    clearError(mensaje, "error-mensaje");
    return true;
}

function validarFormulario() {
    const valido =
        validarNombre() &&
        validarCorreo() &&
        validarMensaje();

    btnEnviar.disabled = !valido;
}

// Mensaje de error
function setError(input, errorId, mensaje) {
    document.getElementById(errorId).textContent = mensaje;
    input.classList.add("input-error");
}

function clearError(input, errorId) {
    document.getElementById(errorId).textContent = "";
    input.classList.remove("input-error");
}

// Mensaje de confirmación de envío de formulario con éxito
const toast = document.getElementById("toast");
console.log("toast:", toast);
function mostrarToast() {
    if (!toast) {
        console.error("Toast no encontrado en el DOM");
        return;
    }

    toast.classList.remove("oculto");
    
    var name = document.getElementById("nombreUsuario").value;
    var name = nombre.value;

    document.getElementById("nombreUsuario").innerText = name;

    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.classList.add("oculto");
        }, 300);
    }, 3000);
}


// Validación al enviar el formulario
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valido = true;

    if (!validarNombre()) valido = false;
    if (!validarCorreo()) valido = false;
    if (!validarMensaje()) valido = false;

    if (!valido) return;
    
    console.log("Nombre:", nombre.value);
    console.log("Correo:", correo.value);
    console.log("Mensaje:", mensaje.value);
    
    btnEnviar.disabled = true;

    mostrarToast();
    form.reset();

    btnEnviar.disabled = false;
    validarFormulario();

});

function toggleTexto() {
    var txt = document.getElementById("texto");
    if (txt.style.display === "none") {
        txt.style.display = "block"; 
    } else {
    txt.style.display = "none"; 
    }
}

const btnLeerMas = document.getElementById("btnLeerMas");
const contenidoExtra = document.getElementById("contenidoExtra");

btnLeerMas.addEventListener("click", () => {

    contenidoExtra.classList.toggle("d-none");

    if (contenidoExtra.classList.contains("d-none")) {
        btnLeerMas.textContent = "Leer más";
    } else {
        btnLeerMas.textContent = "Ocultar";
    }

});