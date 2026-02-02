document.addEventListener("DOMContentLoaded", () => {
    
    const d = document;

    // ---------- verificamos si ya hay un usuario logueado.
    const usuarioLogueado = JSON.parse(localStorage.getItem("user"));
    if (usuarioLogueado) {
        redireccionRol(usuarioLogueado);
        return;
    }
    

    // --------- llamar id formulario.
    const formularioLogin = d.getElementById("form-iniciarsesion");

    // --------- llamamos el evento del formulario.
    formularioLogin.addEventListener("submit", async function (e) {
    e.preventDefault();

    // --------- obtenemos vaores del formulario.
    const correoIngresado = d.getElementById("emailLogin").value;
    const contrasenaIngresada = d.getElementById("emailPass").value;

    // --------- consultamos el usuario en el servidor
    const response = await fetch(
        `http://localhost:3001/users?email=${correoIngresado}&password=${contrasenaIngresada}`);
    const data = await response.json();

    //   --------- verificamos si todo es correcto
    if (data.length === 1) {
        localStorage.setItem("user", JSON.stringify(data[0]));
        alert(`Bienvenido ${data[0].name}`)
        redireccionRol(data[0])
    } else {
        alert("Credenciales incorrectas");
    }
    });
});


// ---------- redireccionamos dependiendo del rol del usuario ingresado.
function redireccionRol(usuario) {
  if (usuario.role === "admin") {
    window.location.href = "dashboard-admin.html";
  } else {
    window.location.href = "dashboard-user.html";
  }
};