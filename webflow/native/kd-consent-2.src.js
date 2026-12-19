/* KPI DRIVER cookie consent + GA4 click events (kd-consent-2 = kd-consent-1 with a compact full-width bar on phones).
   Works with the Consent Mode snippet in the site head, which loads GA4 (G-L5TPJY08PQ)
   with analytics_storage denied unless the visitor accepted before.
   - Shows a small banner (English on /, Spanish on /es) until the visitor clicks Accept or Decline.
   - Stores the choice in localStorage "kd-consent" ("granted" | "denied").
   - Adds "Cookie Settings" to the footer so the visitor can change it later.
   - Sends GA4 events for links with data-event (e.g. discovery_call_click, client_login_click). */
(function () {
  var KEY = "kd-consent";
  var d = document;
  var es = /^\/es(\/|$)/.test(location.pathname);
  var T = es ? {
    region: "Aviso de cookies",
    title: "Cookies",
    text: "Usamos cookies de Google Analytics para entender cómo se usa el sitio, solo si aceptas.",
    policy: "Política de privacidad",
    href: "/es/policies/privacy-policy",
    accept: "Aceptar",
    decline: "Rechazar",
    settings: "Configuración de cookies"
  } : {
    region: "Cookie notice",
    title: "Cookies",
    text: "We use Google Analytics cookies to understand how visitors use our site, only if you accept.",
    policy: "Privacy Policy",
    href: "/policies/privacy-policy",
    accept: "Accept",
    decline: "Decline",
    settings: "Cookie Settings"
  };

  function gt() { if (typeof window.gtag === "function") window.gtag.apply(null, arguments); }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function clearGaCookies() {
    var host = location.hostname, parts = host.split("."), doms = ["", host];
    if (parts.length > 1) doms.push("." + parts.slice(-2).join("."));
    d.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (n === "_ga" || n.indexOf("_ga_") === 0 || n === "_gid") {
        doms.forEach(function (dm) {
          d.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (dm ? "; domain=" + dm : "");
        });
      }
    });
  }

  var css = ".kdc{position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:70;width:min(460px,calc(100vw - 32px));box-sizing:border-box;padding:18px 20px;border:1px solid var(--line-strong,rgba(255,255,255,.2));border-radius:var(--radius,10px);background:var(--panel,#0d141d);color:var(--text,#e9eef5);box-shadow:0 12px 40px var(--shadow,rgba(0,0,0,.45));font-family:var(--font-body,inherit);font-size:var(--step--1,.875rem);line-height:1.5}" +
    ".kdc[hidden]{display:none}" +
    ".kdc__t{margin:0 0 14px}" +
    ".kdc__t strong{display:block;margin-bottom:4px;font-family:var(--font-display,inherit);font-size:1.125rem;letter-spacing:.04em;text-transform:uppercase}" +
    ".kdc__t a{color:inherit;text-decoration:underline;text-underline-offset:3px}" +
    ".kdc__b{display:grid;grid-template-columns:1fr 1fr;gap:10px}" +
    ".kdc__btn{min-height:44px;padding:10px 16px;border-radius:var(--radius-sm,6px);border:1px solid var(--line-strong,rgba(255,255,255,.2));background:var(--panel-2,#131c28);color:var(--text,#e9eef5);font-family:var(--font-display,inherit);font-weight:600;font-size:1rem;letter-spacing:.04em;text-transform:uppercase;cursor:pointer}" +
    ".kdc__btn:hover{border-color:var(--text,#e9eef5)}" +
    "@media (prefers-reduced-motion:no-preference){.kdc{animation:kdc-in .3s ease both}@keyframes kdc-in{from{opacity:0;transform:translateY(8px)}}}" +
    "@media (max-width:600px){.kdc{left:0;right:0;bottom:0;width:auto;border-radius:var(--radius,10px) var(--radius,10px) 0 0;border-width:1px 0 0;padding:12px max(16px,env(safe-area-inset-left,0px)) max(12px,env(safe-area-inset-bottom,0px));font-size:.8125rem;line-height:1.45}.kdc__t{margin:0 0 10px}.kdc__t strong{display:inline;margin:0 6px 0 0;font-size:1rem}.kdc__b{gap:8px}.kdc__btn{min-height:40px;padding:6px 12px;font-size:.9375rem}}" +
    "@media print{.kdc{display:none}}";

  var box, opener;

  function build() {
    if (box) return box;
    var st = d.createElement("style");
    st.textContent = css;
    d.head.appendChild(st);
    box = d.createElement("div");
    box.className = "kdc";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", T.region);
    box.hidden = true;
    box.innerHTML =
      '<p class="kdc__t"><strong>' + T.title + "</strong>" + T.text +
      ' <a href="' + T.href + '">' + T.policy + "</a></p>" +
      '<div class="kdc__b">' +
      '<button type="button" class="kdc__btn" data-kdc="denied">' + T.decline + "</button>" +
      '<button type="button" class="kdc__btn" data-kdc="granted">' + T.accept + "</button>" +
      "</div>";
    box.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-kdc]");
      if (b) choose(b.getAttribute("data-kdc"));
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && opener) { hide(); }
    });
    d.body.appendChild(box);
    return box;
  }

  function show(fromLink) {
    build();
    opener = fromLink || null;
    box.hidden = false;
    if (opener) {
      var cur = get();
      var b = box.querySelector('[data-kdc="' + (cur === "granted" ? "granted" : "denied") + '"]');
      (b || box.querySelector("button")).focus();
    }
  }

  function hide() {
    var hadFocus = box && box.contains(d.activeElement);
    if (box) box.hidden = true;
    if (hadFocus && opener) opener.focus();
    opener = null;
  }

  function choose(v) {
    var before = get();
    put(v);
    gt("consent", "update", { analytics_storage: v === "granted" ? "granted" : "denied" });
    if (v !== "granted") clearGaCookies();
    if (v === "granted" && before !== "granted") gt("event", "consent_granted");
    hide();
  }

  function addFooterLink() {
    var p = d.querySelector(".footer__bottom p");
    if (!p || p.querySelector("[data-kdc-open]")) return;
    var links = p.querySelectorAll('a[href*="policies/"]');
    var after = links.length ? links[links.length - 1] : null;
    var a = d.createElement("a");
    a.href = "#cookie-settings";
    a.setAttribute("role", "button");
    a.setAttribute("data-kdc-open", "");
    a.textContent = T.settings;
    a.addEventListener("click", function (e) { e.preventDefault(); show(a); });
    a.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Spacebar") { e.preventDefault(); show(a); }
    });
    var sep = d.createTextNode(" · ");
    if (after && after.parentNode === p) {
      p.insertBefore(sep, after.nextSibling);
      p.insertBefore(a, sep.nextSibling);
    } else {
      p.appendChild(sep);
      p.appendChild(a);
    }
  }

  /* GA4 events for tagged links: data-event="discovery_call_click" data-label="Hero" etc. */
  d.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-event]");
    if (!el) return;
    var ev = el.getAttribute("data-event");
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(ev)) return;
    gt("event", ev, {
      link_label: el.getAttribute("data-label") || (el.textContent || "").trim().slice(0, 100),
      link_url: el.href || "",
      transport_type: "beacon"
    });
  }, true);

  function init() {
    addFooterLink();
    var c = get();
    if (c !== "granted" && c !== "denied") show(null);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init);
  else init();
})();
