/* Sistema de login. Devuelve estado reactivo; no sabe nada de Supabase ni de PHP. */
window.App = window.App || {};

App.useAuth = function () {
  var ref = Vue.ref;
  var user = ref(null);
  var ready = ref(false);
  var busy = ref(false);
  var error = ref('');

  function init() {
    return App.api.auth.getUser().then(function (u) {
      user.value = u;
      App.api.auth.onChange(function (nu) { user.value = nu; });
    }).catch(function (e) {
      error.value = e.message;
    }).then(function () {
      ready.value = true;
    });
  }

  function login(email, password) {
    busy.value = true;
    error.value = '';
    return App.api.auth.signIn(email, password).then(function (u) {
      user.value = u;
    }).catch(function (e) {
      error.value = e.message || 'No se pudo iniciar sesión';
    }).then(function () {
      busy.value = false;
    });
  }

  function logout() {
    return App.api.auth.signOut().then(function () { user.value = null; });
  }

  return { user: user, ready: ready, busy: busy, error: error, init: init, login: login, logout: logout };
};
