/* GUNDAM.LOG LEGACY - lightweight back-to-top control. */
(function () {
  "use strict";
  function init() {
    if (document.getElementById("gundam-back-to-top")) return;

    var style = document.createElement("style");
    style.textContent =
      ".gundam-back-to-top{position:fixed;right:calc(16px + env(safe-area-inset-right,0px));" +
      "bottom:calc(18px + env(safe-area-inset-bottom,0px));width:44px;height:44px;" +
      "display:flex;align-items:center;justify-content:center;padding:0;" +
      "border:1px solid rgba(255,255,255,.25);border-radius:9px;" +
      "background:#002855;color:#fff;box-shadow:0 2px 9px rgba(0,0,0,.18);" +
      "z-index:1000;cursor:pointer;opacity:0;visibility:hidden;" +
      "pointer-events:none;transform:translateY(6px);" +
      "transition:opacity .18s ease,transform .18s ease,visibility .18s ease}" +
      ".gundam-back-to-top.is-visible{opacity:.92;visibility:visible;" +
      "pointer-events:auto;transform:none}" +
      ".gundam-back-to-top:hover{opacity:1;background:#163f69}" +
      ".gundam-back-to-top:focus-visible{outline:3px solid #e9a73f;outline-offset:3px}" +
      ".gundam-back-to-top svg{width:24px;height:24px;display:block}" +
      "@media(max-width:600px){.gundam-back-to-top{right:calc(12px + env(safe-area-inset-right,0px));" +
      "bottom:calc(14px + env(safe-area-inset-bottom,0px))}}" +
      "@media(prefers-reduced-motion:reduce){.gundam-back-to-top{transition:none}}" +
      "@media print{.gundam-back-to-top{display:none!important}}";
    document.head.appendChild(style);

    var button = document.createElement("button");
    button.type = "button";
    button.id = "gundam-back-to-top";
    button.className = "gundam-back-to-top";
    button.title = "ページ上部へ戻る";
    button.setAttribute("aria-label", "ページ上部へ戻る");
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="2.3" stroke-linecap="round" ' +
      'stroke-linejoin="round"><path d="M4 4h16M12 20V8M5 15l7-7 7 7"/></svg>';
    document.body.appendChild(button);

    function update() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      button.classList.toggle("is-visible", y >= 300);
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    button.addEventListener("click", function () {
      var reduce = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
    update();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
