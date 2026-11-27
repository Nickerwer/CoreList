/* Utilidades puras (sin Vue). */
window.App = window.App || {};

App.utils = {
  MESES: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],

  // Días desde hoy hasta una fecha 'YYYY-MM-DD' (negativo si ya pasó)
  daysUntil: function (dateStr) {
    if (!dateStr) return null;
    var p = dateStr.split('-');
    var target = new Date(+p[0], +p[1] - 1, +p[2]);
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / 86400000);
  },

  // Texto del countdown: "hoy", "6 días", "hace 3 días" o "enero de 2027" si queda mucho
  countdownText: function (dateStr) {
    var d = App.utils.daysUntil(dateStr);
    if (d === null) return '';
    if (d === 0) return 'hoy';
    if (d === 1) return 'mañana';
    if (d === -1) return 'ayer';
    if (d < 0) return 'hace ' + (-d) + ' días';
    if (d <= 60) return d + ' días';
    var p = dateStr.split('-');
    return App.utils.MESES[+p[1] - 1] + ' de ' + p[0];
  },

  // '2027-01-15' -> '15 de enero de 2027'
  formatDate: function (dateStr) {
    if (!dateStr) return '';
    var p = dateStr.split('-');
    return (+p[2]) + ' de ' + App.utils.MESES[+p[1] - 1] + ' de ' + p[0];
  },

  normalize: function (s) {
    return (s || '').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
};
