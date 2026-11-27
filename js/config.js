/* Configuración global. Único sitio donde se elige el proveedor de datos. */
window.App = window.App || {};

App.config = {
  // 'supabase' ahora; cambia a 'php' cuando tengas el servidor (ver js/providers/php.js)
  provider: 'supabase',

  supabase: {
    url: 'https://TU-PROYECTO.supabase.co',
    anonKey: 'TU-ANON-KEY'
  },

  php: {
    baseUrl: 'api/' // api/auth.php y api/items.php
  },

  defaultCategory: 'General'
};
