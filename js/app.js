/* Punto de entrada: une los módulos y monta la app. */
(function () {
  var createApp = Vue.createApp, ref = Vue.ref, watch = Vue.watch;

  var app = createApp({
    setup: function () {
      var auth = App.useAuth();
      var store = App.useItems();
      var f = App.useFilters(store.items);
      var theme = App.useTheme();
      var scroll = App.useScrollTop();

      var editing = ref(null);      // null = cerrado, {} = nuevo, {..} = editar
      var formOpen = ref(false);
      var saving = ref(false);
      var formError = ref('');

      watch(auth.user, function (u) {
        if (u) store.load(); else { store.clear(); f.reset(); formOpen.value = false; }
      });

      auth.init().then(function () { if (auth.user.value) store.load(); });

      function openNew() { editing.value = null; formError.value = ''; formOpen.value = true; }
      function openEdit(item) { editing.value = item; formError.value = ''; formOpen.value = true; }
      function closeForm() { formOpen.value = false; }

      function save(data) {
        saving.value = true;
        formError.value = '';
        store.save(data).then(function () {
          formOpen.value = false;
        }).catch(function (e) {
          formError.value = e.message || 'Error al guardar';
        }).then(function () { saving.value = false; });
      }

      function remove(item) { store.remove(item.id).catch(function () {}); }

      return {
        user: auth.user, ready: auth.ready, authBusy: auth.busy, authError: auth.error,
        login: auth.login, logout: auth.logout,
        loading: store.loading, storeError: store.error, toggleFav: store.toggleFavorite,
        search: f.search, category: f.category, onlyFavs: f.onlyFavs, categories: f.categories, groups: f.groups,
        dark: theme.dark, toggleTheme: theme.toggle,
        showTop: scroll.visible, toTop: scroll.toTop,
        editing: editing, formOpen: formOpen, saving: saving, formError: formError,
        openNew: openNew, openEdit: openEdit, closeForm: closeForm, save: save, remove: remove
      };
    }
  });

  Object.keys(App.components).forEach(function (name) { app.component(name, App.components[name]); });
  app.mount('#app');
})();
