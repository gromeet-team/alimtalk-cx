/* ===================================================
   in-app browser 외부링크 오픈 폴백
   유튜브/인스타/카톡 등 인앱 브라우저(webview·커스텀탭)에서는
   target="_blank" / window.open 이 새 탭을 못 열어 "눌러도 반응 없음"이 발생.
   → 새 탭 시도 후 실패하면 같은 탭에서 이동시켜 앱/사이트를 확실히 연다.
   =================================================== */
(function () {
  function openExternal(url) {
    if (!url) return;
    var win = null;
    try {
      win = window.open(url, '_blank', 'noopener,noreferrer');
    } catch (_) {
      win = null;
    }
    // 인앱 브라우저는 window.open 이 null/undefined 를 반환하거나 즉시 닫힘 → 같은 탭 이동
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = url;
    }
  }

  window.openExternal = openExternal;

  document.addEventListener('DOMContentLoaded', function () {
    var anchors = document.querySelectorAll('a[target="_blank"]');
    Array.prototype.forEach.call(anchors, function (a) {
      var href = a.getAttribute('href') || '';
      if (!/^https?:\/\//i.test(href)) return; // 외부 http(s) 링크만
      a.addEventListener('click', function (e) {
        e.preventDefault();
        openExternal(href);
      });
    });
  });
})();
