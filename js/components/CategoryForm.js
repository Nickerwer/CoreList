/* Edición de una categoría: nombre, color e icono. */
window.App = window.App || {};
App.components = App.components || {};

App.components.CategoryForm = {
  props: ['category', 'saving', 'error'],
  emits: ['save', 'cancel'],
  data: function () {
    var c = this.category || {};
    return {
      ICONS: ['⭐', '📌', '🔗', '📚', '🎮', '🎬', '🎵', '🛒', '🍳', '💼', '🏠', '✈️', '💡', '🧪', '🐛', '💻'],
      form: { name: c.name || '', color: c.color || '', icon: c.icon || '' }
    };
  },
  methods: {
    submit: function () { this.$emit('save', Object.assign({}, this.form)); }
  },
  template: `
    <div class="modal-bg" @mousedown.self="$emit('cancel')">
      <form class="modal" @submit.prevent="submit">
        <h2>Editar categoría</h2>

        <label>Nombre <input v-model="form.name" required maxlength="80" autofocus></label>

        <div class="field">
          <span>Color</span>
          <span class="color-row">
            <input type="color" :value="form.color || '#888888'" @input="form.color = $event.target.value">
            <button type="button" class="link" v-if="form.color" @click="form.color = ''">quitar color</button>
            <span v-else>Sin color (usa el del diseño)</span>
          </span>
        </div>

        <div class="field">
          <span>Icono</span>
          <span class="icons">
            <button type="button" class="ico-pick" :class="{ active: !form.icon }" @click="form.icon = ''" title="Sin icono">—</button>
            <button v-for="i in ICONS" :key="i" type="button" class="ico-pick" :class="{ active: form.icon === i }" @click="form.icon = i">{{ i }}</button>
          </span>
        </div>

        <p class="msg error" v-if="error">{{ error }}</p>
        <div class="row">
          <button type="button" class="btn ghost" @click="$emit('cancel')">Cancelar</button>
          <button type="submit" class="btn" :disabled="saving">{{ saving ? 'Guardando...' : 'Guardar' }}</button>
        </div>
      </form>
    </div>
  `
};