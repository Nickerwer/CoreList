window.App = window.App || {};
App.components = App.components || {};

App.components.ItemList = {
  props: ['groups'],
  emits: ['toggle-fav', 'edit', 'remove'],
  methods: {
    countdown: function (d) { return App.utils.countdownText(d); },
    isSoon: function (d) { var n = App.utils.daysUntil(d); return n !== null && n >= 0 && n <= 7; },
    safeUrl: function (u) { return /^https?:\/\//i.test(u || '') ? u : '#'; },
    confirmRemove: function (item) {
      if (window.confirm('¿Borrar "' + item.title + '"?')) this.$emit('remove', item);
    }
  },
  template:
    '<div class="list">' +
    '  <p class="empty" v-if="!groups.length">No hay elementos.</p>' +
    '  <section v-for="g in groups" :key="g.name" class="group">' +
    '    <h2>{{ g.name }}</h2>' +
    '    <ul>' +
    '      <li v-for="i in g.items" :key="i.id" class="item" :class="\'t-\' + i.type">' +
    '        <button class="star" :class="{ on: i.favorite }" @click="$emit(\'toggle-fav\', i)" :title="i.favorite ? \'Quitar favorito\' : \'Marcar favorito\'">{{ i.favorite ? "★" : "☆" }}</button>' +
    '        <span class="body">' +
    '          <template v-if="i.type === \'link\'"><span class="mark">[&gt;]</span> <a :href="safeUrl(i.url)" target="_blank" rel="noopener noreferrer">{{ i.title }}</a></template>' +
    '          <template v-else-if="i.type === \'countdown\'"><span class="mark">[~]</span> {{ i.title }}: <b class="accent" :class="{ soon: isSoon(i.target_date) }" :title="i.target_date">{{ countdown(i.target_date) }}</b></template>' +
    '          <template v-else><span class="mark">[#]</span> <b>{{ i.title }}</b><span class="note" v-if="i.note">{{ i.note }}</span></template>' +
    '        </span>' +
    '        <span class="actions">' +
    '          <button class="link" @click="$emit(\'edit\', i)">editar</button>' +
    '          <button class="link danger" @click="confirmRemove(i)">borrar</button>' +
    '        </span>' +
    '      </li>' +
    '    </ul>' +
    '  </section>' +
    '</div>'
};
