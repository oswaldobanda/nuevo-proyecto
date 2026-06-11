function toggleEmergenciaRci() {
  const val = document.getElementById("rciEmergencia").value;
  document.getElementById("emergenciaRci").classList.toggle("hidden", val !== "Sí");
}

function guardarRci() {
  if (!tienePermiso("registrar")) {
    alert("No tienes permiso para registrar.");
    return;
  }

  const datos = formToObject("formRci");
  datos.curp = (datos.curp || "").toUpperCase();
  datos.fecha_registro = fechaHoraSistema();
  datos.usuario_sistema = usuarioActual;

  if (!datos.nombre || !datos.curp || !datos.fecha_nacimiento || !datos.sexo || !datos.escolaridad) {
    alert("Faltan campos obligatorios.");
    return;
  }

  if (!validarCurp(datos.curp)) {
    alert("La CURP de RCI no es válida.");
    return;
  }

  if (datos.usuario_emergencia === "Sí") {
    if (!datos.emergencia_nombre || !datos.emergencia_telefono || !datos.emergencia_curp) {
      alert("Faltan datos del usuario de emergencia.");
      return;
    }

    if (!validarTelefono(datos.emergencia_telefono)) {
      alert("El teléfono del usuario de emergencia debe tener 10 dígitos.");
      return;
    }

    if (!validarCurp(datos.emergencia_curp.toUpperCase())) {
      alert("La CURP del usuario de emergencia no es válida.");
      return;
    }
  }

  const lista = obtenerLista(STORAGE.rci);
  lista.push(datos);
  guardarLista(STORAGE.rci, lista);

  alert("Registro RCI guardado correctamente.");
  resetForm("formRci");
  toggleEmergenciaRci();
}
