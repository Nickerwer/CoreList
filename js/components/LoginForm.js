window.App = window.App || {};
App.components = App.components || {};

App.components.LoginForm = {
  props: ['busy', 'error'],
  emits: ['login'],
  data: function () { return { email: '', password: '' }; },
  template:
    '<form class="login" @submit.prevent="$emit(\'login\', email, password)">' +
    '  <h2>Acceso</h2>' +
    '  <input type="email" v-model="email" placeholder="email" autocomplete="username" required>' +
    '  <input type="password" v-model="password" placeholder="contraseña" autocomplete="current-password" required>' +
    '  <button class="btn" type="submit" :disabled="busy">{{ busy ? "Entrando..." : "Entrar" }}</button>' +
    '  <p class="msg error" v-if="error">{{ error }}</p>' +
    '</form>'
};
