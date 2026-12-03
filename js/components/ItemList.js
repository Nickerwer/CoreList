/* Listado en tarjetas agrupadas por categoría. Las acciones de edición solo salen si canEdit. */
window.App = window.App || {};
App.components = App.components || {};

App.components.ItemList = {
  props: ['groups', 'canEdit', 'view', 'collapsed', 'forceOpen'],
  emits: ['toggle-fav', 'edit', 'remove', 'move-category', 'remove-category', 'edit-category', 'toggle-collapse'],
  methods: {
    kindLabel: function (t) { return t === 'link' ? 'Enlace' : (t === 'countdown' ? 'Cuenta atrás' : 'Nota'); },
    countdown: function (d) { return App.utils.countdownText(d); },
    fullDate: function (d) { return App.utils.formatDate(d); },
    isSoon: function (d) { var n = App.utils.daysUntil(d); return n !== null && n >= 0 && n <= 7; },
    safeUrl: function (u) { return /^https?:\/\//i.test(u || '') ? u : '#'; },
    host: function (u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } },
    shortUrl: function (u) { return (u || '').replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, ''); },
    data: function () { return { copiedId: null }; },
    confirmRemove: function (item) {
      if (window.confirm('¿Borrar "' + item.title + '"?')) this.$emit('remove', item);
    },
    confirmRemoveCategory: function (g) {
      if (window.confirm('¿Borrar la categoría "' + g.name + '"?')) this.$emit('remove-category', g);
    },
    copyUrl: function (item) {
      var self = this, url = item.url || '';
      function done() {
        self.copiedId = item.id;
        setTimeout(function () { if (self.copiedId === item.id) self.copiedId = null; }, 1500);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    },
    isOpen: function (g) { return this.forceOpen || !this.collapsed[g.id]; },
    catStyle: function (g) { return /^#[0-9a-f]{6}$/i.test(g.color || '') ? { '--cat': g.color } : null; },
  },
  template: `
    <div class="list">
      <p class="empty" v-if="!groups.length">No hay elementos que mostrar.</p>

      <section v-for="(g, gi) in groups" :key="g.id" class="group" :style="catStyle(g)">
        <h2>
          <button class="link fold" @click="$emit('toggle-collapse', g.id)" :aria-expanded="isOpen(g)" :title="isOpen(g) ? 'Plegar' : 'Desplegar'">{{ isOpen(g) ? '▾' : '▸' }}</button>
          <span class="cat-ico" v-if="g.icon">{{ g.icon }}</span>{{ g.name }}<small>({{ g.items.length }})</small>
          <span class="cat-move" v-if="canEdit">
            <button class="link" :disabled="gi === 0" @click="$emit('move-category', g.id, -1)" title="Subir categoría">↑</button>
            <button class="link" :disabled="gi === groups.length - 1" @click="$emit('move-category', g.id, 1)" title="Bajar categoría">↓</button>
          </span>
          <button v-if="canEdit" class="link edit-cat" @click="$emit('edit-category', g)">editar</button>
          <button v-if="canEdit && !g.items.length" class="link danger" @click="confirmRemoveCategory(g)">borrar</button>
        </h2>

        <ul v-if="isOpen(g)" :class="view === 'list' ? 'rows' : 'cards'">
          <li v-for="i in g.items" :key="i.id" class="card" :class="['t-' + i.type, { fav: i.favorite }]">
            <div class="card-top">
              <span v-if="i.type === 'link'" class="link-btns">
                <button type="button" class="icon-link" @click="copyUrl(i)" :title="copiedId === i.id ? 'Copiada' : 'Copiar URL'" :aria-label="'Copiar URL: ' + i.title">
                  <item-icon :type="copiedId === i.id ? 'check' : 'copy'"></item-icon>
                </button>
                <a class="icon-link" :href="safeUrl(i.url)" target="_blank" rel="noopener noreferrer" :title="'Abrir ' + host(i.url)" :aria-label="'Abrir enlace: ' + i.title"><item-icon type="link"></item-icon></a>
              </span>
              <span v-else class="kind-ico" :title="kindLabel(i.type)" role="img" :aria-label="kindLabel(i.type)"><item-icon :type="i.type"></item-icon></span>
              <button v-if="canEdit" class="star" :class="{ on: i.favorite }" @click="$emit('toggle-fav', i)" :title="i.favorite ? 'Quitar favorito' : 'Marcar favorito'">{{ i.favorite ? '★' : '☆' }}</button>
              <span v-else-if="i.favorite" class="star on static" title="Favorito">★</span>
              <span v-else class="star static ghost" aria-hidden="true">☆</span>
            </div>

            <template v-if="i.type === 'link'">
              <span class="card-title">{{ i.title }}</span>
              <span class="card-sub">{{ shortUrl(i.url) }}</span>
            </template>

            <template v-else-if="i.type === 'countdown'">
              <span class="card-title">{{ i.title }}</span>
              <span class="count" :class="{ soon: isSoon(i.target_date) }">{{ countdown(i.target_date) }}</span>
              <span class="card-sub">{{ fullDate(i.target_date) }}</span>
            </template>

            <template v-else>
              <span class="card-title">{{ i.title }}</span>
              <span class="card-sub note" v-if="i.note">{{ i.note }}</span>
            </template>

            <div class="card-actions" v-if="canEdit">
              <button class="link" @click="$emit('edit', i)">editar</button>
              <button class="link danger" @click="confirmRemove(i)">borrar</button>
            </div>
          </li>
        </ul>
      </section>
    </div>
  `
};
