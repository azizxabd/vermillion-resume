/*
  The pictures beside an entry: image, illustration, nodes, bars and curves.
  You don't need to edit this file. The options are in docs/CUSTOMIZING.md.
*/
(function () {
  var SVG = "http://www.w3.org/2000/svg";

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }
  function svg(tag, attrs, text) {
    var n = document.createElementNS(SVG, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function drawing(viewBox, alt) {
    return svg("svg", { viewBox: viewBox, role: "img", "aria-label": alt });
  }
  function number(v) { return typeof v === "number" && isFinite(v); }

  var types = {
    image: function (v, warn) {
      var img = el("img", "picture");
      img.alt = v.alt || "";
      if (v.position) img.style.objectPosition = v.position;
      if (v.height) img.style.height = v.height + "px";
      img.onerror = function () { warn('Could not find the picture "' + v.src + '". Check the file name, including capital letters.'); };
      img.src = v.src || "";
      return img;
    },

    illustration: function (v, warn) {
      var all = window.RESUME_ILLUSTRATIONS || {};
      if (!Object.prototype.hasOwnProperty.call(all, v.name)) {
        warn('There is no illustration called "' + v.name + '" in js/illustrations.js.');
        return null;
      }
      var box = el("div");
      box.innerHTML = all[v.name];
      var s = box.querySelector("svg");
      if (!s) { warn('The illustration "' + v.name + '" is not SVG code.'); return null; }
      s.setAttribute("role", "img");
      s.setAttribute("aria-label", v.alt || v.name);
      return s;
    },

    // Labelled boxes joined by one line.
    nodes: function (v, warn, big) {
      var items = v.items || [], n = items.length;
      var longest = items.reduce(function (m, t) { return Math.max(m, String(t).length); }, 0);
      // Widest a box can be before it meets the next one on the same side.
      var room = n < 3 ? 500 : (1600 / (n - 1) - 12) / (1 + 2 / (n - 1));
      var scale = Math.min(big ? 1.6 : 1, (room - 24) / (longest * 11.5));
      var w = Math.max(132, longest * 11.5 * scale + 24), edge = Math.max(70, w / 2 + 4);
      var s = drawing("0 94 800 242", v.alt || items.join(", ") + (v.line ? " joined by " + v.line : " joined together"));
      var x = function (i) { return n < 2 ? 400 : edge + i * (800 - 2 * edge) / (n - 1); };
      s.append(svg("path", { d: "M4 215H796", stroke: "var(--panel-mark)", "stroke-width": 5 }));
      items.forEach(function (label, i) {
        var below = i % 2 === 0, y = below ? 300 : 130;
        s.append(
          svg("path", { d: "M" + x(i) + " 215V" + y, stroke: "var(--panel-soft)", "stroke-width": 2 }),
          svg("rect", { x: x(i) - w / 2, y: y - 31, width: w, height: 62, fill: "var(--panel-bg)", stroke: "var(--panel-fg)", "stroke-width": 2 }),
          svg("text", { x: x(i), y: y + 7 * scale, "text-anchor": "middle", "font-size": 21 * scale, fill: "var(--panel-fg)" }, label),
          svg("circle", { cx: x(i), cy: 215, r: 7, fill: "var(--panel-mark)" })
        );
      });
      if (v.line) { // centred between the first two parts, clear of the second one's connector
        var end = n < 2 ? 388 : x(1) - 12, size = Math.min(big ? 38 : 25, 25 * (end - 4) / (String(v.line).length * 13));
        var half = String(v.line).length * 13 * size / 50, mid = n < 2 ? 200 : (x(0) + x(1)) / 2;
        s.append(svg("text", { x: Math.min(mid, end - half), y: 202, "text-anchor": "middle", "font-size": size, fill: "var(--panel-soft)" }, v.line));
      }
      return s;
    },

    // Horizontal bars, each filled to a percentage.
    bars: function (v, warn) {
      var box = el("div", "bars" + (v.fillFrom === "right" ? " from-right" : ""));
      (v.items || []).forEach(function (item) {
        if (!number(item.percent)) warn('The bar "' + item.label + '" needs `percent`: a number from 0 to 100, without quotes.');
        var row = el("div", "bar" + (item.highlight ? " highlight" : ""));
        var top = el("div", "bar-top"), label = el("span", "", item.label);
        if (item.note) label.append(" ", el("span", "bar-note", item.note));
        top.append(label, el("span", "bar-value", item.value != null ? item.value : (item.percent || 0) + "%"));
        var track = el("div", "bar-track"), fill = el("div", "bar-fill");
        fill.style.width = Math.min(100, Math.max(0, number(item.percent) ? item.percent : 0)) + "%";
        track.append(fill);
        row.append(top, track);
        box.append(row);
      });
      if (v.caption) box.append(el("span", "bar-note bar-caption", v.caption));
      return box;
    },

    // Bell curves: a tall narrow one is consistent, a wide low one varies a lot.
    curves: function (v, warn, big) {
      var items = (v.items || []).filter(function (c) {
        var ok = number(c.average) && number(c.spread) && c.spread > 0;
        if (!ok) warn('The curve "' + c.label + '" needs `average` and `spread` as numbers, without quotes, with spread above 0.');
        return ok;
      });
      if (!items.length) return null;
      var axis = v.axis || [], REACH = 2.7, TOP = 64, BASE = 300;
      var ends = axis.concat.apply(axis, items.map(function (c) { return [c.average - REACH * c.spread, c.average + REACH * c.spread]; }));
      var lo = Math.min.apply(null, ends), hi = Math.max.apply(null, ends);
      var tightest = items.reduce(function (a, b) { return b.spread < a.spread ? b : a; });
      var X = function (value) { return 37 + (value - lo) / (hi - lo) * 729; };
      var height = function (c) { return (BASE - TOP) * tightest.spread / c.spread; };
      var s = drawing("0 40 800 300", v.alt || items.map(function (c) { return c.label + ": average " + c.average + ", spread " + c.spread; }).join("; "));
      var used = { start: [], end: [] }, labels = [];

      items.slice().sort(function (a, b) { return b.spread - a.spread; }).forEach(function (c) {
        var pts = [];
        for (var i = 0; i <= 64; i++) {
          var z = -REACH + 2 * REACH * i / 64;
          pts.push(X(c.average + z * c.spread).toFixed(1) + " " + (BASE - height(c) * Math.exp(-z * z / 2)).toFixed(1));
        }
        var color = c.highlight ? "var(--panel-mark)" : "var(--panel-soft)", d = "M" + pts.join("L");
        s.append(
          svg("path", { d: d + "Z", fill: color, "fill-opacity": c.highlight ? 0.16 : 0.22 }),
          svg("path", { d: d, fill: "none", stroke: color, "stroke-width": c.highlight ? 2.6 : 2.2 })
        );
        var text = String(c.label || ""), size, x, y, side;
        var gap = 0.65 * tightest.spread * 729 / (hi - lo) + 18, peak = X(tightest.average);
        var fit = function (space) { return Math.min(big ? 38 : 26, space / (text.length * 0.56)); };
        if (c === tightest) {            // beside its peak, on whichever side has room
          y = TOP + 32;
          var right = 796 - peak - gap, left = peak - gap - 4;
          side = fit(right) >= Math.min(26, fit(left)) ? "start" : "end";
          size = fit(side === "start" ? right : left);
          x = side === "start" ? peak + gap : peak - gap;
        } else {                         // above its curve, on the side away from the tallest one
          side = c.average >= tightest.average ? "end" : "start";
          x = side === "end" ? 796 : 4;
          size = fit(side === "end" ? 796 - peak - gap / 2 : peak - gap / 2 - 4);
          y = BASE - height(c) - 31;
          while (used[side].some(function (u) { return Math.abs(u - y) < 30; })) y -= 32;
          used[side].push(y);
        }
        labels.push(svg("text", { x: x, y: y, "text-anchor": side, "font-size": size, fill: c.highlight ? "var(--panel-mark-text)" : color }, text));
      });

      s.append(svg("path", { d: "M20 300H780", stroke: "var(--panel-line)", "stroke-width": 1.5 }));
      axis.forEach(function (t) {
        s.append(
          svg("path", { d: "M" + X(t) + " 300v6", stroke: "var(--panel-soft)" }),
          svg("text", { x: X(t), y: big ? 332 : 324, "text-anchor": "middle", "font-size": big ? 31 : 21, fill: "var(--panel-soft)" }, t)
        );
      });
      s.append.apply(s, labels);
      return s;
    },
  };

  window.resumeVisual = function (v, warn) {
    if (!Object.prototype.hasOwnProperty.call(types, v.type)) {
      warn('There is no visual type "' + v.type + '". Choose from: ' + Object.keys(types).join(", ") + ".");
      return null;
    }
    var content = types[v.type](v, warn);
    if (!content || v.type === "image") return content;
    var panel = v.panel || "dark";
    if (["accent", "dark", "light"].indexOf(panel) < 0) {
      warn('There is no panel "' + panel + '". Choose from: accent, dark, light.');
      panel = "dark";
    }
    var box = el("div", "panel panel-" + panel);
    box.append(content);
    if (v.type === "nodes" || v.type === "curves") {
      var forPdf = types[v.type](v, function () {}, true);
      content.classList.add("screen-only");
      forPdf.classList.add("pdf-only");
      box.append(forPdf);
    }
    return box;
  };
})();
