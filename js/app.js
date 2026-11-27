/* Punto de entrada: une los módulos y monta la app. */
(function () {
  var createApp = Vue.createApp, ref = Vue.ref, watch = Vue.watch, computed = Vue.computed;

  var app = createApp({
    setup: function () {
      var auth = App.useAuth();
      var store = App.useItems();
      var cat = App.useCategoryOrder();
      var f = App.useFilters(store.items, cat.compare);
      var theme = App.useTheme();
      var skin = App.useSkin();
      var view = App.useView();
      var scroll = App.useScrollTop();

      var editing = ref(null);      // null = nuevo, objeto = editando
      var formOpen = ref(false);
      var saving = ref(false);
      var formError = ref('');
      var editMode = ref(false);    // muestra editar / borrar / favorito (solo con sesión)

      // Se pueden modificar elementos solo con sesión iniciada y el modo edición activado
      var canEdit = computed(function () { return !!auth.user.value && editMode.value; });

      // El listado es público: se carga siempre, haya sesión o no.
      store.load(); cat.load();
      auth.init();

      // Si se cierra sesión: se cierra el formulario y se desactiva el modo edición
      watch(auth.user, function (u) {
        if (!u) { formOpen.value = false; editMode.value = false; }
      });

      function toggleEdit() { if (auth.user.value) editMode.value = !editMode.value; }

      function openNew() { if (!auth.user.value) return; editing.value = null; formError.value = ''; formOpen.value = true; }
      function openEdit(item) { if (!canEdit.value) return; editing.value = item; formError.value = ''; formOpen.value = true; }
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

      // Mueve una categoría una posición entre las visibles (dir: -1 sube, +1 baja)
      function moveCategory(name, dir) {
        if (!canEdit.value) return;
        var names = f.groups.value.map(function (g) { return g.name; });
        var i = names.indexOf(name), j = i + dir;
        if (i < 0 || j < 0 || j >= names.length) return;
        var full = f.categories.value.slice().sort(cat.compare);
        var a = full.indexOf(names[i]), b = full.indexOf(names[j]);
        var tmp = full[a]; full[a] = full[b]; full[b] = tmp;
        cat.save(full);
      }

      return {
        user: auth.user, ready: auth.ready, authBusy: auth.busy, authError: auth.error,
        login: auth.login, logout: auth.logout, canEdit: canEdit, editMode: editMode, toggleEdit: toggleEdit,
        loading: store.loading, 
        storeError: computed(function () { return store.error.value || cat.error.value; }),
        moveCategory: moveCategory, toggleFav: store.toggleFavorite,
        search: f.search, category: f.category, onlyFavs: f.onlyFavs, categories: f.categories, groups: f.groups,
        dark: theme.dark, toggleTheme: theme.toggle,
        skin: skin.skin, skins: skin.skins, setSkin: skin.set,
        view: view.view, setView: view.set,
        showTop: scroll.visible, toTop: scroll.toTop,
        editing: editing, formOpen: formOpen, saving: saving, formError: formError,
        openNew: openNew, openEdit: openEdit, closeForm: closeForm, save: save, remove: remove
      };
    }
  });

  Object.keys(App.components).forEach(function (name) { app.component(name, App.components[name]); });
  app.mount('#app');
})();
