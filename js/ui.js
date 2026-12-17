/* MiniVidVec - js/ui.js
   Perilaku tampilan saja: tab panel, akordeon properti, pilihan alat, pilih layer,
   tombol mata/kunci/suara. Belum ada fitur editor (itu menyusul di file js terpisah). */
$(function () {

  // Tab panel kiri (Media / Audio / Teks / Bentuk)
  $('[data-tab]').on('click', function () {
    const k = $(this).data('tab');
    $('[data-tab]').removeClass('on'); $(this).addClass('on');
    $('[data-pane]').addClass('hidden').filter(`[data-pane="${k}"]`).removeClass('hidden');
  });

  // Akordeon properti di panel kanan
  $('.acc-head').on('click', function () {
    $(this).toggleClass('open').next('.acc-body').toggleClass('hidden');
  });

  // Pilihan alat (Pilih / Tangan / Potong)
  $('[data-tool]').on('click', function () {
    $('[data-tool]').removeClass('on'); $(this).addClass('on');
  });

  // Magnet on/off
  $('#btnMagnet').on('click', function () { $(this).toggleClass('on'); });

  // Pilih layer vector
  $(document).on('click', '.lyr', function () {
    $('.lyr').removeClass('sel'); $(this).addClass('sel');
  });

  // Tombol mata / kunci / suara (ganti ikon a <-> b)
  $(document).on('click', '.tg', function (e) {
    e.stopPropagation();
    const $b = $(this);
    $b.find('i').toggleClass($b.data('a') + ' ' + $b.data('b'));
    if ($b.is('[data-dim]')) $b.closest('.lyr').toggleClass('opacity-50');
  });

  // Klik klip di timeline hanya menandai pilihan (tampilan)
  $(document).on('click', '.clip', function (e) {
    e.stopPropagation();
    $('.clip').removeClass('ring-2 ring-accent'); $(this).addClass('ring-2 ring-accent');
  });
  $('#tlBody').on('click', function () { $('.clip').removeClass('ring-2 ring-accent'); });
});
