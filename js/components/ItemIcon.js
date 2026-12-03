/* Iconos simples (SVG en línea, heredan el color del texto) para cada tipo de elemento. */
window.App = window.App || {};
App.components = App.components || {};

App.components.ItemIcon = {
  props: ['type'],
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <template v-if="type === 'link'">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </template>
      <template v-else-if="type === 'countdown'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7v5l3 2"/>
      </template>
      <template v-else-if="type === 'copy'">
        <rect x="9" y="9" width="12" height="12" rx="2"/>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
      </template>
      <template v-else-if="type === 'check'">
        <path d="M5 12l5 5L20 7"/>
      </template>
      <template v-else>
        <path d="M5 3h10l4 4v14H5z"/>
        <path d="M15 3v4h4"/>
        <path d="M8 12h8M8 16h6"/>
      </template>
    </svg>
  `
};
