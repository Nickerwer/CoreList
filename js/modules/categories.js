/* Orden de las categorías. Las que no tienen posición guardada van al final, por orden alfabético. */
window.App = window.App || {};

App.useCategoryOrder = function () {
  var ref = Vue.ref, computed = Vue.computed;
  var order = ref([]);     // nombres en orden
  var error = ref('');

  var index = computed(function () {
    var m = {};
    order.value.forEach(function (n, i) { m[n] = i; });
    return m;
  });

  function compare(a, b) {
    var pa = index.value.hasOwnProperty(a) ? index.value[a] : 1e9;
    var pb = index.value.hasOwnProperty(b) ? index.value[b] : 1e9;
    if (pa !== pb) return pa - pb;
    return a.localeCompare(b, 'es');
  }

  function load() {
    if (!App.api.categories) return Promise.resolve();
    return App.api.categories.list().then(function (rows) {
      order.value = (rows || []).slice().sort(function (a, b) { return a.position - b.position; })
        .map(function (r) { return r.name; });
    }).catch(function () { /* sin tabla: se usa el orden alfabético */ });
  }

  function save(names) {
    var prev = order.value;
    error.value = '';
    order.value = names.slice();            // optimista
    return App.api.categories.saveOrder(names).catch(function (e) {
      order.value = prev;
      error.value = e.message || String(e);
    });
  }

  return { order: order, error: error, compare: compare, load: load, save: save };
};