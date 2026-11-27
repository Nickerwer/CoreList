/* Selecciona el proveedor según App.config.provider. El resto de la app solo usa App.api. */
window.App = window.App || {};

App.api = App.providers[App.config.provider];
if (!App.api) {
  throw new Error('Proveedor desconocido: ' + App.config.provider);
}
