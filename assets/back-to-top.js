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
;
/* GUNDAM_LEGACY_RELATED_V1_BEGIN */
(function () {
  'use strict';
  // Existing back-to-top.js is loaded on every archive page. Keep the extra
  // functionality here so we never have to rewrite thousands of HTML files.
  var scriptTag = document.currentScript;
  if (!scriptTag || !scriptTag.src) return;
  var assetsUrl = new URL('./', scriptTag.src);
  var homeUrl = new URL('../index.html', assetsUrl).href;
  var dataUrl = new URL('legacy-related/', assetsUrl);

  function loadScript(href, next) {
    var s = document.createElement('script');
    s.src = href;
    s.async = true;
    s.onload = function () { if (typeof next === 'function') next(); };
    s.onerror = function () { /* Keep article readable when data is unavailable. */ };
    document.head.appendChild(s);
  }

  function addStyles() {
    if (document.getElementById('gl-legacy-extra-style')) return;
    var style = document.createElement('style');
    style.id = 'gl-legacy-extra-style';
    style.textContent =
      '.gl-legacy-home{color:inherit!important;text-decoration:none!important;' +
      'font-size:inherit;font-weight:inherit;line-height:inherit}' +
      '.gl-legacy-home:hover{text-decoration:underline!important}' +
      '.gl-legacy-title-bar{background:#002855;color:#fff;padding:8px 14px;' +
      'margin:0 0 10px;box-sizing:border-box;text-align:left;font-size:15px}' +
      '.gl-legacy-pseudo-click{display:block!important;position:absolute!important;' +
      'left:0;top:0;width:250px;max-width:100%;height:38px;z-index:30;' +
      'overflow:hidden;text-indent:-9999px;cursor:pointer}' +
      '.gl-related{margin:22px 0 28px;padding:14px 0 8px;border-top:1px solid #dfe6ed;' +
      'background:transparent;max-width:100%;box-sizing:border-box;clear:both}' +
      '.gl-related h3{margin:0 0 12px;font-size:15px!important;' +
      'font-weight:600;color:#243746;line-height:1.5}' +
      '.gl-related ol{margin:0;padding:0;list-style:none}' +
      '.gl-related li{margin:0;padding:8px 2px;border-bottom:1px dotted #d5dee7;' +
      'font-size:16px!important;line-height:1.7;overflow-wrap:anywhere}' +
      '.gl-related li:last-child{border-bottom:0}' +
      '.gl-related a{font-size:16px!important;color:#1765b3!important;' +
      'text-decoration:none!important;font-weight:normal!important}' +
      '.gl-related a:hover,.gl-related a:focus-visible{color:#074783!important;' +
      'text-decoration:underline!important}' +
      '@media(max-width:600px){.gl-related{margin:18px 0 24px;' +
      'padding:12px 2px 6px}.gl-related li{padding:9px 1px;' +
      'font-size:16px!important}.gl-legacy-title-bar{padding:7px 12px}}' +
      '@media print{.gl-related{display:none}}';
    document.head.appendChild(style);
  }

  function homeTitle() {
    // Real, visible text link; never position an invisible click overlay.
    if (document.querySelector('[data-gl-title-link="1"]')) return;

    function makeLink() {
      var a = document.createElement('a');
      a.href = homeUrl;
      a.textContent = 'GUNDAM.LOG LEGACY';
      a.className = 'gl-legacy-home gl-legacy-real-link';
      a.setAttribute('data-gl-title-link', '1');
      a.setAttribute('aria-label', 'GUNDAM.LOG LEGACY トップページへ');
      a.title = 'トップページへ';
      return a;
    }

    // 1. If the site title is already real DOM text, link that very element.
    var selectors = ['.site-title', '.blog-title', '#blog-title',
      '.site-brand', '#header h1', '.header-title'];
    for (var i = 0; i < selectors.length; i++) {
      var elem = document.querySelector(selectors[i]);
      if (!elem || !/GUNDAM\.LOG/i.test(elem.textContent || '')) continue;
      if (elem.tagName.toUpperCase() === 'A') {
        elem.href = homeUrl;
        elem.classList.add('gl-legacy-home');
        elem.setAttribute('data-gl-title-link', '1');
      } else {
        var link = makeLink(); link.textContent = '';
        while (elem.firstChild) link.appendChild(elem.firstChild);
        elem.appendChild(link);
      }
      return;
    }

    // 2. Archived pages draw their title through CSS ::before. Since pseudo-
    // elements cannot contain anchors, replace only that title pseudo-element
    // with an equivalent real DOM bar, with the clickable text in place.
    var owners = [document.body, document.getElementById('wrapper'),
      document.getElementById('container'), document.getElementById('content'),
      document.getElementById('main'), document.getElementById('main-inner')];
    for (var j = 0; j < owners.length; j++) {
      var owner = owners[j];
      if (!owner) continue;
      var pseudo = window.getComputedStyle(owner, '::before');
      var pseudoContent = (pseudo && pseudo.content) || '';
      if (!/GUNDAM\.LOG/i.test(pseudoContent)) continue;

      var bar = document.createElement('div');
      bar.className = 'gl-legacy-real-title-bar';
      // Preserve the visible bar's layout and typography from the old pseudo.
      var props = [
        'backgroundColor', 'backgroundImage', 'backgroundRepeat',
        'backgroundPosition', 'backgroundSize', 'color', 'fontFamily',
        'fontSize', 'fontStyle', 'fontWeight', 'lineHeight', 'letterSpacing',
        'textAlign', 'whiteSpace', 'boxSizing', 'paddingTop', 'paddingRight',
        'paddingBottom', 'paddingLeft', 'marginTop', 'marginRight',
        'marginBottom', 'marginLeft', 'borderTop', 'borderRight',
        'borderBottom', 'borderLeft', 'borderRadius', 'boxShadow',
        'minHeight', 'maxHeight', 'minWidth', 'maxWidth', 'height', 'width',
        'display', 'position', 'left', 'right', 'top', 'bottom', 'zIndex'
      ];
      props.forEach(function (p) {
        var v = pseudo[p];
        if (v && v !== 'auto' && v !== 'normal' && v !== 'none') {
          try { bar.style[p] = v; } catch (ignore) {}
        }
      });
      // Inline pseudo-elements need an inline substitute, not an extra row.
      if (pseudo.display === 'inline') {
        bar.style.display = 'inline-block';
      } else if (pseudo.display === 'none' || !pseudo.display) {
        bar.style.display = 'block';
      }

      var a = makeLink();
      a.style.setProperty('display', 'inline', 'important');
      a.style.setProperty('position', 'static', 'important');
      a.style.setProperty('width', 'auto', 'important');
      a.style.setProperty('height', 'auto', 'important');
      a.style.setProperty('text-indent', '0', 'important');
      a.style.setProperty('color', 'inherit', 'important');
      a.style.setProperty('background', 'none', 'important');
      a.style.setProperty('cursor', 'pointer', 'important');
      a.style.setProperty('pointer-events', 'auto', 'important');
      bar.appendChild(a);

      // A CSS class suppresses exactly the original decorative title text.
      var st = document.createElement('style');
      st.textContent = '.gl-legacy-real-title-owner::before{' +
        'content:none!important;display:none!important}' +
        '.gl-legacy-real-title-bar .gl-legacy-real-link{' +
        'text-decoration:none!important}' +
        '.gl-legacy-real-title-bar .gl-legacy-real-link:hover{' +
        'text-decoration:underline!important}';
      document.head.appendChild(st);
      owner.classList.add('gl-legacy-real-title-owner');
      owner.insertBefore(bar, owner.firstChild);
      return;
    }

    // 3. Last resort: use a visible linked bar, never a misplaced overlay.
    var bar = document.createElement('div');
    bar.className = 'gl-legacy-title-bar';
    bar.appendChild(makeLink());
    (document.getElementById('wrapper') || document.body)
      .insertBefore(bar, (document.getElementById('wrapper') || document.body).firstChild);
  }

  function buildRelated() {
    var m = location.pathname.match(/\/archives\/(\d+)\.html$/);
    if (!m) return; // Only the original article page, not comments/continuations.
    var articleId = m[1];
    var article = document.querySelector('article.article');
    if (!article) return;
    var navs = article.querySelectorAll('.comment-all-wrap');
    var nav = null;
    for (var i = 0; i < navs.length; i++) {
      if (!navs[i].closest('.comment-xbox')) { nav = navs[i]; break; }
    }
    // With 0-10 comments there may be no comment-navigation button; in that
    // case place the related links immediately after the article body.
    var insertionPoint = nav || article.querySelector('.article-body');
    if (!insertionPoint || document.getElementById('gl-related-articles')) return;

    loadScript(new URL('category-map.js', dataUrl).href, function () {
      var lookup = window.GUNDAM_LEGACY_ARTICLE_CATEGORY || {};
      var categoryCode = lookup[articleId];
      if (!categoryCode) return; // Do not guess when category metadata is absent.
      loadScript(new URL('cats/' + categoryCode + '.js', dataUrl).href, function () {
        var buckets = window.GUNDAM_LEGACY_CATEGORY_BUCKETS || {};
        var data = buckets[categoryCode];
        if (!data || !Array.isArray(data.items)) return;
        var matches = data.items.filter(function (entry) {
          return entry[1] !== articleId;
        });
        // Fisher-Yates partial shuffle, choosing at most 10 unique links.
        var count = Math.min(10, matches.length);
        if (!count) return;
        for (var k = 0; k < count; k++) {
          var pick = k + Math.floor(Math.random() * (matches.length - k));
          var temp = matches[k];
          matches[k] = matches[pick];
          matches[pick] = temp;
        }
        var section = document.createElement('section');
        section.id = 'gl-related-articles';
        section.className = 'gl-related';
        var h = document.createElement('h3');
        h.textContent = '同じカテゴリの関連記事';
        section.appendChild(h);
        var list = document.createElement('ol');
        for (var n = 0; n < count; n++) {
          var row = matches[n]; // [year,id,title]
          var li = document.createElement('li');
          var a = document.createElement('a');
          var siteRoots = {
            '2024':'https://jintatsu.github.io/gundam-archive-2024/',
            '2025':'https://jintatsu.github.io/archive-test/'
          };
          var currentSite = String(row[0]) ===
            (location.pathname.indexOf('/gundam-archive-2024/') !== -1 ? '2024' :
             location.pathname.indexOf('/archive-test/') !== -1 ? '2025' : '');
          if (currentSite) {
            a.href = new URL('archives/' + row[1] + '.html', homeUrl).href;
          } else {
            a.href = siteRoots[String(row[0])] + 'archives/' + row[1] + '.html';
          }
          a.textContent = row[2];
          li.appendChild(a);
          list.appendChild(li);
        }
        section.appendChild(list);
        insertionPoint.insertAdjacentElement('afterend', section);
      });
    });
  }

  function init() {
    addStyles();
    homeTitle();
    buildRelated();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once:true });
  } else { init(); }
})();
/* GUNDAM_LEGACY_RELATED_V1_END */
;
/* GUNDAM_LEGACY_CHECK_FOOTER_BEGIN */
(function () {
  'use strict';
  var script = document.currentScript;
  if (!script || !script.src) return;
  var assets = new URL('./', script.src);
  var home = new URL('../', assets).href;
  var localYear = "2025";
  var catalogCodes = ["3659650341c30f", "062e2b52eedcd4"];
  var siteRoots = {
    '2024': 'https://jintatsu.github.io/gundam-archive-2024/',
    '2025': 'https://jintatsu.github.io/archive-test/'
  };

  function loadCategory(code, done) {
    var buckets = window.GUNDAM_LEGACY_CATEGORY_BUCKETS || {};
    if (buckets[code]) { done(); return; }
    var s = document.createElement('script');
    s.src = new URL('legacy-related/cats/' + code + '.js', assets).href;
    s.async = true;
    s.onload = done;
    s.onerror = done; // Do not block the article if a catalog is unavailable.
    document.head.appendChild(s);
  }

  function init() {
    // Normal articles, article-continuation pages, split comments and all comments.
    // Never add check! to the home or monthly archive pages.
    var m = location.pathname.match(/\/archives\/(\d+)(?:-page-\d+|-comments-(?:all|\d+))?\.html$/i);
    if (!m || document.getElementById('gl-check-footer')) return;
    var main = document.getElementById('main-inner') || document.querySelector('main');
    if (!main) return;
    var presentId = m[1];

    var style = document.createElement('style');
    style.id = 'gl-check-footer-style';
    style.textContent =
      '#gl-check-footer{clear:both;box-sizing:border-box;width:100%;max-width:100%;' +
      'margin:30px 0 18px;padding:14px 0 4px;border-top:1px solid #dfe5eb;' +
      'background:transparent;text-align:left;overflow-wrap:anywhere}' +
      '#gl-check-footer .gl-check-heading{margin:0 0 10px;padding:7px 12px;' +
      'font-size:14px!important;line-height:1.5;font-weight:600;color:#002855!important;background:#fff!important;border:0!important;border-radius:3px;display:inline-block!important;width:auto!important;box-sizing:border-box}' +
      '#gl-check-footer .gl-check-links{margin:0!important;padding:0!important;' +
      'list-style:none!important}' +
      '#gl-check-footer .gl-check-links li{margin:0!important;padding:9px 2px!important;' +
      'border-bottom:1px dashed #dce3e9!important;list-style:none!important;' +
      'font-size:15px!important;line-height:1.7!important;box-sizing:border-box}' +
      '#gl-check-footer .gl-check-links li:last-child{border-bottom:0!important}' +
      '#gl-check-footer .gl-check-links a{color:#164775!important;' +
      'font-size:15px!important;font-weight:normal!important;' +
      'text-decoration:none!important;overflow-wrap:anywhere}' +
      '#gl-check-footer .gl-check-links a:hover,' +
      '#gl-check-footer .gl-check-links a:focus-visible{' +
      'color:#0a3560!important;text-decoration:underline!important}' +
      '@media(max-width:600px){#gl-check-footer{margin:22px 0 14px;padding:12px 0 3px}' +
      '#gl-check-footer .gl-check-links li{padding:10px 1px!important}}' +
      '@media print{#gl-check-footer{display:none!important}}';
    document.head.appendChild(style);

    function render() {
      if (document.getElementById('gl-check-footer')) return;
      var buckets = window.GUNDAM_LEGACY_CATEGORY_BUCKETS || {};
      var rows = [];
      var seen = {};
      for (var i = 0; i < catalogCodes.length; i++) {
        var data = buckets[catalogCodes[i]];
        if (!data || !Array.isArray(data.items)) continue;
        for (var j = 0; j < data.items.length; j++) {
          var row = data.items[j]; // [year, article ID, title]
          if (!row || row.length < 3) continue;
          var yr = String(row[0]);
          var id = String(row[1]);
          var title = String(row[2] || '').trim();
          var key = yr + '/' + id;
          if (!title || (yr === localYear && id === presentId) || seen[key]) continue;
          if (!siteRoots[yr] || !/^\d+$/.test(id)) continue;
          seen[key] = true;
          rows.push([yr, id, title]);
        }
      }
      if (!rows.length) { style.remove(); return; }
      var count = Math.min(6, rows.length);
      // Fisher–Yates selection without replacing items.
      for (var k = 0; k < count; k++) {
        var swap = k + Math.floor(Math.random() * (rows.length - k));
        var tmp = rows[k]; rows[k] = rows[swap]; rows[swap] = tmp;
      }
      var section = document.createElement('section');
      section.id = 'gl-check-footer';
      section.setAttribute('aria-label', 'おすすめ記事');
      var heading = document.createElement('h2');
      heading.className = 'gl-check-heading';
      heading.textContent = ''; heading.style.setProperty('display', 'none', 'important');
      section.appendChild(heading);
      var ul = document.createElement('ul');
      ul.className = 'gl-check-links';
      for (var n = 0; n < count; n++) {
        var item = rows[n];
        var a = document.createElement('a');
        var prefix = item[0] === localYear ? home : siteRoots[item[0]];
        a.href = new URL('archives/' + item[1] + '.html', prefix).href;
        a.textContent = item[2];
        var li = document.createElement('li');
        li.appendChild(a);
        ul.appendChild(li);
      }
      section.appendChild(ul);
      var whiteCard = main.querySelector('.article-inner');
      if (!whiteCard) return;
      whiteCard.appendChild(section); // Inside the white article/comment box.
    }

    if (!catalogCodes.length) return;
    var outstanding = catalogCodes.length;
    for (var c = 0; c < catalogCodes.length; c++) {
      loadCategory(catalogCodes[c], function () {
        outstanding -= 1;
        if (outstanding === 0) render();
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once:true});
  } else { init(); }
})();
/* GUNDAM_LEGACY_CHECK_FOOTER_END */

/* GUNDAM_LEGACY_SITE_INTRO_BEGIN */
(function () {
  'use strict';
  function addSiteIntro() {
    if (!document.body || document.getElementById('gl-legacy-site-intro')) return;
    if (!document.getElementById('gl-legacy-site-intro-style')) {
      var css = document.createElement('style');
      css.id = 'gl-legacy-site-intro-style';
      css.textContent =
        '#gl-legacy-site-intro{' +
        'box-sizing:border-box;clear:both;display:block;' +
        'width:calc(100% - 28px);max-width:980px;' +
        'margin:30px auto 22px;padding:18px 20px;' +
        'border:1px solid #d9e2ed;border-radius:7px;' +
        'background:#fff;box-shadow:0 1px 5px rgba(0,0,0,.05);' +
        'text-align:center;color:#334155;font-size:15px;line-height:1.9;' +
        'overflow-wrap:anywhere}' +
        '#gl-legacy-site-intro p{margin:0;padding:0;font-size:inherit;' +
        'color:inherit;line-height:inherit;text-align:center}' +
        '#gl-legacy-site-intro p+p{margin-top:4px}' +
        '@media(max-width:600px){' +
        '#gl-legacy-site-intro{width:calc(100% - 20px);' +
        'margin:20px auto 16px;padding:15px 12px;font-size:14px}}';
      document.head.appendChild(css);
    }
    var panel = document.createElement('footer');
    panel.id = 'gl-legacy-site-intro';
    panel.setAttribute('aria-label', 'サイト紹介');
    var line1 = document.createElement('p');
    line1.textContent = '「GUNDAM.LOG LEGACY」 は　日本最大級のガンダムブログ「GUNDAM.LOG」の過去ログ保管庫です。';
    var line2 = document.createElement('p');
    line2.textContent = '楽しんでいただければ幸いです。';
    panel.appendChild(line1);
    panel.appendChild(line2);
    document.body.appendChild(panel);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addSiteIntro, {once:true});
  } else {
    addSiteIntro();
  }
})();
/* GUNDAM_LEGACY_SITE_INTRO_END */

/* GUNDAM_LEGACY_REUSE_NOTICE_BEGIN */
(function () {
  'use strict';
  function installReuseNotice() {
    if (!document.body || document.getElementById('gl-legacy-reuse-note')) return;
    var parent = document.getElementById('gl-legacy-site-intro') || document.body;
    var p = document.createElement('p');
    p.id = 'gl-legacy-reuse-note';
    p.style.cssText = 'margin:7px 0 0;padding:0 4px;text-align:center;line-height:1.7;font-size:12px;color:#64748b;overflow-wrap:anywhere';
    p.appendChild(document.createTextNode('無断でのサイト丸ごとの複製・再配布はご遠慮ください。各コンテンツの権利は、それぞれの権利者に帰属します。 '));
    var a = document.createElement('a');
    a.textContent = '利用・転載について';
    a.href = 'https://jintatsu.github.io/archive-test/reuse-policy.html';
    a.style.cssText = 'color:#315981;text-decoration:underline';
    p.appendChild(a);
    parent.appendChild(p);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installReuseNotice, {once:true});
  } else {
    installReuseNotice();
  }
})();
/* GUNDAM_LEGACY_REUSE_NOTICE_END */

/* GUNDAM_LEGACY_MIRROR_NOTICE_BEGIN */
(function () {
  'use strict';
  // Deterrent only: JavaScript cannot prevent copying public files.
  var expectedRepo = 'archive-test';
  var legitHost = 'jintatsu.github.io';
  var host = (location.hostname || '').toLowerCase();
  if (location.protocol === 'file:' || host === 'localhost' ||
      host === '127.0.0.1' || host === '[::1]' || host === '::1') return;
  if (host === legitHost &&
      (location.pathname === '/' + expectedRepo ||
       location.pathname.indexOf('/' + expectedRepo + '/') === 0)) return;
  function warn() {
    if (!document.body || document.getElementById('gl-legacy-mirror-warning')) return;
    var box = document.createElement('div');
    box.id = 'gl-legacy-mirror-warning';
    box.style.cssText = 'background:#fff3d4;color:#5a4100;border:2px solid #d69c32;padding:12px 14px;text-align:center;font-size:14px;line-height:1.7;position:relative;z-index:9999';
    box.appendChild(document.createTextNode('このページはGUNDAM.LOG LEGACYの正規公開先ではない可能性があります。正規版：'));
    var a = document.createElement('a');
    a.href = 'https://jintatsu.github.io/' + expectedRepo + '/';
    a.textContent = 'GUNDAM.LOG LEGACY';
    a.style.cssText = 'color:#164f8b;font-weight:bold;text-decoration:underline';
    box.appendChild(a);
    document.body.insertBefore(box, document.body.firstChild);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', warn, {once:true});
  } else { warn(); }
})();
/* GUNDAM_LEGACY_MIRROR_NOTICE_END */



/* GL_SOURCE_HIDE_COPY_GUARD_BEGIN v1 */
(function () {
  'use strict';
  function initSourceAndCopyGuard() {
    if (!document.body || document.documentElement.hasAttribute('data-gl-source-guard')) return;
    document.documentElement.setAttribute('data-gl-source-guard', 'v1');

    var style = document.createElement('style');
    style.textContent =
      '.gl-hidden-source-credit{display:none!important}' +
      ' .article-body-inner,.article-body-more,.article-body .res_body,.article-body .t_b{' +
      '-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}' +
      ' @media print{.article-body-inner,.article-body-more,.article-body .res_body,.article-body .t_b{' +
      '-webkit-user-select:text!important;user-select:text!important}}';
    document.head.appendChild(style);

    var allBodies = document.querySelectorAll('.article-body-inner,.article-body-more');
    function compact(s) { return (s || '').replace(/\u00a0/g, ' ').replace(/[\t\r\n　 ]+/g, ' ').trim(); }
    var urlRE = /https?\s*:\s*\/\s*\/[^\s<>"'\u3000]+/gi;
    var forumRE = /(?:2chan\.net|2ch\.(?:net|sc)|5ch\.net|open2ch\.net)/i;
    var creditStartRE = /^(?:・\s*)?(?:引用元|引用先|引用\s*[:：]|出典\s*[:：]?|参照元|転載元|元スレ|おーぷん[２2]ちゃんねるより|[２2]ちゃんねるより)/i;

    function isSourceOnly(node) {
      if (!node || node.nodeType !== 1) return false;
      var t = compact(node.textContent || '');
      if (!t || t.length > 450) return false;
      urlRE.lastIndex = 0;
      var urls = t.match(urlRE);
      if (!urls || urls.length > 4) return false;
      var rest = compact(t.replace(urlRE, ' '));
      // A dedicated citation footer, never arbitrary prose or discussion links.
      rest = rest.replace(/^(?:・\s*)?(?:引用元|引用先|引用|出典|参照元|転載元|元スレ)\s*[:：]?\s*/i, '');
      rest = rest.replace(/^(?:おーぷん[２2]ちゃんねる|[２2]ちゃんねる|[５5]ちゃんねる)\s*より\s*/i, '');
      rest = rest.replace(/\s*より\s*$/i, '');
      rest = rest.replace(/[\s\u3000・:：,，。．\(\)（）\[\]「」『』\-―—|]+/g, '');
      if (rest) return false;
      // Link-only notes are removed only when posted as right-aligned forum credits.
      var original = compact(node.textContent || '');
      var labeled = creditStartRE.test(original);
      var right = node.matches('div[align="right"],div[style*="text-align: right"],div[style*="text-align:right"]');
      var inRight = !!node.closest('div[align="right"],div[style*="text-align: right"],div[style*="text-align:right"]');
      return labeled || ((right || inRight) && urls.every(function (u) { return forumRE.test(u); }));
    }

    function shouldConsiderText(s) {
      return /引用元|引用\s*[:：]|転載元|参照元|元スレ|おーぷん[２2]ちゃんねるより|https?\s*:\s*\/\s*\//i.test(s || '');
    }
    function hideSourceBlock(leaf, root) {
      var cur = leaf.parentElement;
      var chosen = null;
      var depth = 0;
      while (cur && cur !== root && depth < 12) {
        if (cur.matches && cur.matches('div,span,p,small') && isSourceOnly(cur)) {
          chosen = cur;
        }
        cur = cur.parentElement;
        depth++;
      }
      if (chosen) {
        chosen.classList.add('gl-hidden-source-credit');
        chosen.setAttribute('aria-hidden', 'true');
        // Hide adjacent purely decorative line breaks without touching article content.
        var sibling = chosen.nextSibling;
        var trimCount = 0;
        while (sibling && trimCount < 2 && sibling.nodeType === 1 && sibling.tagName === 'BR') {
          var next = sibling.nextSibling;
          sibling.classList.add('gl-hidden-source-credit');
          sibling = next;
          trimCount++;
        }
      }
    }
    Array.prototype.forEach.call(allBodies, function (root) {
      // Avoid walking nested article areas twice.
      if (root.parentElement && root.parentElement.closest('.article-body-inner,.article-body-more')) return;
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var matches = [];
      while (walker.nextNode()) {
        if (shouldConsiderText(walker.currentNode.nodeValue)) matches.push(walker.currentNode);
      }
      matches.forEach(function (node) { hideSourceBlock(node, root); });
    });

    function isArticleBodyTarget(target) {
      return target && target.nodeType === 1 && !!target.closest('.article-body-inner,.article-body-more');
    }
    document.addEventListener('contextmenu', function (event) {
      if (isArticleBodyTarget(event.target)) event.preventDefault();
    }, true);
    document.addEventListener('dragstart', function (event) {
      if (isArticleBodyTarget(event.target)) event.preventDefault();
    }, true);
    document.addEventListener('copy', function (event) {
      var sel = window.getSelection && window.getSelection();
      if (!sel || sel.isCollapsed || !sel.anchorNode) return;
      var base = sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement;
      if (isArticleBodyTarget(base)) event.preventDefault();
    }, true);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSourceAndCopyGuard, {once: true});
  } else {
    initSourceAndCopyGuard();
  }
})();
/* GL_SOURCE_HIDE_COPY_GUARD_END v1 */
/* GL_LEGACY_SPACING_2027_V1_BEGIN */
(function () {
  'use strict';
  function install() {
    if (document.getElementById('gl-legacy-spacing-2027')) return;
    var style = document.createElement('style');
    style.id = 'gl-legacy-spacing-2027';
    style.textContent =
      /* Only the nav immediately following an article body; not comment-list navs. */
      '.article .article-body + .comment-all-wrap{' +
      'margin-top:3px!important;margin-bottom:12px!important}' +
      '.article-body .gl-first-response-body{' +
      'margin-bottom:0!important;padding-bottom:0!important}' +
      '.article-body .gl-second-response-head{' +
      'margin-top:0!important;padding-top:0!important}' +
      '.article-body .gl-last-response-body{' +
      'margin-bottom:0!important;padding-bottom:0!important}';
    document.head.appendChild(style);

    // Cut only trailing decorative BRs, not text, content images or meaningful breaks.
    function cleanTrailingBreaks(el) {
      if (!el || el.nodeType !== 1) return;
      var loops = 0;
      while (loops++ < 45) {
        var tail = el.lastChild;
        while (tail && tail.nodeType === 3 && !tail.nodeValue.trim()) {
          tail = tail.previousSibling;
        }
        if (!tail) return;
        if (tail.nodeType === 1 && tail.tagName === 'BR') {
          tail.remove();
          continue;
        }
        if (tail.nodeType === 1 &&
            /^(?:SPAN|B|STRONG|EM|I|FONT|SMALL|U)$/.test(tail.tagName)) {
          var before = tail.querySelectorAll('br').length;
          cleanTrailingBreaks(tail);
          if (before === 0 || tail.querySelectorAll('br').length === before) return;
          // The nested inline element still contains actual text or media.
          return;
        }
        return;
      }
    }
    function isBlankSpacer(node) {
      if (!node || node.nodeType !== 1) return false;
      if (node.tagName === 'BR') return true;
      if (!/^(?:DIV|P|SPAN)$/.test(node.tagName)) return false;
      if ((node.textContent || '').trim()) return false;
      if (node.querySelector('img,video,iframe,svg,table,hr,input,canvas')) return false;
      return true;
    }
    function trimBetween(a, b) {
      if (!a || !b || a.parentNode !== b.parentNode) return;
      var n = a.nextSibling;
      while (n && n !== b) {
        var next = n.nextSibling;
        if (isBlankSpacer(n)) n.remove();
        else if (n.nodeType !== 3 || n.nodeValue.trim()) return;
        n = next;
      }
    }

    var bodies = document.querySelectorAll('.article .article-body');
    Array.prototype.forEach.call(bodies, function (articleBody) {
      var root = articleBody.querySelector('.article-body-inner,.article-body-more');
      if (!root) return;
      var heads = root.querySelectorAll('.t_h,.res_name');
      var responses = root.querySelectorAll('.t_b,.res_body');
      if (!responses.length) return;
      var last = responses[responses.length - 1];
      // Keep the last-response adjustment on pages with a direct comment-only link.
      if (articleBody.nextElementSibling &&
          articleBody.nextElementSibling.classList.contains('comment-all-wrap')) {
        last.classList.add('gl-last-response-body');
        cleanTrailingBreaks(last);
        cleanTrailingBreaks(root);
      }
      if (heads.length < 2) return;
      var first = responses[0];
      var secondHead = heads[1];
      // Protect against unusual article markup: first response must precede head 2.
      if (!(first.compareDocumentPosition(secondHead) & Node.DOCUMENT_POSITION_FOLLOWING)) return;
      first.classList.add('gl-first-response-body');
      secondHead.classList.add('gl-second-response-head');
      cleanTrailingBreaks(first);
      trimBetween(first, secondHead);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, {once:true});
  } else { install(); }
})();
/* GL_LEGACY_SPACING_2027_V1_END */
