const usuariosRegistrados = {
  admin: {
    password: "1234",
    rol: "superadmin",
    permisos: ["adultos", "ninos", "rci", "registrar", "modificar", "asistencias", "sanciones"]
  },
  director_adultos: {
    password: "adultos123",
    rol: "director",
    permisos: ["adultos", "registrar", "modificar", "asistencias", "sanciones_adultos"]
  },
  director_infantil: {
    password: "infantil123",
    rol: "director",
    permisos: ["ninos", "registrar", "modificar", "asistencias", "sanciones_ninos"]
  },
  director_rci: {
    password: "rci123",
    rol: "director",
    permisos: ["rci", "registrar", "modificar", "asistencias", "sanciones_rci"]
  },
  operador1: {
    password: "5678",
    rol: "operador",
    permisos: ["adultos", "ninos", "registrar", "modificar"]
  },
  operador2: {
    password: "9012",
    rol: "operador",
    permisos: ["adultos", "ninos", "registrar", "modificar"]
  },
  operador3: {
    password: "3456",
    rol: "operador",
    permisos: ["adultos", "ninos", "registrar", "modificar"]
  }
};

function login() {
  const user = document.getElementById("usuario").value.trim();
  const pass = document.getElementById("clave").value.trim();

  if (!usuariosRegistrados[user]) {
    alert("Usuario no existe");
    return;
  }

  if (usuariosRegistrados[user].password !== pass) {
    alert("Contraseña incorrecta");
    return;
  }

  usuarioActual = user;
  rolActual = usuariosRegistrados[user].rol;
  permisosActuales = usuariosRegistrados[user].permisos;

  actualizarMenu();
  mostrarPantalla("menu");
  alert(`Bienvenido ${usuarioActual} - Rol: ${rolActual}`);
}

function cerrarSesion() {
  usuarioActual = null;
  rolActual = null;
  permisosActuales = [];
  document.getElementById("usuario").value = "";
  document.getElementById("clave").value = "";
  mostrarPantalla("login");
}

function actualizarMenu() {
  document.getElementById("infoUsuario").textContent = `Usuario: ${usuarioActual} | Rol: ${rolActual}`;

  let html = "";

  if (tienePermiso("ninos")) {
    html += crearCard("Biblioteca Niños", "Registro y modificación de menores y tutores.", "mostrarPantalla('ninos')");
  }

  if (tienePermiso("adultos")) {
    html += crearCard("Biblioteca Adultos", "Registro y modificación de usuarios adultos.", "mostrarPantalla('adultos')");
  }

  if (tienePermiso("rci")) {
    html += crearCard("RCI", "Acceso al módulo institucional.", "mostrarPantalla('rci')");
  }

  if (tienePermiso("ninos") && tienePermiso("asistencias")) {
    html += crearCard("Asist. Niños", "Entradas y salidas de biblioteca niños.", "abrirAsistencias('Niños')");
  }

  if (tienePermiso("adultos") && tienePermiso("asistencias")) {
    html += crearCard("Asist. Adultos", "Entradas y salidas de biblioteca adultos.", "abrirAsistencias('Adultos')");
  }

  if (tienePermiso("rci") && tienePermiso("asistencias")) {
    html += crearCard("Asist. RCI", "Entradas y salidas del módulo RCI.", "abrirAsistencias('RCI')");
  }

  if (tienePermiso("sanciones") && rolActual === "superadmin") {
    html += crearCard("Sanciones General", "Control de sanciones de todas las áreas.", "abrirSanciones('sanciones')");
  }

  if (tienePermiso("sanciones_ninos")) {
    html += crearCard("Sanc. Niños", "Sanciones solo de biblioteca niños.", "abrirSanciones('sanciones_ninos')");
  }

  if (tienePermiso("sanciones_adultos")) {
    html += crearCard("Sanc. Adultos", "Sanciones solo de biblioteca adultos.", "abrirSanciones('sanciones_adultos')");
  }

  if (tienePermiso("sanciones_rci")) {
    html += crearCard("Sanc. RCI", "Sanciones solo del módulo RCI.", "abrirSanciones('sanciones_rci')");
  }

  document.getElementById("menuCards").innerHTML = html || "<p>No tienes módulos asignados.</p>";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && document.getElementById("login").classList.contains("active")) {
    login();
  }
});
