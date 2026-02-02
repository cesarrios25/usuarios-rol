document.addEventListener("DOMContentLoaded", () => {

    if (localStorage.getItem("user")) {
    window.location.href = "dashboard-user.html";
    }

    const d = document;

    // --------- llamar id formulario.
    const formularioRegistro = d.getElementById('form-register');

    // --------- llamamos el evento del formulario.
    formularioRegistro.addEventListener('submit', async (e) => {
        e.preventDefault()


    // --------- obtenemos vaores del formulario.
    const nombreIngresado = d.getElementById('inputName').value;
    const correoIngresado = d.getElementById('inputEmail').value.trim();
    const contrasenaIngresada = d.getElementById('inputPass').value.trim();

    // --------- validamos si el usuario existe.
    const response = await fetch(`http://localhost:3001/users?email=${correoIngresado}`);
    const data = await response.json();

    // --------- verificamos si el usuario existe.
    if (data.length > 0) {
    alert("Este usuario ya existe");
    return;
    }

    // --------- creamos el objeto del formulario.
    const nuevoUsuario = {
    name: nombreIngresado,
    email: correoIngresado,
    password: contrasenaIngresada,
    role: "user"
    };

    // --------- enviamos el nuevo usuario al servidor.
    await fetch("http://localhost:3001/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoUsuario)
    });

    // --------- confirmamos y redireccionamos.
    alert("Usuario registrado correctamente");
    window.location.href = "index.html";

    });
});