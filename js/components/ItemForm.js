/* Formulario de alta/edición. La categoría se elige en un desplegable (con opción de crear una nueva). */
window.App = window.App || {};
App.components = App.components || {};

App.components.ItemForm = {
  props: ['item', 'categories', 'saving', 'error'],
  emits: ['save', 'cancel'],
  data: function () {
    var it = this.item || {};
    var cats = this.categories || [];
    var def = cats.filter(function (c) { return c.name.toLowerCase() === App.config.defaultCategory.toLowerCase(); })[0] || cats[0];
    return {
      NEW: '__nueva__',
      catChoice: it.category_id || (def ? def.id : '__nueva__'),
      newCat: '',
      form: {
        id: it.id || null,
        type: it.type || 'link',
        title: it.title || '',
        url: it.url || '',
        note: it.note || '',
        target_date: it.target_date || '',
        favorite: !!it.favorite
      }
    };
  },
  methods: {
    submit: function () {
      var isNew = this.catChoice === this.NEW;
      var data = Object.assign({}, this.form, {
        category_id: isNew ? null : this.catChoice,
        newCategory: isNew ? this.newCat.trim() : null
      });
      this.$emit('save', data);
    }
  },
  template: `
    <div class="modal-bg" @mousedown.self="$emit('cancel')">
      <form class="modal" @submit.prevent="submit">
        <h2>{{ form.id ? 'Editar elemento' : 'Nuevo elemento' }}</h2>

        <label>Tipo
          <select v-model="form.type">
            <option value="link">Enlace</option>
            <option value="countdown">Cuenta atrás</option>
            <option value="note">Anotación</option>
          </select>
        </label>

        <label>Título <input v-model="form.title" required maxlength="200" autofocus></label>
        <label v-if="form.type === 'link'">URL <input type="url" v-model="form.url" placeholder="https://" required></label>
        <label v-if="form.type === 'countdown'">Fecha <input type="date" v-model="form.target_date" required></label>
        <label v-if="form.type === 'note'">Texto <textarea v-model="form.note" rows="4"></textarea></label>

        <label>Categoría
          <select v-model="catChoice">
            <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
            <option :value="NEW">+ Nueva categoría…</option>
          </select>
        </label>
        <label v-if="catChoice === NEW">Nombre de la nueva categoría
          <input v-model="newCat" required maxlength="80" placeholder="Ej: Recetas">
        </label>

        <label class="check"><input type="checkbox" v-model="form.favorite"> ★ Favorito</label>

        <p class="msg error" v-if="error">{{ error }}</p>
        <div class="row">
          <button type="button" class="btn ghost" @click="$emit('cancel')">Cancelar</button>
          <button type="submit" class="btn" :disabled="saving">{{ saving ? 'Guardando...' : 'Guardar' }}</button>
        </div>
      </form>
    </div>
  `
};
