/* Filtros: texto, categoría (id) y solo favoritos. Agrupa por categoría en el orden de la tabla. */
window.App = window.App || {};

App.useFilters = function (items, categories, showEmpty) {
  var ref = Vue.ref, computed = Vue.computed;
  var search = ref('');
  var category = ref('');
  var onlyFavs = ref(false);

  var filtered = computed(function () {
    var q = App.utils.normalize(search.value.trim());
    var cat = category.value === '' ? null : String(category.value);
    return items.value.filter(function (i) {
      if (onlyFavs.value && !i.favorite) return false;
      if (cat !== null && String(i.category_id) !== cat) return false;
      if (!q) return true;
      var hay = App.utils.normalize([i.title, i.url, i.note].join(' '));
      return hay.indexOf(q) !== -1;
    });
  });

  var filtering = computed(function () {
    return !!(search.value.trim() || category.value !== '' || onlyFavs.value);
  });

  // [{id, name, items:[...]}] siguiendo el orden (position) de la tabla; favoritos primero
  var groups = computed(function () {
    var map = {};
    filtered.value.forEach(function (i) { (map[i.category_id] = map[i.category_id] || []).push(i); });
    var out = [];
    categories.value.forEach(function (c) {
      var list = (map[c.id] || []).slice().sort(function (a, b) { return (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0); });
      if (!list.length && (filtering.value || !showEmpty.value)) return;
      if (filtering.value && category.value !== '' && String(c.id) !== String(category.value)) return;
      out.push({ id: c.id, name: c.name, color: c.color, icon: c.icon, items: list });
    });
    return out;
  });

  function reset() { search.value = ''; category.value = ''; onlyFavs.value = false; }

  return { search: search, category: category, onlyFavs: onlyFavs, filtered: filtered, groups: groups, reset: reset, filtering: filtering };
};