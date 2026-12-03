/* Categorías colapsadas, recordadas en este navegador. */
window.App = window.App || {};

App.useCollapsed = function () {
  var ref = Vue.ref;
  var KEY = 'notas-collapsed';
  var map = ref({});
  try {
    var s = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (s && typeof s === 'object') map.value = s;
  } catch (e) {}

  function toggle(id) {
    var m = Object.assign({}, map.value);
    if (m[id]) delete m[id]; else m[id] = true;
    map.value = m;
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {}
  }

  return { map: map, toggle: toggle };
};