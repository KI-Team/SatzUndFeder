/* SPDX-License-Identifier: GPL-3.0-or-later */
"use strict";
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// build/v079/src/legacy.js
var require_legacy = __commonJS({
  "build/v079/src/legacy.js"(exports2, module2) {
    var BUILTINS = {
      page: "paper, width, height, margin, numbering, header, footer",
      text: "font, size, fill, weight, style, lang, body",
      par: "leading, spacing, justify, first-line-indent",
      image: "path, width, height, fit, alt",
      figure: "body, caption, kind, supplement, numbering",
      table: "columns, rows, inset, align, stroke, fill, children",
      grid: "columns, rows, gutter, align, children",
      align: "alignment, body",
      block: "width, height, inset, fill, stroke, body",
      rect: "width, height, fill, stroke, radius, body",
      circle: "radius, fill, stroke, body",
      line: "start, end, length, angle, stroke",
      heading: "level, numbering, outlined, body",
      list: "marker, spacing, indent, children",
      enum: "numbering, start, children",
      terms: "separator, children",
      link: "dest, body",
      ref: "target, supplement",
      label: "name",
      cite: "key, supplement, style",
      bibliography: "path, style, title",
      outline: "title, target, depth",
      strong: "body",
      emph: "body",
      underline: "body",
      strike: "body",
      raw: "text, lang, block",
      math: "Mathematikmodul",
      equation: "block, numbering, body",
      pagebreak: "weak, to",
      linebreak: "justify",
      h: "amount, weak",
      v: "amount, weak",
      box: "width, height, inset, body",
      stack: "dir, spacing, children",
      columns: "count, gutter, body",
      rotate: "angle, origin, body",
      scale: "x, y, origin, body",
      rgb: "red, green, blue, alpha",
      luma: "lightness",
      range: "start, end, step",
      str: "value",
      int: "value",
      float: "value",
      repr: "value",
      type: "value",
      assert: "condition, message",
      panic: "values",
      datetime: "year, month, day, hour, minute, second",
      counter: "key",
      state: "key, init",
      query: "target",
      locate: "selector",
      measure: "body",
      context: "Kontextausdruck",
      let: "Variable oder Funktion definieren",
      set: "Standardparameter setzen",
      show: "Darstellungsregel definieren",
      include: "Dateipfad",
      import: "Dateipfad oder Paket",
      if: "Bedingung",
      else: "Alternativzweig",
      for: "Variable in Sammlung",
      while: "Bedingung",
      return: "R\xFCckgabewert",
      break: "Schleife verlassen",
      continue: "N\xE4chster Schleifendurchlauf"
    };
    var SNIPPETS = { "A4-Dokument": '#set page(paper: "a4", margin: 2cm)\n#set text(lang: "de", size: 11pt)\n\n= Titel\n\n', "Abbildung": '#figure(\n  image("bild.png", width: 80%),\n  caption: [Bildbeschreibung],\n) <abbildung>', "Tabelle": "#table(\n  columns: 2,\n  [Spalte A], [Spalte B],\n  [Wert A], [Wert B],\n)", "Funktion": "#let name(body) = block(body)\n", "Einbindung": '#include "kapitel.typ"', "Import": '#import "vorlage.typ": *', "Liste": "- Erster Punkt\n- Zweiter Punkt", "Mathematik": "$ a^2 + b^2 = c^2 $" };
    module2.exports = { BUILTINS, SNIPPETS };
  }
});

// build/v079/src/letter.typ
var require_letter = __commonJS({
  "build/v079/src/letter.typ"(exports2, module2) {
    module2.exports = '// DIN-Brief \u2013 A4, in Anlehnung an DIN 5008, Form B.\n// Als vollst\xE4ndige Vorlage in ein leeres Dokument einf\xFCgen.\n#let absender = [Vorname Nachname]\n#let strasse = [Musterstra\xDFe 1]\n#let ort = [12345 Musterstadt]\n#let empfaenger = [\n  Firma oder Name \\\n  Abteilung oder Ansprechperson \\\n  Beispielstra\xDFe 2 \\\n  54321 Beispielstadt\n]\n#set text(lang: "de", size: 11pt)\n#set page(\n  paper: "a4",\n  margin: (left: 25mm, right: 20mm, top: 25mm, bottom: 20mm),\n  background: context if counter(page).get().first() == 1 {\n    place(top + left, dx: 25mm, dy: 16mm, text(size: 16pt, weight: "bold", absender))\n    place(top + left, dx: 20mm, dy: 45mm, block(width: 85mm, height: 45mm, inset: (left: 5mm))[\n      #text(size: 8pt)[#absender \xB7 #strasse \xB7 #ort]\n    ])\n    place(top + left, dx: 25mm, dy: 62.7mm, block(width: 80mm, empfaenger))\n    for y in (105mm, 210mm) {\n      place(top + left, dx: 5mm, dy: y, line(length: 5mm, stroke: 0.4pt))\n    }\n  },\n)\n#set par(justify: false)\n#v(73mm, weak: false)\n#align(right)[Musterstadt, #datetime.today().display("[day].[month].[year]")]\n\n#strong[Betreff des Schreibens]\n\nSehr geehrte Damen und Herren,\n\nhier steht Ihr Brieftext.\n\nMit freundlichen Gr\xFC\xDFen\n\n#v(8mm)\n#absender\n';
  }
});

// build/v079/src/formats.js
var require_formats = __commonJS({
  "build/v079/src/formats.js"(exports2, module2) {
    "use strict";
    var { SNIPPETS } = require_legacy();
    var formatGroups = [
      { label: "Zeichen", icon: "type", actions: [
        ["Fett", "bold", "#strong[\xA6Text\xA6]"],
        ["Kursiv", "italic", "#emph[\xA6Text\xA6]"],
        ["Unterstrichen", "underline", "#underline[\xA6Text\xA6]"],
        ["Durchgestrichen", "strikethrough", "#strike[\xA6Text\xA6]"],
        ["Schriftgr\xF6\xDFe", "type", "#text(size: 14pt)[\xA6Text\xA6]"],
        ["Textfarbe", "palette", '#text(fill: rgb("#2457a7"))[\xA6Text\xA6]'],
        ["Hochgestellt", "superscript", "#super[\xA6Text\xA6]"],
        ["Tiefgestellt", "subscript", "#sub[\xA6Text\xA6]"],
        ["Link", "link", '#link("https://example.org")[\xA6Linktext\xA6]'],
        ["Gleichung", "sigma", "$ \xA6a + b\xA6 $"],
        ["Quelltext", "code", "", "raw"],
        ["Horizontaler Abstand", "move-horizontal", "#h(\xA61em\xA6)"],
      ].map(([label, icon, template, kind]) => ({ label, icon, template, kind })) },
      { label: "Absatz", icon: "pilcrow", actions: [
        ["\xDCberschrift 1", "heading-1", "#heading(level: 1)[\xA6Titel\xA6]"],
        ["\xDCberschrift 2", "heading-2", "#heading(level: 2)[\xA6Titel\xA6]"],
        ["\xDCberschrift 3", "heading-3", "#heading(level: 3)[\xA6Titel\xA6]"],
        ...["left", "center", "right"].map((v, i) => [["Linksb\xFCndig", "Zentriert", "Rechtsb\xFCndig"][i], "align-" + v, "#align(" + v + ")[\xA6Text\xA6]"]),
        ["Blocksatz", "align-justify", "#par(justify: true)[\xA6Text\xA6]"],
        ["Aufz\xE4hlung", "list", "- \xA6Eintrag\xA6", "lines"],
        ["Nummerierung", "list-ordered", "+ \xA6Eintrag\xA6", "lines"],
        ["Begriffsliste", "list-tree", "/ Begriff: \xA6Erkl\xE4rung\xA6", "block"],
        ["Zeilenumbruch", "corner-down-left", "#linebreak()"],
        ["Vertikaler Abstand", "move-vertical", "#v(\xA61em\xA6)"],
        ["Block", "square", "#block(inset: 8pt)[\xA6Text\xA6]"],
      ].map(([label, icon, template, kind]) => ({ label, icon, template, kind })) },
      { label: "Seite", icon: "file-text", actions: [
        ["Seitenumbruch", "file-plus", "#pagebreak()"],
        ["Zwei Spalten", "columns", "#columns(2)[\xA6Text\xA6]"],
        ["Inhaltsverzeichnis", "list-tree", "#outline()"],
        ["Raster", "grid", "#grid(columns: 2, [\xA6Links\xA6], [Rechts])"],
        ["Grafik", "image", '#image("\xA6bild.png\xA6", width: 80%)'],
        ["Textfeld", "box", "#box(inset: 4pt)[\xA6Text\xA6]"],
        ["Rechteck", "rectangle-horizontal", "#rect(inset: 4pt)[\xA6Text\xA6]"],
        ["Kreis", "circle", "#circle[\xA6A\xA6]"],
        ["Linie", "minus", "#line(length: \xA63cm\xA6)"],
        ["Stapel", "layers", "#stack(dir: ttb, [\xA6Oben\xA6], [Unten])"],
        ["Drehen", "rotate-cw", "#rotate(15deg)[\xA6Text\xA6]"],
        ["Skalieren", "maximize", "#scale(120%)[\xA6Text\xA6]"],
      ].map(([label, icon, template, kind]) => ({ label, icon, template, kind })) },
    ];
    var snippetIcons = ["file-text", "image", "table", "braces", "file-input", "download", "list", "sigma"];
    var snippets2 = Object.entries(SNIPPETS).map(([label, template], i) => ({ id: label, label, template, icon: snippetIcons[i], kind: "snippet" }));
    snippets2.push({ id: "DIN-Brief", label: "DIN-Brief", icon: "mail", kind: "snippet", template: require_letter() });
    function editFor2(action, selected, midLine = false, suffix = false) {
      const { template, kind } = action;
      if (kind === "raw") {
        const text = selected || "Code";
        const code = "#raw(" + JSON.stringify(text) + ")";
        return { insert: code, start: 6, end: code.length - 2 };
      }
      if (kind === "snippet" || !template.includes("\xA6")) {
        const insert = template;
        return { insert, start: insert.length, end: insert.length };
      }
      const [before, placeholder, after] = template.split("\xA6");
      let body = selected || placeholder;
      let prefix = before, tail = after;
      if (kind === "lines" || kind === "block") {
        if (midLine) prefix = "\n" + before;
        if (kind === "lines") body = body.replace(/\n(?=[\s\S])/g, "\n" + before);
        if (suffix && !body.endsWith("\n")) tail += "\n";
      }
      return { insert: prefix + body + tail, start: prefix.length, end: prefix.length + body.length };
    }
    module2.exports = { formatGroups, snippets: snippets2, editFor: editFor2 };
  }
});

// build/v079/src/context.js
var require_context = __commonJS({
  "build/v079/src/context.js"(exports2, module2) {
    "use strict";
    function maskSource(source) {
      const out = Array(source.length).fill(" ");
      let mode = "code", depth = 0, ticks = 0;
      for (let i = 0; i < source.length; i++) {
        const c = source[i], n = source[i + 1];
        if (mode === "line") {
          if (c === "\n") {
            mode = "code";
            out[i] = c;
          }
        } else if (mode === "block") {
          if (c === "/" && n === "*") {
            depth++;
            i++;
          } else if (c === "*" && n === "/") {
            if (--depth === 0) mode = "code";
            i++;
          } else if (c === "\n") out[i] = c;
        } else if (mode === "string") {
          out[i] = "";
          if (c === "\\") {
            if (i + 1 < source.length) out[++i] = "";
          } else if (c === '"') mode = "code";
        } else if (mode === "raw") {
          out[i] = "";
          if (c === "`") {
            let count = 1;
            while (source[i + count] === "`") count++;
            for (let j = 0; j < count; j++) out[i + j] = "";
            i += count - 1;
            if (count === ticks) mode = "code";
          }
        } else if (c === "/" && n === "/") {
          mode = "line";
          i++;
        } else if (c === "/" && n === "*") {
          mode = "block";
          depth = 1;
          i++;
        } else if (c === '"') {
          mode = "string";
          out[i] = "";
        } else if (c === "`") {
          mode = "raw";
          ticks = 1;
          while (source[i + ticks] === "`") ticks++;
          for (let j = 0; j < ticks; j++) out[i + j] = "";
          i += ticks - 1;
        } else if (c === "\\") {
          out[i] = "";
          if (i + 1 < source.length) out[++i] = "";
        } else out[i] = c;
      }
      return { text: out.join(""), mode };
    }
    let callee, rule;
    try {
      callee = new RegExp(String.raw`(?<=([\p{L}_][\p{L}\p{N}_-]*(?:\.[\p{L}_][\p{L}\p{N}_-]*)*)(\s*))`, "uy");
      rule = new RegExp(String.raw`(?<=\b(let|set)\s+)`, "uy");
    } catch { callee = null; }
    function findCall(source, cursor = source.length) {
      const prefix = source.slice(0, cursor);
      const masked = maskSource(prefix), s = masked.text;
      if (["line", "block", "raw"].includes(masked.mode)) return null;
      const root = { kind: "root", code: false, inline: false };
      const stack = [root];
      for (let i = 0; i < s.length; i++) {
        const c = s[i], parent = stack[stack.length - 1];
        const inCode = parent.code || parent.inline;
        if (c === "#") {
          parent.inline = true;
          continue;
        }
        if (c === "\n" || c === ";") {
          parent.inline = false;
          continue;
        }
        if (c === "[") {
          stack.push({ kind: "[", code: false, inline: false });
          continue;
        }
        if (c === "{" && inCode) {
          stack.push({ kind: "{", code: true });
          continue;
        }
        if (c === "(" && inCode) {
          let match, keyword;
          if (callee) {
            callee.lastIndex = i;
            match = callee.exec(s);
            if (match) {
              rule.lastIndex = i - match[1].length - match[2].length;
              keyword = rule.exec(s)?.[1];
            }
          } else {
            const before = s.slice(0, i);
            match = before.match(/([\p{L}_][\p{L}\p{N}_-]*(?:\.[\p{L}_][\p{L}\p{N}_-]*)*)\s*$/u);
            if (match) keyword = before.slice(0, match.index).match(/\b(let|set)\s+$/)?.[1];
          }
          stack.push({
            kind: "(",
            code: true,
            name: keyword === "let" ? null : match?.[1],
            open: i,
            argStart: i + 1,
            completed: [],
            setRule: keyword === "set"
          });
          continue;
        }
        if (c === "," && parent.kind === "(" && parent.name) {
          parent.completed.push(s.slice(parent.argStart, i));
          parent.argStart = i + 1;
          continue;
        }
        if (")]}".includes(c)) {
          const expected = { ")": "(", "]": "[", "}": "{" }[c];
          if (parent.kind === expected) {
            stack.pop();
            const up = stack[stack.length - 1];
            if (!up.code && up.inline && s[i + 1] !== "[" && s[i + 1] !== ".") up.inline = false;
          } else if (inCode) return null;
        }
      }
      const call = [...stack].reverse().find((f) => f.name);
      if (!call) return null;
      return {
        ...call,
        cursor,
        after: source.slice(cursor),
        argText: prefix.slice(call.argStart),
        cleanArg: s.slice(call.argStart),
        direct: stack[stack.length - 1] === call,
        lexicalMode: masked.mode
      };
    }
    var namedArgument = (text) => text.match(/^\s*([\p{L}_][\p{L}\p{N}_-]*)\s*:/u)?.[1] || null;
    function resolveCall(context, catalog) {
      if (!context) return null;
      const command = catalog[context.name];
      if (!command || command.keyword) return null;
      const params = command.params;
      const used = new Set(context.completed.map(namedArgument).filter(Boolean));
      const named = namedArgument(context.cleanArg);
      const positionalCount = context.completed.filter((v) => v.trim() && !namedArgument(v)).length;
      const spread = context.completed.some((v) => /^\s*\.\./.test(v));
      const positional = params.filter((p) => !used.has(p.name) && (p.kind === "positional" || p.kind === "both" || p.kind === "rest") && (!context.setRule || p.settable));
      const nextPosition = positional[positionalCount] || positional.find((p) => p.kind === "rest");
      const partial = context.direct && context.cleanArg.trim().match(/^[\p{L}_][\p{L}\p{N}_-]*$/u)?.[0];
      const candidates = params.filter((p) => (p.kind === "named" || p.kind === "both" || p.kind === "unknown") && !used.has(p.name) && (!context.setRule || p.settable !== false));
      let active = named ? params.find((p) => p.name === named) : partial ? candidates.find((p) => p.name.startsWith(partial)) || !spread && nextPosition : !spread && nextPosition;
      if (!active && !named && command.legacy && !spread) active = params[positionalCount];
      if (!active && !named && !spread && !command.legacy && !context.cleanArg.trim()) active = candidates[0];
      return { context, command, params, used, named, active: active || null, spread, candidates };
    }
    function parameterSuggestions2(resolved) {
      if (!resolved) return [];
      const { context: c, candidates, command } = resolved;
      if (command.legacy || !c.direct || !/^\s*(?:[,)]|$)/.test(c.after) || c.lexicalMode !== "code" || !/^\s*[\p{L}\p{N}_-]*$/u.test(c.cleanArg)) return [];
      const prefix = c.cleanArg.trim();
      const from = c.cursor - prefix.length;
      return candidates.filter((p) => p.name.startsWith(prefix)).map((p) => ({
        label: `${p.name}:`,
        detail: p.type,
        description: p.description,
        from,
        to: c.cursor,
        insert: `${p.name}: `
      }));
    }
    function valueSuggestions(resolved) {
      if (!resolved?.active || !resolved.named) return [];
      const { context: c, active } = resolved;
      if (!c.direct || c.lexicalMode !== "code" || !/^\s*(?:[,)]|$)/.test(c.after)) return [];
      const match = c.cleanArg.match(/^\s*[\p{L}_][\p{L}\p{N}_-]*\s*:\s*([\w.-]*)$/u);
      if (!match) return [];
      const prefix = match[1];
      return (active.values || []).filter((v) => v.startsWith(prefix)).map((value) => ({
        label: value,
        from: c.cursor - prefix.length,
        to: c.cursor,
        insert: value
      }));
    }
    module2.exports = { maskSource, findCall, resolveCall, parameterSuggestions: parameterSuggestions2, valueSuggestions };
  }
});

// build/v079/src/panel.js
var require_panel = __commonJS({
  "build/v079/src/panel.js"(exports2, module2) {
    "use strict";
    var { findCall, resolveCall, parameterSuggestions: parameterSuggestions2, valueSuggestions } = require_context();
    function el2(parent, tag, text, className) {
      const node = parent.ownerDocument.createElement(tag);
      if (text != null) node.textContent = text;
      if (className) node.className = className;
      parent.appendChild(node);
      return node;
    }
    var ParameterPanel2 = class {
      constructor(parent, getEditor, catalog) {
        this.getEditor = getEditor;
        this.catalog = catalog;
        this.node = el2(parent, "section", null, "typst-parameter-help");
        this.node.hidden = true;
        this.node.setAttribute("aria-label", "Typst-Parameterhilfe");
        this.dismissed = null;
        this.detailsOpen = false;
        this.node.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            this.hide();
            this.getEditor()?.focus();
          }
        });
      }
      resolve(state = this.getEditor()?.state) {
        if (!state || !state.selection.main.empty) return null;
        if (this.cachedState !== state) {
          this.cachedState = state;
          this.cachedCall = resolveCall(findCall(state.doc.toString(), state.selection.main.head), this.catalog);
        }
        return this.cachedCall;
      }
      hide() {
        const current = this.resolve();
        this.dismissed = current ? `${current.context.name}:${current.context.open}` : null;
        const visible = !this.node.hidden;
        this.node.hidden = true;
        return visible;
      }
      reset() {
        this.dismissed = null;
        this.node.hidden = true;
        this.node.replaceChildren();
      }
      update(state, force = false) {
        const resolved = this.resolve(state);
        if (!resolved) {
          this.reset();
          return false;
        }
        const key = `${resolved.context.name}:${resolved.context.open}`;
        if (force || this.dismissed !== key) this.dismissed = null;
        if (this.dismissed === key) {
          this.node.hidden = true;
          return false;
        }
        this.node.hidden = false;
        this.render(resolved);
        return true;
      }
      applySuggestion(suggestion, kind) {
        const editor = this.getEditor();
        const current = this.resolve();
        const fresh = (kind === "value" ? valueSuggestions(current) : parameterSuggestions2(current)).find((s) => s.label === suggestion.label);
        if (!editor || !fresh) return;
        editor.dispatch({
          changes: { from: fresh.from, to: fresh.to, insert: fresh.insert },
          selection: { anchor: fresh.from + fresh.insert.length },
          userEvent: "input.complete"
        });
        editor.focus();
      }
      render(r) {
        this.node.replaceChildren();
        const top = el2(this.node, "div", null, "typst-help-top");
        el2(top, "strong", `${r.context.name}(\u2026)`, "typst-help-title");
        const close = el2(top, "button", "Schlie\xDFen \xB7 Esc");
        close.type = "button";
        close.onclick = () => {
          this.hide();
          this.getEditor()?.focus();
        };
        el2(this.node, "p", r.command.description, "typst-help-description");
        const sig = el2(this.node, "div", null, "typst-signature");
        el2(sig, "span", `${r.context.name}(`);
        r.params.forEach((p, i) => {
          if (i) el2(sig, "span", ", ");
          const item = el2(
            sig,
            "span",
            `${p.kind === "rest" ? ".." : ""}${p.name}${["named", "both"].includes(p.kind) ? ":" : ""}`,
            p === r.active ? "typst-param-active" : ""
          );
          if (p === r.active) item.setAttribute("aria-current", "true");
        });
        el2(sig, "span", ")");
        const status = el2(this.node, "p", null, "typst-param-status");
        status.setAttribute("role", "status");
        status.textContent = r.active ? `Aktuell: ${r.active.name} \xB7 ${r.active.type}` : r.named ? `Parameter \u201E${r.named}\u201C ist nicht in der hinterlegten Signatur enthalten.` : r.spread ? "Nach ..args ist die Position nicht eindeutig bestimmbar." : "Kein eindeutiger aktueller Parameter.";
        if (r.active) {
          el2(this.node, "p", r.active.description, "typst-active-description");
          el2(this.node, "p", this.meta(r.active), "typst-param-meta");
        }
        const names = parameterSuggestions2(r), values = valueSuggestions(r);
        if (names.length || values.length) {
          const suggestions = el2(this.node, "div", null, "typst-parameter-suggestions");
          el2(suggestions, "span", values.length ? "Wert einf\xFCgen:" : "Parameter einf\xFCgen:");
          for (const s of values.length ? values : names) {
            const b = el2(suggestions, "button", s.label);
            b.type = "button";
            b.title = s.description || `Einf\xFCgen: ${s.insert}`;
            b.onclick = () => this.applySuggestion(s, values.length ? "value" : "name");
          }
        }
        const details = el2(this.node, "details");
        details.open = this.detailsOpen;
        el2(details, "summary", `Alle ${r.params.length} hinterlegten Parameter`);
        const list = el2(details, "dl", null, "typst-param-list");
        for (const p of r.params) {
          el2(list, "dt", `${p.name} \xB7 ${p.type}`);
          el2(list, "dd", `${p.description} ${this.meta(p)}`);
        }
        details.ontoggle = () => {
          if (details.isConnected) this.detailsOpen = details.open;
        };
        if (r.command.curated) el2(this.node, "small", "Kuratierte Auswahl. Weitere Parameter und versionsabh\xE4ngige Details:");
        if (r.command.legacy) el2(this.node, "small", "Kurzsignatur aus 0.4.0; Typen und Aufrufart sind nicht hinterlegt.");
        if (r.command.url) {
          const link = el2(this.node, "a", "Offizielle Typst-Dokumentation");
          link.href = r.command.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
      }
      meta(p) {
        const kind = { named: "benannt", positional: "positionsgebunden", both: "benannt oder positionsgebunden", rest: "wiederholbar", unknown: "Aufrufart nicht hinterlegt" }[p.kind];
        const required = p.required === true ? "Pflichtparameter" : p.required === false ? "optional" : "Pflichtstatus nicht hinterlegt";
        return `${kind} \xB7 ${required}${p.default !== void 0 ? ` \xB7 Standard: ${p.default}` : ""}`;
      }
      destroy() {
        this.node.remove();
      }
    };
    module2.exports = { ParameterPanel: ParameterPanel2, el: el2 };
  }
});

// build/v079/src/snippet-settings.js
var require_snippet_settings = __commonJS({
  "build/v079/src/snippet-settings.js"(exports2, module2) {
    "use strict";
    var { snippets: snippets2 } = require_formats();
    var { el: el2 } = require_panel();
    function validate2(entries) {
      if (!Array.isArray(entries) || entries.length > 256)
        throw Error("H\xF6chstens 256 Textbausteine sind m\xF6glich.");
      const names = /* @__PURE__ */ new Set(), ids = /* @__PURE__ */ new Set();
      let length = 0;
      return entries.map((item) => {
        if (!item || typeof item.id !== "string" || !item.id.length || item.id.length > 100 || ids.has(item.id))
          throw Error("Ung\xFCltige Bausteinkennung.");
        if (typeof item.label !== "string" || !item.label.trim() || item.label.length > 80 || /[\x00-\x1f\x7f]/.test(item.label))
          throw Error("Bitte einen einzeiligen Namen mit h\xF6chstens 80 Zeichen eingeben.");
        const label = item.label.trim();
        const key = label.normalize("NFC").toLocaleLowerCase("de");
        if (names.has(key)) throw Error("Dieser Bausteinname ist bereits vergeben.");
        if (typeof item.template !== "string" || !item.template.trim() || item.template.length > 131072)
          throw Error("Bitte Typst-Code mit h\xF6chstens 131.072 Zeichen eingeben.");
        length += item.template.length;
        if (length > 2097152) throw Error("Die Bausteinsammlung ist zu gro\xDF.");
        ids.add(item.id);
        names.add(key);
        return {
          id: item.id,
          label,
          template: item.template,
          kind: "snippet",
          icon: snippets2.find((s) => s.id === item.id)?.icon || "file-text"
        };
      });
    }
    function exportCsv(entries) {
      const quote = value => '"' + value.replace(/"/g, '""') + '"';
      const rows = entries.map(({id, label, template}) => [id, label, template].map(quote).join(";"));
      return "\uFEFF" + ["id;label;template", ...rows].join("\r\n") + "\r\n";
    }

    function importCsv(source) {
      const header = source.split(/[\r\n]/, 1)[0];
      const match = /^(?:"id"|id)([;,])(?:"label"|label)\1(?:"template"|template)$/.exec(header);
      if (!match) throw Error("CSV-Kopfzeile erwartet: id;label;template");
      const delimiter = match[1];
      const field = delimiter === ";"
        ? /(?:"((?:[^"]|"")*)"|([^;"\r\n]*))/y
        : /(?:"((?:[^"]|"")*)"|([^,"\r\n]*))/y;
      let pos = header.length;
      const entries = [];
      while (pos < source.length) {
        if (source[pos] === "\r") pos++;
        if (source[pos] === "\n") pos++;
        if (pos === source.length) break;
        if (entries.length >= 256) throw Error("Höchstens 256 Textbausteine sind möglich.");
        const cells = [];
        for (let column = 0; column < 3; column++) {
          field.lastIndex = pos;
          const cell = field.exec(source);
          if (!cell) throw Error("Ungültiges CSV-Feld.");
          cells.push(cell[1] === undefined ? cell[2] : cell[1].replace(/""/g, '"'));
          pos = field.lastIndex;
          if (column < 2 && source[pos++] !== delimiter)
            throw Error("Fehlendes Trennzeichen in Datensatz " + (entries.length + 1));
        }
        if (pos < source.length && source[pos] !== "\r" && source[pos] !== "\n")
          throw Error("Ungültiges Feldende in Datensatz " + (entries.length + 1));
        const [id, label, template] = cells;
        entries.push({id, label, template});
      }
      return entries;
    }

    function snippetSettings2(parent, plugin) {
      el2(parent, "h3", "Textbausteine");
      const select = el2(parent, "select");
      select.setAttribute("aria-label", "Textbaustein ausw\xE4hlen");
      const name = el2(parent, "input");
      name.type = "text";
      name.maxLength = 80;
      name.placeholder = "Name im Men\xFC";
      name.setAttribute("aria-label", "Name im Men\xFC");
      const code = el2(parent, "textarea");
      code.rows = 10;
      code.maxLength = 131072;
      code.spellcheck = false;
      code.setAttribute("aria-label", "Typst-Code");
      code.placeholder = "Typst-Code";
      const save = el2(parent, "button", "Baustein speichern");
      const status = el2(parent, "div");
      status.setAttribute("role", "status");
      const remove = el2(parent, "button", "Baustein endg\xFCltig l\xF6schen");
      const startLabel = el2(parent, "label", "Vorlage für neue Typst-Dokumente");
      const starter = el2(startLabel, "select");
      starter.setAttribute("aria-label", "Vorlage für neue Typst-Dokumente");
      function showStarters() {
        starter.replaceChildren();
        el2(starter, "option", "Leeres Dokument").value = "";
        for (const item of plugin.snippets) el2(starter, "option", item.label).value = item.id;
        starter.value = plugin.snippets.some(item => item.id === plugin.rawData.newDocumentSnippetId)
          ? plugin.rawData.newDocumentSnippetId : "";
      }
      starter.onchange = async () => {
        const id = starter.value;
        starter.disabled = true;
        try {
          await plugin.queueWrite(() => {
            const items = validate2(plugin.rawData.textSnippets ?? snippets2);
            if (id && !items.some(item => item.id === id)) throw Error("Der gewählte Baustein fehlt.");
            return { ...plugin.rawData, newDocumentSnippetId: id };
          });
          status.textContent = "Vorlage für neue Dokumente gespeichert.";
        } catch (e) {
          status.textContent = "Auswahl konnte nicht gespeichert werden: " + e.message;
        } finally {
          showStarters();
          starter.disabled = false;
        }
      };
      function load() {
        const item = plugin.snippets.find((s) => s.id === select.value);
        remove.disabled = !item;
        name.value = item?.label || "";
        code.value = item?.template || "";
        status.textContent = "";
      }
      function populate(id) {
        showStarters();
        select.replaceChildren();
        for (const item of plugin.snippets) el2(select, "option", item.label).value = item.id;
        el2(select, "option", "\uFF0B Neuer Textbaustein").value = "";
        select.value = id;
      }
      function refresh(id) {
        populate(id);
        load();
      }
      refresh(plugin.snippets[0]?.id || "");
      select.onchange = load;
      async function commit(deleting) {
        remove.disabled = save.disabled = select.disabled = name.disabled = code.disabled = true;
        try {
          if (deleting) {
            const selected = select.value;
            if (!selected) return;
            await plugin.deleteSnippet(selected);
            refresh(plugin.snippets[0]?.id || "");
            status.textContent = "Baustein gel\xF6scht.";
            return;
          }
          const id = select.value || Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join("");
          const entry = { id, label: name.value, template: code.value };
          await plugin.saveSnippet(entry);
          refresh(id);
          status.textContent = "Gespeichert. Der Baustein ist im Men\xFC verf\xFCgbar.";
        } catch (e) {
          status.textContent = String(e.message || e);
        } finally {
          save.disabled = select.disabled = name.disabled = code.disabled = false;
          remove.disabled = !select.value;
        }
      }
      save.onclick = () => commit(false);
      remove.onclick = () => commit(true);
      const transfer = el2(parent, "div", null, "typst-snippet-transfer");
      el2(transfer, "p", "Exportiert alle gespeicherten Bausteine als CSV oder JSON in den Vault. Beim Import bleiben vorhandene Kennungen und Namen erhalten.");
      const format = el2(transfer, "select");
      format.setAttribute("aria-label", "Exportformat");
      for (const ext of ["csv", "json"]) el2(format, "option", ext.toUpperCase()).value = ext;
      format.value = "csv";
      const exportButton = el2(transfer, "button", "Textbausteine exportieren");
      const importButton = el2(transfer, "button", "Textbausteine importieren");
      const picker = el2(transfer, "input");
      picker.type = "file";
      picker.accept = ".csv,.json,text/csv,application/json";
      picker.hidden = true;
      const feedback = el2(transfer, "div");
      feedback.setAttribute("role", "status");
      exportButton.onclick = async () => {
        exportButton.disabled = true;
        try {
          await plugin.writeQueue;
          if (plugin.settingsReadFailed || plugin.snippetDataInvalid)
            throw Error("Die gespeicherte Bausteinsammlung konnte nicht gelesen werden.");
          const entries = plugin.snippets.map(({ id, label, template }) => ({ id, label, template }));
          const extension = format.value === "json" ? "json" : "csv";
          const content = extension === "csv" ? exportCsv(entries) : JSON.stringify({ format: "satzfeder-textbausteine", version: 1, entries }, null, 2);
          const stamp = new Date().toISOString().replace(/[:.]/g, "-");
          const path = "SatzUndFeder-Textbausteine-" + stamp + "." + extension;
          await plugin.app.vault.create(path, content);
          feedback.textContent = "Im Vault gespeichert: " + path;
        } catch (e) {
          feedback.textContent = "Export fehlgeschlagen: " + e.message;
        } finally {
          exportButton.disabled = false;
        }
      };
      importButton.onclick = () => picker.click();
      picker.onchange = async () => {
        const file = picker.files[0];
        if (!file) return;
        importButton.disabled = true;
        try {
          if (file.size > 16 * 1024 * 1024) throw Error("Die Datei überschreitet 16 MiB.");
          const source = (await file.text()).replace(/^\uFEFF/, "");
          let imported;
          if (/\.json$/i.test(file.name)) {
            const data = JSON.parse(source);
            if (data?.format !== "satzfeder-textbausteine" || data.version !== 1)
              throw Error("Unbekanntes JSON-Format.");
            imported = data.entries;
          } else {
            imported = importCsv(source);
          }
          const entries = validate2(imported);
          let added = 0;
          await plugin.updateSnippets(items => {
            const ids = new Set(items.map(item => item.id));
            const names = new Set(items.map(item => item.label.normalize("NFC").toLocaleLowerCase("de")));
            for (const entry of entries) {
              if (ids.has(entry.id) || names.has(entry.label.normalize("NFC").toLocaleLowerCase("de"))) continue;
              items.push(entry);
              added++;
            }
            return items;
          });
          // Update the selector while preserving any unsaved edits in the form.
          const selected = select.value;
          populate(selected);
          feedback.textContent = added + " hinzugefügt, " + (entries.length - added) + " bereits vorhanden oder namensgleich.";
        } catch (e) {
          feedback.textContent = "Import fehlgeschlagen: " + e.message;
        } finally {
          picker.value = "";
          importButton.disabled = false;
        }
      };

    }
    module2.exports = { validate: validate2, snippetSettings: snippetSettings2 };
  }
});

// build/v079/src/highlighting.js
var require_highlighting = __commonJS({
  "build/v079/src/highlighting.js"(exports2, module2) {
    var { ViewPlugin, Decoration: Decoration2 } = require("@codemirror/view");
    var { RangeSetBuilder } = require("@codemirror/state");
    var TOKEN = /\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"(?:\\.|[^"\\])*"|^[^\S\r\n]*=+[^\S\r\n]+[^\n]*|#[\w-]+|\b(?:let|set|show|if|else|for|while|in|return|true|false|none|auto|import|include)\b|\b\d+(?:\.\d+)?(?:pt|cm|mm|in|em|deg|fr|%)?|@[\w-]+|<[\w-]+>|\$[^$\n]*\$|\b[\w-]+(?=\s*:)/gm;
    function decorations(view) {
      const b = new RangeSetBuilder();
      const s = view.state.doc.toString();
      TOKEN.lastIndex = 0;
      let m;
      while (m = TOKEN.exec(s)) {
        const t = m[0];
        const cls = t.startsWith("/") ? "comment" : t.startsWith('"') ? "string" : /^[^\S\r\n]*=/.test(t) ? "heading" : t.startsWith("#") ? "command" : /^\d/.test(t) ? "number" : t.startsWith("$") ? "math" : /^[<@]/.test(t) ? "reference" : "keyword";
        b.add(m.index, m.index + t.length, Decoration2.mark({ class: "typst-" + cls }));
      }
      return b.finish();
    }
    var highlighting2 = ViewPlugin.fromClass(class {
      constructor(v) {
        this.decorations = decorations(v);
      }
      update(u) {
        if (u.docChanged) this.decorations = decorations(u.view);
      }
    }, { decorations: (v) => v.decorations });
    module2.exports = { highlighting: highlighting2 };
  }
});

// build/v079/src/catalog.js
var require_catalog = __commonJS({
  "build/v079/src/catalog.js"(exports2, module2) {
    "use strict";
    var { BUILTINS } = require_legacy();
    var NAME = /^[\p{L}_][\p{L}\p{N}_-]*(?:\.[\p{L}_][\p{L}\p{N}_-]*)*$/u;
    var PARAM = /^[\p{L}_][\p{L}\p{N}_-]*$/u;
    var keywords = /* @__PURE__ */ new Set(["math", "context", "let", "set", "show", "include", "import", "if", "else", "for", "while", "return", "break", "continue"]);
    var p = (name, type, description, extra = {}) => ({ name, type, description, kind: "named", required: false, settable: true, ...extra });
    var pos = (name, type, description, extra = {}) => p(name, type, description, { kind: "positional", required: true, settable: false, ...extra });
    var fn = (description, route, params) => ({ description, url: `https://typst.app/docs/reference/${route}/`, params, curated: true });
    var tracks = "auto | int | relative | fraction | array";
    var rich = {
      image: fn("Bindet eine Bilddatei oder Bilddaten ein.", "visualize/image", [
        pos("source", "str | path | bytes", "Bildquelle; ein Dateipfad wird als erstes Argument ohne Parameternamen \xFCbergeben."),
        p("width", "auto | relative", "Breite des Bildes.", { default: "auto", values: ["80%", "5cm", "auto"] }),
        p("height", "auto | relative | fraction", "H\xF6he des Bildes.", { default: "auto", values: ["4cm", "auto"] }),
        p("fit", "str", "Anpassung an die angegebene Bildfl\xE4che.", { default: '"cover"', values: ['"cover"', '"contain"', '"stretch"'] }),
        p("alt", "none | str", "Textbeschreibung f\xFCr Menschen, die das Bild nicht sehen k\xF6nnen.", { default: "none", values: ["none", '"Bildbeschreibung"'] }),
        p("format", "auto | str | dictionary", "Bildformat; wird normalerweise selbst erkannt.", { default: "auto", values: ["auto", '"svg"', '"png"'] })
      ]),
      page: fn("Legt Papierformat, Seitenr\xE4nder und Seitenelemente fest.", "layout/page", [
        p("paper", "str", "Name eines Papierformats.", { kind: "both", default: '"a4"', values: ['"a4"', '"a5"', '"us-letter"'] }),
        p("width", "auto | length", "Seitenbreite; das Papierformat kann sie vorgeben.", { values: ["210mm", "auto"] }),
        p("height", "auto | length", "Seitenh\xF6he; das Papierformat kann sie vorgeben.", { values: ["297mm", "auto"] }),
        p("margin", "auto | relative | dictionary", "Seitenr\xE4nder, gemeinsam oder getrennt pro Seite.", { default: "auto", values: ["2cm", "(x: 2cm, y: 2.5cm)", "auto"] }),
        p("numbering", "none | str | function", "Muster oder Funktion f\xFCr die Seitenzahl.", { default: "none", values: ['"1"', '"1 / 1"', "none"] }),
        p("header", "none | auto | content", "Inhalt des Kopfbereichs.", { default: "none", values: ["[Kopfzeile]", "none"] }),
        p("footer", "none | auto | content", "Inhalt des Fu\xDFbereichs.", { default: "none", values: ["[Fu\xDFzeile]", "none"] }),
        p("flipped", "bool", "Vertauscht Breite und H\xF6he.", { default: "false", values: ["true", "false"] })
      ]),
      table: fn("Ordnet Inhalte in Tabellenzellen an.", "model/table", [
        p("columns", tracks, "Anzahl oder Breiten der Spalten.", { default: "()", values: ["2", "3", "(1fr, 2fr)"] }),
        p("rows", tracks, "Anzahl oder H\xF6hen der Zeilen.", { default: "()", values: ["auto", "(auto, auto)"] }),
        p("gutter", tracks, "Abstand zwischen Zeilen und Spalten.", { default: "()", values: ["0pt", "4pt"] }),
        p("inset", "relative | array | dictionary | function", "Abstand zwischen Zellinhalt und Zellrand.", { default: "5pt", values: ["5pt", "8pt"] }),
        p("align", "auto | alignment | array | function", "Ausrichtung der Zellinhalte.", { default: "auto", values: ["left", "center", "right", "auto"] }),
        p("stroke", "none | length | color | gradient | stroke | tiling | array | dictionary | function", "Darstellung der Zelllinien.", { values: ["none", "0.5pt"] }),
        p("fill", "none | color | gradient | tiling | array | function", "Hintergrund der Zellen.", { default: "none", values: ["none", "gray.lighten(80%)"] }),
        pos("children", "content", "Beliebig viele Zellinhalte ohne Parameternamen.", { kind: "rest", required: false })
      ]),
      figure: fn("Versieht einen Inhalt mit einer Abbildungsbeschriftung.", "model/figure", [
        pos("body", "content", "Inhalt der Abbildung, zum Beispiel image(...)."),
        p("caption", "none | content", "Beschriftung unter der Abbildung.", { default: "none", values: ["[Bildbeschreibung]", "none"] }),
        p("kind", "auto | str | function", "Gruppe, in der die Abbildung gez\xE4hlt wird.", { default: "auto", values: ["auto", "image", "table"] }),
        p("supplement", "none | auto | content | function", "Pr\xE4fix vor der Abbildungsnummer.", { default: "auto", values: ["auto", "[Abb.]", "none"] }),
        p("numbering", "none | str | function", "Nummerierungsmuster.", { default: '"1"', values: ['"1"', "none"] })
      ])
    };
    function legacyCommand(signature3, custom = false, keyword = false) {
      return {
        description: custom ? "Eigene Funktion aus data.json." : "Kurzsignatur aus Version 0.4.0.",
        legacy: true,
        keyword,
        signature: signature3,
        params: keyword ? [] : signature3.split(",").map((s) => s.trim()).filter((s) => PARAM.test(s)).map((name) => p(
          name,
          "nicht hinterlegt",
          "Zu diesem Parameter ist keine Beschreibung hinterlegt.",
          { kind: "unknown", required: null, settable: null }
        ))
      };
    }
    function normalizeCustom(value) {
      if (typeof value === "string") return legacyCommand(value, true);
      if (!value || typeof value !== "object" || !Array.isArray(value.params)) return null;
      const seen = /* @__PURE__ */ new Set(), params = [];
      for (const item of value.params) {
        if (!item || typeof item !== "object" || !PARAM.test(item.name || "") || seen.has(item.name)) return null;
        seen.add(item.name);
        const kind = ["named", "positional", "both", "rest"].includes(item.kind) ? item.kind : "named";
        params.push(p(
          item.name,
          typeof item.type === "string" ? item.type : "nicht hinterlegt",
          typeof item.description === "string" ? item.description : "Keine Beschreibung hinterlegt.",
          {
            kind,
            required: typeof item.required === "boolean" ? item.required : kind === "positional",
            settable: item.settable === true,
            ...typeof item.default === "string" ? { default: item.default } : {},
            values: Array.isArray(item.values) ? item.values.filter((v) => typeof v === "string").slice(0, 12) : []
          }
        ));
      }
      return { description: typeof value.description === "string" ? value.description : "Eigene Funktion aus data.json.", params, custom: true };
    }
    function createCatalog2(commands) {
      const catalog = /* @__PURE__ */ Object.create(null), warnings = [];
      for (const [name, signature3] of Object.entries(BUILTINS)) catalog[name] = legacyCommand(signature3, false, keywords.has(name));
      Object.assign(catalog, rich);
      if (commands != null && (typeof commands !== "object" || Array.isArray(commands))) warnings.push("commands muss ein JSON-Objekt sein.");
      else for (const [name, value] of Object.entries(commands || {})) {
        const normalized = NAME.test(name) && !["__proto__", "constructor", "prototype"].includes(name) && normalizeCustom(value);
        if (normalized) catalog[name] = normalized;
        else warnings.push(`Ung\xFCltiger eigener Befehl: ${name}`);
      }
      return { catalog, warnings };
    }
    function signature2(command) {
      return command.legacy ? command.signature : command.params.map((p2) => `${p2.kind === "rest" ? ".." : ""}${p2.name}${p2.kind === "named" || p2.kind === "both" ? ":" : ""}`).join(", ");
    }
    module2.exports = { createCatalog: createCatalog2, signature: signature2 };
  }
});

// build/v079/src/compiler.js
var require_compiler = __commonJS({
  "build/v079/src/compiler.js"(exports2, module2) {
    "use strict";
    var fs = require("fs");
    var path = require("path");
    var os = require("os");
    function diagnostics2(text) {
      return text.split(/\r?\n/).flatMap((line) => {
        const m = line.match(/^(.*?):(\d+):(\d+):\s*(error|warning):\s*(.*)$/);
        return m ? [{ file: m[1], line: +m[2], column: +m[3], severity: m[4], message: m[5] }] : [];
      });
    }
    function inside2(path2, root, target) {
      const r = path2.relative(root, target);
      return r !== "" && !path2.isAbsolute(r) && r !== ".." && !r.startsWith(".." + path2.sep);
    }
    function runCompiler2(executable, args, cwd, signal, timeout = 6e4) {
      const { spawn } = require("child_process");
      return new Promise((resolve, reject) => {
        let output = "", stdout = "", timed = false;
        const p = spawn(executable, args, { cwd, shell: false, signal, killSignal: "SIGKILL", stdio: ["ignore", "pipe", "pipe"] });
        const timer = setTimeout(() => {
          timed = true;
          p.kill("SIGKILL");
        }, timeout);
        p.stdout.on("data", (b) => stdout = (stdout + b.toString()).slice(-262144));
        p.stderr.on("data", (b) => output = (output + b.toString()).slice(-262144));
        p.once("error", (e) => {
          clearTimeout(timer);
          reject(e);
        });
        p.once("close", (code) => {
          clearTimeout(timer);
          if (timed) reject(Error("Compiler-Zeitlimit erreicht"));
          else resolve({ code, stdout, output, diagnostics: diagnostics2(output) });
        });
      });
    }
    function environment2() {
      return { flatpak: !!process.env.FLATPAK_ID || fs.existsSync("/.flatpak-info"), platform: process.platform, home: os.homedir() };
    }
    async function findCompiler2(config = "typst", signal, vault) {
      const env = environment2();
      if (config && config !== "typst" && !path.isAbsolute(config)) throw Error("Der Compilerpfad muss absolut sein.");
      const name = process.platform === "win32" ? "typst.exe" : "typst";
      const candidates = config && config !== "typst" ? [config] : [
        path.join(env.home, ".local", "bin", name),
        path.join(env.home, "bin", name),
        ...(process.env.PATH || "").split(path.delimiter).filter((dir) => path.isAbsolute(dir)).map((dir) => path.join(dir, name)),
        ...process.platform === "linux" ? ["/usr/local/bin/typst", "/usr/bin/typst"] : []
      ];
      const vaultRoot = vault && await fs.promises.realpath(vault);
      const errors = [];
      for (const candidate of new Set(candidates)) {
        let executable;
        try {
          executable = await fs.promises.realpath(candidate);
        } catch (e) {
          if (e.code !== "ENOENT") errors.push(candidate + ": " + e.message);
          continue;
        }
        if (vaultRoot && (inside2(path, vaultRoot, executable) || executable === vaultRoot)) {
          errors.push("Compiler im Vault gesperrt");
          continue;
        }
        if (signal?.aborted) throw Error("Abgebrochen");
        try {
          const r = await runCompiler2(executable, ["--version"], env.home, signal, 5e3);
          if (r.code === 0 && /^typst\s/m.test(r.stdout)) return { executable, version: r.stdout.trim(), ...env };
          errors.push(executable + ": " + (r.output || r.stdout || r.code));
        } catch (e) {
          errors.push(executable + ": " + e.message);
        }
      }
      throw Error("Typst nicht ausf\xFChrbar. " + (env.flatpak ? "Flatpak: Compiler nach ~/.local/bin kopieren. " : "") + errors.join("\n"));
    }
    async function projectPaths2(base, config, file) {
      base = await fs.promises.realpath(base);
      const resolve = (rel) => {
        if (path.isAbsolute(rel)) throw Error("Nur Vault-relative Pfade zul\xE4ssig");
        const p = path.resolve(base, rel);
        if (p !== base && !inside2(path, base, p)) throw Error("Pfad au\xDFerhalb des Vaults");
        return p;
      };
      const main = await fs.promises.realpath(resolve(config.main || file));
      const root = await fs.promises.realpath(config.root ? resolve(config.root) : base);
      if (root !== base && !inside2(path, base, root) || !inside2(path, root, main) || !main.endsWith(".typ")) throw Error("Ung\xFCltige Projektwurzel oder Hauptdatei");
      const outRel = config.output || path.relative(base, main).replace(/\.typ$/, ".pdf");
      if (!outRel.endsWith(".pdf")) throw Error("Ausgabe muss auf .pdf enden");
      const out = resolve(outRel), parent = await fs.promises.realpath(path.dirname(out));
      if (parent !== base && !inside2(path, base, parent)) throw Error("Ausgabe au\xDFerhalb des Vaults");
      return { base, resolve, main, root, outRel, out: path.join(parent, path.basename(out)), parent };
    }
    async function atomicPdf2(out, produce, current = () => true, check = false) {
      const dir = await fs.promises.mkdtemp(path.join(path.dirname(out), ".typst-tmp-"));
      const pdf = path.join(dir, "output.pdf");
      try {
        const result = await produce(pdf);
        if (result.code !== 0 || check || !current()) return { ...result, published: false };
        const entry = await fs.promises.lstat(pdf);
        if (!entry.isFile() || entry.size < 8) throw Error("Ung\xFCltige PDF-Ausgabe");
        const handle = await fs.promises.open(pdf, "r");
        try {
          const header = Buffer.alloc(5);
          const { bytesRead } = await handle.read(header, 0, 5, 0);
          if (bytesRead !== 5 || header.toString() !== "%PDF-") throw Error("Ung\xFCltige PDF-Ausgabe");
        } finally {
          await handle.close();
        }
        try {
          const st = fs.lstatSync(out);
          if (!st.isFile() || st.isSymbolicLink()) throw Error("Unsicheres Ausgabeziel");
        } catch (e) {
          if (e.code !== "ENOENT") throw e;
        }
        if (!current()) return { ...result, published: false };
        fs.renameSync(pdf, out);
        return { ...result, published: true };
      } finally {
        await fs.promises.rm(dir, { recursive: true, force: true });
      }
    }
    async function systemTest2(config, vault) {
      const info = await findCompiler2(config, void 0, vault);
      const dir = await fs.promises.mkdtemp(path.join(os.tmpdir(), "typst-test-"));
      try {
        const main = path.join(dir, "test.typ");
        await fs.promises.writeFile(main, "= Typst Test\n");
        const result = await atomicPdf2(path.join(dir, "test.pdf"), (pdf) => runCompiler2(info.executable, ["compile", "--root", dir, main, pdf], dir));
        if (!result.published) throw Error(result.output || "Testkompilierung fehlgeschlagen");
        return { ...info, test: "PDF erfolgreich" };
      } finally {
        await fs.promises.rm(dir, { recursive: true, force: true });
      }
    }
    module2.exports = { diagnostics: diagnostics2, inside: inside2, runCompiler: runCompiler2, environment: environment2, findCompiler: findCompiler2, projectPaths: projectPaths2, atomicPdf: atomicPdf2, systemTest: systemTest2 };
  }
});

// build/v079/src/new-tab.js
var require_new_tab = __commonJS({
  "build/v079/src/new-tab.js"(exports2, module2) {
    "use strict";
    var { setIcon: setIcon2 } = require("obsidian");
    function registerNewTabAction2(plugin, icon) {
      const workspace = plugin.app.workspace;
      const watched = /* @__PURE__ */ new Map();
      let active = true;
      function watch(leaf, root) {
        const doc = root.ownerDocument;
        const button = doc.createElement("button");
        button.type = "button";
        button.className = "mod-pill empty-state-action typst-new-tab-action";
        const mark = doc.createElement("span");
        mark.setAttribute("aria-hidden", "true");
        setIcon2(mark, icon);
        button.append(mark, "Neues Typst-Dokument");
        button.onclick = async () => {
          if (button.disabled || leaf.view.getViewType() !== "empty") return;
          button.disabled = true;
          try {
            await plugin.newTypst(leaf);
          } finally {
            button.disabled = false;
          }
        };
        function attach() {
          if (!active || leaf.view.getViewType() !== "empty") return;
          const list = root.querySelector(".empty-state-action-list, .empty-state-actions") || root.querySelector(".empty-state-container");
          if (list && button.parentNode !== list) list.appendChild(button);
        }
        const observer = new doc.defaultView.MutationObserver(attach);
        observer.observe(root, { childList: true, subtree: true });
        attach();
        return { root, stop() {
          observer.disconnect();
          button.remove();
        } };
      }
      function update() {
        if (!active) return;
        const leaves = new Set(workspace.getLeavesOfType("empty"));
        for (const [leaf, entry] of watched) {
          if (!leaves.has(leaf) || entry.root !== leaf.view.containerEl) {
            entry.stop();
            watched.delete(leaf);
          }
        }
        for (const leaf of leaves) {
          if (!watched.has(leaf)) watched.set(leaf, watch(leaf, leaf.view.containerEl));
        }
      }
      plugin.register(() => {
        active = false;
        for (const entry of watched.values()) entry.stop();
        watched.clear();
      });
      plugin.registerEvent(workspace.on("layout-change", update));
      plugin.registerEvent(workspace.on("active-leaf-change", update));
      workspace.onLayoutReady(update);
    }
    module2.exports = { registerNewTabAction: registerNewTabAction2 };
  }
});

// build/v079/src/save-as.js
var require_save_as = __commonJS({
  "build/v079/src/save-as.js"(exports2, module2) {
    "use strict";

    var { Modal: Modal2 } = require("obsidian");
    var { el: el2 } = require_panel();
    async function destination(vault, input) {
      let target = input.trim();
      const parts = target.split("/");
      if (parts.some((s) => !s || s.startsWith(".") || /[<>:"\\|?*\x00-\x1f]/.test(s) || /[ .]$/.test(s) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(s)))
        throw Error("Bitte einen g\xFCltigen Pfad innerhalb des Vaults eingeben.");
      if (!target.toLowerCase().endsWith(".typ")) target += ".typ";
      if (!require("obsidian").Platform.isDesktopApp) {
        const parentPath = parts.slice(0, -1).join("/");
        if (parentPath && !(vault.getAbstractFileByPath(parentPath) instanceof require("obsidian").TFolder))
          throw Error("Der Zielordner existiert noch nicht.");
        if (await vault.adapter.exists(target))
          throw Error("Der Name ist bereits vergeben. Bitte einen anderen Namen wählen.");
        return target;
      }
      const fs = require("fs/promises"), path = require("path");
      const base = await fs.realpath(vault.adapter.getBasePath());
      const parent = await fs.realpath(path.join(base, path.dirname(target))).catch((e) => {
        if (e.code === "ENOENT") throw Error("Der Zielordner existiert noch nicht.");
        throw e;
      });
      const relative = path.relative(base, parent);
      if (relative.split(path.sep).some((s) => s.startsWith(".")) || path.isAbsolute(relative))
        throw Error("Das Ziel muss in einem sichtbaren Ordner des Vaults liegen.");
      const full = path.join(parent, path.basename(target));
      try {
        await fs.lstat(full);
        throw Error("Der Name ist bereits vergeben. Bitte einen anderen Namen w\xE4hlen.");
      } catch (e) {
        if (e.code !== "ENOENT") throw e;
      }
      return target;
    }
    var SaveAs2 = class extends Modal2 {
      constructor(view) {
        super(view.app);
        this.view = view;
        this.source = view.file;
      }
      onOpen() {
        const box = this.contentEl;
        el2(box, "h2", "Speichern unter");
        const form = el2(box, "form");
        const label = el2(form, "label", "Dateipfad im Vault");
        const input = el2(label, "input");
        input.type = "text";
        input.required = true;
        input.value = this.source.path.replace(/\.typ$/i, " \u2013 Kopie.typ");
        el2(form, "p", "W\xE4hle einen vorhandenen Ordner. Die Endung .typ wird bei Bedarf erg\xE4nzt.");
        const status = el2(form, "div");
        status.setAttribute("role", "status");
        const save = el2(form, "button", "Speichern");
        save.type = "submit";
        input.focus();
        input.select();
        form.onsubmit = async (event) => {
          event.preventDefault();
          if (save.disabled) return;
          input.disabled = save.disabled = true;
          try {
            const { view, source } = this;
            const vault = view.app.vault;
            const target = await destination(vault, input.value);
            if (!view.editor || view.file !== source) throw Error("Das Ausgangsdokument ist nicht mehr ge\xF6ffnet.");
            const file = await vault.create(target, view.getViewData());
            this.close();
            if (view.file === source && view.editor) {
              try {
                await view.leaf.setViewState({ type: view.getViewType(), state: { file: file.path }, active: true });
              } catch {
                new (require("obsidian")).Notice("Datei gespeichert: " + file.path + ". Bitte im Vault \xF6ffnen.");
              }
            }
          } catch (e) {
            status.textContent = e.message || String(e);
          } finally {
            input.disabled = save.disabled = false;
          }
        };
      }
      onClose() {
        this.contentEl.replaceChildren();
      }
    };
    module2.exports = { SaveAs: SaveAs2, destination };
  }
});

// build/v079/src/logo.png
var require_logo = __commonJS({
  "build/v079/src/logo.png"(exports2, module2) {
    module2.exports = "data:image/png;base64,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pVptzIytygzp7Pe9+9SHP7zoLxFRq9f71tm/fcX7Pqq6bWcM9nrxNEil0BhyRP2+dpXdvv2T73zzO170nGJlWetARoCGyWR7ISFcap8ZDgr0GVZnSfNN0fBR2DVoshGb0AjRbH0gfp2wp8GYhfXRfm0Iou+qHdtoGUO1OmZbwqP4E5GR54InMXAW2ID7POUii8YPkeiYAUqvwdgezchcXBSbnmI6r86daFRudeGNTzvlw2989dpuu9q9YCunWi1jDNkqA2h12lpne/qj+xeXt62sjkDlc7N5twWuMhoVQLW4WO5ZeNeLnveZv3952V9QVAA5RNDGVP3+G5/9tKef+oTR6mreaitErCyMRgohn+qNlB4p1Z6d13lm9+z85N+89KlHHgErKxkgIipjEDBr5d3ZKZid0pkBqpuNSAGVSztedvIJpz78mOL++3NyyjkFAEqpTitftzbfuL61fm1mstGD2x5z7EP//hmn2uHQmDaaTkVICrGqdFlpRxpIAxgAQ6QQWvPz7bVr2mvXdNau7axf1964vr1+fZZlipxGRISWyXqtFhCBX8rlWyzqHgdbjL78htf884ufW+zZVe5Z0NYaRE3krKXKGq2yTjufm83XrsnnZk27TQgKUTlXbd8By8v//bq/e9dzn1as7DBQkgs7Q6IClQFqbOWwbl1nfj4z2pDTCrXW2mitlQFodzv5/HxrugegwLQcYdbrqbm5TruVVZUmqxVqY3SW6SwzrVZndgZnp7J2TgSoM6XzUeWO2HfjD9/xxjmkaudO45wiQiBrbW5Uq902Ostbne7aeZ3ranX5f974+medeBwMC6O1rglYVYagOzMN69dlnTagUaYNqtWbmob992tvWN9qt01VGms1gQZUCo3WWpu822vNzbfWzZu185k29ZqUkAyFEO5GRVBIxcruxxyx/4/f84713U65a5fSRrfbmGVEYFqtvNczOtOAWW+qNT+f5QZtWe3eOUX2e+9482OPPmK0uqDrxph6q07TqkblR1/58pc9++mjxUWFShujiFxZQmWzXkf3errTbW3Y0Fm3ttq5468e95gvv+ZvaXExI1KIGlARKKBOO9ftlslV5Xxwpk1eFOXDDzv07H/718P32VguLmpyBgBtBaXNe9187RozM6O6vWzNmvbGjXm7jVVRbdvWK4fffuvrTn3YEcXyTgMWUAHkqt2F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";
  }
});

// build/v079/src/main.js
var { Plugin, TextFileView, Notice, Modal, FuzzySuggestModal, TFile, normalizePath, PluginSettingTab, Setting, Platform, Menu, setIcon, addIcon, removeIcon } = require("obsidian");
var { EditorView, keymap, lineNumbers, highlightActiveLine, Decoration } = require("@codemirror/view");
var { EditorState, EditorSelection, Prec, StateEffect, StateField } = require("@codemirror/state");
var { defaultKeymap, history, historyKeymap } = require("@codemirror/commands");
var { autocompletion, completionKeymap, closeCompletion } = require("@codemirror/autocomplete");
var { bracketMatching } = require("@codemirror/language");
var { validate, snippetSettings } = require_snippet_settings();
var { highlighting } = require_highlighting();
var { createCatalog, signature } = require_catalog();
var { parameterSuggestions } = require_context();
var { ParameterPanel, el } = require_panel();
var { diagnostics, inside, runCompiler, findCompiler, projectPaths, atomicPdf, systemTest, environment } = Platform.isDesktopApp ? require_compiler() : {};
var { formatGroups, snippets, editFor } = require_formats();
var { registerNewTabAction } = require_new_tab();
var { SaveAs } = require_save_as();
var LOGO_ID = "typst-editor-document";
var LOGO_PATHS = "<path fill=\"#d59313\" fill-opacity=\"0.0275\" stroke=\"none\" d=\"M26 24h4v4h-4z\"/><path fill=\"#da990f\" fill-opacity=\"0.3647\" stroke=\"none\" d=\"M30 24h4v4h-4z\"/><path fill=\"#d89810\" fill-opacity=\"0.7804\" stroke=\"none\" d=\"M34 24h4v4h-4z\"/><path fill=\"#d79712\" fill-opacity=\"0.9725\" stroke=\"none\" d=\"M38 24h4v4h-4z\"/><path fill=\"#d79712\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M42 24h4v4h-4z\"/><path fill=\"#d79814\" fill-opacity=\"0.9216\" stroke=\"none\" d=\"M46 24h4v4h-4z\"/><path fill=\"#d79a17\" fill-opacity=\"0.6745\" stroke=\"none\" d=\"M50 24h4v4h-4z\"/><path fill=\"#d99b1d\" fill-opacity=\"0.2627\" stroke=\"none\" d=\"M54 24h4v4h-4z\"/><path fill=\"#dfad4c\" fill-opacity=\"0.0118\" stroke=\"none\" d=\"M58 24h4v4h-4z\"/><path fill=\"#dd9914\" fill-opacity=\"0.0235\" stroke=\"none\" d=\"M22 28h4v4h-4z\"/><path fill=\"#d89610\" fill-opacity=\"0.4980\" stroke=\"none\" d=\"M26 28h4v4h-4z\"/><path fill=\"#d6940e\" fill-opacity=\"0.9490\" stroke=\"none\" d=\"M30 28h4v4h-4z\"/><path fill=\"#d7950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M34 28h4v4h-4zM42 32h4v4h-4zM42 36h4v4h-4zM26 44h4v4h-4zM30 44h4v4h-4zM34 44h4v4h-4zM22 48h4v4h-4zM26 48h4v4h-4zM34 52h4v4h-4zM42 56h4v4h-4zM30 64h4v4h-4z\"/><path fill=\"#d7960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 28h4v4h-4zM42 28h4v4h-4zM30 32h4v4h-4zM46 32h4v4h-4zM54 32h4v4h-4zM30 36h4v4h-4zM38 40h4v4h-4z\"/><path fill=\"#d79610\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M46 28h4v4h-4zM50 32h4v4h-4z\"/><path fill=\"#d79711\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M50 28h4v4h-4z\"/><path fill=\"#d79813\" fill-opacity=\"0.9098\" stroke=\"none\" d=\"M54 28h4v4h-4z\"/><path fill=\"#d89a17\" fill-opacity=\"0.5255\" stroke=\"none\" d=\"M58 28h4v4h-4z\"/><path fill=\"#d99b20\" fill-opacity=\"0.1020\" stroke=\"none\" d=\"M62 28h4v4h-4z\"/><path fill=\"#d89711\" fill-opacity=\"0.3451\" stroke=\"none\" d=\"M22 32h4v4h-4z\"/><path fill=\"#d79610\" fill-opacity=\"0.9569\" stroke=\"none\" d=\"M26 32h4v4h-4z\"/><path fill=\"#d7950e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M34 32h4v4h-4zM38 32h4v4h-4zM26 40h4v4h-4zM26 52h4v4h-4zM30 56h4v4h-4z\"/><path fill=\"#d79710\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 32h4v4h-4z\"/><path fill=\"#d69613\" fill-opacity=\"0.7882\" stroke=\"none\" d=\"M62 32h4v4h-4z\"/><path fill=\"#d69716\" fill-opacity=\"0.3490\" stroke=\"none\" d=\"M66 32h4v4h-4z\"/><path fill=\"#d5971b\" fill-opacity=\"0.0471\" stroke=\"none\" d=\"M70 32h4v4h-4z\"/><path fill=\"#dc970d\" fill-opacity=\"0.1059\" stroke=\"none\" d=\"M18 36h4v4h-4z\"/><path fill=\"#d8970e\" fill-opacity=\"0.8078\" stroke=\"none\" d=\"M22 36h4v4h-4z\"/><path fill=\"#d6950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M26 36h4v4h-4zM30 40h4v4h-4zM34 40h4v4h-4zM34 56h4v4h-4zM38 56h4v4h-4zM30 60h4v4h-4zM42 60h4v4h-4zM46 60h4v4h-4zM50 60h4v4h-4zM54 60h4v4h-4zM34 64h4v4h-4zM38 64h4v4h-4zM42 64h4v4h-4z\"/><path fill=\"#d7960e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M34 36h4v4h-4z\"/><path fill=\"#d6950e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 36h4v4h-4zM22 44h4v4h-4zM18 52h4v4h-4zM26 56h4v4h-4zM26 60h4v4h-4zM46 64h4v4h-4zM50 64h4v4h-4z\"/><path fill=\"#da970f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M46 36h4v4h-4z\"/><path fill=\"#da980e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M50 36h4v4h-4z\"/><path fill=\"#d7970e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M54 36h4v4h-4z\"/><path fill=\"#d6960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 36h4v4h-4z\"/><path fill=\"#d5950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 36h4v4h-4zM58 60h4v4h-4z\"/><path fill=\"#d59510\" fill-opacity=\"0.9686\" stroke=\"none\" d=\"M66 36h4v4h-4z\"/><path fill=\"#d59512\" fill-opacity=\"0.7176\" stroke=\"none\" d=\"M70 36h4v4h-4z\"/><path fill=\"#d7991a\" fill-opacity=\"0.3569\" stroke=\"none\" d=\"M74 36h4v4h-4z\"/><path fill=\"#d99d22\" fill-opacity=\"0.0980\" stroke=\"none\" d=\"M78 36h4v4h-4z\"/><path fill=\"#cd8f0f\" fill-opacity=\"0.0039\" stroke=\"none\" d=\"M14 40h4v4h-4z\"/><path fill=\"#d8930e\" fill-opacity=\"0.4902\" stroke=\"none\" d=\"M18 40h4v4h-4z\"/><path fill=\"#d7950d\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M22 40h4v4h-4z\"/><path fill=\"#cf9412\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M42 40h4v4h-4z\"/><path fill=\"#918027\" fill-opacity=\"0.9647\" stroke=\"none\" d=\"M46 40h4v4h-4z\"/><path fill=\"#8e7f27\" fill-opacity=\"0.9725\" stroke=\"none\" d=\"M50 40h4v4h-4z\"/><path fill=\"#cf9410\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M54 40h4v4h-4z\"/><path fill=\"#db980d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 40h4v4h-4z\"/><path fill=\"#d8960d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 40h4v4h-4zM62 52h4v4h-4z\"/><path fill=\"#d8960e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 40h4v4h-4zM70 40h4v4h-4z\"/><path fill=\"#d9970f\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M74 40h4v4h-4z\"/><path fill=\"#d99710\" fill-opacity=\"0.8275\" stroke=\"none\" d=\"M78 40h4v4h-4z\"/><path fill=\"#da980f\" fill-opacity=\"0.5608\" stroke=\"none\" d=\"M82 40h4v4h-4z\"/><path fill=\"#df9a12\" fill-opacity=\"0.3137\" stroke=\"none\" d=\"M86 40h4v4h-4z\"/><path fill=\"#eca215\" fill-opacity=\"0.1529\" stroke=\"none\" d=\"M90 40h4v4h-4z\"/><path fill=\"#ffaf15\" fill-opacity=\"0.0627\" stroke=\"none\" d=\"M94 40h4v4h-4z\"/><path fill=\"#db9510\" fill-opacity=\"0.1412\" stroke=\"none\" d=\"M14 44h4v4h-4z\"/><path fill=\"#d7940e\" fill-opacity=\"0.8627\" stroke=\"none\" d=\"M18 44h4v4h-4z\"/><path fill=\"#d9970e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 44h4v4h-4z\"/><path fill=\"#897d2a\" fill-opacity=\"0.9569\" stroke=\"none\" d=\"M42 44h4v4h-4z\"/><path fill=\"#055355\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M46 44h4v4h-4z\"/><path fill=\"#045455\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M50 44h4v4h-4z\"/><path fill=\"#637336\" fill-opacity=\"0.9647\" stroke=\"none\" d=\"M54 44h4v4h-4z\"/><path fill=\"#9d8421\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 44h4v4h-4z\"/><path fill=\"#9a8322\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 44h4v4h-4z\"/><path fill=\"#9b8323\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 44h4v4h-4z\"/><path fill=\"#9a8222\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M70 44h4v4h-4z\"/><path fill=\"#9a8121\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M74 44h4v4h-4z\"/><path fill=\"#9b8221\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M78 44h4v4h-4z\"/><path fill=\"#9c8523\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M82 44h4v4h-4z\"/><path fill=\"#998423\" fill-opacity=\"0.9804\" stroke=\"none\" d=\"M86 44h4v4h-4z\"/><path fill=\"#938025\" fill-opacity=\"0.9059\" stroke=\"none\" d=\"M90 44h4v4h-4z\"/><path fill=\"#98862d\" fill-opacity=\"0.7412\" stroke=\"none\" d=\"M94 44h4v4h-4z\"/><path fill=\"#dd9611\" fill-opacity=\"0.0157\" stroke=\"none\" d=\"M10 48h4v4h-4z\"/><path fill=\"#d9950c\" fill-opacity=\"0.5490\" stroke=\"none\" d=\"M14 48h4v4h-4z\"/><path fill=\"#d6950e\" fill-opacity=\"0.9961\" stroke=\"none\" d=\"M18 48h4v4h-4z\"/><path fill=\"#d8960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M30 48h4v4h-4zM34 48h4v4h-4z\"/><path fill=\"#da960d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 48h4v4h-4z\"/><path fill=\"#857c2b\" fill-opacity=\"0.9608\" stroke=\"none\" d=\"M42 48h4v4h-4z\"/><path fill=\"#035356\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M46 48h4v4h-4z\"/><path fill=\"#025355\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M50 48h4v4h-4z\"/><path fill=\"#576d38\" fill-opacity=\"0.9725\" stroke=\"none\" d=\"M54 48h4v4h-4z\"/><path fill=\"#8f7e23\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 48h4v4h-4z\"/><path fill=\"#8e8026\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 48h4v4h-4z\"/><path fill=\"#8f8226\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 48h4v4h-4z\"/><path fill=\"#8e8025\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M70 48h4v4h-4z\"/><path fill=\"#8f8024\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M74 48h4v4h-4z\"/><path fill=\"#908123\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M78 48h4v4h-4zM82 48h4v4h-4z\"/><path fill=\"#8c7e23\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M86 48h4v4h-4z\"/><path fill=\"#8a7d24\" fill-opacity=\"0.9412\" stroke=\"none\" d=\"M90 48h4v4h-4z\"/><path fill=\"#8c802b\" fill-opacity=\"0.7843\" stroke=\"none\" d=\"M94 48h4v4h-4z\"/><path fill=\"#df970b\" fill-opacity=\"0.0078\" stroke=\"none\" d=\"M6 52h4v4h-4z\"/><path fill=\"#d8940d\" fill-opacity=\"0.3765\" stroke=\"none\" d=\"M10 52h4v4h-4z\"/><path fill=\"#d7940d\" fill-opacity=\"0.9451\" stroke=\"none\" d=\"M14 52h4v4h-4z\"/><path fill=\"#d6940f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M22 52h4v4h-4zM54 56h4v4h-4zM22 60h4v4h-4zM34 60h4v4h-4zM38 60h4v4h-4z\"/><path fill=\"#d8950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M30 52h4v4h-4z\"/><path fill=\"#d8950e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 52h4v4h-4z\"/><path fill=\"#cd9112\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M42 52h4v4h-4z\"/><path fill=\"#8a7c28\" fill-opacity=\"0.9529\" stroke=\"none\" d=\"M46 52h4v4h-4z\"/><path fill=\"#867b29\" fill-opacity=\"0.9373\" stroke=\"none\" d=\"M50 52h4v4h-4z\"/><path fill=\"#ca9112\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M54 52h4v4h-4z\"/><path fill=\"#d9960d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 52h4v4h-4z\"/><path fill=\"#d8970d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 52h4v4h-4zM70 52h4v4h-4z\"/><path fill=\"#d9990e\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M74 52h4v4h-4z\"/><path fill=\"#da990d\" fill-opacity=\"0.8510\" stroke=\"none\" d=\"M78 52h4v4h-4z\"/><path fill=\"#da990e\" fill-opacity=\"0.6118\" stroke=\"none\" d=\"M82 52h4v4h-4z\"/><path fill=\"#db970c\" fill-opacity=\"0.3608\" stroke=\"none\" d=\"M86 52h4v4h-4z\"/><path fill=\"#e9a011\" fill-opacity=\"0.2000\" stroke=\"none\" d=\"M90 52h4v4h-4z\"/><path fill=\"#faa811\" fill-opacity=\"0.0941\" stroke=\"none\" d=\"M94 52h4v4h-4z\"/><path fill=\"#df9914\" fill-opacity=\"0.1608\" stroke=\"none\" d=\"M2 56h4v4h-4z\"/><path fill=\"#d8950b\" fill-opacity=\"0.5176\" stroke=\"none\" d=\"M6 56h4v4h-4z\"/><path fill=\"#d7950c\" fill-opacity=\"0.9451\" stroke=\"none\" d=\"M10 56h4v4h-4z\"/><path fill=\"#d6940d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M14 56h4v4h-4z\"/><path fill=\"#d6940e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M18 56h4v4h-4zM22 56h4v4h-4z\"/><path fill=\"#d9960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M46 56h4v4h-4z\"/><path fill=\"#d9960e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M50 56h4v4h-4z\"/><path fill=\"#d5940e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 56h4v4h-4zM62 56h4v4h-4z\"/><path fill=\"#d6960f\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M66 56h4v4h-4z\"/><path fill=\"#d69814\" fill-opacity=\"0.7765\" stroke=\"none\" d=\"M70 56h4v4h-4z\"/><path fill=\"#d79b19\" fill-opacity=\"0.4078\" stroke=\"none\" d=\"M74 56h4v4h-4z\"/><path fill=\"#d79b1a\" fill-opacity=\"0.1176\" stroke=\"none\" d=\"M78 56h4v4h-4z\"/><path fill=\"#f3cc7f\" fill-opacity=\"0.0078\" stroke=\"none\" d=\"M82 56h4v4h-4z\"/><path fill=\"#e19c1b\" fill-opacity=\"0.1569\" stroke=\"none\" d=\"M2 60h4v4h-4z\"/><path fill=\"#d89712\" fill-opacity=\"0.3255\" stroke=\"none\" d=\"M6 60h4v4h-4z\"/><path fill=\"#d89711\" fill-opacity=\"0.5176\" stroke=\"none\" d=\"M10 60h4v4h-4z\"/><path fill=\"#d79510\" fill-opacity=\"0.7569\" stroke=\"none\" d=\"M14 60h4v4h-4z\"/><path fill=\"#d69510\" fill-opacity=\"0.9490\" stroke=\"none\" d=\"M18 60h4v4h-4z\"/><path fill=\"#d59511\" fill-opacity=\"0.8196\" stroke=\"none\" d=\"M62 60h4v4h-4z\"/><path fill=\"#d69816\" fill-opacity=\"0.4039\" stroke=\"none\" d=\"M66 60h4v4h-4z\"/><path fill=\"#dca129\" fill-opacity=\"0.0784\" stroke=\"none\" d=\"M70 60h4v4h-4z\"/><path fill=\"#db9d22\" fill-opacity=\"0.0510\" stroke=\"none\" d=\"M14 64h4v4h-4z\"/><path fill=\"#d7981a\" fill-opacity=\"0.2510\" stroke=\"none\" d=\"M18 64h4v4h-4z\"/><path fill=\"#d69412\" fill-opacity=\"0.5961\" stroke=\"none\" d=\"M22 64h4v4h-4z\"/><path fill=\"#d8960f\" fill-opacity=\"0.8980\" stroke=\"none\" d=\"M26 64h4v4h-4z\"/><path fill=\"#d69510\" fill-opacity=\"0.9137\" stroke=\"none\" d=\"M54 64h4v4h-4z\"/><path fill=\"#d79714\" fill-opacity=\"0.5490\" stroke=\"none\" d=\"M58 64h4v4h-4z\"/><path fill=\"#d79919\" fill-opacity=\"0.1216\" stroke=\"none\" d=\"M62 64h4v4h-4z\"/><path fill=\"#dea534\" fill-opacity=\"0.0118\" stroke=\"none\" d=\"M22 68h4v4h-4z\"/><path fill=\"#d99a19\" fill-opacity=\"0.2157\" stroke=\"none\" d=\"M26 68h4v4h-4z\"/><path fill=\"#d89714\" fill-opacity=\"0.5451\" stroke=\"none\" d=\"M30 68h4v4h-4z\"/><path fill=\"#d89814\" fill-opacity=\"0.8314\" stroke=\"none\" d=\"M34 68h4v4h-4z\"/><path fill=\"#d89812\" fill-opacity=\"0.9804\" stroke=\"none\" d=\"M38 68h4v4h-4z\"/><path fill=\"#d79711\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M42 68h4v4h-4z\"/><path fill=\"#d79713\" fill-opacity=\"0.8980\" stroke=\"none\" d=\"M46 68h4v4h-4z\"/><path fill=\"#d79813\" fill-opacity=\"0.6431\" stroke=\"none\" d=\"M50 68h4v4h-4z\"/><path fill=\"#d89a1a\" fill-opacity=\"0.2588\" stroke=\"none\" d=\"M54 68h4v4h-4z\"/><path fill=\"#dea93e\" fill-opacity=\"0.0118\" stroke=\"none\" d=\"M58 68h4v4h-4z\"/>";
var SETTINGS_LOGO = require_logo();
var VIEW = "typst-editor-view";
const tableStart = '// SatzUndFeder-Tabelle ';
const tableEnd = '// Ende SatzUndFeder-Tabelle';
const cellName = (row, col) => String.fromCharCode(65 + col) + (row + 1);
const numericCell = /^[-+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/;
function formatAt(model,r,c){
  const key=cellName(r,c);
  return model.cellFormats?.[key] ?? model.columnFormats?.[key[0]];
}
function tableValues(rows,model={}){
  const values = new Map(), pending = new Set();
  function position(ref) {
    const m = /^([A-Z])([1-9]\d*)$/.exec(ref);
    if (!m) throw Error('Zelladresse erwartet.');
    const r = Number(m[2])-1, c = m[1].charCodeAt(0)-65;
    if (r >= rows.length || c >= rows[0].length) throw Error('Zelle außerhalb der Tabelle: ' + ref);
    return [r,c];
  }
  function value(r,c) {
    const key = cellName(r,c), raw = rows[r][c].trim();
    if (values.has(key)) return values.get(key);
    if (pending.has(key)) throw Error('Zirkelbezug bei ' + key);
    pending.add(key);
    let result;
    if (!raw.startsWith('=')) result = raw === '' ? 0 : numericCell.test(raw) ? Number(raw.replace(',','.')) : null;
    else {
      const input = raw.slice(1).toUpperCase();
      const tokens = input.match(/[A-Z]+[0-9]*|(?:\d+(?:[.,]\d*)?|[.,]\d+)|[^\s]/g) || [];
      let i=0;
      function take(t) { if(tokens[i]===t){i++;return true} return false }
      function need(t) { if(!take(t))throw Error('Erwartet: '+t) }
      function numberAt(ref) {
        const n=value(...position(ref));
        if(n===null)throw Error('Text statt Zahl in '+ref);
        return n;
      }
      function atom() {
        if(take('-'))return -atom();
        if(take('+'))return atom();
        if(take('(')){const n=sum();need(')');return n}
        const t=tokens[i++] || '';
        if (/^[\d.,]/.test(t)) return Number(t.replace(',','.'));
        if (/^[A-Z]\d+$/.test(t)) return numberAt(t);
        if(t==='SUMME'){
          need('(');const [a,b]=position(tokens[i++]);need(':');const [d,e]=position(tokens[i++]);need(')');
          let total=0, sumUnit;
          for(let row=Math.min(a,d);row<=Math.max(a,d);row++)
            for(let col=Math.min(b,e);col<=Math.max(b,e);col++) {
              const amount=value(row,col);
              if(amount===null || !rows[row][col].trim())continue;
              const unit=formatAt(model,row,col)?.unit ?? '';
              if(sumUnit!==undefined && unit!==sumUnit)
                throw Error('Einheitenkonflikt in '+key+' bei '+cellName(row,col)+': '+(sumUnit||'ohne Einheit')+' und '+(unit||'ohne Einheit')+'.');
              sumUnit=unit;total+=amount;
            }
          return total;
        }
        if(t==='PROZENT'||t==='DREISATZ'){
          need('(');const a=sum();need(';');const b=sum();
          if(t==='PROZENT'){need(')');return a*b/100}
          need(';');const c=sum();need(')');return b*c/a;
        }
        throw Error('Unbekannter Ausdruck: '+t);
      }
      function product(){let n=atom();while(true){if(take('*'))n*=atom();else if(take('/'))n/=atom();else return n}}
      function sum(){let n=product();while(true){if(take('+'))n+=product();else if(take('-'))n-=product();else return n}}
      result=sum();if(i!==tokens.length)throw Error('Unerwartetes Zeichen in '+key);
    }
    if(result!==null && !Number.isFinite(result))throw Error('Ungültiges Ergebnis in '+key+' (z. B. Division durch null).');
    pending.delete(key);values.set(key,result);return result;
  }
  const printers=new Map();
  return rows.map((row,r)=>row.map((raw,c)=>{
    const f=formatAt(model,r,c), formula=raw.trim().startsWith('=');
    if(!formula && (!f || !numericCell.test(raw.trim())))return raw;
    const digits=f?.digits ?? null;
    let displayed=raw;
    if(formula || digits!==null){
      if(!printers.has(digits))printers.set(digits,new Intl.NumberFormat('de-DE',digits===null
        ? {useGrouping:false,maximumSignificantDigits:15}
        : {useGrouping:false,minimumFractionDigits:digits,maximumFractionDigits:digits}));
      displayed=printers.get(digits).format(value(r,c));
    }
    return f?.unit ? displayed+'\u00a0'+f.unit : displayed;
  }));
}
function tableSource(model){
  const {rows,header,lines,align}=model;
  if(!Array.isArray(rows)||!rows.length||rows.length>100||!Array.isArray(rows[0])||!rows[0].length||rows[0].length>26||
     !rows.every(row=>Array.isArray(row)&&row.length===rows[0].length&&row.every(s=>typeof s==='string' && !/[\r\n]/.test(s)))||
     !['left','center','right'].includes(align)||typeof header!=='boolean'||typeof lines!=='boolean')throw Error('Ungültige Tabellendaten.');
  const cells=tableValues(rows,model).map(row=>row.map(v=>'text('+JSON.stringify(v)+')').join(', '));
  if(header)cells[0]='table.header('+cells[0]+')';
  return tableStart+JSON.stringify(model)+'\n#table(\n  columns: '+rows[0].length+', align: '+align+', stroke: '+(lines?'0.5pt':'none')+',\n  '+cells.join(',\n  ')+',\n)\n'+tableEnd;
}
function renderTable(parent, model) {
  const box = el(parent, "div", null, "sf-table-scroll");
  const table = el(box, "table", null, model.lines ? "sf-lined" : "sf-plain");
  table.style.textAlign = model.align;
  for (const [index, row] of tableValues(model.rows, model).entries()) {
    const tr = el(table, "tr");
    for (const text of row) el(tr, index === 0 && model.header ? "th" : "td", text);
  }
}

function tablePreviews(owner) {
  const { WidgetType } = require("@codemirror/view");
  class TablePreview extends WidgetType {
    constructor(model, start, code) {
      super();
      this.model = model;
      this.start = start;
      this.code = code;
    }
    eq(other) {
      return other.start === this.start && other.code === this.code;
    }
    toDOM(editor) {
      const root = editor.dom.ownerDocument.createElement("div");
      root.className = "sf-table-preview";
      const actions = el(root, "div", null, "sf-table-options");
      el(actions, "button", "Tabelle bearbeiten").onclick = () => new TableDialog(owner, this.start).open();
      el(actions, "button", "Quelltext").onclick = () => {
        editor.dispatch({selection: {anchor: this.start + this.code.indexOf("\n#table(") + 1}, scrollIntoView: true});
        editor.focus();
      };
      renderTable(root, this.model);
      return root;
    }
  }
  function collect(doc, previous = []) {
    const known = new Map(previous.map(range => {
      const widget = range.value.widget;
      return [widget.code.slice(0, widget.code.indexOf("\n")), widget];
    }));
    const source = doc.toString();
    const tables = [];
    let offset = 0;
    while (offset < source.length) {
      const start = source.indexOf(tableStart, offset);
      if (start < 0) break;
      offset = start + tableStart.length;
      if (start && source[start - 1] !== "\n") continue;
      const lineEnd = source.indexOf("\n", offset);
      if (lineEnd < 0) break;
      if (!source.startsWith("\n#table(", lineEnd)) continue;
      try {
        const cached = known.get(source.slice(start, lineEnd));
        const model = cached?.model ?? JSON.parse(source.slice(offset, lineEnd));
        const code = cached?.code ?? tableSource(model);
        const end = start + code.length;
        if (!source.startsWith(code, start) || (end < source.length && source[end] !== "\n")) continue;
        const widget = new TablePreview(model, start, code);
        tables.push(Decoration.replace({widget, block: true, inclusive: false}).range(start, end));
        offset = end;
      } catch {
        // Leave incomplete or manually edited tables visible as source.
      }
    }
    return tables;
  }
  function visible(tables, selection) {
    const ranges = tables.filter(table => !selection.ranges.some(range =>
      range.head > table.from && range.head < table.to ||
      range.anchor > table.from && range.anchor < table.to));
    return {tables, decorations: Decoration.set(ranges)};
  }
  return StateField.define({
    create: state => visible(collect(state.doc), state.selection),
    update(previous, tr) {
      if (tr.docChanged) return visible(collect(tr.newDoc, previous.tables), tr.newSelection);
      return tr.selection ? visible(previous.tables, tr.newSelection) : previous;
    },
    provide: field => EditorView.decorations.from(field, value => value.decorations)
  });
}
class TableDialog extends Modal {
  constructor(view, position) {
    super(view.app);
    this.view = view;
    this.position = position;
  }
  onOpen(){
    const editor=this.view.editor, doc=editor.state.doc;
    const selection = this.position == null ? editor.state.selection.main : {from:this.position,to:this.position};
    this.modalEl.classList.add("sf-table-modal");
    const source=doc.toString(), line=doc.lineAt(selection.from);
    const marker=source.lastIndexOf("\n"+tableStart,Math.max(0,line.from-1));
    const start=marker>=0 && marker<line.from ? marker+1 : source.startsWith(tableStart) ? 0 : -1;
    const end=start<0?-1:source.indexOf('\n'+tableEnd,start);
    let model={rows:[['','',''],['','',''],['','','']],header:true,lines:true,align:'left'};
    let from=selection.from,to=selection.to;
    const existing=start>=0 && end>=0 && selection.from<=end+1+tableEnd.length && (start===0||source[start-1]==='\n');
    if(existing){
      try{
        model=JSON.parse(source.slice(start+tableStart.length,source.indexOf('\n',start)));
        from=start;to=end+1+tableEnd.length;
        if(tableSource(model)!==source.slice(from,to))throw Error();
      }catch{el(this.contentEl,'p','Diese Tabelle wurde im Quelltext verändert. Bitte dort weiterbearbeiten.');return}
    }
    const root=this.contentEl;
    el(root,'h2',existing?'Tabelle bearbeiten':'Tabelle erstellen');
    if (Platform.isDesktopApp) {
      const size = el(root, "button", "Maximieren");
      size.onclick = () => {
        const large = this.modalEl.classList.toggle("sf-large");
        size.textContent = large ? "Wiederherstellen" : "Maximieren";
      };
    }
    const opts=el(root,'div',null,'sf-table-options');
    const control=(name,tag)=>el(el(opts,'label',name+' '),tag);
    const heading=control('Kopfzeile','input'), border=control('Rahmenlinien','input');
    heading.type=border.type='checkbox';heading.checked=model.header;border.checked=model.lines;
    const alignment=control('Ausrichtung','select');
    for(const [id,title] of [['left','Links'],['center','Mittig'],['right','Rechts']])el(alignment,'option',title).value=id;
    alignment.value=model.align;
    el(root,'p','Zellen mit Text, Zahlen oder Formeln füllen. Beispiel: =A2*B2');
    const wrap=el(root,'div',null,'sf-table-scroll');
    const status=el(root,'p');
    status.setAttribute('role','status');
    let active;
    const controls=el(root,'div',null,'sf-table-options');
    const action=(parent,title,fn)=>{const b=el(parent,'button',title);b.onclick=fn;return b};
    const formats = el(root,'fieldset',null,'sf-table-options');
    const legend = el(formats,'legend','Zahlenformat');
    const field = (label,tag) => el(el(formats,'label',label+' '),tag);
    const scope = field('Anwenden auf','select');
    el(scope,'option','Diese Zelle').value='cell';
    el(scope,'option','Ganze Spalte').value='column';
    scope.value='cell';
    const units = field('Einheit','select');
    for (const u of ['', '€','%','kg','g','m','m²','h','Stk.','€/Stk.','€/h'])
      el(units,'option',u || 'Keine Einheit').value=u;
    el(units,'option','Eigene Einheit …').value=':custom:';
    const custom = field('Eigene Einheit','input');
    custom.maxLength=32;
    const digits = field('Nachkommastellen','select');
    el(digits,'option','Automatisch').value='';
    for(let n=0;n<=10;n++) el(digits,'option',String(n)).value=String(n);
    let selected;
    function loadFormat(){
      formats.disabled=!selected;
      if(!selected)return;
      const {r,c}=selected, col=cellName(0,c)[0];
      const f=scope.value==='column' ? model.columnFormats?.[col] : formatAt(model,r,c);
      const u=f?.unit ?? '';
      units.value=Array.from(units.children).some(o=>o.value===u && u!==':custom:') ? u : ':custom:';
      custom.value=u;
      custom.disabled=units.value!==':custom:';
      digits.value=f?.digits==null?'':String(f.digits);
      legend.textContent='Zahlenformat · '+(scope.value==='column'?'Spalte '+col:cellName(r,c));
    }
    scope.onchange=loadFormat;
    units.onchange=()=>{custom.disabled=units.value!==':custom:'; if(!custom.disabled){custom.value='';custom.focus()}};
    action(formats,'Format übernehmen',()=>{
      if(!selected)return;
      const {r,c}=selected, id=cellName(r,c), col=id[0];
      const unit=units.value===':custom:'?custom.value.trim():units.value;
      if ((units.value===':custom:'&&!unit)||/[\x00-\x1f\x7f\u2028\u2029]/.test(unit)){
        status.textContent='Bitte eine einzeilige Einheit eingeben.';return;
      }
      const f={unit,digits:digits.value===''?null:Number(digits.value)};
      if(scope.value==='column')(model.columnFormats ??= {})[col]=f;
      else (model.cellFormats ??= {})[id]=f;
      status.textContent='Zahlenformat übernommen.';
      refreshBadges();
    });
    action(formats,'Spaltenformat erben',()=>{
      if(!selected)return;
      if(model.cellFormats)delete model.cellFormats[cellName(selected.r,selected.c)];
      scope.value='cell';loadFormat();refreshBadges();
    });
    const badges=new Map();
    function refreshBadges(){
      for(const [node,{r,c}] of badges)updateBadge(node,r,c);
    }
    function updateBadge(node,r,c){
      const raw=model.rows[r][c].trim();
      node.textContent=(raw.startsWith('=') || numericCell.test(raw)) ? formatAt(model,r,c)?.unit ?? '' : '';
    }
    function draw(){
      wrap.replaceChildren();active=null;selected=null;badges.clear();loadFormat();
      const table=el(wrap,'table'), head=el(table,'tr');el(head,'th');
      model.rows[0].forEach((_,c)=>el(head,'th',String.fromCharCode(65+c)));
      model.rows.forEach((row,r)=>{const tr=el(table,'tr');el(tr,'th',String(r+1));row.forEach((v,c)=>{
        const td=el(tr,'td'), input=el(td,'input');
        const badge=el(td,'small');badges.set(badge,{r,c});input.value=v;input.setAttribute('aria-label',cellName(r,c));
        input.onfocus=()=>{active=input;selected={r,c};loadFormat()};input.oninput=()=>{row[c]=input.value;updateBadge(badge,r,c)};
      })});
      refreshBadges();
    }
    draw();
    action(controls,'+ Zeile',()=>{if(model.rows.length<100){model.rows.push(Array(model.rows[0].length).fill(''));draw()}else status.textContent='Maximal 100 Zeilen.'});
    action(controls,'+ Spalte',()=>{if(model.rows[0].length<26){model.rows.forEach(row=>row.push(''));draw()}else status.textContent='Maximal 26 Spalten.'});
    function removeLast(column){
      const rows=model.rows;
      if((column?rows[0].length:rows.length)<=1)return;
      if((column?rows.map(r=>r[r.length-1]):rows[rows.length-1]).some(s=>s!=='')){status.textContent='Bitte die letzte '+(column?'Spalte':'Zeile')+' vor dem Entfernen leeren.';return}
      const col=cellName(0,rows[0].length-1)[0];
      if(column && model.columnFormats)delete model.columnFormats[col];
      for(const key of Object.keys(model.cellFormats ?? {})){
        if(column ? key[0]===col : Number(key.slice(1))===rows.length)delete model.cellFormats[key];
      }
      if(column)rows.forEach(r=>r.pop());else rows.pop();draw();
    }
    action(controls,'− Zeile',()=>removeLast(false));action(controls,'− Spalte',()=>removeLast(true));
    const label=el(root,'label','Rechenhilfe für die gewählte Zelle '), formulas=el(label,'select');
    for(const [title,formula] of [['Formel wählen',''],['Addition','=A1+B1'],['Subtraktion','=A1-B1'],['Multiplikation','=A1*B1'],['Division','=A1/B1'],['Prozentwert','=PROZENT(A1;B1)'],['Direkter Dreisatz','=DREISATZ(A1;B1;C1)'],['Zeilensumme','=SUMME(A1:B1)'],['Spaltensumme','=SUMME(A1:A2)']])el(formulas,'option',title).value=formula;
    formulas.onchange=()=>{if(active&&formulas.value){active.value=formulas.value;active.oninput();active.focus();active.select();status.textContent='Zellbezüge anpassen.'}else status.textContent='Bitte zuerst eine Zelle wählen.';formulas.value=''};
    const footer=el(root,'div',null,'sf-table-options sf-table-footer');
    footer.appendChild(status);
    const submit=action(footer,existing?'Tabelle aktualisieren':'Tabelle einfügen',()=>{
      try{
        if(this.view.editor!==editor||editor.state.doc!==doc)throw Error('Das Dokument wurde geändert. Bitte den Dialog erneut öffnen.');
        Object.assign(model,{header:heading.checked,lines:border.checked,align:alignment.value});
        const text=tableSource(model);
        const prefix = from > 0 && source[from-1] !== '\n' ? '\n' : '';
        const insert = prefix + text + (source[to] === '\n' ? '' : '\n');
        editor.dispatch({changes:{from,to,insert},selection:{anchor:from+prefix.length+text.length+1},scrollIntoView:true});
        this.close();editor.focus();
      }catch(e){status.textContent=e.message}
    });
    submit.classList.add("mod-cta");
  }
}

var Picker = class extends Modal {
  constructor(app, items, choose) {
    super(app);
    this.items = items;
    this.choose = choose;
  }
  onOpen() {
    el(this.contentEl, "h2", "Typst \u2013 Auswahl");
    for (const [name, value] of this.items.map((item) => [item.label, item.template])) {
      const b = el(this.contentEl, "button", name, "typst-picker-button");
      b.onclick = () => {
        this.close();
        this.choose(value);
      };
    }
  }
  onClose() {
    this.contentEl.replaceChildren();
  }
};
var FilePicker = class extends FuzzySuggestModal {
  constructor(plugin) {
    super(plugin.app);
    this.plugin = plugin;
    this.setPlaceholder("Typst-Datei suchen \u2026");
  }
  getItems() {
    return this.app.vault.getFiles().filter((f) => f.extension.toLowerCase() === "typ");
  }
  getItemText(file) {
    return file.path;
  }
  onChooseItem(file) {
    void this.plugin.openTypst(file);
  }
};
var CommandPicker = class extends FuzzySuggestModal {
  constructor(view) {
    super(view.app);
    this.view = view;
    this.setPlaceholder("Typst-Befehl suchen \u2026");
  }
  getItems() {
    return Object.keys(this.view.plugin.catalog);
  }
  getItemText(name) {
    return name;
  }
  onChooseItem(name) {
    this.view.insert("#" + name);
  }
};
var TypstView = class extends TextFileView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.data = "";
    this.editor = null;
    this.loading = false;
    this.panel = null;
  }
  getViewType() {
    return VIEW;
  }
  getDisplayText() {
    return this.file?.basename || "Typst";
  }
  getIcon() {
    return LOGO_ID;
  }
  canAcceptExtension(ext) {
    return ext.toLowerCase() === "typ";
  }
  async onOpen() {
    this.contentEl.replaceChildren();
    this.contentEl.classList.add("typst-editor");
    const bar = el(this.contentEl, "div", null, "typst-toolbar");
    const tools = el(bar, "div", null, "typst-format-tools");
    tools.setAttribute("role", "group");
    tools.setAttribute("aria-label", "Typst-Formatierungen");
    const button = (label, icon, handler, menu = false) => {
      const node = el(tools, "button", null, "typst-format-button");
      node.type = "button";
      node.title = label;
      node.setAttribute("aria-label", label);
      if (menu) node.setAttribute("aria-haspopup", "menu");
      setIcon(node, icon);
      if (!node.firstChild) node.textContent = label;
      node.onclick = () => handler(node);
      return node;
    };
    button("Typst-Datei erstellen", LOGO_ID, () => this.plugin.newTypst());
    const menuButton = (label, icon, items) => button(label, icon, (node) => {
      const menu = new Menu();
      const actions = items();
      if (!actions.length) {
        new Notice("Textbausteine lassen sich in den Plugin-Einstellungen anlegen.");
        return;
      }
      for (const action of actions) menu.addItem((item) => item.setTitle(action.label).setIcon(action.icon).onClick(() => this.format(action)));
      const bounds = node.getBoundingClientRect();
      menu.showAtPosition({ x: bounds.left, y: bounds.bottom });
    }, true);
    for (const group of formatGroups) {
      const node = menuButton(group.label, group.icon, () => group.actions);
      node.classList.add("typst-format-group");
      if (node.firstElementChild) el(node, "span", group.label);
    }
    const tableButton = button("Tabelle", "table", () => new TableDialog(this).open());
    tableButton.classList.add("typst-format-group");
    tableButton.setAttribute("aria-haspopup", "dialog");
    if (tableButton.firstElementChild) el(tableButton, "span", "Tabelle");
    const printButton = button("Drucken", "printer", () => printDocument(this.plugin, this));
    printButton.classList.add("typst-format-group");
    if (printButton.firstElementChild) el(printButton, "span", "Drucken");
    menuButton("Typst-Textbausteine", "blocks", () => this.plugin.snippets);
    button("Befehl aus Katalog einf\xFCgen", "terminal", () => new CommandPicker(this).open(), true);
    for (const [name, fn] of [
      ["Speichern", () => this.requestSave()],
      ["Speichern unter \u2026", () => this.saveAs()],
      ...(Platform.isDesktopApp ? [
      ["PDF erstellen", () => this.plugin.compile(this)],
      ["Syntax pr\xFCfen", () => this.plugin.compile(this, true)],
      ["PDF-Vorschau", () => this.plugin.preview(this)],
      ["Live an/aus", () => this.plugin.toggleLive(this)]
      ] : [])
    ]) el(bar, "button", name).onclick = fn;
    if (this.plugin.registrationWarning) el(this.contentEl, "div", this.plugin.registrationWarning, "typst-conflict-note");
    const body = el(this.contentEl, "div", null, "typst-editor-body");
    this.panel = new ParameterPanel(this.contentEl, () => this.editor, this.plugin.catalog);
    this.diagEffect = StateEffect.define();
    const effect = this.diagEffect;
    const diagField = StateField.define({ create: () => Decoration.none, update: (value, tr) => {
      value = value.map(tr.changes);
      if (tr.docChanged) value = Decoration.none;
      for (const e of tr.effects) if (e.is(effect)) value = e.value;
      return value;
    }, provide: (f) => EditorView.decorations.from(f) });
    this.extensions = [
      diagField,
      tablePreviews(this),
      lineNumbers(),
      highlightActiveLine(),
      history(),
      bracketMatching(),
      highlighting,
      EditorView.lineWrapping,
      Prec.highest(keymap.of([
        { key: "Escape", run: (view) => {
          const menu = closeCompletion(view);
          const help = this.panel.hide();
          return menu || help;
        } },
        { key: "Mod-Shift-Space", run: () => {
          this.showParameters();
          return true;
        } },
        { key: "Mod-p", preventDefault: true, stopPropagation: true, run: () => {
          void printDocument(this.plugin, this);
          return true;
        } },
        { key: "Mod-s", run: () => {
          this.requestSave();
          return true;
        } }
      ])),
      autocompletion({ override: [(ctx) => this.complete(ctx)] }),
      keymap.of([...completionKeymap, ...defaultKeymap, ...historyKeymap]),
      EditorView.updateListener.of((u) => {
        if (u.docChanged && !this.loading) {
          this.requestSave();
          this.plugin.schedule(this);
        }
        if (u.docChanged || u.selectionSet) this.panel.update(u.state);
      })
    ];
    this.editor = new EditorView({ parent: body, state: EditorState.create({ doc: this.data, extensions: this.extensions }) });
    this.panel.update(this.editor.state);
    this.status = el(this.contentEl, "div", "Typst: bereit", "typst-compiler-status");
  }
  getViewData() {
    return this.editor ? this.editor.state.doc.toString() : this.data;
  }
  setViewData(data, clear) {
    if (clear) {
      this.plugin.cancel(this);
      this.plugin.lastPdf.delete(this);
    }
    this.data = data;
    this.panel?.reset();
    if (this.editor) {
      this.loading = true;
      try {
        if (clear) this.editor.setState(EditorState.create({ doc: data, extensions: this.extensions }));
        else this.editor.dispatch({ changes: { from: 0, to: this.editor.state.doc.length, insert: data } });
        this.panel.update(this.editor.state);
      } finally {
        this.loading = false;
      }
    }
  }
  clear() {
    this.setViewData("", true);
  }
  async onClose() {
    this.plugin.cancel(this);
    this.plugin.lastPdf.delete(this);
    this.editor?.destroy();
    this.editor = null;
    this.panel?.destroy();
    this.panel = null;
  }
  complete(ctx) {
    const param = parameterSuggestions(this.panel.resolve(ctx.state));
    if (param.length) return { from: param[0].from, options: param.map((s) => ({ label: s.label, type: "property", detail: s.detail, info: s.description, apply: s.insert })) };
    const word = ctx.matchBefore(/[#\p{L}\p{N}_.-]+/u);
    if (!word && !ctx.explicit) return null;
    const from = word?.from ?? ctx.pos, prefix = word?.text.startsWith("#") ? "#" : "";
    return { from, options: this.plugin.completions[prefix] };
  }
  format(action) {
    const editor = this.editor;
    if (!editor) return;
    const state = editor.state;
    const edit = state.changeByRange((range) => {
      const selected = state.sliceDoc(range.from, range.to);
      const change = editFor(
        action,
        selected,
        state.doc.lineAt(range.from).from !== range.from,
        state.doc.lineAt(range.to).to !== range.to
      );
      return {
        changes: { from: range.from, to: range.to, insert: change.insert },
        range: EditorSelection.range(range.from + change.start, range.from + change.end)
      };
    });
    editor.dispatch({ ...edit, userEvent: "input", scrollIntoView: true });
    editor.focus();
  }
  saveAs() {
    if (this.file && this.editor) new SaveAs(this).open();
  }
  insert(value) {
    if (!this.editor) return;
    this.editor.dispatch(this.editor.state.replaceSelection(value));
    this.editor.focus();
  }
  snippets() {
    new Picker(this.app, this.plugin.snippets, (v) => this.insert(v)).open();
  }
  showParameters() {
    if (!this.editor) return;
    if (!this.panel.update(this.editor.state, true)) new Notice("Cursor in die Argumentliste einer hinterlegten Typst-Funktion setzen.");
    this.editor.focus();
  }
};
const printDefaults = {
  save: true, refresh: true, system: true, preview: false, fallback: true, stopOnError: true
};

function pdfTarget(config, file) {
  const name = config.output || (config.main || file.path).replace(/\.typ$/i, ".pdf");
  if (typeof name !== "string" || !/\.pdf$/i.test(name) ||
      name.split(/[\\/]/).some(part => !part || part.startsWith(".") || /[:\x00-\x1f]/.test(part)))
    throw Error("Ungültiger PDF-Pfad im Vault.");
  return normalizePath(name.replace(/\\/g, "/"));
}

function cupsCommand(program, args, signal, pdf) {
  return new Promise((resolve, reject) => {
    const options = {
      signal, timeout: pdf ? 120000 : 10000, maxBuffer: 1024 * 1024,
      env: {...process.env, LANG: "C", LC_ALL: "C", LANGUAGE: "C"}
    };
    const child = require("child_process").execFile(program, args, options, (error, stdout, stderr) => {
      if (!error) return resolve(stdout.trim());
      if (error.code === "ENOENT" || error.code === "EACCES") {
        reject(Error("CUPS-Programm nicht verfügbar: " + program + ". Bitte cups-client und die Zugriffsrechte prüfen."));
        return;
      }
      const detail = stderr.trim().slice(0, 400);
      if (pdf) {
        const failure = Error("CUPS hat den Druckauftrag nicht bestätigt. Bitte vor einem neuen Versuch die Warteschlange prüfen. " + detail);
        failure.confirmed = true;
        reject(failure);
      } else {
        reject(Error("CUPS-Drucker konnten nicht abgefragt werden. Bitte den Druckdienst prüfen. " + detail));
      }
    });
    // The exit status and stderr provide the CUPS diagnostic if the pipe closes early.
    child.stdin.on("error", () => {});
    child.stdin.end(pdf ? new Uint8Array(pdf) : undefined);
  });
}

async function cupsDestinations(signal) {
  const [queues, defaults] = await Promise.all([
    cupsCommand("/usr/bin/lpstat", ["-a"], signal),
    cupsCommand("/usr/bin/lpstat", ["-d"], signal).catch(() => "")
  ]);
  const names = [];
  for (const line of queues.split(/\r?\n/)) {
    const match = /^(\S+)\s+accepting requests\b/.exec(line);
    if (match) names.push(match[1]);
  }
  if (!names.length) throw Error("Kein CUPS-Drucker nimmt Aufträge an. Bitte die Druckerverwaltung prüfen.");
  const preferred = /^system default destination:\s*(\S+)/m.exec(defaults)?.[1];
  return {names, preferred: names.find(name => name.toLowerCase() === preferred?.toLowerCase())};
}

class CupsDialog extends Modal {
  ask(name, destinations, signal) {
    return new Promise(resolve => {
      this.finish = resolve;
      this.open();
      const root = this.contentEl;
      el(root, "h2", "Drucken mit CUPS");
      el(root, "p", name);
      const fields = el(root, "div", null, "sf-cups-fields");
      const field = (label, tag) => el(el(fields, "label", label), tag);
      const printer = field("Drucker", "select");
      if (!destinations.preferred) el(printer, "option", "Drucker auswählen …").value = "";
      for (const queue of destinations.names)
        el(printer, "option", queue === destinations.preferred ? queue + " (Standard)" : queue).value = queue;
      printer.value = destinations.preferred || "";
      const copies = field("Exemplare", "input");
      copies.type = "number";
      copies.min = "1";
      copies.max = "99";
      copies.value = "1";
      const pages = field("Seiten", "input");
      pages.placeholder = "Alle oder z. B. 1-3,5";
      const sides = field("Beidseitiger Druck", "select");
      for (const [value, label] of [["", "Druckervorgabe"], ["one-sided", "Einseitig"],
        ["two-sided-long-edge", "Beidseitig · lange Kante"], ["two-sided-short-edge", "Beidseitig · kurze Kante"]])
        el(sides, "option", label).value = value;
      const message = el(root, "p");
      message.setAttribute("role", "alert");
      const buttons = el(root, "div", null, "sf-table-options");
      const submit = el(buttons, "button", "Drucken", "mod-cta");
      submit.onclick = () => {
        if (!destinations.names.includes(printer.value)) {
          message.textContent = "Bitte einen Drucker wählen.";
          return;
        }
        const count = Number(copies.value);
        if (!Number.isInteger(count) || count < 1 || count > 99) {
          message.textContent = "Bitte 1 bis 99 Exemplare angeben.";
          return;
        }
        const range = pages.value.trim().replace(/\s*,\s*/g, ",").replace(/\s*-\s*/g, "-");
        if (range && (range.length > 512 || range.split(",").some(part => {
          if (!/^[1-9]\d{0,5}(-[1-9]\d{0,5})?$/.test(part)) return true;
          const [first, last] = part.split("-").map(Number);
          return last < first;
        }))) {
          message.textContent = "Ungültiger Seitenbereich. Beispiel 1-3,5";
          return;
        }
        submit.disabled = true;
        resolve({printer: printer.value, count, range, sides: sides.value});
        this.close();
      };
      el(buttons, "button", "Abbrechen").onclick = () => this.close();
      signal.addEventListener("abort", () => this.close(), {once:true});
    });
  }
  onClose() { this.finish(null); this.contentEl.empty(); }
}

async function cupsPrint(app, bytes, name, signal) {
  const destinations = await cupsDestinations(signal);
  if (signal.aborted) return;
  const job = await new CupsDialog(app).ask(name, destinations, signal);
  if (!job || signal.aborted) return;
  const args = ["-d", job.printer, "-n", String(job.count), "-t", name];
  if (job.range) args.push("-P", job.range);
  if (job.sides) args.push("-o", "sides=" + job.sides);
  args.push("-");
  const result = await cupsCommand("/usr/bin/lp", args, signal, bytes);
  const id = /request id is (\S+)/.exec(result)?.[1];
  new Notice("CUPS hat den Auftrag angenommen: " + (id || job.printer));
}

async function renderPrintPages(parent, bytes) {
  const pdfjs = await require("obsidian").loadPdfJs();
  const task = pdfjs.getDocument({data: new Uint8Array(bytes.slice(0)), isEvalSupported:false});
  try {
    const pdf = await task.promise;
    let pixels = 0;
    for (let n = 1; n <= pdf.numPages; n++) {
      if (!parent.isConnected) throw Error("Druckansicht geschlossen.");
      const page = await pdf.getPage(n);
      const viewport = page.getViewport({scale:2});
      pixels += viewport.width * viewport.height;
      if (pixels > 48000000) throw Error("PDF zu groß für die interne Druckansicht.");
      const canvas = el(parent, "canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.style.width = "100%";
      canvas.style.display = "block";
      canvas.style.breakAfter = n < pdf.numPages ? "page" : "auto";
      await page.render({canvasContext:canvas.getContext("2d"), viewport, intent:"print"}).promise;
      page.cleanup();
    }
  } finally { await task.destroy(); }
}

async function printFrame(doc, bytes) {
  const frame = el(doc.body, "iframe", null, "sf-print-frame");
  frame.setAttribute("aria-hidden", "true");
  try {
    const target = frame.contentDocument;
    el(target.head, "style", "@page { margin:0 } body { margin:0 } canvas { max-height:100vh; object-fit:contain; break-inside:avoid }");
    await renderPrintPages(target.body, bytes);
    const win = frame.contentWindow;
    win.addEventListener("afterprint", () => frame.remove(), {once:true});
    win.print();
    setTimeout(() => frame.remove(), 300000);
  } catch (error) {
    frame.remove();
    throw error;
  }
}

async function openPrintApp(app, path, bytes) {
  if (!Platform.isDesktopApp && typeof navigator.share === "function") {
    const file = new File([bytes], path.split("/").pop(), {type:"application/pdf"});
    if (navigator.canShare?.({files:[file]})) {
      try { await navigator.share({files:[file]}); return; }
      catch (error) { if (error.name === "AbortError") return; }
    }
  }
  if (typeof app.openWithDefaultApp === "function") {
    await app.openWithDefaultApp(path);
  } else if (Platform.isDesktopApp) {
    const msg = await require("electron").shell.openPath(require("path").join(app.vault.adapter.getBasePath(), path));
    if (msg) throw Error(msg);
  } else {
    const file = app.vault.getAbstractFileByPath(path);
    if (!file) throw Error("PDF im Vault noch nicht verfügbar.");
    await app.workspace.getLeaf("tab").openFile(file);
    new Notice("PDF geöffnet. Über das Dateimenü teilen und in der PDF-App drucken.", 9000);
  }
}

class PrintReview extends Modal {
  ask(path, message, bytes, label, signal) {
    return new Promise(resolve => {
      this.finish = resolve;
      this.open();
      const root = this.contentEl;
      el(root, "h2", "Drucken");
      el(root, "p", path);
      if (message) el(root, "p", message);
      const controls = el(root, "div", null, "sf-table-options");
      const next = el(controls, "button", label, "mod-cta");
      next.onclick = () => { resolve(true); this.close(); };
      el(controls, "button", "Abbrechen").onclick = () => this.close();
      signal.addEventListener("abort", () => this.close(), {once:true});
      if (bytes) {
        next.disabled = true;
        const pages = el(root, "div", null, "sf-print-preview");
        renderPrintPages(pages, bytes).catch(error => {
          pages.textContent = "Vorschau nicht verfügbar. " + error.message;
        }).finally(() => { next.disabled = false; });
      }
    });
  }
  onClose() { this.finish(false); this.contentEl.empty(); }
}

async function printDocument(plugin, view) {
  if (!view.file || plugin.printJob) return;
  const controller = new AbortController();
  plugin.printJob = controller;
  const {signal} = controller;
  const app = plugin.app, file = view.file, original = file.path;
  const desktop = Platform.isDesktopApp;
  const settings = {...printDefaults, ...plugin.rawData.printSettings};
  try {
    const path = pdfTarget(plugin.config, file);
    const main = plugin.config.main || original;
    const refreshed = desktop && settings.refresh;
    let warning = "";
    if (refreshed) {
      const result = await plugin.compile(view, false, settings.save);
      if (result !== path) {
        if (result !== false || settings.stopOnError) throw Error("Keine aktuelle PDF erzeugt. Druck gestoppt.");
        warning = "Kompilierung fehlgeschlagen. Die letzte gespeicherte PDF kann veraltet sein.";
      }
    } else {
      if (settings.save) await view.save();
      warning = "Es wird die vorhandene PDF verwendet. Letzte Änderungen können fehlen.";
    }
    const adapter = app.vault.adapter;
    if (desktop) {
      const target = await projectPaths(adapter.getBasePath(), plugin.config, original);
      const stat = await require("fs/promises").lstat(target.out).catch(() => null);
      if (!stat?.isFile()) throw Error("Keine reguläre PDF gefunden: " + path);
    }
    const meta = await adapter.stat(path);
    if (!meta || meta.type !== "file") throw Error("PDF fehlt. Bitte zuerst erstellen oder synchronisieren: " + path);
    for (const source of new Set([original, main])) {
      if ((await adapter.stat(source))?.mtime > meta.mtime)
        warning += " Die PDF ist älter als die Quelldatei.";
    }
    const bytes = await adapter.readBinary(path);
    if (bytes.byteLength < 8 || String.fromCharCode(...new Uint8Array(bytes,0,5)) !== "%PDF-")
      throw Error("Ungültige PDF-Datei.");
    const system = desktop && settings.system;
    if (signal.aborted) return;
    if (warning || settings.preview) {
      const proceed = await new PrintReview(app).ask(path, warning, settings.preview ? bytes : null,
        system ? "Zum Druckdialog" : "PDF öffnen oder teilen", signal);
      if (!proceed) return;
    }
    if (signal.aborted) return;
    if (view.file?.path !== original) throw Error("Die aktive Datei hat sich geändert.");
    if (!system) return await openPrintApp(app, path, bytes);
    try {
      if (process.platform === "linux") await cupsPrint(app, bytes, path.split("/").pop(), signal);
      else await printFrame(view.contentEl.ownerDocument, bytes);
    } catch (error) {
      if (signal.aborted || error.confirmed || !settings.fallback) throw error;
      if (await new PrintReview(app).ask(path, error.message, null, "In PDF-App öffnen", signal))
        await openPrintApp(app, path, bytes);
    }
  } catch (error) {
    if (!signal.aborted) new Notice("Drucken: " + error.message, 9000);
  } finally { plugin.printJob = null; }
}

function printOptions(container, plugin) {
  el(container, "h3", "Drucken");
  const names = {
    save:"Vor dem Drucken speichern", refresh:"PDF vor dem Drucken aktualisieren",
    system: Platform.isDesktopApp && process.platform === "linux" ? "Drucken über CUPS" : "Systemdruckdialog verwenden", preview:"Druckvorschau anzeigen",
    fallback:"Externe PDF-App als Ausweichlösung anbieten", stopOnError:"Drucken bei Kompilierungsfehlern verhindern"
  };
  if (!Platform.isDesktopApp) el(container, "p", "Mobil wird die vorhandene PDF zum Öffnen oder Teilen angeboten.");
  for (const [key, name] of Object.entries(names)) {
    if (!Platform.isDesktopApp && !["save","preview"].includes(key)) continue;
    const read = () => plugin.rawData.printSettings?.[key] ?? printDefaults[key];
    new Setting(container).setName(name).addToggle(toggle => toggle.setValue(read()).onChange(async value => {
      try {
        await plugin.queueWrite(() => ({...plugin.rawData, printSettings:{...plugin.rawData.printSettings,[key]:value}}));
      } catch (error) { toggle.setValue(read()); new Notice(error.message); }
    }));
  }
}

module.exports = class TypstPlugin extends Plugin {
  async onload() {
    addIcon(LOGO_ID, LOGO_PATHS);
    this.register(() => removeIcon(LOGO_ID));
    let data = null;
    try {
      data = await this.loadData();
    } catch (e) {
      this.settingsReadFailed = true;
      console.warn("SatzUndFeder: Einstellungen konnten nicht gelesen werden.", e);
      new Notice("SatzUndFeder: data.json konnte nicht gelesen werden. Standardbefehle werden verwendet; die Datei bleibt unver\xE4ndert.", 1e4);
    }
    this.rawData = data || {};
    this.writeQueue = Promise.resolve();
    try {
      this.snippets = validate(data?.textSnippets ?? snippets);
    } catch (e) {
      this.snippets = validate(snippets);
      this.snippetDataInvalid = true;
      new Notice("Gespeicherte Textbausteine sind ung\xFCltig. Standardbausteine geladen. Bitte data.json pr\xFCfen.");
    }
    this.config = { compiler: "typst", root: "", main: "", output: "", live: false, delay: 1e3, ...data?.compilerSettings };
    this.jobs = /* @__PURE__ */ new Map();
    this.lastPdf = /* @__PURE__ */ new Map();
    this.outputJobs = /* @__PURE__ */ new Map();
    if (PluginSettingTab && Setting) this.addSettingTab(new CompilerSettings(this));
    const { catalog, warnings } = createCatalog(data?.commands);
    this.catalog = catalog;
    this.completions = {};
    for (const prefix of ["", "#"]) this.completions[prefix] = Object.entries(catalog).map(([name, command]) => ({ label: prefix + name, type: command.keyword ? "keyword" : "function", detail: signature(command), info: command.description }));
    if (warnings.length) {
      console.warn("SatzUndFeder:", warnings);
      new Notice("SatzUndFeder: Ung\xFCltige eigene Befehle wurden \xFCbersprungen. Details stehen in der Entwicklerkonsole.", 1e4);
    }
    this.registerView(VIEW, (leaf) => new TypstView(leaf, this));
    this.registrationWarning = "";
    try {
      this.registerExtensions(["typ"], VIEW);
    } catch (e) {
      console.warn("SatzUndFeder: .typ konnte nicht registriert werden.", e);
      const conflict = /existing file extension|already.*(?:extension|registered)|bereits.*registriert/i.test(String(e));
      this.registrationWarning = conflict ? "Die Endung .typ ist bereits belegt. Nutze \u201ETypst-Datei in SatzUndFeder \xF6ffnen\u201C oder den Dateikontextmen\xFC-Eintrag." : "Die Endung .typ konnte nicht zugeordnet werden. Manuelles \xD6ffnen \xFCber \u201ETypst-Datei in SatzUndFeder \xF6ffnen\u201C ist weiterhin m\xF6glich.";
      new Notice(`SatzUndFeder: ${this.registrationWarning}`, 14e3);
    }
    registerNewTabAction(this, LOGO_ID);
    const ribbon = this.addRibbonIcon(LOGO_ID, "SatzUndFeder", () => {
      const menu = new Menu();
      menu.addItem((item) => item.setTitle("Neue Datei").setIcon("file-plus").onClick(() => this.newTypst()));
      menu.addItem((item) => item.setTitle("Typst-Datei \xF6ffnen \u2026").setIcon("folder-open").onClick(() => new FilePicker(this).open()));
      const bounds = ribbon.getBoundingClientRect();
      menu.showAtPosition({ x: bounds.right, y: bounds.top });
    });
    const nib = ribbon.ownerDocument.createElement("img");
    nib.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAZCAYAAAArK+5dAAAAIGNIUk0AAHomAACAhAAA+gAAAIDoAAB1MAAA6mAAADqYAAAXcJy6UTwAAAAGYktHRAAAAAAAAPlDu38AAAAHdElNRQfqDAMAMhBciZS+AAACYUlEQVRIx+2Uy0uVURTF19rf990HejVTG5QQmSTiICRHQYOgQQ0aFSUUOAjpAY0aBQ7yLyiwFKEc9BgGgRENotRmRQRBKmiakJplk1C83nu+sxpcH9eBlDUK7oIzOOx99u+w1z4HKKmkfxW3Cnzsrk5GCXfGi1ckawGQBG0BFgwZE72JnQcH9516Gv8V4FNfTSIfu+ve+2skMxtZBEiANk8L+8n07caOz7PbBoz1VrVJuguoDFJR8bUjAkhIwRswuCVEA82XZxb/CDDRm9njwAHv2UICgCABBBEYAAqxAImrbGYBG7Qw9dDC1MvGC5NzWwLe3axkWahOmW4ANK2GSSDrAze8UJuPBTtaOx+Uh3EY+40SJB3AMVIvIguGMqlgtDqD+U2A8Ts7Gpz8cxH7WcQ2E57M1i11jjQnRbB973TucNX3dCyCICQBUsGewBAL+ZyzH1EiNRKuG9tTFTrlL4lWz6KbAwAlOJEepCQs5sx+5gyyADRAXiAKCw5wMQIvpVdyviwEgKneMluJ3XmBHSAoAaQAEQLgQRyvnUtGiJed6I7tmi+vjPJQUZNp9IQmAL6m94MV6Wi0KoUZTvXVNK245XMCr0qs2DixNi9cN8tWTY89oUJ50Ohg0VsG0X2Az+paOr5kWrv8WmdCC5KC9+8JdcPriIAWSBlAheKrUyoCsYrIBeQHWNSTSFc/bmgfXShkdm09puP36jMunz0kl20zi09K2K1N6Ws7+0YLH8Ci7qaLc9PbfmiTj1qD/NJMq+L8aRAnAH9AUgDYVxCvaMn+RGXDUP3Z4d9+FSWV9B/oFwHfBOTjdyPDAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDI2LTEyLTAzVDAwOjUwOjA1KzAwOjAwZRk20gAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyNi0xMi0wM1QwMDo1MDowNSswMDowMBREjm4AAAAodEVYdGRhdGU6dGltZXN0YW1wADIwMjYtMTItMDNUMDA6NTA6MTYrMDA6MDC+E7WyAAAAAElFTkSuQmCC";
    nib.alt = "";
    nib.width = 24;
    nib.height = 25;
    ribbon.replaceChildren(nib);
    ribbon.setAttribute("aria-haspopup", "menu");
    this.addCommand({ id: "new-typst", name: "Typst-Datei erstellen", callback: () => this.newTypst() });
    this.addCommand({ id: "open-typst", name: "Typst-Datei in SatzUndFeder \xF6ffnen", callback: () => new FilePicker(this).open() });
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (file instanceof TFile && file.extension.toLowerCase() === "typ") menu.addItem((item) => item.setTitle("In SatzUndFeder \xF6ffnen").setIcon("file-code").onClick(() => this.openTypst(file)));
    }));
    for (const [id, name, fn] of [
      ["print", "Drucken", (v) => printDocument(this, v)],
      ["save-as", "Typst-Datei speichern unter \u2026", (v) => v.saveAs()],
      ["snippets", "Typst-Textbaustein einf\xFCgen", (v) => v.snippets()],
      ["parameter-help", "Typst-Parameterhilfe anzeigen", (v) => v.showParameters()],
      ["hide-parameter-help", "Typst-Parameterhilfe ausblenden", (v) => v.panel?.hide()],
      ...(Platform.isDesktopApp ? [
      ["compile", "Typst PDF erstellen", (v) => this.compile(v)],
      ["check", "Typst Syntax pr\xFCfen", (v) => this.compile(v, true)],
      ["preview", "Typst PDF-Vorschau", (v) => this.preview(v)]
      ] : [])
    ]) this.addCommand({ id, name, checkCallback: (checking) => {
      const view = this.app.workspace.getActiveViewOfType(TypstView);
      if (!view) return false;
      if (!checking) fn(view);
      return true;
    } });
  }
  compilerTrustKey() {
    return "typst-editor:compiler:" + this.app.vault.adapter.getBasePath();
  }
  trustedCompiler() {
    const compiler = this.config.compiler || "typst";
    if (compiler !== "typst" && localStorage.getItem(this.compilerTrustKey()) !== compiler)
      throw Error("Eigenen Compilerpfad zuerst in den Plugin-Einstellungen auf diesem Ger\xE4t best\xE4tigen.");
    return compiler;
  }
  queueWrite(update) {
    const write = this.writeQueue.then(async () => {
      if (this.settingsReadFailed) throw Error("data.json konnte nicht gelesen werden. Bitte reparieren und Plugin neu laden.");
      const next = update();
      await this.saveData(next);
      this.rawData = next;
    });
    this.writeQueue = write.catch(() => {
    });
    return write;
  }
  async saveConfig() {
    try {
      await this.queueWrite(() => ({ ...this.rawData, compilerSettings: { ...this.config } }));
    } catch (e) {
      new Notice("Einstellungen konnten nicht gespeichert werden: " + e.message);
    }
  }
  async updateSnippets(change) {
    await this.queueWrite(() => {
      if (this.snippetDataInvalid) throw Error("Gespeicherte Bausteine zuerst in data.json pr\xFCfen.");
      const current = validate(this.rawData.textSnippets ?? snippets);
      const updated = validate(change(current));
      const starter = this.rawData.newDocumentSnippetId;
      return { ...this.rawData, newDocumentSnippetId: updated.some(item => item.id === starter) ? starter : "", textSnippets: updated.map(({ id, label, template }) => ({ id, label, template })) };
    });
    this.snippets = validate(this.rawData.textSnippets);
  }
  saveSnippet(entry) {
    return this.updateSnippets((items) => {
      const index = items.findIndex((item) => item.id === entry.id);
      if (index < 0) items.push(entry);
      else items[index] = entry;
      return items;
    });
  }
  deleteSnippet(id) {
    return this.updateSnippets((items) => items.filter((item) => item.id !== id));
  }
  cancel(view) {
    const j = this.jobs.get(view);
    if (j) {
      clearTimeout(j.timer);
      j.controller?.abort();
      this.jobs.delete(view);
    }
  }
  onunload() {
    this.printJob?.abort();
    for (const v of this.jobs.keys()) this.cancel(v);
  }
  toggleLive(view) {
    if (!Platform.isDesktopApp) return;
    this.config.live = !this.config.live;
    void this.saveConfig();
    if (this.config.live) this.schedule(view);
    else for (const v of this.jobs.keys()) this.cancel(v);
    new Notice("Typst Live: " + (this.config.live ? "an" : "aus"));
  }
  schedule(view) {
    if (!Platform.isDesktopApp) return;
    if (view.status) view.status.textContent = "Typst: PDF nicht aktuell \u2013 \xC4nderungen";
    this.cancel(view);
    if (!this.config.live || !view.file) return;
    const timer = setTimeout(() => this.compile(view), Math.max(250, Number(this.config.delay) || 1e3));
    this.jobs.set(view, { timer });
  }
  async compile(view, check = false, saveFirst = true) {
    if (!Platform.isDesktopApp) return;
    if (!view.file) return;
    this.cancel(view);
    const controller = new AbortController();
    const job = { controller };
    this.jobs.set(view, job);
    let out;
    const current = () => this.jobs.get(view) === job && !controller.signal.aborted && (!out || this.outputJobs.get(out) === job);
    try {
      const path = require("path");
      const adapter = this.app.vault.adapter;
      if (!adapter.getBasePath) throw Error("Lokaler Desktop-Vault erforderlich");
      const { resolve, main, root, outRel, out: target } = await projectPaths(adapter.getBasePath(), this.config, view.file.path);
      if (!current()) return;
      out = target;
      const previous = this.outputJobs.get(out);
      if (previous && previous !== job) previous.controller.abort();
      this.outputJobs.set(out, job);
      for (const leaf of this.app.workspace.getLeavesOfType(VIEW)) {
        const v = leaf.view;
        if (saveFirst && v.file && typeof v.save === "function") await v.save();
      }
      if (!current()) return;
      view.status.textContent = "Typst: kompiliert \u2026 \u2013 bisherige PDF bleibt erhalten";
      const compiler = await findCompiler(this.trustedCompiler(), controller.signal, adapter.getBasePath());
      if (!current()) return;
      const result = await atomicPdf(out, (pdf) => runCompiler(compiler.executable, ["compile", "--root", root, "--diagnostic-format", "short", main, pdf], root, controller.signal), current, check);
      if (!current()) return;
      view.status.replaceChildren();
      el(view.status, "div", result.code === 0 ? check ? "Typst: Syntaxpr\xFCfung erfolgreich \u2013 PDF unver\xE4ndert" : "Typst: PDF aktuell" : "Typst: PDF nicht aktuell \u2013 Compilerfehler");
      const displayed = result.diagnostics.slice(0, 200);
      if (displayed.length < result.diagnostics.length) el(view.status, "div", "Die ersten 200 Diagnosen werden angezeigt.");
      const activePath = resolve(view.file.path);
      const marks = [];
      const doc = view.editor.state.doc;
      for (const d of displayed) {
        if (path.resolve(root, d.file) === activePath && d.line >= 1 && d.line <= doc.lines) {
          const l = doc.line(d.line);
          marks.push(Decoration.line({ class: d.severity === "error" ? "typst-diagnostic-error" : "typst-diagnostic-warning" }).range(l.from));
        }
      }
      view.editor.dispatch({ effects: view.diagEffect.of(Decoration.set(marks, true)) });
      for (const d of displayed) {
        const b = el(view.status, "button", `${d.file}:${d.line}:${d.column} ${d.severity}: ${d.message}`);
        b.onclick = () => {
          const f = path.resolve(root, d.file);
          if (f === activePath) {
            const line = view.editor.state.doc.line(Math.min(Math.max(1, d.line), view.editor.state.doc.lines));
            view.editor.dispatch({ selection: { anchor: Math.min(line.to, line.from + Math.max(0, d.column - 1)) }, scrollIntoView: true });
            view.editor.focus();
          }
        };
      }
      if (result.output && !result.diagnostics.length) el(view.status, "pre", result.output);
      if (!result.published) return result.code !== 0 ? false : undefined;
      this.lastPdf.set(view, normalizePath(outRel));
      if (view.previewLeaf) await this.preview(view, false);
      if (current()) return normalizePath(outRel);
    } catch (e) {
      if (current()) {
        if (view.status) view.status.textContent = "Typst: PDF nicht aktuell \u2013 " + String(e);
        new Notice("Typst: " + String(e), 8e3);
      }
    } finally {
      if (out && this.outputJobs.get(out) === job) this.outputJobs.delete(out);
      if (this.jobs.get(view) === job) this.jobs.delete(view);
    }
  }
  async preview(view, compileIfMissing = true) {
    if (!Platform.isDesktopApp) return;
    if (!this.lastPdf.has(view) && compileIfMissing) {
      await this.compile(view);
    }
    const p = this.lastPdf.get(view);
    if (!p) return;
    let file;
    for (let i = 0; i < 20; i++) {
      file = this.app.vault.getAbstractFileByPath(p);
      if (file) break;
      await new Promise((r) => setTimeout(r, 100));
    }
    if (!file) {
      new Notice("PDF noch nicht im Vault indexiert; Vorschau erneut \xF6ffnen.");
      return;
    }
    if (this.lastPdf.get(view) !== p) return;
    const leaf = view.previewLeaf || this.app.workspace.getLeaf("split", "vertical");
    view.previewLeaf = leaf;
    await leaf.openFile(file, { active: false });
  }
  async openTypst(file, targetLeaf) {
    try {
      const leaf = targetLeaf ?? this.app.workspace.getLeaf(false);
      await leaf.setViewState({ type: VIEW, state: { file: file.path }, active: true });
    } catch (e) {
      console.error("SatzUndFeder: \xD6ffnen fehlgeschlagen.", e);
      new Notice(`Typst-Datei konnte nicht ge\xF6ffnet werden: ${String(e)}`, 1e4);
    }
  }
  async newTypst(targetLeaf) {
    try {
      const folder = this.app.workspace.getActiveFile()?.parent?.path || "";
      let i = 0, path;
      do {
        path = normalizePath(`${folder === "/" ? "" : folder}/Typst${i ? " " + i : ""}.typ`.replace(/^\//, ""));
        i++;
      } while (this.app.vault.getAbstractFileByPath(path));
      const file = await this.app.vault.create(path, this.snippets.find((s) => s.id === this.rawData.newDocumentSnippetId)?.template ?? "");
      await this.openTypst(file, targetLeaf);
    } catch (e) {
      new Notice(`Typst-Datei konnte nicht erstellt werden: ${String(e)}`, 1e4);
    }
  }
};
var CompilerSettings = class extends (PluginSettingTab || class {
}) {
  constructor(plugin) {
    super(plugin.app, plugin);
    this.plugin = plugin;
  }
  display() {
    const c = this.containerEl;
    c.empty();
    const p = this.plugin;
    const header = el(c, "div", null, "typst-editor-brand");
    const logo = el(header, "img");
    logo.src = SETTINGS_LOGO;
    logo.alt = "";
    logo.width = 144;
    logo.height = 96;
    el(header, "h2", "SatzUndFeder");
    printOptions(c, p);
    snippetSettings(el(c, "section", null, "typst-snippet-settings"), p);
    if (!Platform.isDesktopApp) {
      el(c, "p", "Mobiler Editor: Typst-Dateien lassen sich im Vault bearbeiten und speichern. Syntaxprüfung und PDF-Erstellung stehen am Desktop zur Verfügung.");
      return;
    }
    const status = el(c, "pre", "Systemdiagnose: " + JSON.stringify(environment(), null, 2));
    new Setting(c).setName("Compiler testen").addButton((b) => b.setButtonText("Testkompilierung").onClick(async () => {
      try {
        status.textContent = JSON.stringify(await systemTest(p.trustedCompiler(), p.app.vault.adapter.getBasePath()), null, 2);
      } catch (e) {
        status.textContent = String(e);
      }
    }));
    new Setting(c).setName("Diagnosebericht exportieren").addButton((b) => b.setButtonText("In Vault speichern").onClick(async () => {
      try {
        const name = "Typst-Diagnose-" + Date.now() + ".md";
        await p.app.vault.create(name, "# Typst-Diagnose\n\n" + status.textContent);
        new Notice(name);
      } catch (e) {
        new Notice(String(e));
      }
    }));
    for (const [key, name, desc] of [["compiler", "Typst-Compiler", "typst = automatische Suche (Home/PATH); oder absoluter Programmpfad"], ["root", "Projektwurzel", "Vault-relativ; leer = Vault-Wurzel"], ["main", "Hauptdokument", "Vault-relative .typ-Datei; leer = aktuelle Datei"], ["output", "PDF-Ausgabe", "Vault-relative .pdf-Datei; leer = neben Hauptdatei"]]) new Setting(c).setName(name).setDesc(desc).addText((t) => t.setValue(p.config[key]).onChange(async (v) => {
      p.config[key] = v.trim();
      await p.saveConfig();
    }));
    new Setting(c).setName("Eigenen Compilerpfad auf diesem Ger\xE4t best\xE4tigen").setDesc("Pr\xFCfe vor der Freigabe den oben eingetragenen absoluten Pfad.").addButton((b) => b.setButtonText("Pfad freigeben").onClick(() => {
      const compiler = p.config.compiler;
      if (!require("path").isAbsolute(compiler)) {
        new Notice("Bitte zuerst einen absoluten Compilerpfad eintragen.");
        return;
      }
      localStorage.setItem(p.compilerTrustKey(), compiler);
      new Notice("Compilerpfad freigegeben: " + compiler);
    }));
    new Setting(c).setName("Live-Kompilierung").addToggle((t) => t.setValue(p.config.live).onChange(async (v) => {
      p.config.live = v;
      if (!v) for (const view of p.jobs.keys()) p.cancel(view);
      await p.saveConfig();
    }));
    new Setting(c).setName("Verz\xF6gerung (ms)").addText((t) => t.setValue(String(p.config.delay)).onChange(async (v) => {
      if (Number(v) >= 250 && Number(v) <= 6e4) {
        p.config.delay = Number(v);
        await p.saveConfig();
      }
    }));
  }
};
