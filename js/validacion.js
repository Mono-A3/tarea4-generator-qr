(function (global) {
  'use strict';

  function esURL(valor) {
    if (typeof valor !== 'string' || valor.trim() === '') {
      return false;
    }

    try {
      const url = new URL(valor.trim());
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (error) {
      return false;
    }
  }

  function validar(valor, tipo) {
    const limpio = typeof valor === 'string' ? valor.trim() : '';

    if (limpio === '') {
      return {
        ok: false,
        mensaje: 'Escribe un enlace o un texto para generar el QR.'
      };
    }

    if (tipo === 'url' && !esURL(limpio)) {
      return {
        ok: false,
        mensaje: 'Ingresa un enlace válido que empiece por http:// o https://.'
      };
    }

    if (tipo === 'texto' && limpio.length > 500) {
      return {
        ok: false,
        mensaje: 'El texto no puede superar los 500 caracteres.'
      };
    }

    return {
      ok: true,
      valor: limpio,
      tipo: tipo === 'texto' ? 'texto' : 'url'
    };
  }

  global.ValidacionQR = {
    esURL: esURL,
    validar: validar
  };
})(window);