/*
 * Proveedor PHP (esqueleto). Mismo contrato que supabase.js, así el resto de la app no cambia.
 *
 * Endpoints esperados (JSON, sesión por cookie de PHP):
 *   GET    api/auth.php?action=me          -> {user:{...}} | {user:null}
 *   POST   api/auth.php?action=login       body {email,password} -> {user:{...}} | {error:"..."}
 *   POST   api/auth.php?action=logout      -> {ok:true}
 *   GET    api/items.php                   -> [ {id,type,title,url,note,target_date,category,favorite,created_at}, ... ]
 *   POST   api/items.php                   body {item}     -> {item completo con id}
 *   PUT    api/items.php?id=ID             body {item}     -> {item actualizado}
 *   DELETE api/items.php?id=ID             -> {ok:true}
 * Los endpoints deben responder 401 si no hay sesión.
 */
window.App = window.App || {};
App.providers = App.providers || {};

App.providers.php = (function () {
  function base() { return App.config.php.baseUrl; }

  function req(url, method, body) {
    var opts = { method: method, credentials: 'same-origin', headers: { 'Content-Type': 'application/json' } };
    if (body !== undefined) opts.body = JSON.stringify(body);
    return fetch(base() + url, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || j.error) throw new Error(j.error || ('Error ' + r.status));
        return j;
      });
    });
  }

  var listeners = [];
  function emit(u) { listeners.forEach(function (cb) { cb(u); }); }

  return {
    auth: {
      getUser: function () { return req('auth.php?action=me', 'GET').then(function (j) { return j.user || null; }); },
      signIn: function (email, password) {
        return req('auth.php?action=login', 'POST', { email: email, password: password }).then(function (j) {
          emit(j.user); return j.user;
        });
      },
      signOut: function () { return req('auth.php?action=logout', 'POST').then(function () { emit(null); }); },
      onChange: function (cb) { listeners.push(cb); }
    },
    items: {
      list: function () { return req('items.php', 'GET'); },
      create: function (data) { return req('items.php', 'POST', data); },
      update: function (id, data) { return req('items.php?id=' + encodeURIComponent(id), 'PUT', data); },
      remove: function (id) { return req('items.php?id=' + encodeURIComponent(id), 'DELETE').then(function () { return true; }); }
    },
    categories: {
      list: function () { return req('categories.php', 'GET'); },
      create: function (data) { return req('categories.php', 'POST', data); },
      remove: function (id) { return req('categories.php?id=' + encodeURIComponent(id), 'DELETE').then(function () { return true; }); },
      saveOrder: function (rows) {
        return req('categories.php', 'PUT', { order: rows.map(function (r) { return r.id; }) }).then(function () { return true; });
      },
      update: function (id, data) { return req('categories.php?id=' + encodeURIComponent(id), 'PUT', data); }
    },
  };
})();
