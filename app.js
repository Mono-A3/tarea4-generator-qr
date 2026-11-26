const containerQR = document.getElementById('containerQR');
const form = document.getElementById('form');
const btnDownload = document.getElementById('btnDownload');
const inputLink = document.getElementById('link');
const selectTipo = document.getElementById('tipo');
const selectTamano = document.getElementById('tamano');
const inputColor = document.getElementById('color');
const errorBox = document.getElementById('error');
const historyList = document.getElementById('historial');
const historyEmpty = document.getElementById('historyEmpty');
const btnClearHistory = document.getElementById('btnClearHistory');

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

function textoCorto(valor) {
  return valor.length > 48 ? valor.slice(0, 47) + '…' : valor;
}

function fechaCorta(fecha) {
  const date = new Date(fecha);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleString('es-CO', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function renderHistorial() {
  const items = HistorialQR.obtener();
  historyList.innerHTML = '';
  historyEmpty.hidden = items.length > 0;

  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'history-item';

    const info = document.createElement('div');
    info.className = 'history-info';

    const value = document.createElement('span');
    value.className = 'history-value';
    value.textContent = textoCorto(item.valor);

    const date = document.createElement('small');
    date.className = 'history-date';
    date.textContent = fechaCorta(item.fecha);

    info.appendChild(value);
    info.appendChild(date);

    const actions = document.createElement('div');
    actions.className = 'history-actions';

    const use = document.createElement('button');
    use.type = 'button';
    use.className = 'btn-mini';
    use.textContent = 'Usar';
    use.addEventListener('click', () => {
      selectTipo.value = item.tipo;
      inputLink.value = item.valor;
      inputLink.placeholder =
        item.tipo === 'texto' ? 'Escribe el texto' : 'Escribe tu enlace';
      errorBox.textContent = '';
      generarQR(item.valor, Number(selectTamano.value), inputColor.value);
      containerQR.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'btn-mini btn-mini-danger';
    remove.textContent = 'Eliminar';
    remove.addEventListener('click', () => {
      HistorialQR.eliminar(item.valor, item.tipo);
      renderHistorial();
    });

    actions.appendChild(use);
    actions.appendChild(remove);

    li.appendChild(info);
    li.appendChild(actions);
    historyList.appendChild(li);
  });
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

btnClearHistory.addEventListener('click', () => {
  HistorialQR.limpiar();
  renderHistorial();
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
    HistorialQR.agregar(resultado.valor, resultado.tipo);
    renderHistorial();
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

  renderHistorial();
}