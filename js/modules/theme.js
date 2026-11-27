/* Modo oscuro (por defecto) con persistencia. */
window.App = window.App || {};

App.useTheme = function () {
  var ref = Vue.ref;
  var KEY = 'notas-theme';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var dark = ref(saved ? saved === 'dark' : true);

  function apply() {
    document.documentElement.setAttribute('data-theme', dark.value ? 'dark' : 'light');
    try { localStorage.setItem(KEY, dark.value ? 'dark' : 'light'); } catch (e) {}
  }
  function toggle() { dark.value = !dark.value; apply(); }
  apply();

  return { dark: dark, toggle: toggle };
};
