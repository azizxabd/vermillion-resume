/*
  The panel you get by adding ?customize to the address: index.html?customize
  It previews colours and fonts, then gives you the lines to paste into resume.js.
  Nothing is saved, and it only appears with that address.
*/
(function () {
  var saved = window.RESUME.settings || {};
  var now = {
    theme: saved.theme || "vermillion",
    colors: Object.assign({}, saved.colors),
    headingFont: saved.headingFont || "",
    bodyFont: saved.bodyFont || "",
    paperSize: saved.paperSize,
    visualsInPdf: saved.visualsInPdf,
  };
  if (!window.RESUME_THEMES[now.theme]) now.theme = "vermillion";

  function el(tag, props, children) {
    var n = Object.assign(document.createElement(tag), props);
    n.append.apply(n, children || []);
    return n;
  }

  var palette, colorInputs = {};
  var code = el("textarea", { readOnly: true, rows: 5, spellcheck: false });
  code.setAttribute("aria-label", "Settings to paste into resume.js");

  function update() {
    palette = window.applyResumeSettings(now);
    Object.keys(colorInputs).forEach(function (k) { colorInputs[k].value = palette[k].toLowerCase(); });
    themes.childNodes.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.theme === now.theme)); });
    var colors = Object.keys(now.colors).filter(function (k) { return now.colors[k]; })
      .map(function (k) { return k + ": " + JSON.stringify(now.colors[k]); });
    code.value = [
      "theme: " + JSON.stringify(now.theme) + ",",
      "colors: {" + (colors.length ? " " + colors.join(", ") + " " : "") + "},",
      "headingFont: " + JSON.stringify(now.headingFont) + ",",
      "bodyFont: " + JSON.stringify(now.bodyFont) + ",",
    ].join("\n");
  }

  var themes = el("div", { className: "cz-themes" }, Object.keys(window.RESUME_THEMES).map(function (name) {
    var t = window.RESUME_THEMES[name];
    var b = el("button", { type: "button", onclick: function () { now.theme = name; now.colors = {}; update(); } }, [
      el("span", { className: "cz-swatch" }, [t.accent, t.paper, t.tint, t.dark].map(function (c) {
        var i = el("i"); i.style.background = c; return i;
      })), name,
    ]);
    b.dataset.theme = name;
    return b;
  }));

  var colors = el("div", { className: "cz-colors" }, ["accent", "paper", "tint", "dark"].map(function (k) {
    colorInputs[k] = el("input", { type: "color", oninput: function () { now.colors[k] = this.value.toUpperCase(); update(); } });
    return el("label", {}, [colorInputs[k], k]);
  }));

  function font(label, key, placeholder) {
    return el("label", { className: "cz-font" }, [label, el("input", {
      type: "text", value: now[key], placeholder: placeholder,
      onchange: function () { now[key] = this.value.trim(); update(); },
    })]);
  }

  var copy = el("button", { type: "button", className: "cz-copy", textContent: "Copy settings", onclick: function () {
    code.select();
    var done = function () { copy.textContent = "Copied. Paste into resume.js"; };
    var manual = function () { copy.textContent = document.execCommand("copy") ? "Copied. Paste into resume.js" : "Press Ctrl+C to copy"; };
    if (navigator.clipboard) navigator.clipboard.writeText(code.value).then(done, manual); else manual();
  } });

  var panel = el("details", { className: "customize", open: true }, [
    el("summary", { textContent: "Customize" }),
    themes, colors,
    font("Heading font", "headingFont", "Stoke"),
    font("Body font", "bodyFont", "Habibi"),
    el("p", { textContent: "Use any name from fonts.google.com. Then replace the same four lines under settings in resume.js:" }),
    code, copy,
  ]);
  panel.addEventListener("input", function () { copy.textContent = "Copy settings"; });
  document.body.append(panel);
  update();
})();
