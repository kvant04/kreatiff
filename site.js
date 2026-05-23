(function () {
    var links = [
        { href: "index.html#about", label: "О салоне", key: "about" },
        { href: "uslugi.html", label: "Услуги", key: "uslugi" },
        { href: "ceni.html", label: "Цены", key: "ceni" },
        { href: "otzivi.html", label: "Отзывы", key: "otzivi" },
        { href: "index.html#contacts", label: "Контакты", key: "contacts" },
    ];

    var tickerAspect = {
        about: 2013.64 / 60,
        main2: 2241.135 / 60,
        uslugi: 2241.135 / 60,
        ceni: 3007.735 / 60,
        otzivi: 2599.68 / 60,
    };

    var tickersByPage = {
        home: [
            { top: "21.51%", height: "1.16%", bar: "about" },
            { top: "71.15%", height: "1.16%", bar: "main2" },
        ],
        uslugi: [{ top: "8.72%", height: "2.59%", bar: "uslugi" }],
        ceni: [{ top: "8.05%", height: "2.39%", bar: "ceni" }],
        otzivi: [{ top: "4.72%", height: "1.4%", bar: "otzivi" }],
    };

    var current = document.body.getAttribute("data-page") || "home";
    var showAfter = 180;

    function makeTickerPiece(src, aspect) {
        var piece = document.createElement("object");
        piece.className = "ticker__piece";
        piece.type = "image/svg+xml";
        piece.data = src;
        piece.tabIndex = -1;
        if (aspect) {
            piece.style.aspectRatio = String(aspect);
        }
        return piece;
    }

    function createTicker(config) {
        var el = document.createElement("div");
        el.className = "ticker";
        el.setAttribute("aria-hidden", "true");
        el.style.top = config.top;
        el.style.height = config.height;

        var track = document.createElement("div");
        track.className = "ticker__track";

        var src = "public/ticker-bars/" + config.bar + ".svg";
        var aspect = tickerAspect[config.bar];
        track.appendChild(makeTickerPiece(src, aspect));
        var copy = makeTickerPiece(src, aspect);
        copy.setAttribute("aria-hidden", "true");
        track.appendChild(copy);

        el.appendChild(track);
        return el;
    }

    var pageWrap = document.querySelector(".page-wrap");
    if (pageWrap) {
        var list = tickersByPage[current];
        if (list) {
            list.forEach(function (config) {
                pageWrap.appendChild(createTicker(config));
            });
        }
    }

    var bar = document.createElement("nav");
    bar.className = "sticky-nav";
    bar.setAttribute("aria-label", "Быстрое меню");
    bar.hidden = true;

    links.forEach(function (item) {
        var a = document.createElement("a");
        a.href = item.href;
        a.textContent = item.label;
        if (
            (item.key === "about" && current === "home") ||
            item.key === current
        ) {
            a.classList.add("is-active");
            a.setAttribute("aria-current", "page");
        }
        bar.appendChild(a);
    });

    document.body.appendChild(bar);

    function updateBar() {
        var visible = window.scrollY > showAfter;
        bar.hidden = !visible;
        bar.classList.toggle("is-visible", visible);
    }

    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
    window.addEventListener("load", updateBar);
    updateBar();
})();
