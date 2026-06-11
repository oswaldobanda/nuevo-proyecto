function abrirAsistencias(modulo) {
  moduloAsistenciaActual = modulo;

  document.getElementById("tituloAsistencias").textContent = `Asistencias ${modulo}`;
  document.getElementById("subtituloAsistencias").textContent = `Registrar asistencia ${modulo}`;
  document.getElementById("tablaTituloAsistencias").textContent = `Asistencias registradas - ${modulo}`;

  document.getElementById("asistenciaFecha").value = ahoraFecha();
  document.getElementById("asistenciaEntrada").value = "";
  document.getElementById("asistenciaSalida").value = "";
  document.getElementById("buscarAsistencia").value = "";
  document.getElementById("botonSalidaPendiente").innerHTML = "";

  llenarSelect("asistenciaNombre", obtenerNombresPorModulo(modulo));
  cargarTablaAsistencias();
  mostrarPantalla("asistencias");
}

function llenarHoraEntrada() {
  document.getElementById("asistenciaEntrada").value = ahoraHora();
}

function sancionActivaPara(nombre, modulo) {
  const sanciones = obtenerLista(STORAGE.sanciones);
  const hoy = ahoraFecha();

  return sanciones.find(s => {
    if (s.nombre !== nombre || s.modulo !== modulo) return false;
    if (s.permanente === "Sí") return true;
    return s.fecha_inicio <= hoy && hoy <= s.fecha_fin;
  });
}

function guardarAsistencia() {
  if (!tienePermiso("asistencias") && !tienePermiso("registrar")) {
    alert("No tienes permiso para registrar asistencias.");
    return;
  }

  const nombre = document.getElementById("asistenciaNombre").value;
  const fecha = document.getElementById("asistenciaFecha").value;
  const entrada = document.getElementById("asistenciaEntrada").value;

  if (!nombre || nombre === "Sin registros disponibles") {
    alert("Debes seleccionar un nombre registrado.");
    return;
  }

  const sancion = sancionActivaPara(nombre, moduloAsistenciaActual);
  if (sancion) {
    const vigencia = sancion.permanente === "Sí" ? "Permanente" : `${sancion.fecha_inicio} a ${sancion.fecha_fin}`;
    alert(`${nombre} tiene una sanción activa.\nMotivo: ${sancion.motivo}\nVigencia: ${vigencia}`);
    return;
  }

  if (!entrada) {
    alert("Primero captura la hora de entrada.");
    return;
  }

  const lista = obtenerLista(STORAGE.asistencias);
  lista.push({
    fecha_registro_sistema: fechaHoraSistema(),
    nombre,
    fecha,
    hora_entrada: entrada,
    hora_salida: "",
    modulo: moduloAsistenciaActual,
    capturo: usuarioActual || "sistema"
  });

  guardarLista(STORAGE.asistencias, lista);
  alert(`Entrada guardada correctamente para ${nombre}.`);

  document.getElementById("asistenciaEntrada").value = "";
  cargarTablaAsistencias();
}

function cargarTablaAsistencias() {
  const filtro = document.getElementById("buscarAsistencia").value.toLowerCase();
  const tbody = document.getElementById("tbodyAsistencias");
  const lista = obtenerLista(STORAGE.asistencias)
    .filter(a => a.modulo === moduloAsistenciaActual)
    .filter(a => a.nombre.toLowerCase().includes(filtro));

  tbody.innerHTML = lista.map((a, index) => `
    <tr>
      <td>${a.nombre}</td>
      <td>${a.fecha}</td>
      <td>${a.hora_entrada}</td>
      <td>${a.hora_salida || ""}</td>
      <td>${a.capturo}</td>
      <td>
        ${a.hora_salida ? "Completado" : `<button class="danger" onclick="registrarSalida('${a.nombre}')">Marcar salida</button>`}
      </td>
    </tr>
  `).join("");

  mostrarBotonSalidaPendiente(lista);
}

function mostrarBotonSalidaPendiente(listaFiltrada) {
  const cont = document.getElementById("botonSalidaPendiente");
  cont.innerHTML = "";

  const pendiente = [...listaFiltrada].reverse().find(a => a.hora_entrada && !a.hora_salida);
  if (!pendiente) return;

  cont.innerHTML = `
    <p><strong>Encontrado con entrada pendiente:</strong> ${pendiente.nombre}</p>
    <button class="danger" onclick="registrarSalida('${pendiente.nombre}')">Marcar hora de salida</button>
  `;
}

function registrarSalida(nombre) {
  const lista = obtenerLista(STORAGE.asistencias);
  for (let i = lista.length - 1; i >= 0; i--) {
    if (lista[i].modulo === moduloAsistenciaActual && lista[i].nombre === nombre && !lista[i].hora_salida) {
      lista[i].hora_salida = ahoraHora();
      guardarLista(STORAGE.asistencias, lista);
      alert(`Salida registrada para ${nombre}.`);
      cargarTablaAsistencias();
      return;
    }
  }

  alert("No se encontró entrada pendiente para salida.");
}
