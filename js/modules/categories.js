/* Categorías (tabla CoreList_categories): lista ordenada, alta, borrado y reordenación. */
window.App = window.App || {};

App.useCategories = function () {
  var ref = Vue.ref;
  var list = ref([]);        // [{id, name, position}] ordenadas por position
  var loading = ref(false);
  var error = ref('');

  function sorted(rows) {
    return (rows || []).slice().sort(function (a, b) { return a.position - b.position; });
  }

  function load() {
    loading.value = true;
    return App.api.categories.list().then(function (rows) {
      list.value = sorted(rows);
    }).catch(function (e) { error.value = e.message; })
      .then(function () { loading.value = false; });
  }

  // Si ya existe (sin distinguir mayúsculas) devuelve la existente; si no, va la última
  function create(name) {
    var n = (name || '').trim();
    var low = n.toLowerCase();
    var found = list.value.filter(function (c) { return c.name.toLowerCase() === low; })[0];
    if (found) return Promise.resolve(found);
    var pos = list.value.reduce(function (m, c) { return Math.max(m, c.position); }, -1) + 1;
    return App.api.categories.create({ name: n, position: pos }).then(function (row) {
      list.value = list.value.concat([row]);
      return row;
    });
  }

  function remove(id) {
    error.value = '';
    return App.api.categories.remove(id).then(function () {
      list.value = list.value.filter(function (c) { return c.id !== id; });
    }).catch(function (e) { error.value = e.message; });
  }

  // Mueve una categoría una posición entre las visibles (dir: -1 sube, +1 baja)
  function move(id, dir, visibleIds) {
    var i = visibleIds.indexOf(id), j = i + dir;
    if (i < 0 || j < 0 || j >= visibleIds.length) return Promise.resolve();
    var full = list.value.slice();
    var a = full.findIndex(function (c) { return c.id === visibleIds[i]; });
    var b = full.findIndex(function (c) { return c.id === visibleIds[j]; });
    var tmp = full[a]; full[a] = full[b]; full[b] = tmp;
    full = full.map(function (c, k) { return Object.assign({}, c, { position: k }); });
   
    var prev = list.value;
    error.value = '';
    list.value = full;
    var rows = full.map(function (c) { return { id: c.id, name: c.name, position: c.position }; });
    return App.api.categories.saveOrder(rows).catch(function (e) {
      list.value = prev;
      error.value = e.message || String(e);
    });
  }

  function update(id, data) {
    var n = (data.name || '').trim();
    var low = n.toLowerCase();
    var dup = list.value.filter(function (c) { return c.id !== id && c.name.toLowerCase() === low; })[0];
    if (dup) return Promise.reject(new Error('Ya existe una categoría con ese nombre.'));
    var payload = {
      name: n,
      color: /^#[0-9a-f]{6}$/i.test(data.color || '') ? data.color : null,
      icon: (data.icon || '').trim() || null
    };
    return App.api.categories.update(id, payload).then(function (row) {
      list.value = list.value.map(function (c) { return c.id === row.id ? row : c; });
      return row;
    });
  }

  function defaultId() {
    var def = App.config.defaultCategory.toLowerCase();
    var c = list.value.filter(function (x) { return x.name.toLowerCase() === def; })[0] || list.value[0];
    return c ? c.id : null;
  }

  return { list: list, loading: loading, error: error, load: load, create: create, remove: remove, move: move, defaultId: defaultId, update: update };
};