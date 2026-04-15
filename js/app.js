// ===== REFERENCIAS DOM =====
const inputNombre      = document.getElementById('inputNombre');
const inputCurso       = document.getElementById('inputCurso');
const inputFecha       = document.getElementById('inputFecha');
const inputInstitucion = document.getElementById('inputInstitucion');

const certNombre      = document.getElementById('certNombre');
const certCurso       = document.getElementById('certCurso');
const certFecha       = document.getElementById('certFecha');
const certInstitucion = document.getElementById('certInstitucion');
const certNumero      = document.getElementById('certNumero');

// ===== INICIALIZAR =====
document.addEventListener('DOMContentLoaded', () => {
  // Fecha por defecto: hoy
  const hoy = new Date().toISOString().split('T')[0];
  inputFecha.value = hoy;
  actualizarFecha(hoy);

  // Generar número de certificado
  certNumero.textContent = 'Nº ' + generarNumero();

  // Adjuntar listeners
  inputNombre.addEventListener('input', () => {
    actualizarTexto(certNombre, inputNombre.value, 'Nombre del Participante');
  });

  inputCurso.addEventListener('input', () => {
    actualizarTexto(certCurso, inputCurso.value, 'Nombre del Curso');
  });

  inputFecha.addEventListener('input', () => {
    actualizarFecha(inputFecha.value);
  });

  inputInstitucion.addEventListener('input', () => {
    certInstitucion.textContent = inputInstitucion.value || 'Universidad Nacional';
  });
});

// ===== ACTUALIZAR TEXTO CON PLACEHOLDER =====
function actualizarTexto(elemento, valor, placeholder) {
  if (valor.trim()) {
    elemento.innerHTML = valor;
  } else {
    elemento.innerHTML = `<span class="placeholder-text">${placeholder}</span>`;
  }
}

// ===== ACTUALIZAR FECHA =====
function actualizarFecha(valor) {
  if (!valor) {
    certFecha.textContent = '—';
    return;
  }
  const [y, m, d] = valor.split('-');
  const meses = [
    'enero','febrero','marzo','abril','mayo','junio',
    'julio','agosto','septiembre','octubre','noviembre','diciembre'
  ];
  certFecha.textContent = `${parseInt(d)} de ${meses[parseInt(m)-1]} de ${y}`;
}

// ===== NÚMERO DE CERTIFICADO =====
function generarNumero() {
  const guardado = localStorage.getItem('certCounter');
  const n = guardado ? parseInt(guardado) + 1 : 1;
  localStorage.setItem('certCounter', n);
  const año = new Date().getFullYear();
  return `${año}-${String(n).padStart(4, '0')}`;
}

// ===== VALIDAR E IMPRIMIR =====
function imprimirCertificado() {
  const errores = [];

  if (!inputNombre.value.trim())  errores.push('Nombre del participante');
  if (!inputCurso.value.trim())   errores.push('Nombre del curso');
  if (!inputFecha.value)          errores.push('Fecha de emisión');

  if (errores.length > 0) {
    alert('Por favor complete los siguientes campos:\n• ' + errores.join('\n• '));
    return;
  }

  window.print();
}

// ===== RESETEAR =====
function resetear() {
  inputNombre.value = '';
  inputCurso.value  = '';
  inputInstitucion.value = 'Universidad Nacional';

  const hoy = new Date().toISOString().split('T')[0];
  inputFecha.value = hoy;

  certNombre.innerHTML = '<span class="placeholder-text">Nombre del Participante</span>';
  certCurso.innerHTML  = '<span class="placeholder-text">Nombre del Curso</span>';
  certInstitucion.textContent = 'Universidad Nacional';
  actualizarFecha(hoy);
  certNumero.textContent = 'Nº ' + generarNumero();
}