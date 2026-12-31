/*
  Builds the page from resume.js. You don't need to edit this file.
*/
(function () {
  var root = document.getElementById("resume");
  var isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  // Problems always go to the console. Visitors never see them; you do, on your own computer.
  function warn(message) {
    console.warn("[resume] " + message);
    if (!isLocal) return;
    var box = document.querySelector(".notice");
    if (!box) {
      box = el("div", "notice");
      box.append(el("strong", "", "Only you can see this. Something in resume.js needs a look:"), el("ul"));
      document.body.prepend(box);
    }
    box.querySelector("ul").append(el("li", "", message));
  }

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }
  function link(label, url, className) {
    var a = el("a", className, label);
    a.href = url;
    if (/^https?:/i.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  // Plain text, but keeps codes such as RS-485 on one line.
  function plain(text) {
    var f = document.createDocumentFragment();
    text.split(/(\b[A-Za-z]{1,5}-\d+\b)/).forEach(function (part, i) { f.append(i % 2 ? el("span", "nowrap", part) : part); });
    return f;
  }
  // **bold** and [label](url). Everything else is plain text, never HTML.
  function rich(tag, className, text) {
    var n = el(tag, className), re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g, last = 0, m;
    text = String(text);
    while ((m = re.exec(text))) {
      n.append(plain(text.slice(last, m.index)), m[1] ? el("strong", "", m[1]) : link(m[2], m[3]));
      last = re.lastIndex;
    }
    n.append(plain(text.slice(last)));
    return n;
  }
  function list(value, name) {
    if (value == null) return [];
    if (Array.isArray(value)) return value.filter(Boolean);
    warn("`" + name + "` should be a list: [ ... ]");
    return [];
  }

  // Catches misspelled or made-up option names, which would otherwise do nothing.
  var KNOWN = {
    resume: "settings name photo photoAlt intro status email phone links sections",
    settings: "theme colors headingFont bodyFont pdfButton pdfFile paperSize visualsInPdf language documentName",
    link: "label url",
    section: "title background entries cards",
    entry: "title url subtitle date place text points result current visual",
    card: "title text",
    visual: "type panel alt src position height name line items fillFrom caption axis",
  };
  function check(object, kind) {
    var known = KNOWN[kind].split(" ");
    Object.keys(object).forEach(function (k) {
      if (known.indexOf(k) < 0) {
        warn("`" + k + "` is not an option for " + ({ resume: "the top of resume.js", settings: "settings", entry: "an entry" }[kind] || "a " + kind) +
          (object.title || object.label ? ' ("' + (object.title || object.label) + '")' : "") + ". Choose from: " + known.join(", ") + ".");
      }
    });
  }

  function header(r, settings) {
    var head = el("header", "top"), wrap = el("div", "wrap top-inner");
    var who = el("div", "who"), nameRow = el("div", "name-row"), contact = el("div", "contact");

    var initials = String(r.name || "").split(",")[0].split(/\s+/).filter(Boolean).map(function (w) { return Array.from(w)[0]; });
    if (initials.length > 2) initials = [initials[0], initials[initials.length - 1]];
    var monogram = el("span", "photo monogram", initials.join("").toUpperCase());
    monogram.setAttribute("aria-hidden", "true");
    if (r.photo) {
      var img = el("img", "photo");
      img.alt = r.photoAlt || r.name || "";
      img.onerror = function () {
        warn('Could not find your photo "' + r.photo + '". Check the file name, including capital letters.');
        img.replaceWith(monogram);
      };
      img.src = r.photo;
      nameRow.append(img);
    } else if (r.photo !== false) {
      nameRow.append(monogram);
    }
    nameRow.append(el("h1", "", r.name));
    who.append(nameRow);
    if (r.intro) who.append(rich("p", "intro", r.intro));

    if (r.status) contact.append(el("span", "status", r.status));
    if (r.email) contact.append(link(r.email, "mailto:" + r.email));
    if (r.phone) contact.append(link(r.phone, "tel:" + String(r.phone).replace(/[^\d+]/g, "")));
    var links = list(r.links, "links");
    if (links.length) {
      var row = el("span", "links");
      links.forEach(function (l) { check(l, "link"); row.append(link(l.label, l.url || "#")); });
      contact.append(row);
    }
    var label = settings.pdfButton == null ? "Download PDF" : settings.pdfButton;
    if (label) {
      var button;
      if (settings.pdfFile) {
        button = link(label, settings.pdfFile, "button");
        button.setAttribute("download", "");
      } else {
        button = el("button", "button", label);
        button.type = "button";
        button.onclick = function () { window.print(); };
      }
      contact.append(button);
    }
    wrap.append(who);
    if (contact.childNodes.length) wrap.append(contact);
    head.append(wrap);
    return head;
  }

  function entry(e) {
    check(e, "entry");
    if (e.visual) check(e.visual, "visual");
    var a = el("article", "entry" + (e.current ? " current" : ""));
    var when = el("div", "when"), what = el("div", "what");
    if (e.date) when.append(el("span", "date", e.date));
    if (e.place) when.append(el("span", "place", e.place));

    var h = el("h3");
    h.append(e.url ? link(e.title, e.url) : e.title || "");
    what.append(h);
    if (e.subtitle) what.append(el("span", "subtitle", e.subtitle));
    if (e.text) what.append(rich("p", "", e.text));
    var points = list(e.points, "points");
    if (points.length) {
      var ul = el("ul");
      points.forEach(function (p) { ul.append(rich("li", "", p)); });
      what.append(ul);
    }

    var visual = e.visual ? window.resumeVisual(e.visual, warn) : null;
    var result = e.result ? rich("span", "result", e.result) : null;
    a.append(when, what);
    if (visual && result) what.append(result);
    if (visual || result) {
      var side = el("div", "side" + (visual ? " has-visual" : ""));
      side.append(visual || result);
      a.append(side);
    }
    return a;
  }

  function section(s) {
    check(s, "section");
    var bg = s.background || "paper";
    if (["paper", "tint", "dark"].indexOf(bg) < 0) {
      warn('There is no background "' + bg + '". Choose from: paper, tint, dark.');
      bg = "paper";
    }
    var sec = el("section", "section on-" + bg), wrap = el("div", "wrap");
    if (s.title) wrap.append(el("h2", "", s.title));
    list(s.entries, "entries").forEach(function (e) { wrap.append(entry(e)); });
    var cards = list(s.cards, "cards");
    if (cards.length) {
      var grid = el("div", "cards");
      cards.forEach(function (c) {
        check(c, "card");
        var card = el("div", "card");
        card.append(el("h3", "subtitle", c.title));
        if (c.text) card.append(rich("p", "", c.text));
        grid.append(card);
      });
      wrap.append(grid);
    }
    sec.append(wrap);
    return sec;
  }

  // Colours, fonts and paper size. Also used by the ?customize panel.
  function applySettings(settings) {
    var style = document.documentElement.style;
    var palette = window.resumePalette(settings.theme, settings.colors, warn);
    Object.keys(palette).forEach(function (k) {
      style.setProperty("--" + k.replace(/[A-Z]/g, function (c) { return "-" + c.toLowerCase(); }), palette[k]);
    });

    document.querySelectorAll("link[data-font]").forEach(function (l) { l.remove(); });
    [["heading", settings.headingFont], ["body", settings.bodyFont]].forEach(function (f) {
      var name = f[1] && String(f[1]).replace(/["\\;{}]/g, "").trim();
      if (!name) { style.removeProperty("--" + f[0] + "-font"); return; }
      var l = el("link");
      l.rel = "stylesheet";
      l.dataset.font = name;
      l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(name).replace(/%20/g, "+") + "&display=swap";
      document.head.append(l);
      style.setProperty("--" + f[0] + "-font", '"' + name + '", Georgia, serif');
    });

    var size = String(settings.paperSize || "letter").toLowerCase();
    if (size !== "letter" && size !== "a4") { warn('`paperSize` should be "letter" or "A4".'); size = "letter"; }
    var page = document.getElementById("page-size") || el("style");
    page.id = "page-size";
    page.textContent = "@page { size: " + size + "; }";
    document.head.append(page);
    document.body.classList.toggle("no-visuals-in-pdf", settings.visualsInPdf === false);
    return palette;
  }

  var r = window.RESUME;
  if (!r) {
    var err = window.RESUME_ERROR, box = el("div", "broken");
    box.append(
      el("h1", "", "resume.js has a typo"),
      el("p", "", err && err.line ? "Look at line " + err.line + ", or the line just above it. (" + err.message + ")"
        : "Press F12 and open the Console tab to see which line it is on."),
      el("p", "", "It is usually a missing comma at the end of a line, or a missing quote.")
    );
    root.replaceChildren(box);
    return;
  }

  var settings = r.settings || {};
  check(r, "resume");
  check(settings, "settings");
  applySettings(settings);
  document.documentElement.lang = settings.language || "en";
  if (r.name) document.title = r.name + " - " + (settings.documentName || "Resume"); // also the PDF's file name
  else warn("Add your `name`.");

  var main = el("main"), sections = list(r.sections, "sections");
  sections.forEach(function (s) { main.append(section(s)); });
  root.replaceChildren(header(r, settings), main);
  if (sections.length) document.body.classList.add("ends-" + (sections[sections.length - 1].background || "paper"));

  if (new URLSearchParams(location.search).has("customize")) {
    window.applyResumeSettings = applySettings;
    var script = el("script");
    script.src = "js/customize.js";
    document.body.append(script);
  }
})();
