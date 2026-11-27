/* Menú desplegable: cuenta (login / añadir / salir) y apariencia (modo oscuro + skins). */
window.App = window.App || {};
App.components = App.components || {};

App.components.MainMenu = {
  props: ['user', 'ready', 'busy', 'error', 'dark', 'skin', 'skins'],
  emits: ['login', 'logout', 'add', 'toggle-theme', 'set-skin'],
  data: function () { return { open: false }; },
  mounted: function () {
    var self = this;
    this._onDoc = function (e) { if (self.open && !self.$el.contains(e.target)) self.open = false; };
    this._onKey = function (e) { if (e.key === 'Escape') self.open = false; };
    document.addEventListener('mousedown', this._onDoc);
    document.addEventListener('keydown', this._onKey);
  },
  beforeUnmount: function () {
    document.removeEventListener('mousedown', this._onDoc);
    document.removeEventListener('keydown', this._onKey);
  },
  methods: {
    onLogin: function (email, password) { this.$emit('login', email, password); },
    add: function () { this.open = false; this.$emit('add'); }
  },
  template: `
    <div class="menu">
      <button class="menu-btn" :class="{ open: open }" @click="open = !open" aria-haspopup="true" :aria-expanded="open">
        <span class="burger"></span>
        <span>Menú</span>
        <span class="dot" v-if="user" title="Sesión iniciada"></span>
      </button>

      <div class="menu-panel" v-if="open">
        <div class="m-sec">
          <h3>Cuenta</h3>
          <p class="muted" v-if="!ready">Comprobando sesión...</p>
          <login-form v-else-if="!user" :busy="busy" :error="error" @login="onLogin"></login-form>
          <template v-else>
            <p class="who">{{ user.email }}</p>
            <button class="btn block" @click="add">+ Añadir elemento</button>
            <button class="btn ghost block" @click="$emit('logout')">Cerrar sesión</button>
          </template>
        </div>

        <div class="m-sec">
          <h3>Apariencia</h3>
          <button class="switch-row" role="switch" :aria-checked="dark" @click="$emit('toggle-theme')">
            <span>Modo oscuro</span>
            <span class="switch" :class="{ on: dark }"><i></i></span>
          </button>
          <div class="skins">
            <button v-for="s in skins" :key="s.id" class="skin" :class="{ active: s.id === skin }" @click="$emit('set-skin', s.id)">
              <span class="sw" :style="{ background: s.color }"></span>{{ s.name }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `
};
