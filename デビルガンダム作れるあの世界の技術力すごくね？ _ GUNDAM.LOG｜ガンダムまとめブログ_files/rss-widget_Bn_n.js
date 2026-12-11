(() => {
    'use strict';

    const CONFIG = {
        endpoint: 'https://gazo1manga.com/wp-content/rss/rss-fetch.php',
        leftGroup: '59590',
        rightGroup: '59592'
    };

    function createLink(item) {
        if (
            !item ||
            typeof item.title !== 'string' ||
            typeof item.url !== 'string'
        ) {
            return null;
        }

        const title = item.title.trim();
        const url = item.url.trim();

        if (!title || !url) {
            return null;
        }

        /*
         * URLとして正常か確認
         */
        let parsedUrl;

        try {
            parsedUrl = new URL(url, window.location.href);
        } catch (error) {
            return null;
        }

        /*
         * http / https のみ許可
         */
        if (
            parsedUrl.protocol !== 'http:' &&
            parsedUrl.protocol !== 'https:'
        ) {
            return null;
        }

        const a = document.createElement('a');

        a.href = parsedUrl.href;
        a.textContent = title;

        /*
         * 別タブで開く
         */
        a.target = '_blank';

        /*
         * noreferrer は絶対に付けない。
         *
         * noopener:
         *   リンク先から window.opener 経由で
         *   元ページを操作されるのを防止。
         *
         * Referer は消さない。
         */
        a.rel = 'noopener';

        /*
         * アンテナサイトへ
         *
         * Referer:
         * https://gazo1manga.com/
         *
         * のようにサイトのオリジンを送る。
         *
         * 記事URL全体ではなく、
         * gazo1manga.com からのアクセスであることを
         * アンテナ側が判定しやすくする。
         */
        a.referrerPolicy = 'origin';

        /*
         * RSS配信元サイト名
         */
        if (
            typeof item.site === 'string' &&
            item.site.trim()
        ) {
            a.title = item.site.trim();
        }

        return a;
    }


    function renderGroup(container, items) {
        container.replaceChildren();

        if (
            !Array.isArray(items) ||
            items.length === 0
        ) {
            const p = document.createElement('p');

            p.className = 'top-rss-message';
            p.textContent = '記事を取得できませんでした。';

            container.appendChild(p);

            return;
        }

        const fragment = document.createDocumentFragment();

        for (const item of items) {
            const link = createLink(item);

            if (link) {
                fragment.appendChild(link);
            }
        }

        /*
         * 正常なリンクが1件もなかった場合
         */
        if (!fragment.childNodes.length) {
            const p = document.createElement('p');

            p.className = 'top-rss-message';
            p.textContent = '記事を取得できませんでした。';

            container.appendChild(p);

            return;
        }

        container.appendChild(fragment);
    }


    function showError(left, right) {
        const message = 'RSSを読み込めませんでした。';

        left.replaceChildren();
        right.replaceChildren();

        const p1 = document.createElement('p');
        p1.className = 'top-rss-message';
        p1.textContent = message;

        const p2 = document.createElement('p');
        p2.className = 'top-rss-message';
        p2.textContent = message;

        left.appendChild(p1);
        right.appendChild(p2);
    }


    async function loadRss() {
        const left = document.getElementById('top-rss-59590');
        const right = document.getElementById('top-rss-59592');

        if (!left || !right) {
            return;
        }

        try {
            const response = await fetch(CONFIG.endpoint, {
                method: 'GET',
                mode: 'cors',
                credentials: 'omit',
                cache: 'no-store'
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();

            if (
                !data ||
                !data.groups ||
                !data.groups[CONFIG.leftGroup] ||
                !data.groups[CONFIG.rightGroup]
            ) {
                throw new Error('Invalid RSS data');
            }

            renderGroup(
                left,
                data.groups[CONFIG.leftGroup].items
            );

            renderGroup(
                right,
                data.groups[CONFIG.rightGroup].items
            );

        } catch (error) {
            console.error('RSS widget error:', error);

            showError(left, right);
        }
    }


    /*
     * DOM構築完了後に実行
     */
    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            loadRss,
            { once: true }
        );

    } else {

        loadRss();
    }

})();