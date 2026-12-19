/* Progressive enhancement for post bodies, plus the light/dark toggle.
 *
 * Image layout hints are written in plain Markdown as a URL fragment:
 *   ![Alt text](/photos/stones.jpg#right "Optional caption")
 * Hints: #left  #right  #center (default)  #wide  #full
 * Several images on consecutive lines (same paragraph) become a gallery row.
 */
(function () {
  var HINTS = ["left", "right", "center", "wide", "full"];

  function hintOf(img) {
    var src = img.getAttribute("src") || "";
    var h = src.split("#")[1];
    return HINTS.indexOf(h) > -1 ? h : "center";
  }

  function onlyImages(p) {
    var imgs = [];
    for (var n = p.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && !n.textContent.trim()) continue;
      if (n.nodeType === 1 && n.tagName === "IMG") { imgs.push(n); continue; }
      if (n.nodeType === 1 && n.tagName === "BR") continue;
      return null;
    }
    return imgs.length ? imgs : null;
  }

  function figure(img, cls) {
    var fig = document.createElement("figure");
    if (cls) fig.className = cls;
    var title = img.getAttribute("title");
    img.removeAttribute("title");
    img.loading = "lazy";
    img.decoding = "async";
    fig.appendChild(img);
    if (title) {
      var cap = document.createElement("figcaption");
      cap.textContent = title;
      fig.appendChild(cap);
    }
    return fig;
  }

  function enhance(root) {
    root.querySelectorAll("p").forEach(function (p) {
      var imgs = onlyImages(p);
      if (!imgs) return;
      if (imgs.length === 1) {
        p.replaceWith(figure(imgs[0], "align-" + hintOf(imgs[0])));
        return;
      }
      var row = document.createElement("div");
      row.className = "gallery align-" + (hintOf(imgs[0]) === "full" ? "full" : "wide");
      imgs.forEach(function (img) {
        var f = figure(img, "");
        var size = function () {
          if (img.naturalWidth) f.style.flexGrow = (img.naturalWidth / img.naturalHeight).toFixed(3);
        };
        img.complete ? size() : img.addEventListener("load", size);
        row.appendChild(f);
      });
      p.replaceWith(row);
    });
  }

  /* Light/dark toggle: overrides the system setting and is remembered */
  function themeToggle() {
    var tt = document.querySelector(".theme-toggle");
    if (!tt) return;
    tt.addEventListener("click", function () {
      var root = document.documentElement;
      var current = root.getAttribute("data-theme") ||
        (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  document.querySelectorAll(".prose").forEach(enhance);
  themeToggle();
})();
