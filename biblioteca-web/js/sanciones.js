function abrirSanciones(modo) {
  modoSancionesActual = modo;

  const selectModulo = document.getElementById("sancionModulo");

  if (modo === "sanciones_ninos") {
    selectModulo.value = "Niños";
    selectModulo.disabled = true;
    document.getElementById("tituloSanciones").textContent = "Sanciones Niños";
  } else if (modo === "sanciones_adultos") {
    selectModulo.value = "Adultos";
    selectModulo.disabled = true;
    document.getElementById("tituloSanciones").textContent = "Sanciones Adultos";
  } else if (modo === "sanciones_rci") {
    selectModulo.value = "RCI";
    selectModulo.disabled = true;
    document.getElementById("tituloSanciones").textContent = "Sanciones RCI";
  } else {
    selectModulo.disabled = false;
    document.getElementById("tituloSanciones").textContent = "Sanciones General";
  }

  cargarNombresSanciones();
  cargarTablaSanciones();
  mostrarPantalla("sanciones");
}

function cargarNombresSanciones() {
  const modulo = document.getElementById("sancionModulo").value;
  llenarSelect("sancionNombre", obtenerNombresPorModulo(modulo));
}

function toggleFechasSancion() {
  const permanente = document.getElementById("sancionPermanente").value;
  document.getElementById("fechasSancion").classList.toggle("hidden", permanente === "Sí");
}

function guardarSancion() {
  const modulo = document.getElementById("sancionModulo").value;
  const nombre = document.getElementById("sancionNombre").value;
  const motivo = document.getElementById("sancionMotivo").value.trim();
  const restriccion = document.getElementById("sancionRestriccion").value.trim();
  const permanente = document.getElementById("sancionPermanente").value;
  const fecha_inicio = document.getElementById("sancionInicio").value;
  const fecha_fin = document.getElementById("sancionFin").value;

  if (!nombre || nombre === "Sin registros disponibles") {
    alert("Debes seleccionar un nombre registrado.");
    return;
  }

  if (!motivo || !restriccion) {
    alert("Debes escribir motivo y restricción.");
    return;
  }

  if (permanente === "No" && (!fecha_inicio || !fecha_fin)) {
    alert("Debes ingresar fecha de inicio y fecha fin.");
    return;
  }

  const lista = obtenerLista(STORAGE.sanciones);
  lista.push({
    fecha_registro_sistema: fechaHoraSistema(),
    nombre,
    modulo,
    motivo,
    restriccion,
    permanente,
    fecha_inicio: permanente === "Sí" ? "" : fecha_inicio,
    fecha_fin: permanente === "Sí" ? "" : fecha_fin,
    capturo: usuarioActual || "sistema"
  });

  guardarLista(STORAGE.sanciones, lista);

  alert("Sanción registrada correctamente.");
  document.getElementById("sancionMotivo").value = "";
  document.getElementById("sancionRestriccion").value = "";
  document.getElementById("sancionInicio").value = "";
  document.getElementById("sancionFin").value = "";
  cargarTablaSanciones();
}

function cargarTablaSanciones() {
  const filtro = document.getElementById("buscarSancion").value.toLowerCase();
  const tbody = document.getElementById("tbodySanciones");
  const moduloActual = document.getElementById("sancionModulo").value;

  let lista = obtenerLista(STORAGE.sanciones);

  if (modoSancionesActual !== "sanciones") {
    lista = lista.filter(s => s.modulo === moduloActual);
  }

  lista = lista.filter(s =>
    s.nombre.toLowerCase().includes(filtro) ||
    s.modulo.toLowerCase().includes(filtro) ||
    s.motivo.toLowerCase().includes(filtro)
  );

  tbody.innerHTML = lista.map(s => `
    <tr>
      <td>${s.nombre}</td>
      <td>${s.modulo}</td>
      <td>${s.motivo}</td>
      <td>${s.permanente}</td>
      <td>${s.permanente === "Sí" ? "Permanente" : `${s.fecha_inicio} a ${s.fecha_fin}`}</td>
      <td>${s.capturo}</td>
    </tr>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  toggleFechasSancion();
});
