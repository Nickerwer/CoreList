/* Vista del listado: 'cards' (tarjetas) o 'list' (listado simple). Se recuerda en el navegador. */
window.App = window.App || {};

App.useView = function () {
  var ref = Vue.ref;
  var KEY = 'notas-view';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var view = ref(saved === 'cards' ? 'cards' : 'list');

  function set(v) {
    view.value = v === 'cards' ? 'cards' : 'list';
    try { localStorage.setItem(KEY, view.value); } catch (e) {}
  }

  return { view: view, set: set };
};
