/* Botón de subir arriba: visibilidad según el scroll. */
window.App = window.App || {};

App.useScrollTop = function () {
  var ref = Vue.ref;
  var visible = ref(false);

  function onScroll() { visible.value = window.pageYOffset > 300; }
  function toTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  return { visible: visible, toTop: toTop };
};
