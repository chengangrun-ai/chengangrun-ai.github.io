(function () {
  var GROUP = '1137448605', QQ = '1540551591', WX = 'Cgr720';
  function fallback(t) {
    var ta = document.createElement('textarea');
    ta.value = t;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  }
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t).then(function () {}, function () { fallback(t); });
    }
    fallback(t);
    return Promise.resolve();
  }
  function toast(msg) {
    var e = document.getElementById('copy-toast');
    if (!e) {
      e = document.createElement('div');
      e.id = 'copy-toast';
      e.style.cssText = 'position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:9999;padding:11px 20px;border-radius:999px;background:#0a0a0a;color:#fff;font-size:14px;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);transition:opacity .2s;opacity:0;pointer-events:none';
      document.body.appendChild(e);
    }
    e.textContent = msg;
    e.style.opacity = '1';
    clearTimeout(e._t);
    e._t = setTimeout(function () { e.style.opacity = '0'; }, 2000);
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
    if (!a) return;
    var txt = (a.textContent || '').replace(/\s+/g, ' ');
    var href = a.getAttribute('href') || '';
    // 顶部导航只做区块跳转，不拦截；导航右侧「复制群号」除外
    var inFooterNav = !!a.closest('footer nav');
    if (a.closest('header') && txt.indexOf('复制群号') < 0 && txt.indexOf('复制 QQ') < 0) return;
    var copyVal = null;
    if (txt.indexOf('复制 QQ') >= 0) copyVal = QQ;
    else if (txt.indexOf('复制微信号') >= 0 || txt.indexOf('加微信') >= 0) copyVal = WX;
    else if (inFooterNav && txt.indexOf('QQ 群') >= 0) copyVal = GROUP;
    else if (inFooterNav && txt.indexOf('微信') >= 0) copyVal = WX;
    else if (inFooterNav && txt.indexOf('QQ') >= 0) copyVal = QQ;
    else if (txt.indexOf('群号') >= 0 || txt.indexOf('去群里拿') >= 0 || txt.indexOf('进群领') >= 0 || txt.indexOf('进群自取') >= 0) copyVal = GROUP;
    else if (href.indexOf('app.imageworks.example.com') >= 0 || href.indexOf('#copy') === 0) copyVal = GROUP;
    if (!copyVal) return;
    ev.preventDefault();
    ev.stopPropagation();
    copyText(copyVal).then(function () {
      toast(copyVal === GROUP ? '已复制群号：' + GROUP + '（QQ 群搜群号进群）' : (copyVal === QQ ? '已复制 QQ：' + QQ : '已复制微信号：' + WX));
    });
  }, true);
})();
