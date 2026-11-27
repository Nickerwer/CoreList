/* Filtros: texto, categoría y solo favoritos. Agrupa el resultado por categoría. */
window.App = window.App || {};

App.useFilters = function (items, compare) {
  var ref = Vue.ref, computed = Vue.computed;
  var search = ref('');
  var category = ref('');
  var onlyFavs = ref(false);

  var categories = computed(function () {
    var set = {};
    items.value.forEach(function (i) { set[i.category] = true; });
    return Object.keys(set).sort(function (a, b) { return a.localeCompare(b, 'es'); });
  });

  var filtered = computed(function () {
    var q = App.utils.normalize(search.value.trim());
    return items.value.filter(function (i) {
      if (onlyFavs.value && !i.favorite) return false;
      if (category.value && i.category !== category.value) return false;
      if (!q) return true;
      var hay = App.utils.normalize([i.title, i.url, i.note, i.category].join(' '));
      return hay.indexOf(q) !== -1;
    });
  });

  // [{name, items:[...]}] con favoritos primero dentro de cada categoría
  var groups = computed(function () {
    var map = {};
    filtered.value.forEach(function (i) {
      (map[i.category] = map[i.category] || []).push(i);
    });
    return Object.keys(map).sort(compare || function (a, b) { return a.localeCompare(b, 'es'); }).map(function (name) {
      var list = map[name].slice().sort(function (a, b) { return (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0); });
      return { name: name, items: list };
    });
  });

  function reset() { search.value = ''; category.value = ''; onlyFavs.value = false; }

  return { search: search, category: category, onlyFavs: onlyFavs, categories: categories, filtered: filtered, groups: groups, reset: reset };
};
