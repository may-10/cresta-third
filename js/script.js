// ハンバーガーメニュー


// ハンバーガーメニュー
$(function () {
  var imgHeight = $('.kv-wrapper').outerHeight(); // キービジュアルの高さ
  var bgHeight = $('.fv').outerHeight(); // ファーストビューの高さ

  $('.burger-btn').on('click', function () {
    if ($(window).scrollTop() < imgHeight - 50) {
      // ハンバーガーボタンがFV内にあるとき
      $('.bar').toggleClass('cross');
      $('.header-nav').toggleClass('open');
      $('.burger-musk').fadeToggle(300);
      $('body').toggleClass('noscroll');
    } else {
      // ハンバーガーボタンがFVより下にあるとき
      $(this).toggleClass('black');
      $('.bar').toggleClass('cross');
      $('.header-nav').toggleClass('open');
      $('.burger-musk').fadeToggle(300);
      $('body').toggleClass('noscroll');
    }
  });

  // メニュー内のリンクを押したら、メニューを閉じる
  $('.nav-item a').on('click', function () {
    $('.bar').removeClass('cross');
    $('.header-nav').removeClass('open');
    $('.burger-musk').fadeOut(300);
    $('body').removeClass('noscroll');
  });

  // スクロールしたら、サイトロゴとハンバーガーボタンの色を変える
  $(window).on('load scroll', function () {
    if ($(window).scrollTop() < imgHeight - 50) {
      $('.site-title').removeClass('black');
    } else {
      $('.site-title').addClass('black');
    }

    if ($(window).scrollTop() < bgHeight - 50) {
      $('.burger-btn').removeClass('black');
    } else {
      $('.burger-btn').addClass('black');
    }
  });
});