(function () {
  'use strict';

  const resultados = [];

  function afirmar(condicion, mensaje) {
    if (!condicion) {
      throw new Error(mensaje);
    }
  }

  function prueba(nombre, fn) {
    try {
      fn();
      resultados.push({ nombre: nombre, ok: true, detalle: '' });
    } catch (error) {
      resultados.push({ nombre: nombre, ok: false, detalle: error.message });
    }
  }

  // Pruebas de ValidacionQR.esURL
  prueba('esURL acepta https://ibero.edu.co', function () {
    afirmar(ValidacionQR.esURL('https://ibero.edu.co') === true, 'Debe aceptar HTTPS');
  });

  prueba('esURL acepta http://localhost:3000', function () {
    afirmar(ValidacionQR.esURL('http://localhost:3000') === true, 'Debe aceptar HTTP');
  });

  prueba('esURL rechaza ftp://servidor', function () {
    afirmar(ValidacionQR.esURL('ftp://servidor') === false, 'No debe aceptar FTP');
  });

  prueba('esURL rechaza texto sin protocolo', function () {
    afirmar(ValidacionQR.esURL('ibero.edu.co') === false, 'No debe aceptar texto suelto');
  });

  // Pruebas de ValidacionQR.validar
  prueba('validar rechaza campo vacío', function () {
    const resultado = ValidacionQR.validar('', 'url');
    afirmar(resultado.ok === false, 'El campo vacío debe fallar');
  });

  prueba('validar rechaza URL inválida', function () {
    const resultado = ValidacionQR.validar('hola mundo', 'url');
    afirmar(resultado.ok === false, 'Una URL inválida debe fallar');
  });

  prueba('validar acepta URL válida', function () {
    const resultado = ValidacionQR.validar('https://github.com/Mono-A3', 'url');
    afirmar(resultado.ok === true, 'La URL válida debe pasar');
    afirmar(resultado.tipo === 'url', 'El tipo debe ser url');
  });

  prueba('validar acepta texto libre', function () {
    const resultado = ValidacionQR.validar('Hola, este es un texto libre', 'texto');
    afirmar(resultado.ok === true, 'El texto libre debe pasar');
    afirmar(resultado.tipo === 'texto', 'El tipo debe ser texto');
  });

  prueba('validar rechaza texto mayor a 500 caracteres', function () {
    const resultado = ValidacionQR.validar('a'.repeat(501), 'texto');
    afirmar(resultado.ok === false, 'El texto largo debe fallar');
  });

  // Pruebas del historial
  prueba('el historial comienza vacío', function () {
    HistorialQR.limpiar();
    afirmar(HistorialQR.obtener().length === 0, 'El historial debe iniciar vacío');
  });

  prueba('el historial guarda un elemento', function () {
    HistorialQR.limpiar();
    HistorialQR.agregar('https://una.example', 'url');
    afirmar(HistorialQR.obtener().length === 1, 'Debe guardar un elemento');
  });

  prueba('el historial conserva máximo cinco elementos', function () {
    HistorialQR.limpiar();
    for (let i = 0; i < 6; i += 1) {
      HistorialQR.agregar('https://ejemplo.test/' + i, 'url');
    }
    afirmar(HistorialQR.obtener().length === 5, 'Debe conservar solo cinco');
  });

  prueba('el historial elimina un elemento', function () {
    HistorialQR.limpiar();
    HistorialQR.agregar('https://borrar.example', 'url');
    HistorialQR.eliminar('https://borrar.example', 'url');
    afirmar(HistorialQR.obtener().length === 0, 'Debe quedar vacío');
  });

  // Render de resultados
  const resumen = document.getElementById('resumen');
  const lista = document.getElementById('resultados');
  const pasaron = resultados.filter((item) => item.ok).length;
  const total = resultados.length;

  resumen.textContent = pasaron + ' de ' + total + ' pruebas pasaron';
  resumen.className = 'test-summary ' + (pasaron === total ? 'pass' : 'fail');

  resultados.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'test-item';

    const mark = document.createElement('span');
    mark.className = 'test-mark ' + (item.ok ? 'pass' : 'fail');
    mark.textContent = item.ok ? '✓' : '✗';

    const body = document.createElement('span');
    body.textContent = item.nombre;

    if (item.detalle) {
      const detail = document.createElement('small');
      detail.className = 'test-detail';
      detail.textContent = item.detalle;
      body.appendChild(detail);
    }

    li.appendChild(mark);
    li.appendChild(body);
    lista.appendChild(li);
  });
})();