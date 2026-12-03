/* Punto de entrada: une los módulos y monta la app. */
(function () {
  var createApp = Vue.createApp, ref = Vue.ref, watch = Vue.watch, computed = Vue.computed;

  var app = createApp({
    setup: function () {
      var auth = App.useAuth();
      var store = App.useItems();
      var cats = App.useCategories();
      var theme = App.useTheme();
      var skin = App.useSkin();
      var view = App.useView();
      var scroll = App.useScrollTop();
      var collapsed = App.useCollapsed();

      var editing = ref(null);      // null = nuevo, objeto = editando
      var formOpen = ref(false);
      var saving = ref(false);
      var formError = ref('');
      var editMode = ref(false);    // muestra editar / borrar / favorito (solo con sesión)

      var catEditing = ref(null);
      var catSaving = ref(false);
      var catFormError = ref('');

      // Se pueden modificar elementos solo con sesión iniciada y el modo edición activado
      var canEdit = computed(function () { return !!auth.user.value && editMode.value; });
      var f = App.useFilters(store.items, cats.list, canEdit);

      // El listado es público: se carga siempre, haya sesión o no.
      store.load();
      cats.load();
      auth.init();

      // Si se cierra sesión: se cierra el formulario y se desactiva el modo edición
      watch(auth.user, function (u) {
        if (!u) { formOpen.value = false; editMode.value = false; catEditing.value = null; }
      });

      function toggleEdit() { if (auth.user.value) editMode.value = !editMode.value; }

      function openNew() { if (!auth.user.value) return; editing.value = null; formError.value = ''; formOpen.value = true; }
      function openEdit(item) { if (!canEdit.value) return; editing.value = item; formError.value = ''; formOpen.value = true; }
      function closeForm() { formOpen.value = false; }

      function save(data) {
        saving.value = true;
        formError.value = '';
        var prep = data.newCategory
          ? cats.create(data.newCategory).then(function (c) { data.category_id = c.id; })
          : Promise.resolve();
        prep.then(function () {
          return store.save(data);
        }).then(function () {
          formOpen.value = false;
        }).catch(function (e) {
          formError.value = e.message || 'Error al guardar';
        }).then(function () { saving.value = false; });
      }

      function removeCategory(g) { cats.remove(g.id); }

      function remove(item) { store.remove(item.id).catch(function () {}); }

      // Mueve una categoría una posición entre las visibles (dir: -1 sube, +1 baja)
      function moveCategory(id, dir) {
        if (!canEdit.value) return;
        cats.move(id, dir, f.groups.value.map(function (g) { return g.id; }));
      }

      function openEditCategory(g) {
        if (!canEdit.value) return;
        catFormError.value = '';
        catEditing.value = cats.list.value.filter(function (c) { return c.id === g.id; })[0] || null;
      }
      function closeCategory() { catEditing.value = null; }
      function saveCategory(data) {
        catSaving.value = true;
        catFormError.value = '';
        cats.update(catEditing.value.id, data).then(function () {
          catEditing.value = null;
        }).catch(function (e) {
          catFormError.value = e.message || 'Error al guardar';
        }).then(function () { catSaving.value = false; });
      }

      return {
        user: auth.user, ready: auth.ready, authBusy: auth.busy, authError: auth.error,
        login: auth.login, logout: auth.logout, canEdit: canEdit, editMode: editMode, toggleEdit: toggleEdit,
        loading: computed(function () { return store.loading.value || cats.loading.value; }), 
        storeError: computed(function () { return store.error.value || cats.error.value; }),
        removeCategory: removeCategory, moveCategory: moveCategory, 
        toggleFav: store.toggleFavorite,
        search: f.search, category: f.category, onlyFavs: f.onlyFavs, categories: cats.list, groups: f.groups,
        dark: theme.dark, toggleTheme: theme.toggle,
        skin: skin.skin, skins: skin.skins, setSkin: skin.set,
        view: view.view, setView: view.set,
        showTop: scroll.visible, toTop: scroll.toTop,
        editing: editing, formOpen: formOpen, saving: saving, formError: formError,
        openNew: openNew, openEdit: openEdit, closeForm: closeForm, save: save, remove: remove,
        collapsed: collapsed.map, toggleCollapse: collapsed.toggle, forceOpen: f.filtering,
        catEditing: catEditing, catSaving: catSaving, catFormError: catFormError,
        openEditCategory: openEditCategory, closeCategory: closeCategory, saveCategory: saveCategory,
      };
    }
  });

  Object.keys(App.components).forEach(function (name) { app.component(name, App.components[name]); });
  app.mount('#app');
})();
