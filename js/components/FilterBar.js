window.App = window.App || {};
App.components = App.components || {};

App.components.FilterBar = {
  props: ['search', 'category', 'onlyFavs', 'categories'],
  emits: ['update:search', 'update:category', 'update:onlyFavs'],
  template:
    '<div class="filters">' +
    '  <input type="search" class="grow" placeholder="Buscar (texto o URL)" :value="search" @input="$emit(\'update:search\', $event.target.value)">' +
    '  <label>Categoría:' +
    '    <select :value="category" @change="$emit(\'update:category\', $event.target.value)">' +
    '      <option value="">Todas las categorías</option>' +
    '      <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>' +
    '    </select>' +
    '  </label>' +
    '  <label class="check"><input type="checkbox" :checked="onlyFavs" @change="$emit(\'update:onlyFavs\', $event.target.checked)"> Sólo favoritos</label>' +
    '</div>'
};
