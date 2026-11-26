(function (global) {
  'use strict';

  const CLAVE = 'generator_qr_historial_v1';
  const LIMITE = 5;
  const memoria = [];

  function obtener() {
    try {
      const datos = JSON.parse(global.localStorage.getItem(CLAVE) || '[]');
      return Array.isArray(datos) ? datos.slice(0, LIMITE) : [];
    } catch (error) {
      return memoria.slice(0, LIMITE);
    }
  }

  function guardar(items) {
    const nuevos = items.slice(0, LIMITE);

    memoria.length = 0;
    memoria.push.apply(memoria, nuevos);

    try {
      global.localStorage.setItem(CLAVE, JSON.stringify(nuevos));
      return true;
    } catch (error) {
      return false;
    }
  }

  function agregar(valor, tipo) {
    const items = obtener().filter(
      (item) => item.valor !== valor || item.tipo !== tipo
    );

    items.unshift({
      valor: valor,
      tipo: tipo,
      fecha: new Date().toISOString()
    });

    const nuevos = items.slice(0, LIMITE);
    guardar(nuevos);
    return nuevos;
  }

  function eliminar(valor, tipo) {
    const items = obtener().filter(
      (item) => !(item.valor === valor && item.tipo === tipo)
    );
    guardar(items);
    return items;
  }

  function limpiar() {
    guardar([]);
    return [];
  }

  global.HistorialQR = {
    obtener: obtener,
    agregar: agregar,
    eliminar: eliminar,
    limpiar: limpiar,
    LIMITE: LIMITE
  };
})(window);