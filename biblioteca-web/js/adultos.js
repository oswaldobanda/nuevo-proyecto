function toggleAvalAdultos() {
  const val = document.getElementById("adultoTieneAval").value;
  document.getElementById("avalAdultos").classList.toggle("hidden", val !== "Sí");
}

function guardarAdulto() {
  if (!tienePermiso("registrar")) {
    alert("No tienes permiso para registrar.");
    return;
  }

  const datos = formToObject("formAdultos");
  datos.curp = (datos.curp || "").toUpperCase();
  datos.fecha_registro = fechaHoraSistema();
  datos.usuario_sistema = usuarioActual;

  if (!datos.nombre_completo || !datos.curp || !datos.fecha_nacimiento || !datos.sexo) {
    alert("Faltan campos obligatorios.");
    return;
  }

  if (!validarCurp(datos.curp)) {
    alert("La CURP del adulto no es válida.");
    return;
  }

  if (datos.tiene_aval === "Sí") {
    if (!datos.aval_nombre || !datos.aval_telefono || !datos.aval_curp) {
      alert("Faltan datos del aval.");
      return;
    }

    if (!validarTelefono(datos.aval_telefono)) {
      alert("El teléfono del aval debe tener 10 dígitos.");
      return;
    }

    if (!validarCurp(datos.aval_curp.toUpperCase())) {
      alert("La CURP del aval no es válida.");
      return;
    }
  }

  const lista = obtenerLista(STORAGE.adultos);
  lista.push(datos);
  guardarLista(STORAGE.adultos, lista);

  alert("Adulto registrado correctamente.");
  resetForm("formAdultos");
  toggleAvalAdultos();
}
