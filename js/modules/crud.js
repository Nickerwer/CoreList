/* Sistema CRUD. Mantiene la lista en memoria y delega el guardado en App.api.items. */
window.App = window.App || {};

App.useItems = function () {
  var ref = Vue.ref;
  var items = ref([]);
  var loading = ref(false);
  var error = ref('');

  var FIELDS = ['type', 'title', 'url', 'note', 'target_date', 'category', 'favorite'];

  function clean(data) {
    var out = {};
    FIELDS.forEach(function (f) {
      var v = data[f];
      if (typeof v === 'string') { v = v.trim(); if (v === '') v = null; }
      out[f] = v === undefined ? null : v;
    });
    out.favorite = !!data.favorite;
    out.category = out.category || App.config.defaultCategory;
    // Campos que no aplican al tipo se vacían
    if (out.type !== 'link') out.url = null;
    if (out.type !== 'note') out.note = null;
    if (out.type !== 'countdown') out.target_date = null;
    return out;
  }

  function fail(e) { error.value = e.message || String(e); throw e; }

  function load() {
    loading.value = true;
    error.value = '';
    return App.api.items.list().then(function (rows) {
      items.value = rows || [];
    }).catch(function (e) {
      error.value = e.message;
    }).then(function () { loading.value = false; });
  }

  function clear() { items.value = []; }

  function save(data) {
    error.value = '';
    var payload = clean(data);
    if (data.id) {
      return App.api.items.update(data.id, payload).then(function (row) {
        items.value = items.value.map(function (i) { return i.id === row.id ? row : i; });
        return row;
      }).catch(fail);
    }
    return App.api.items.create(payload).then(function (row) {
      items.value = items.value.concat([row]);
      return row;
    }).catch(fail);
  }

  function remove(id) {
    error.value = '';
    return App.api.items.remove(id).then(function () {
      items.value = items.value.filter(function (i) { return i.id !== id; });
    }).catch(fail);
  }

  function toggleFavorite(item) {
    var prev = item.favorite;
    item.favorite = !prev; // optimista
    return App.api.items.update(item.id, { favorite: !prev }).catch(function (e) {
      item.favorite = prev;
      error.value = e.message;
    });
  }

  return { items: items, loading: loading, error: error, load: load, clear: clear, save: save, remove: remove, toggleFavorite: toggleFavorite };
};
