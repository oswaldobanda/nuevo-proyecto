let usuarioActual = null;
let rolActual = null;
let permisosActuales = [];
let moduloAsistenciaActual = "Adultos";
let modoSancionesActual = "sanciones";

const STORAGE = {
  adultos: "biblioteca_adultos",
  ninos: "biblioteca_ninos",
  rci: "biblioteca_rci",
  asistencias: "biblioteca_asistencias",
  sanciones: "biblioteca_sanciones"
};

function obtenerLista(clave) {
  return JSON.parse(localStorage.getItem(clave) || "[]");
}

function guardarLista(clave, lista) {
  localStorage.setItem(clave, JSON.stringify(lista));
}

function mostrarPantalla(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function tienePermiso(permiso) {
  return permisosActuales.includes(permiso);
}

function formToObject(formId) {
  const form = document.getElementById(formId);
  const data = {};
  [...form.elements].forEach(el => {
    if (!el.name) return;
    if (el.type === "file") {
      data[el.name] = el.files[0] ? el.files[0].name : "";
    } else {
      data[el.name] = el.value.trim();
    }
  });
  return data;
}

function resetForm(formId) {
  document.getElementById(formId).reset();
}

function ahoraFecha() {
  return new Date().toISOString().slice(0, 10);
}

function ahoraHora() {
  return new Date().toTimeString().slice(0, 5);
}

function fechaHoraSistema() {
  const d = new Date();
  return d.toLocaleString("es-MX");
}

function validarCurp(curp) {
  const patron = /^[A-Z][AEIOUX][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[HM](AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[A-Z\d]\d$/;
  return patron.test((curp || "").toUpperCase());
}

function validarTelefono(tel) {
  return (tel || "").replace(/\D/g, "").length === 10;
}

function obtenerNombresPorModulo(modulo) {
  if (modulo === "Adultos") {
    return obtenerLista(STORAGE.adultos).map(x => x.nombre_completo).filter(Boolean);
  }
  if (modulo === "Niños") {
    return obtenerLista(STORAGE.ninos).map(x => x.nombre_nino).filter(Boolean);
  }
  if (modulo === "RCI") {
    return obtenerLista(STORAGE.rci).map(x => x.nombre).filter(Boolean);
  }
  return [];
}

function llenarSelect(selectId, valores) {
  const select = document.getElementById(selectId);
  select.innerHTML = "";
  if (!valores.length) {
    select.innerHTML = `<option>Sin registros disponibles</option>`;
    return;
  }
  [...new Set(valores)].sort().forEach(v => {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  });
}

function crearCard(titulo, descripcion, accion) {
  return `
    <div class="card">
      <h3>${titulo}</h3>
      <p>${descripcion}</p>
      <button onclick="${accion}">Entrar</button>
    </div>
  `;
}
