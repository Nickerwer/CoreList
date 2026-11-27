window.App = window.App || {};
App.components = App.components || {};

App.components.ItemForm = {
  props: ['item', 'categories', 'saving', 'error'],
  emits: ['save', 'cancel'],
  data: function () {
    var it = this.item || {};
    return {
      form: {
        id: it.id || null,
        type: it.type || 'link',
        title: it.title || '',
        url: it.url || '',
        note: it.note || '',
        target_date: it.target_date || '',
        category: it.category || '',
        favorite: !!it.favorite
      }
    };
  },
  template:
    '<div class="modal-bg" @mousedown.self="$emit(\'cancel\')">' +
    '  <form class="modal" @submit.prevent="$emit(\'save\', form)">' +
    '    <h2>{{ form.id ? "Editar" : "Nuevo elemento" }}</h2>' +
    '    <label>Tipo' +
    '      <select v-model="form.type">' +
    '        <option value="link">Enlace</option>' +
    '        <option value="countdown">Cuenta atrás</option>' +
    '        <option value="note">Anotación</option>' +
    '      </select>' +
    '    </label>' +
    '    <label>Título <input v-model="form.title" required maxlength="200" autofocus></label>' +
    '    <label v-if="form.type === \'link\'">URL <input type="url" v-model="form.url" placeholder="https://" required></label>' +
    '    <label v-if="form.type === \'countdown\'">Fecha <input type="date" v-model="form.target_date" required></label>' +
    '    <label v-if="form.type === \'note\'">Texto <textarea v-model="form.note" rows="4"></textarea></label>' +
    '    <label>Categoría <input v-model="form.category" list="cats" placeholder="General" maxlength="80"></label>' +
    '    <datalist id="cats"><option v-for="c in categories" :key="c" :value="c"></option></datalist>' +
    '    <label class="check"><input type="checkbox" v-model="form.favorite"> Favorito</label>' +
    '    <p class="msg error" v-if="error">{{ error }}</p>' +
    '    <div class="row">' +
    '      <button type="button" class="btn ghost" @click="$emit(\'cancel\')">Cancelar</button>' +
    '      <button type="submit" class="btn" :disabled="saving">{{ saving ? "Guardando..." : "Guardar" }}</button>' +
    '    </div>' +
    '  </form>' +
    '</div>'
};
