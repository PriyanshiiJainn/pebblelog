(function () {
  var u = "https://pebblelog-counter.chiragbhargava001.workers.dev/hit";
  function hit(e) {
    var q = u + "?e=" + e + "&p=" + encodeURIComponent(location.pathname);
    if (navigator.sendBeacon && navigator.sendBeacon(q)) return;
    fetch(q, { method: "POST", mode: "no-cors", keepalive: true }).catch(function () {});
  }
  hit("visit");
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href*="checkout.dodopayments.com"]');
    if (a) hit("buy");
  });
})();
