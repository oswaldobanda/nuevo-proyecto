function tutorTieneDatos(datos, i) {
  return datos[`tutor_${i}_nombre`] ||
    datos[`tutor_${i}_telefono`] ||
    datos[`tutor_${i}_curp`] ||
    datos[`tutor_${i}_fecha_nacimiento`] ||
    (datos[`tutor_${i}_sexo`] && datos[`tutor_${i}_sexo`] !== "Seleccionar");
}

function guardarNino() {
  if (!tienePermiso("registrar")) {
    alert("No tienes permiso para registrar.");
    return;
  }

  const datos = formToObject("formNinos");
  datos.curp_nino = (datos.curp_nino || "").toUpperCase();
  datos.fecha_registro = fechaHoraSistema();
  datos.usuario_sistema = usuarioActual;

  if (!datos.nombre_nino || !datos.curp_nino || !datos.fecha_nacimiento_nino || !datos.sexo_nino) {
    alert("Faltan campos obligatorios del niño.");
    return;
  }

  if (!validarCurp(datos.curp_nino)) {
    alert("La CURP del niño no es válida.");
    return;
  }

  for (let i = 1; i <= 3; i++) {
    if (tutorTieneDatos(datos, i)) {
      const nombre = datos[`tutor_${i}_nombre`];
      const tel = datos[`tutor_${i}_telefono`];
      const curp = (datos[`tutor_${i}_curp`] || "").toUpperCase();
      const fecha = datos[`tutor_${i}_fecha_nacimiento`];
      const sexo = datos[`tutor_${i}_sexo`];

      if (!nombre || !tel || !curp || !fecha || sexo === "Seleccionar") {
        alert(`El tutor ${i} está incompleto.`);
        return;
      }

      if (!validarTelefono(tel)) {
        alert(`El teléfono del tutor ${i} debe tener 10 dígitos.`);
        return;
      }

      if (!validarCurp(curp)) {
        alert(`La CURP del tutor ${i} no es válida.`);
        return;
      }

      datos[`tutor_${i}_curp`] = curp;
    }
  }

  const lista = obtenerLista(STORAGE.ninos);
  lista.push(datos);
  guardarLista(STORAGE.ninos, lista);

  alert("Niño registrado correctamente.");
  resetForm("formNinos");
}
