
const formulario = document.querySelector('header').parentElement; // O usa un ID

formulario.addEventListener('submit', function(evento) {
    // Evitamos que el formulario se envíe antes de revisar
    evento.preventDefault();

    //  Campos y sus id
    const nombre = document.getElementById(' ingrese tu nombre').value.trim();
    const apellido = document.getElementById('ingrese tu apellido').value.trim();
    const correo = document.getElementById('ingrese tu correo').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const pass1 = document.getElementById('ingrese tu contraseña').value;
    const pass2 = document.getElementById('confirma tu contraseña').value;

    // --- INICIO DE VALIDACIONES ---

    //  Validar Nombre (mínimo 3 caracteres
    if (nombre.length < 3) {
        alert("El nombre debe tener al menos 3 caracteres.");
        return;
    }

    //  Validar Apellido
    if (apellido === "") {
        alert("Por favor, ingresa tu apellido.");
        return;
    }

    //  Validar Correo 
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        alert("Por favor, ingresa un correo electrónico válido.");
        return;
    }

    //  Validar Dirección
    if (direccion.length < 3) {
        alert("La dirección es demasiado corta.");
        return;
    }

    //  Validar Contraseñas
    if (pass1.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres.");
        return;
    }

    if (pass1 !== pass2) {
        alert("Las contraseñas no coinciden. Inténtalo de nuevo.");
        return;
    }
    // 3. cuando termine--
    alert("¡Registro exitoso, " + nombre + "!");
    

});