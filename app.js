const containerQR = document.getElementById('containerQR');
const form = document.getElementById('form');
const btnDownload = document.getElementById('btnDownload');
const inputLink = document.getElementById('link');
const selectTipo = document.getElementById('tipo');
const errorBox = document.getElementById('error');

function mostrarError(mensaje) {
  errorBox.textContent = mensaje;
  inputLink.focus();
  btnDownload.style.display = 'none';
}

selectTipo.addEventListener('change', () => {
  inputLink.placeholder =
    selectTipo.value === 'texto' ? 'Escribe el texto' : 'Escribe tu enlace';
  inputLink.value = '';
  errorBox.textContent = '';
});

// Verificar si la librería QRCode está cargada
if (typeof QRCode === 'undefined') {
  mostrarError('No se pudo cargar la librería de QR. Revisa tu conexión.');
} else {
  const QR = new QRCode(containerQR);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const resultado = ValidacionQR.validar(inputLink.value, selectTipo.value);

    if (!resultado.ok) {
      mostrarError(resultado.mensaje);
      return;
    }

    errorBox.textContent = '';
    QR.makeCode(resultado.valor);
    btnDownload.style.display = 'block';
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