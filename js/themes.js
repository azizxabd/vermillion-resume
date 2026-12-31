/*
  Colour themes. Each one needs four colours:
    accent  header, dates, results      paper  main background
    tint    second background           dark   last section and dark panels
  Everything else (text, lines, hover) is worked out from those four, and
  adjusted until it is readable. Any worked-out colour can also be set by hand.
*/
window.RESUME_THEMES = {
  vermillion: {
    accent: "#C4261A", paper: "#F5ECDF", tint: "#E9DAC5", dark: "#1A1816",
    // Exact values from the original design.
    ink: "#1A1210", text: "#4A403A", muted: "#6A5F57", light: "#FFFBF4",
    onAccent: "#FFF6EC", onDark: "#F7F1E8", onDarkMuted: "#C4BCB2",
    accentOnTint: "#A81E13", accentOnDark: "#FF5A45",
    rule: "#CDBFAE", ruleOnTint: "#BFA98B", ruleOnDark: "#4A443E",
  },
  cobalt:   { accent: "#1F47B4", paper: "#F1F0EA", tint: "#DCDFE3", dark: "#141A2B" },
  forest:   { accent: "#1E6145", paper: "#F3F0E4", tint: "#DDE0CB", dark: "#15201B" },
  plum:     { accent: "#7A2450", paper: "#F6EDEA", tint: "#E8D5D3", dark: "#21141C" },
  marigold: { accent: "#F2A81D", paper: "#FAF3E3", tint: "#EFE0BF", dark: "#201B12" },
  graphite: { accent: "#33383D", paper: "#F4F3F0", tint: "#E2E0DB", dark: "#17191B" },
};

(function () {
  function rgb(hex) {
    var h = String(hex).trim().replace(/^#/, "");
    if (/^[0-9a-f]{3}$/i.test(h)) h = h.replace(/./g, "$&$&");
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); });
  }
  function mix(a, b, amount) { // amount 0 = a, 1 = b
    var x = rgb(a), y = rgb(b);
    return "#" + x.map(function (v, i) {
      return Math.round(v + (y[i] - v) * amount).toString(16).padStart(2, "0");
    }).join("").toUpperCase();
  }
  function luminance(hex) {
    var c = rgb(hex).map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  // Moves a colour towards black or white until text in it is readable on `bg`.
  // 4.5 is the WCAG AA contrast for normal text.
  function readable(color, bg, target) {
    var towards = contrast("#000000", bg) > contrast("#FFFFFF", bg) ? "#000000" : "#FFFFFF";
    for (var i = 0; i <= 20; i++) {
      var c = mix(color, towards, i / 20);
      if (contrast(c, bg) >= (target || 4.5)) return c;
    }
    return towards;
  }

  window.resumePalette = function (themeName, overrides, warn) {
    var themes = window.RESUME_THEMES;
    var name = themeName || "vermillion";
    if (!Object.prototype.hasOwnProperty.call(themes, name)) {
      warn('There is no theme called "' + name + '". Choose from: ' + Object.keys(themes).join(", ") + ".");
      name = "vermillion";
    }
    var base = themes[name], own = {};
    Object.keys(overrides || {}).forEach(function (k) {
      if (!overrides[k]) return;
      if (rgb(overrides[k])) own[k] = overrides[k];
      else warn('The colour "' + overrides[k] + '" for ' + k + ' should look like "#0B6E99".');
    });
    // If one of the four main colours changes, work the rest out again.
    var changed = ["accent", "paper", "tint", "dark"].some(function (k) { return own[k]; });
    var p = changed ? { accent: base.accent, paper: base.paper, tint: base.tint, dark: base.dark } : Object.assign({}, base);
    Object.assign(p, own);

    function fill(key, value) { if (!p[key]) p[key] = value; }
    var darkPage = luminance(p.paper) < 0.18;
    if (darkPage) { fill("ink", "#F3F1EC"); fill("onDark", "#F3F1EC"); }
    fill("light", mix(p.paper, "#FFFFFF", darkPage ? 0.06 : 0.7));
    fill("ink", readable(mix(p.dark, "#000000", 0.1), p.paper, 7));
    fill("text", readable(mix(p.ink, p.paper, 0.22), p.tint));
    fill("muted", readable(mix(p.ink, p.paper, 0.38), p.paper));
    var cream = mix(p.paper, "#FFFFFF", 0.5);
    fill("onAccent", contrast(cream, p.accent) >= 4.5 ? cream : readable(p.dark, p.accent));
    fill("onDark", readable(mix(p.paper, "#FFFFFF", 0.15), p.dark));
    fill("onDarkMuted", readable(mix(p.onDark, p.dark, 0.24), p.dark));
    fill("accentOnPaper", readable(p.accent, p.paper));
    fill("accentOnTint", readable(p.accent, p.tint));
    fill("accentOnLight", readable(p.accent, p.light));
    fill("accentOnDark", readable(mix(p.accent, "#FFFFFF", 0.15), p.dark, 7));
    fill("rule", mix(p.paper, p.ink, 0.18));
    fill("ruleOnTint", mix(p.tint, p.ink, 0.2));
    fill("ruleOnDark", mix(p.dark, p.onDark, 0.22));
    fill("onDarkDim", readable(mix(p.onDark, p.dark, 0.44), p.dark));
    fill("trackOnDark", mix(p.dark, p.onDark, 0.15));
    fill("onAccentMark", contrast(p.onAccent, "#000000") > contrast(p.onAccent, "#FFFFFF") ? mix(p.dark, "#000000", 0.4) : "#FFFFFF");
    fill("onAccentLine", mix(p.accent, p.onAccent, 0.45));
    fill("onAccentTrack", mix(p.accent, p.onAccent, 0.25));
    fill("buttonText", contrast(p.ink, p.onAccent) >= 4.5 ? p.ink : readable(p.paper, p.onAccent));
    // The PDF is on white paper, so a dark page needs dark text there.
    fill("printInk", darkPage ? readable(mix(p.dark, "#000000", 0.1), "#FFFFFF", 7) : p.ink);
    fill("printText", darkPage ? mix(p.printInk, "#FFFFFF", 0.22) : p.text);
    fill("printMuted", darkPage ? mix(p.printInk, "#FFFFFF", 0.38) : p.muted);
    fill("printAccent", readable(p.accentOnPaper, "#FFFFFF"));
    fill("printRule", darkPage ? "#D0CDC8" : p.rule);
    return p;
  };
})();
