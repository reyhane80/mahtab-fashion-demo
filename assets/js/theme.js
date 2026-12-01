/* =========================================================================
   حالت تاریک
   - دکمه‌ی ماه/خورشید در هدر، حالت روشن و تاریک را عوض می‌کند و انتخاب
     مشتری در مرورگرش ذخیره می‌شود.
   - اگر مشتری هنوز انتخابی نکرده باشد، سایت از تنظیم گوشی یا کامپیوتر او
     (روشن یا تاریک) پیروی می‌کند.
   - رنگ‌های حالت تاریک در بالای فایل assets/css/dark.css تعریف شده‌اند.

   برای خاموش کردن کامل حالت تاریک، مقدار زیر را false کنید.
   ========================================================================= */
var MAHTAB_DARK = true;

(function () {
  var KEY = 'mahtab-theme';
  var DARK_THEME_COLOR = '#151311';
  var root = document.documentElement;

  if (!MAHTAB_DARK) {
    root.classList.add('no-dark');
    return;
  }

  var read = function () {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  };
  var save = function (t) {
    try { localStorage.setItem(KEY, t); } catch (e) { /* مرورگر اجازه‌ی ذخیره نمی‌دهد */ }
  };
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  var apply = function (theme) {
    var dark = theme === 'dark';
    if (dark) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');

    // رنگ نوار بالای مرورگر در گوشی
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      if (!meta.getAttribute('data-light')) meta.setAttribute('data-light', meta.getAttribute('content'));
      meta.setAttribute('content', dark ? DARK_THEME_COLOR : meta.getAttribute('data-light'));
    }
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', dark ? 'true' : 'false');
  };

  // پیش از نمایش صفحه اجرا می‌شود تا صفحه یک لحظه روشن دیده نشود
  apply(read() || (mq && mq.matches ? 'dark' : 'light'));

  // اگر مشتری خودش انتخاب نکرده، با عوض شدن تنظیم دستگاه همراه می‌شود
  if (mq) {
    var follow = function (e) { if (!read()) apply(e.matches ? 'dark' : 'light'); };
    if (mq.addEventListener) mq.addEventListener('change', follow);
    else if (mq.addListener) mq.addListener(follow);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-theme-toggle]') : null;
    if (!btn) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-switching');
    apply(next);
    save(next);
    setTimeout(function () { root.classList.remove('theme-switching'); }, 450);
  });

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  });
})();
