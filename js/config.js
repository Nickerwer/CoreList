/* Configuración global. Único sitio donde se elige el proveedor de datos. */
window.App = window.App || {};

App.config = {
  // 'supabase' ahora; cambia a 'php' cuando tengas el servidor (ver js/providers/php.js)
  provider: 'supabase',
  
  supabase: {
    url: 'https://ynyhmahabdltukyznasa.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlueWhtYWhhYmRsdHVreXpuYXNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxNzE3NTAsImV4cCI6MjEwMDc0Nzc1MH0.bVdNy0Dq-jA26yvIR5Mbth3HBNC2cdOCZHlNOuuiMX0'
  },
  tables: {
    items: 'CoreList_items',
    categories: 'CoreList_categories'
  },

  php: {
    baseUrl: 'api/' // api/auth.php y api/items.php
  },

  defaultCategory: 'General'
};
