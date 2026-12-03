/* Proveedor Supabase. Implementa el contrato: auth{getUser,signIn,signOut,onChange} e items{list,create,update,remove}. */
window.App = window.App || {};
App.providers = App.providers || {};

App.providers.supabase = (function () {
  var _client = null;

  function client() {
    if (_client) return _client;
    var c = App.config.supabase;
    if (!window.supabase) throw new Error('No se cargó la librería de Supabase.');
    if (!c.url || c.url.indexOf('TU-PROYECTO') !== -1 || !c.anonKey || c.anonKey === 'TU-ANON-KEY') {
      throw new Error('Configura la URL y la anon key de Supabase en js/config.js');
    }
    _client = window.supabase.createClient(c.url, c.anonKey);
    return _client;
  }

  function check(res) {
    if (res.error) throw new Error(res.error.message);
    return res.data;
  }

  return {
    auth: {
      getUser: function () {
        return client().auth.getSession().then(function (res) {
          var d = check(res);
          return d.session ? d.session.user : null;
        });
      },
      signIn: function (email, password) {
        return client().auth.signInWithPassword({ email: email, password: password }).then(function (res) {
          return check(res).user;
        });
      },
      signOut: function () {
        return client().auth.signOut();
      },
      onChange: function (cb) {
        client().auth.onAuthStateChange(function (_event, session) {
          cb(session ? session.user : null);
        });
      }
    },

    items: {
      list: function () {
        return client().from(App.config.tables.items).select('*').order('created_at', { ascending: true }).then(check);
      },
      create: function (data) {
        return client().from(App.config.tables.items).insert(data).select().single().then(check);
      },
      update: function (id, data) {
        return client().from(App.config.tables.items).update(data).eq('id', id).select().single().then(check);
      },
      remove: function (id) {
        return client().from(App.config.tables.items).delete().eq('id', id).then(function (res) {
          if (res.error) throw new Error(res.error.message);
          return true;
        });
      }
    },

    categories: {
      list: function () {
        return client().from(App.config.tables.categories).select('*').order('position', { ascending: true }).then(check);
      },
      create: function (data) {
        return client().from(App.config.tables.categories).insert(data).select().single().then(check);
      },
      remove: function (id) {
        return client().from(App.config.tables.categories).delete().eq('id', id).then(function (res) {
          if (res.error) {
            // 23503 = clave foránea: la categoría aún tiene elementos
            throw new Error(res.error.code === '23503' ? 'La categoría tiene elementos; muévelos o bórralos primero.' : res.error.message);
          }
          return true;
        });
      },
      saveOrder: function (rows) {   // [{id, name, position}]
        return client().from(App.config.tables.categories).upsert(rows, { onConflict: 'id' }).then(function (res) {
          if (res.error) throw new Error(res.error.message);
          return true;
        });
      },
      update: function (id, data) {
        return client().from(App.config.tables.categories).update(data).eq('id', id).select().single().then(function (res) {
          if (res.error) throw new Error(res.error.code === '23505' ? 'Ya existe una categoría con ese nombre.' : res.error.message);
          return res.data;
        });
      }
    },
  };
})();
