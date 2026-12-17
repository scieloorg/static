/*! SciELO Cookie Policy v1.0.0 */
/*

Warning:
This script should preferably be included at the bottom of the page, before the </body> tag.

*/

"use strict";

var cookiePolicy = {

    version: "1.0.0",

    isActive: true,

    // Text Appearance
    bgColor: "#1f1f1f",
    textColor: "#ffffff",

    // Links in languages
    lnkPt: "https://www.scielo.org/pt/sobre-o-scielo/politica-de-privacidade/",
    lnkEn: "https://www.scielo.org/en/about-scielo/privacy-policy/",
    lnkEs: "https://www.scielo.org/es/sobre-el-scielo/politica-de-privacidad/",

    // Message in languages
    msgPt: "Este site usa cookies para garantir que você obtenha uma melhor experiência de navegação. Leia nossa ",
    msgEn: "This site uses cookies to ensure you get a better browsing experience. Read our ",
    msgEs: "Este sitio utiliza cookies para garantizar una mejor experiencia de navegación. Lea nuestra ",


    setCookie: function (cname, cvalue, exdays){
        var d = new Date();

        d.setTime(d.getTime() + (exdays*24*60*60*1000));
        var expires = "expires="+ d.toUTCString();

        document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
    },
    getCookie: function (cname) {
        var name = cname + "=";
        var decodedCookie = document.cookie;
        var ca = decodedCookie.split(';');

        for(var i = 0; i <ca.length; i++) {

            var c = ca[i];

            while (c.charAt(0) == ' ') {
                c = c.substring(1);
            }

            if (c.indexOf(name) == 0) {
                try { return decodeURIComponent(c.substring(name.length)); }
                    catch (error) { return c.substring(name.length); }
            }
        }
        return "";
    },
    languageParam: function (url) {
        var params = new URL(url, window.location.href).searchParams;
        return params.get("ilang") || params.get("lang") ||
            params.get("language") || params.get("lng") || false;
    },
    checkLanguageAtUrl: function () {
        var url = new URL(window.location.href);
        var parameter = cookiePolicy.languageParam(url.href);
        if (parameter) return parameter;
        if (url.hostname === "preprints.scielo.org") return false;
        var parts = url.pathname.split("/");
        for (var i = 1; i <= 2; i++) {
            if (/^(pt(?:[-_]br)?|en|es)$/i.test(parts[i] || "")) return parts[i];
        }
        return url.hostname === "blog.scielo.org" ? "pt-br" : false;
    },
    checkLanguageAtHtmlLang: function () {
        return document.documentElement.getAttribute("lang") || false;
    },
    hasParam: function () {
        return !!(document.currentScript && document.currentScript.src.indexOf("?") !== -1);
    },
    checkLanguageAtParam: function () {
        return document.currentScript && document.currentScript.src ?
            cookiePolicy.languageParam(document.currentScript.src) : false;
    },
    checkCookie: function (cname){
        var cookieName = cookiePolicy.getCookie(cname);

        // If there is no cookie accepting cookie policies, set it.
        if (!(cookieName != "" && cookieName != null)) {


            // Look for parameter in url
            if(cookiePolicy.checkLanguageAtUrl()){

                cookiePolicy.createElementCookieBar(cookiePolicy.checkLanguageAtUrl());

            // Else, look for parameter in script call
            }else if(cookiePolicy.checkLanguageAtParam()){

                cookiePolicy.createElementCookieBar(cookiePolicy.checkLanguageAtParam());

            // Else, look for "language" cookie
            }else if(cookiePolicy.getCookie("language")){

                cookiePolicy.createElementCookieBar(cookiePolicy.getCookie("language"));

            // Else, look for "lang" cookie
            }else if(cookiePolicy.getCookie("lang")){

                cookiePolicy.createElementCookieBar(cookiePolicy.getCookie("lang"));

            // Else, verify if is lang attribute on html tag. Only in preprints
            }else if(cookiePolicy.checkLanguageAtHtmlLang()){

                cookiePolicy.createElementCookieBar(cookiePolicy.checkLanguageAtHtmlLang());

            // Else, look for browser language
            }else{
                var userLang = navigator.language || navigator.userLanguage;

                if (userLang != "" && userLang != null) {
                    cookiePolicy.createElementCookieBar(userLang);

                /*
                 If there is no:

                    - language in URL
                    - language in script call parameter
                    - cookie language
                    - cookie lang
                    - browser language
                    - lang attribute on html tag
                */
                }else{
                    cookiePolicy.createElementCookieBar("en");
                }
            }
        }
    },
    clearCookie: function (cname){
        cookiePolicy.setCookie(cname, "no", -365);
    },
    checkIfIsArticle: function () {
        var bar = document.querySelector(".alert-cookie-notification");
        var active = !!(bar && !bar.hidden && bar.style.display !== "none");
        Array.prototype.forEach.call(document.querySelectorAll(
            ".floatingMenu,.floatingMenuMobile,.floatingMenuItem"
        ), function (item) {
            if (item.classList.contains("isCookiebarActive") !== active) {
                item.classList.toggle("isCookiebarActive", active);
            }
        });
    },
    createElementCookieBar: function (lang) {
        if (document.querySelector(".alert-cookie-notification")) return;
        lang = String(lang || "en").toLowerCase().replace(/_/g, "-").split("-")[0];
        if (lang !== "pt" && lang !== "es") lang = "en";
        var texts = {
            pt: { label: "Aviso de cookies", policy: "Política de Privacidade", newTab: "abre em nova aba" },
            en: { label: "Cookie notice", policy: "Privacy Policy", newTab: "opens in a new tab" },
            es: { label: "Aviso de cookies", policy: "Política de Privacidad", newTab: "se abre en una pestaña nueva" }
        }[lang];
        var div = document.createElement("div");
        div.className = "alert-cookie-notification";
        div.setAttribute("role", "region");
        div.setAttribute("aria-label", texts.label);
        div.setAttribute("lang", lang);
        div.style.cssText = "position:fixed;bottom:0;left:0;width:100%;box-sizing:border-box;" +
            "text-align:center;padding:13px 10px;z-index:1000;" +
            "font-family:var(--scielo-font-sans-serif,\"Noto Sans\",sans-serif);" +
            "font-weight:400;font-size:1rem;line-height:1.6;letter-spacing:.1px;overflow-wrap:anywhere;" +
            "max-height:50vh;overflow-y:auto;";
        div.style.backgroundColor = cookiePolicy.bgColor;
        div.style.color = cookiePolicy.textColor;
        div.appendChild(document.createTextNode(lang === "pt" ? cookiePolicy.msgPt :
            lang === "es" ? cookiePolicy.msgEs : cookiePolicy.msgEn));

        var policy = document.createElement("a");
        policy.textContent = texts.policy;
        policy.href = lang === "pt" ? cookiePolicy.lnkPt : lang === "es" ? cookiePolicy.lnkEs : cookiePolicy.lnkEn;
        policy.target = "_blank";
        policy.rel = "noopener noreferrer";
        policy.setAttribute("aria-label", texts.policy + " (" + texts.newTab + ")");
        policy.style.color = cookiePolicy.textColor;
        policy.style.textDecoration = "underline";
        div.appendChild(policy);
        div.appendChild(document.createTextNode("."));

        var button = document.createElement("button");
        button.type = "button";
        button.className = "btn btn-secondary";
        button.textContent = "OK";
        // Only component spacing is shared; colors and states come from the DS or fallback.
        button.style.margin = "5px 5px 5px 15px";
        div.appendChild(button);

        var style = document.createElement("style");
        var fallback = '.alert-cookie-notification[data-cookie-style="fallback"] .btn';
        var darkFallback = '.alert-cookie-notification[data-cookie-style="fallback"][data-cookie-theme="dark"] .btn';
        style.textContent = fallback + '{box-sizing:border-box;position:relative;display:inline-block;' +
            'font-family:inherit;font-size:1rem;font-weight:400;letter-spacing:.1px;white-space:nowrap;' +
            'text-align:center;vertical-align:middle;cursor:pointer;overflow:hidden;text-overflow:ellipsis;' +
            'height:2.5rem;line-height:1.25rem;padding:.625rem 1rem;border:1px solid #ccc;' +
            'border-radius:.25rem;color:#333;background:#fff;text-decoration:none;' +
            'background-position:center;transition:all .8s;}' +
            fallback + ':hover{background:#d9d9d9 radial-gradient(circle,transparent 1%,#d9d9d9 1%) center/15000%;}' +
            fallback + ':active{background-color:#808080;background-size:100%;transition:background 0s;}' +
            darkFallback + '{background-color:#c4c4c4;border-color:rgba(255,255,255,.3);}' +
            darkFallback + ':hover{background:#dcdcdc radial-gradient(circle,transparent 1%,#dcdcdc 1%) center/15000%;}' +
            darkFallback + ':active{background-color:#f9f9f9;background-size:100%;transition:background 0s;}' +
            '.alert-cookie-notification a:focus,.alert-cookie-notification button:focus' +
            '{outline:3px solid #fff!important;outline-offset:2px!important;box-shadow:0 0 0 6px #1f1f1f!important}' +
            '@media(prefers-reduced-motion:reduce){' + fallback + '{transition:none;}}' +
            '@media(forced-colors:active){.alert-cookie-notification a:focus,.alert-cookie-notification button:focus' +
            '{outline-color:Highlight!important;box-shadow:none!important}}';
        document.head.appendChild(style);

        var root = document.documentElement;
        var body = document.body;
        var originalPadding = body.style.paddingBottom;
        var originalScrollPadding = root.style.scrollPaddingBottom;
        var basePadding = parseFloat(getComputedStyle(body).paddingBottom) || 0;
        var baseScrollPadding = parseFloat(getComputedStyle(root).scrollPaddingBottom) || 0;
        var lastFocus = null;
        var focusSuspended = false;
        var accepted = false;
        var frame = null;
        var resizeObserver;
        var mutationObserver;
        var headObserver;
        var fontStylesheet;
        var colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

        function updateDesignSystem() {
            // Bootstrap alone does not define this SciELO-specific token.
            var hasDS = !!getComputedStyle(root).getPropertyValue("--scielo-font-sans-serif").trim();
            var mode = hasDS ? "design-system" : "fallback";
            if (div.getAttribute("data-cookie-style") !== mode) div.setAttribute("data-cookie-style", mode);
            var themedAncestor = div.closest(".scielo__theme--dark,.scielo__theme--light");
            var dark = themedAncestor ? themedAncestor.classList.contains("scielo__theme--dark") : colorScheme.matches;
            var theme = dark ? "dark" : "light";
            if (div.getAttribute("data-cookie-theme") !== theme) div.setAttribute("data-cookie-theme", theme);
            if (!hasDS && !fontStylesheet) {
                // Match the DS typeface even on sites that do not load its stylesheet.
                fontStylesheet = document.createElement("link");
                fontStylesheet.rel = "stylesheet";
                fontStylesheet.href = "https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400&display=swap";
                document.head.appendChild(fontStylesheet);
            }
        }

        function modalIsOpen() {
            if (body.classList.contains("modal-open")) return true;
            return Array.prototype.some.call(document.querySelectorAll(
                '.modal.show,.modal.in,dialog[open],[role="dialog"][aria-modal="true"],[role="alertdialog"][aria-modal="true"]'
            ), function (modal) {
                return modal.getAttribute("aria-hidden") !== "true" &&
                    modal.getClientRects().length && getComputedStyle(modal).visibility !== "hidden";
            });
        }
        function ensureFocusVisible() {
            var active = document.activeElement;
            if (div.hidden || !active || div.contains(active) || active === body || active === root) return;
            var rect = active.getBoundingClientRect();
            var limit = div.getBoundingClientRect().top - 8;
            if (rect.bottom > limit) {
                window.scrollBy({ top: Math.min(rect.bottom - limit, rect.top - 8), behavior: "instant" });
                rect = active.getBoundingClientRect();
                // Fixed controls cannot move with document scrolling. Suspend the notice
                // while such a control is focused rather than covering it.
                if (rect.bottom > limit) {
                    focusSuspended = true;
                    div.hidden = true;
                    div.style.display = "none";
                    body.style.paddingBottom = originalPadding;
                    root.style.scrollPaddingBottom = originalScrollPadding;
                    cookiePolicy.checkIfIsArticle();
                }
            }
        }
        function updateLayout() {
            frame = null;
            if (accepted) return;
            updateDesignSystem();
            var hidden = modalIsOpen() || focusSuspended;
            div.hidden = hidden;
            // Inline display prevents external alert styles from overriding the hidden attribute.
            div.style.display = hidden ? "none" : "block";
            var height = hidden ? 0 : Math.ceil(div.getBoundingClientRect().height);
            body.style.paddingBottom = height ? (basePadding + height) + "px" : originalPadding;
            root.style.scrollPaddingBottom = height ? (baseScrollPadding + height + 8) + "px" : originalScrollPadding;
            cookiePolicy.checkIfIsArticle();
            ensureFocusVisible();
        }
        function scheduleLayout() {
            if (!accepted && frame === null) frame = window.requestAnimationFrame(updateLayout);
        }
        function onFocus(event) {
            focusSuspended = false;
            if (!div.contains(event.target)) lastFocus = event.target;
            scheduleLayout();
        }
        button.addEventListener("click", function () {
            cookiePolicy.setCookie("cookie-policy-accepted", "yes", 365);
            var restoreFocus = div.contains(document.activeElement);
            accepted = true;
            div.hidden = true;
            div.style.display = "none";
            body.style.paddingBottom = originalPadding;
            root.style.scrollPaddingBottom = originalScrollPadding;
            if (frame !== null) window.cancelAnimationFrame(frame);
            if (resizeObserver) resizeObserver.disconnect();
            mutationObserver.disconnect();
            headObserver.disconnect();
            document.removeEventListener("load", scheduleLayout, true);
            if (colorScheme.removeEventListener) colorScheme.removeEventListener("change", scheduleLayout);
            window.removeEventListener("resize", scheduleLayout);
            document.removeEventListener("focusin", onFocus);
            cookiePolicy.checkIfIsArticle();
            if (restoreFocus) {
                var destination = lastFocus && document.contains(lastFocus) && lastFocus.getClientRects().length ?
                    lastFocus : document.querySelector('main,[role="main"],h1') || body;
                var oldTabindex = destination.getAttribute("tabindex");
                if (destination.tabIndex < 0) destination.setAttribute("tabindex", "-1");
                destination.focus({ preventScroll: true });
                if (oldTabindex === null) destination.removeAttribute("tabindex");
                else destination.setAttribute("tabindex", oldTabindex);
            }
        });
        document.body.appendChild(div);
        document.addEventListener("focusin", onFocus);
        window.addEventListener("resize", scheduleLayout);
        mutationObserver = new MutationObserver(scheduleLayout);
        mutationObserver.observe(body, { subtree: true, childList: true, attributes: true,
            attributeFilter: ["class", "aria-hidden", "aria-modal", "open"] });
        headObserver = new MutationObserver(scheduleLayout);
        headObserver.observe(document.head, { subtree: true, childList: true, characterData: true });
        document.addEventListener("load", scheduleLayout, true);
        if (colorScheme.addEventListener) colorScheme.addEventListener("change", scheduleLayout);
        if (window.ResizeObserver) {
            resizeObserver = new ResizeObserver(scheduleLayout);
            resizeObserver.observe(div);
        }
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleLayout);
        updateLayout();
    },
    Init: function (){

        if(cookiePolicy.isActive){
            cookiePolicy.checkCookie("cookie-policy-accepted");
        }else{
            cookiePolicy.clearCookie("cookie-policy-accepted");
        }

    }
}

cookiePolicy.Init();
