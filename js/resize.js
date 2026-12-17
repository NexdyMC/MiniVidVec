/* MiniVidVec - js/resize.js
   Panel bisa diubah ukurannya lewat garis pembatas (gutter).
   - Seret gutter untuk mengubah ukuran, klik ganda untuk sembunyikan / tampilkan.
   - Ukuran dan status sembunyi disimpan di localStorage.
   - Setiap perubahan memicu event 'mvv:layout' di document (untuk render ulang timeline/kanvas nanti). */
window.MVV = window.MVV || {};

(function () {
  const KEY = 'mvv.layout.v1';
  const RAIL = 56, GUT = 12, STAGE_MIN_W = 360, STAGE_MIN_H = 280, HEADER = 48;

  // axis: x = lebar, y = tinggi | dir: arah seret yang membesarkan panel
  const CFG = {
    left:     { css: '--left-w',   axis: 'x', dir:  1, def: 240, min: 180, max: 420 },
    right:    { css: '--right-w',  axis: 'x', dir: -1, def: 288, min: 220, max: 480 },
    timeline: { css: '--tl-h',     axis: 'y', dir: -1, def: 288, min: 140, max: 520 }
  };
  const size = {}, hidden = {};
  Object.keys(CFG).forEach(k => { size[k] = CFG[k].def; hidden[k] = false; });

  const shown = k => hidden[k] ? 0 : size[k];

  // batas maksimum dinamis supaya kanvas dan properti tidak hilang
  function limit(k) {
    const c = CFG[k], mainW = $('main').width() || window.innerWidth;
    let m = c.max;
    if (k === 'left')     m = Math.min(m, mainW - RAIL - GUT - shown('right') - STAGE_MIN_W);
    if (k === 'right')    m = Math.min(m, mainW - RAIL - GUT - shown('left') - STAGE_MIN_W);
    if (k === 'timeline') m = Math.min(m, window.innerHeight - HEADER - 6 - STAGE_MIN_H);
    return Math.max(c.min, m);
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ size, hidden })); } catch (e) {}
  }

  function apply(persist) {
    Object.keys(CFG).forEach(k => {
      size[k] = Math.round(Math.min(Math.max(size[k], CFG[k].min), limit(k)));
      document.documentElement.style.setProperty(CFG[k].css, shown(k) + 'px');
      $(`[data-resize="${k}"]`).toggleClass('collapsed', hidden[k]);
    });
    if (persist) save();
    $(document).trigger('mvv:layout');
  }

  function toggle(k) { hidden[k] = !hidden[k]; apply(true); }

  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!d) return;
      Object.keys(CFG).forEach(k => {
        if (d.size && +d.size[k]) size[k] = +d.size[k];
        hidden[k] = !!(d.hidden && d.hidden[k]);
      });
    } catch (e) {}
  }

  // seret gutter
  $('[data-resize]').on('pointerdown', function (e) {
    const k = $(this).data('resize'), c = CFG[k];
    if (hidden[k] || e.button > 0) return;                  // saat tersembunyi: klik ganda untuk menampilkan
    const start = c.axis === 'x' ? e.clientX : e.clientY, s0 = size[k], el = this;
    el.setPointerCapture(e.pointerId);
    $(el).addClass('dragging');
    $('body').css('cursor', c.axis === 'x' ? 'col-resize' : 'row-resize');
    $(el).on('pointermove.rs', ev => {
      const d = (c.axis === 'x' ? ev.clientX : ev.clientY) - start;
      size[k] = Math.min(Math.max(s0 + c.dir * d, c.min), limit(k));
      apply(false);
    }).one('pointerup pointercancel', () => {
      $(el).off('pointermove.rs').removeClass('dragging');
      $('body').css('cursor', '');
      apply(true);
    });
  });

  // klik ganda: sembunyikan / tampilkan panel
  $('[data-resize]').on('dblclick', function () { toggle($(this).data('resize')); });

  // memilih tab di rail kiri saat panel kiri tersembunyi: tampilkan lagi
  $('[data-tab]').on('click', () => { if (hidden.left) toggle('left'); });

  $(window).on('resize', () => apply(false));

  // API untuk file lain
  MVV.layout = {
    toggle,
    reset() { Object.keys(CFG).forEach(k => { size[k] = CFG[k].def; hidden[k] = false; }); apply(true); }
  };

  load();
  apply(false);
})();
