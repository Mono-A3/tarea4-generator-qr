const containerQR = document.getElementById('containerQR');
const form = document.getElementById('form');
const btnDownload = document.getElementById('btnDownload');
const inputLink = document.getElementById('link');
const selectTipo = document.getElementById('tipo');
const selectTamano = document.getElementById('tamano');
const inputColor = document.getElementById('color');
const errorBox = document.getElementById('error');

let ultimoQR = null;

function mostrarError(mensaje) {
  errorBox.textContent = mensaje;
  inputLink.focus();
  btnDownload.style.display = 'none';
}

function generarQR(valor, tamano, color) {
  containerQR.innerHTML = '';

  new QRCode(containerQR, {
    text: valor,
    width: tamano,
    height: tamano,
    colorDark: color,
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H
  });

  ultimoQR = { valor, tamano, color };
  btnDownload.style.display = 'block';
}

selectTipo.addEventListener('change', () => {
  inputLink.placeholder =
    selectTipo.value === 'texto' ? 'Escribe el texto' : 'Escribe tu enlace';
  inputLink.value = '';
  errorBox.textContent = '';
});

selectTamano.addEventListener('change', () => {
  if (ultimoQR) {
    generarQR(ultimoQR.valor, Number(selectTamano.value), inputColor.value);
  }
});

inputColor.addEventListener('change', () => {
  if (ultimoQR) {
    generarQR(ultimoQR.valor, Number(selectTamano.value), inputColor.value);
  }
});

// Verificar si la librería QRCode está cargada
if (typeof QRCode === 'undefined') {
  mostrarError('No se pudo cargar la librería de QR. Revisa tu conexión.');
} else {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const resultado = ValidacionQR.validar(inputLink.value, selectTipo.value);

    if (!resultado.ok) {
      mostrarError(resultado.mensaje);
      return;
    }

    errorBox.textContent = '';
    generarQR(resultado.valor, Number(selectTamano.value), inputColor.value);
  });

  btnDownload.addEventListener('click', () => {
    const canvas = containerQR.querySelector('canvas');
    if (canvas) {
      try {
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = image;
        link.download = 'qr-code.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error('Error al descargar la imagen:', error);
        mostrarError('Ocurrió un error al descargar la imagen. Intenta nuevamente.');
      }
    } else {
      mostrarError('No se ha generado ningún código QR aún.');
    }
  });
}