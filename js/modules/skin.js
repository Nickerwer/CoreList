/* Skins (diseños). Los colores reales están en css/style.css; aquí solo la lista y la persistencia. */
window.App = window.App || {};

App.SKINS = [
  { id: 'carmesi', name: 'Carmesí', color: '#e5383b' },
  { id: 'burdeos', name: 'Burdeos', color: '#a4133c' },
  { id: 'brasa',   name: 'Brasa',   color: '#ff6a2b' },
  { id: 'tinta',   name: 'Tinta',   color: '#161616' },
  { id: 'retro',   name: 'Retro',   color: '#a6ff00' }
];

App.useSkin = function () {
  var ref = Vue.ref;
  var KEY = 'notas-skin';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var valid = App.SKINS.some(function (s) { return s.id === saved; });
  var skin = ref(valid ? saved : 'carmesi');

  function apply() {
    document.documentElement.setAttribute('data-skin', skin.value);
    try { localStorage.setItem(KEY, skin.value); } catch (e) {}
  }
  function set(id) { skin.value = id; apply(); }
  apply();

  return { skin: skin, skins: App.SKINS, set: set };
};
