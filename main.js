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
      page: null,
      text: "font, size, fill, weight, style, lang, body",
      par: "leading, spacing, justify, first-line-indent",
      image: null,
      figure: null,
      table: null,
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
        ["Einzug vergrößern (1,5 cm)", "indent-increase", "", "indent"],
        ["Einzug verkleinern (1,5 cm)", "indent-decrease", "", "outdent"],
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
      return { context, command, params, named, active: active || null, spread, candidates };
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
    module2.exports = { findCall, resolveCall, parameterSuggestions: parameterSuggestions2, valueSuggestions };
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
      return { description: typeof value.description === "string" ? value.description : "Eigene Funktion aus data.json.", params };
    }
    function createCatalog2(commands) {
      const catalog = /* @__PURE__ */ Object.create(null), warnings = [];
      for (const [name, signature3] of Object.entries(BUILTINS)) catalog[name] = rich[name] ?? legacyCommand(signature3, false, keywords.has(name));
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
      return { resolve, main, root, outRel, out: path.join(parent, path.basename(out)) };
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
    module2.exports = { runCompiler: runCompiler2, environment: environment2, findCompiler: findCompiler2, projectPaths: projectPaths2, atomicPdf: atomicPdf2, systemTest: systemTest2 };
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
    module2.exports = { SaveAs: SaveAs2 };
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
var { runCompiler, findCompiler, projectPaths, atomicPdf, systemTest, environment } = Platform.isDesktopApp ? require_compiler() : {};
var { formatGroups, snippets, editFor } = require_formats();
var { registerNewTabAction } = require_new_tab();
var { SaveAs } = require_save_as();
var LOGO_ID = "typst-editor-document";
var LOGO_PATHS = "<path fill=\"#d59313\" fill-opacity=\"0.0275\" stroke=\"none\" d=\"M26 24h4v4h-4z\"/><path fill=\"#da990f\" fill-opacity=\"0.3647\" stroke=\"none\" d=\"M30 24h4v4h-4z\"/><path fill=\"#d89810\" fill-opacity=\"0.7804\" stroke=\"none\" d=\"M34 24h4v4h-4z\"/><path fill=\"#d79712\" fill-opacity=\"0.9725\" stroke=\"none\" d=\"M38 24h4v4h-4z\"/><path fill=\"#d79712\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M42 24h4v4h-4z\"/><path fill=\"#d79814\" fill-opacity=\"0.9216\" stroke=\"none\" d=\"M46 24h4v4h-4z\"/><path fill=\"#d79a17\" fill-opacity=\"0.6745\" stroke=\"none\" d=\"M50 24h4v4h-4z\"/><path fill=\"#d99b1d\" fill-opacity=\"0.2627\" stroke=\"none\" d=\"M54 24h4v4h-4z\"/><path fill=\"#dfad4c\" fill-opacity=\"0.0118\" stroke=\"none\" d=\"M58 24h4v4h-4z\"/><path fill=\"#dd9914\" fill-opacity=\"0.0235\" stroke=\"none\" d=\"M22 28h4v4h-4z\"/><path fill=\"#d89610\" fill-opacity=\"0.4980\" stroke=\"none\" d=\"M26 28h4v4h-4z\"/><path fill=\"#d6940e\" fill-opacity=\"0.9490\" stroke=\"none\" d=\"M30 28h4v4h-4z\"/><path fill=\"#d7950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M34 28h4v4h-4zM42 32h4v4h-4zM42 36h4v4h-4zM26 44h4v4h-4zM30 44h4v4h-4zM34 44h4v4h-4zM22 48h4v4h-4zM26 48h4v4h-4zM34 52h4v4h-4zM42 56h4v4h-4zM30 64h4v4h-4z\"/><path fill=\"#d7960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 28h4v4h-4zM42 28h4v4h-4zM30 32h4v4h-4zM46 32h4v4h-4zM54 32h4v4h-4zM30 36h4v4h-4zM38 40h4v4h-4z\"/><path fill=\"#d79610\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M46 28h4v4h-4zM50 32h4v4h-4z\"/><path fill=\"#d79711\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M50 28h4v4h-4z\"/><path fill=\"#d79813\" fill-opacity=\"0.9098\" stroke=\"none\" d=\"M54 28h4v4h-4z\"/><path fill=\"#d89a17\" fill-opacity=\"0.5255\" stroke=\"none\" d=\"M58 28h4v4h-4z\"/><path fill=\"#d99b20\" fill-opacity=\"0.1020\" stroke=\"none\" d=\"M62 28h4v4h-4z\"/><path fill=\"#d89711\" fill-opacity=\"0.3451\" stroke=\"none\" d=\"M22 32h4v4h-4z\"/><path fill=\"#d79610\" fill-opacity=\"0.9569\" stroke=\"none\" d=\"M26 32h4v4h-4z\"/><path fill=\"#d7950e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M34 32h4v4h-4zM38 32h4v4h-4zM26 40h4v4h-4zM26 52h4v4h-4zM30 56h4v4h-4z\"/><path fill=\"#d79710\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 32h4v4h-4z\"/><path fill=\"#d69613\" fill-opacity=\"0.7882\" stroke=\"none\" d=\"M62 32h4v4h-4z\"/><path fill=\"#d69716\" fill-opacity=\"0.3490\" stroke=\"none\" d=\"M66 32h4v4h-4z\"/><path fill=\"#d5971b\" fill-opacity=\"0.0471\" stroke=\"none\" d=\"M70 32h4v4h-4z\"/><path fill=\"#dc970d\" fill-opacity=\"0.1059\" stroke=\"none\" d=\"M18 36h4v4h-4z\"/><path fill=\"#d8970e\" fill-opacity=\"0.8078\" stroke=\"none\" d=\"M22 36h4v4h-4z\"/><path fill=\"#d6950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M26 36h4v4h-4zM30 40h4v4h-4zM34 40h4v4h-4zM34 56h4v4h-4zM38 56h4v4h-4zM30 60h4v4h-4zM42 60h4v4h-4zM46 60h4v4h-4zM50 60h4v4h-4zM54 60h4v4h-4zM34 64h4v4h-4zM38 64h4v4h-4zM42 64h4v4h-4z\"/><path fill=\"#d7960e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M34 36h4v4h-4z\"/><path fill=\"#d6950e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 36h4v4h-4zM22 44h4v4h-4zM18 52h4v4h-4zM26 56h4v4h-4zM26 60h4v4h-4zM46 64h4v4h-4zM50 64h4v4h-4z\"/><path fill=\"#da970f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M46 36h4v4h-4z\"/><path fill=\"#da980e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M50 36h4v4h-4z\"/><path fill=\"#d7970e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M54 36h4v4h-4z\"/><path fill=\"#d6960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 36h4v4h-4z\"/><path fill=\"#d5950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 36h4v4h-4zM58 60h4v4h-4z\"/><path fill=\"#d59510\" fill-opacity=\"0.9686\" stroke=\"none\" d=\"M66 36h4v4h-4z\"/><path fill=\"#d59512\" fill-opacity=\"0.7176\" stroke=\"none\" d=\"M70 36h4v4h-4z\"/><path fill=\"#d7991a\" fill-opacity=\"0.3569\" stroke=\"none\" d=\"M74 36h4v4h-4z\"/><path fill=\"#d99d22\" fill-opacity=\"0.0980\" stroke=\"none\" d=\"M78 36h4v4h-4z\"/><path fill=\"#cd8f0f\" fill-opacity=\"0.0039\" stroke=\"none\" d=\"M14 40h4v4h-4z\"/><path fill=\"#d8930e\" fill-opacity=\"0.4902\" stroke=\"none\" d=\"M18 40h4v4h-4z\"/><path fill=\"#d7950d\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M22 40h4v4h-4z\"/><path fill=\"#cf9412\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M42 40h4v4h-4z\"/><path fill=\"#918027\" fill-opacity=\"0.9647\" stroke=\"none\" d=\"M46 40h4v4h-4z\"/><path fill=\"#8e7f27\" fill-opacity=\"0.9725\" stroke=\"none\" d=\"M50 40h4v4h-4z\"/><path fill=\"#cf9410\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M54 40h4v4h-4z\"/><path fill=\"#db980d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 40h4v4h-4z\"/><path fill=\"#d8960d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 40h4v4h-4zM62 52h4v4h-4z\"/><path fill=\"#d8960e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 40h4v4h-4zM70 40h4v4h-4z\"/><path fill=\"#d9970f\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M74 40h4v4h-4z\"/><path fill=\"#d99710\" fill-opacity=\"0.8275\" stroke=\"none\" d=\"M78 40h4v4h-4z\"/><path fill=\"#da980f\" fill-opacity=\"0.5608\" stroke=\"none\" d=\"M82 40h4v4h-4z\"/><path fill=\"#df9a12\" fill-opacity=\"0.3137\" stroke=\"none\" d=\"M86 40h4v4h-4z\"/><path fill=\"#eca215\" fill-opacity=\"0.1529\" stroke=\"none\" d=\"M90 40h4v4h-4z\"/><path fill=\"#ffaf15\" fill-opacity=\"0.0627\" stroke=\"none\" d=\"M94 40h4v4h-4z\"/><path fill=\"#db9510\" fill-opacity=\"0.1412\" stroke=\"none\" d=\"M14 44h4v4h-4z\"/><path fill=\"#d7940e\" fill-opacity=\"0.8627\" stroke=\"none\" d=\"M18 44h4v4h-4z\"/><path fill=\"#d9970e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 44h4v4h-4z\"/><path fill=\"#897d2a\" fill-opacity=\"0.9569\" stroke=\"none\" d=\"M42 44h4v4h-4z\"/><path fill=\"#055355\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M46 44h4v4h-4z\"/><path fill=\"#045455\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M50 44h4v4h-4z\"/><path fill=\"#637336\" fill-opacity=\"0.9647\" stroke=\"none\" d=\"M54 44h4v4h-4z\"/><path fill=\"#9d8421\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 44h4v4h-4z\"/><path fill=\"#9a8322\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 44h4v4h-4z\"/><path fill=\"#9b8323\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 44h4v4h-4z\"/><path fill=\"#9a8222\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M70 44h4v4h-4z\"/><path fill=\"#9a8121\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M74 44h4v4h-4z\"/><path fill=\"#9b8221\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M78 44h4v4h-4z\"/><path fill=\"#9c8523\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M82 44h4v4h-4z\"/><path fill=\"#998423\" fill-opacity=\"0.9804\" stroke=\"none\" d=\"M86 44h4v4h-4z\"/><path fill=\"#938025\" fill-opacity=\"0.9059\" stroke=\"none\" d=\"M90 44h4v4h-4z\"/><path fill=\"#98862d\" fill-opacity=\"0.7412\" stroke=\"none\" d=\"M94 44h4v4h-4z\"/><path fill=\"#dd9611\" fill-opacity=\"0.0157\" stroke=\"none\" d=\"M10 48h4v4h-4z\"/><path fill=\"#d9950c\" fill-opacity=\"0.5490\" stroke=\"none\" d=\"M14 48h4v4h-4z\"/><path fill=\"#d6950e\" fill-opacity=\"0.9961\" stroke=\"none\" d=\"M18 48h4v4h-4z\"/><path fill=\"#d8960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M30 48h4v4h-4zM34 48h4v4h-4z\"/><path fill=\"#da960d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 48h4v4h-4z\"/><path fill=\"#857c2b\" fill-opacity=\"0.9608\" stroke=\"none\" d=\"M42 48h4v4h-4z\"/><path fill=\"#035356\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M46 48h4v4h-4z\"/><path fill=\"#025355\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M50 48h4v4h-4z\"/><path fill=\"#576d38\" fill-opacity=\"0.9725\" stroke=\"none\" d=\"M54 48h4v4h-4z\"/><path fill=\"#8f7e23\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 48h4v4h-4z\"/><path fill=\"#8e8026\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M62 48h4v4h-4z\"/><path fill=\"#8f8226\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 48h4v4h-4z\"/><path fill=\"#8e8025\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M70 48h4v4h-4z\"/><path fill=\"#8f8024\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M74 48h4v4h-4z\"/><path fill=\"#908123\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M78 48h4v4h-4zM82 48h4v4h-4z\"/><path fill=\"#8c7e23\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M86 48h4v4h-4z\"/><path fill=\"#8a7d24\" fill-opacity=\"0.9412\" stroke=\"none\" d=\"M90 48h4v4h-4z\"/><path fill=\"#8c802b\" fill-opacity=\"0.7843\" stroke=\"none\" d=\"M94 48h4v4h-4z\"/><path fill=\"#df970b\" fill-opacity=\"0.0078\" stroke=\"none\" d=\"M6 52h4v4h-4z\"/><path fill=\"#d8940d\" fill-opacity=\"0.3765\" stroke=\"none\" d=\"M10 52h4v4h-4z\"/><path fill=\"#d7940d\" fill-opacity=\"0.9451\" stroke=\"none\" d=\"M14 52h4v4h-4z\"/><path fill=\"#d6940f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M22 52h4v4h-4zM54 56h4v4h-4zM22 60h4v4h-4zM34 60h4v4h-4zM38 60h4v4h-4z\"/><path fill=\"#d8950f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M30 52h4v4h-4z\"/><path fill=\"#d8950e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M38 52h4v4h-4z\"/><path fill=\"#cd9112\" fill-opacity=\"0.9882\" stroke=\"none\" d=\"M42 52h4v4h-4z\"/><path fill=\"#8a7c28\" fill-opacity=\"0.9529\" stroke=\"none\" d=\"M46 52h4v4h-4z\"/><path fill=\"#867b29\" fill-opacity=\"0.9373\" stroke=\"none\" d=\"M50 52h4v4h-4z\"/><path fill=\"#ca9112\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M54 52h4v4h-4z\"/><path fill=\"#d9960d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 52h4v4h-4z\"/><path fill=\"#d8970d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M66 52h4v4h-4zM70 52h4v4h-4z\"/><path fill=\"#d9990e\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M74 52h4v4h-4z\"/><path fill=\"#da990d\" fill-opacity=\"0.8510\" stroke=\"none\" d=\"M78 52h4v4h-4z\"/><path fill=\"#da990e\" fill-opacity=\"0.6118\" stroke=\"none\" d=\"M82 52h4v4h-4z\"/><path fill=\"#db970c\" fill-opacity=\"0.3608\" stroke=\"none\" d=\"M86 52h4v4h-4z\"/><path fill=\"#e9a011\" fill-opacity=\"0.2000\" stroke=\"none\" d=\"M90 52h4v4h-4z\"/><path fill=\"#faa811\" fill-opacity=\"0.0941\" stroke=\"none\" d=\"M94 52h4v4h-4z\"/><path fill=\"#df9914\" fill-opacity=\"0.1608\" stroke=\"none\" d=\"M2 56h4v4h-4z\"/><path fill=\"#d8950b\" fill-opacity=\"0.5176\" stroke=\"none\" d=\"M6 56h4v4h-4z\"/><path fill=\"#d7950c\" fill-opacity=\"0.9451\" stroke=\"none\" d=\"M10 56h4v4h-4z\"/><path fill=\"#d6940d\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M14 56h4v4h-4z\"/><path fill=\"#d6940e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M18 56h4v4h-4zM22 56h4v4h-4z\"/><path fill=\"#d9960f\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M46 56h4v4h-4z\"/><path fill=\"#d9960e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M50 56h4v4h-4z\"/><path fill=\"#d5940e\" fill-opacity=\"1.0000\" stroke=\"none\" d=\"M58 56h4v4h-4zM62 56h4v4h-4z\"/><path fill=\"#d6960f\" fill-opacity=\"0.9843\" stroke=\"none\" d=\"M66 56h4v4h-4z\"/><path fill=\"#d69814\" fill-opacity=\"0.7765\" stroke=\"none\" d=\"M70 56h4v4h-4z\"/><path fill=\"#d79b19\" fill-opacity=\"0.4078\" stroke=\"none\" d=\"M74 56h4v4h-4z\"/><path fill=\"#d79b1a\" fill-opacity=\"0.1176\" stroke=\"none\" d=\"M78 56h4v4h-4z\"/><path fill=\"#f3cc7f\" fill-opacity=\"0.0078\" stroke=\"none\" d=\"M82 56h4v4h-4z\"/><path fill=\"#e19c1b\" fill-opacity=\"0.1569\" stroke=\"none\" d=\"M2 60h4v4h-4z\"/><path fill=\"#d89712\" fill-opacity=\"0.3255\" stroke=\"none\" d=\"M6 60h4v4h-4z\"/><path fill=\"#d89711\" fill-opacity=\"0.5176\" stroke=\"none\" d=\"M10 60h4v4h-4z\"/><path fill=\"#d79510\" fill-opacity=\"0.7569\" stroke=\"none\" d=\"M14 60h4v4h-4z\"/><path fill=\"#d69510\" fill-opacity=\"0.9490\" stroke=\"none\" d=\"M18 60h4v4h-4z\"/><path fill=\"#d59511\" fill-opacity=\"0.8196\" stroke=\"none\" d=\"M62 60h4v4h-4z\"/><path fill=\"#d69816\" fill-opacity=\"0.4039\" stroke=\"none\" d=\"M66 60h4v4h-4z\"/><path fill=\"#dca129\" fill-opacity=\"0.0784\" stroke=\"none\" d=\"M70 60h4v4h-4z\"/><path fill=\"#db9d22\" fill-opacity=\"0.0510\" stroke=\"none\" d=\"M14 64h4v4h-4z\"/><path fill=\"#d7981a\" fill-opacity=\"0.2510\" stroke=\"none\" d=\"M18 64h4v4h-4z\"/><path fill=\"#d69412\" fill-opacity=\"0.5961\" stroke=\"none\" d=\"M22 64h4v4h-4z\"/><path fill=\"#d8960f\" fill-opacity=\"0.8980\" stroke=\"none\" d=\"M26 64h4v4h-4z\"/><path fill=\"#d69510\" fill-opacity=\"0.9137\" stroke=\"none\" d=\"M54 64h4v4h-4z\"/><path fill=\"#d79714\" fill-opacity=\"0.5490\" stroke=\"none\" d=\"M58 64h4v4h-4z\"/><path fill=\"#d79919\" fill-opacity=\"0.1216\" stroke=\"none\" d=\"M62 64h4v4h-4z\"/><path fill=\"#dea534\" fill-opacity=\"0.0118\" stroke=\"none\" d=\"M22 68h4v4h-4z\"/><path fill=\"#d99a19\" fill-opacity=\"0.2157\" stroke=\"none\" d=\"M26 68h4v4h-4z\"/><path fill=\"#d89714\" fill-opacity=\"0.5451\" stroke=\"none\" d=\"M30 68h4v4h-4z\"/><path fill=\"#d89814\" fill-opacity=\"0.8314\" stroke=\"none\" d=\"M34 68h4v4h-4z\"/><path fill=\"#d89812\" fill-opacity=\"0.9804\" stroke=\"none\" d=\"M38 68h4v4h-4z\"/><path fill=\"#d79711\" fill-opacity=\"0.9922\" stroke=\"none\" d=\"M42 68h4v4h-4z\"/><path fill=\"#d79713\" fill-opacity=\"0.8980\" stroke=\"none\" d=\"M46 68h4v4h-4z\"/><path fill=\"#d79813\" fill-opacity=\"0.6431\" stroke=\"none\" d=\"M50 68h4v4h-4z\"/><path fill=\"#d89a1a\" fill-opacity=\"0.2588\" stroke=\"none\" d=\"M54 68h4v4h-4z\"/><path fill=\"#dea93e\" fill-opacity=\"0.0118\" stroke=\"none\" d=\"M58 68h4v4h-4z\"/>";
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
    for (const {label, template} of this.items) {
      const b = el(this.contentEl, "button", label, "typst-picker-button");
      b.onclick = () => {
        this.close();
        this.choose(template);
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
const indentEnd = "]) // SatzUndFeder-Einzug";
function indentStart(steps) {
  // Typst knows the actual available width, including columns and local margins.
  return "#layout(s => pad(left: calc.min(" + steps +
    ", calc.max(0, calc.floor(s.width / 1.5cm + 0.000001) - 1)) * 1.5cm)[";
}

function indentLimit(prefix) {
  // Stop repeated clicks at the limit for fixed page sizes. Dynamic layouts
  // are bounded by the layout expression at typesetting time.
  const dimensions = {a3:[29.7,42], a4:[21,29.7], a5:[14.8,21], "us-letter":[21.59,27.94]};
  let width = 21, height = 29.7, flipped = false, left, right, columns = 1;
  function length(value) {
    const m = /^(\d*\.?\d+)\s*(cm|mm|pt|in)$/.exec(value.trim());
    return m ? Number(m[1]) * ({cm:1,mm:0.1,pt:2.54/72,in:2.54})[m[2]] : NaN;
  }
  for (const match of prefix.matchAll(/^\s*#set\s+page\s*\(((?:[^()]|\([^()]*\))*)\)/gm)) {
    const options = match[1];
    const paper = /^\s*(?:paper:\s*)?"([^"]+)"/.exec(options);
    if (paper) [width,height] = dimensions[paper[1]] || [NaN,NaN];
    for (const arg of options.matchAll(/(?:^|,)\s*(width|height|margin|flipped|columns)\s*:\s*(\([^)]*\)|[^,]+)/g)) {
      const value = arg[2].trim();
      switch (arg[1]) {
        case "width": width = length(value); break;
        case "height": height = length(value); break;
        case "flipped": flipped = value === "true"; break;
        case "columns": columns = Number(value); break;
        case "margin":
          if (value.startsWith("(")) {
            const margins = {};
            for (const pair of value.matchAll(/(left|right|x|rest)\s*:\s*([^,)]+)/g))
              margins[pair[1]] = length(pair[2]);
            left = margins.left ?? margins.x ?? margins.rest;
            right = margins.right ?? margins.x ?? margins.rest;
          } else left = right = value === "auto" ? undefined : length(value);
          break;
      }
    }
  }
  const margin = Math.min(width,height) * 2.5 / 21;
  const available = (flipped ? height : width) - (left ?? margin) - (right ?? margin);
  if (!Number.isFinite(available) || columns !== 1) return Infinity;
  return Math.max(0,Math.floor(available / 1.5 + 0.000001) - 1);
}

function adjustIndent(editor, delta) {
  const {doc,selection} = editor.state;
  const source = doc.toString();
  const lines = source.split("\n");
  const targets = selection.ranges.map(range => {
    const first = doc.lineAt(range.from).number - 1;
    const last = doc.lineAt(range.empty ? range.to : range.to - 1).number - 1;
    return {first,last,empty:range.empty};
  });
  const changes = [];
  let limited = false;
  function boundary(text) {
    return /^\s*(?:$|\/\/|#(?:set|let|show|import|include|pagebreak|parbreak)\b|=+\s|[-+/]\s|\x60{3}|#layout\(|\]\) \/\/ SatzUndFeder-Einzug)/.test(text);
  }
  let table = false, raw = false, directiveDepth = 0;
  for (let i = 0; i <= targets[targets.length-1].last && i < lines.length; i++) {
    const first = i;
    const line = lines[i];
    if (line.startsWith(tableStart)) table = true;
    if (table) {
      if (line === tableEnd) table = false;
      continue;
    }
    if (/^\s*\x60{3}/.test(line)) { raw = !raw; continue; }
    if (raw) continue;
    if (directiveDepth || /^\s*#(?:set|let|show|import|include)\b/.test(line)) {
      const code = line.replace(/"(?:\\.|[^"\\])*"|\/\/.*$/g, "");
      for (const token of code) {
        if ("([{".includes(token)) directiveDepth++;
        if (")]}".includes(token)) directiveDepth = Math.max(0, directiveDepth-1);
      }
      continue;
    }
    const match = /^#layout\(s => pad\(left: calc\.min\((\d+),/.exec(line);
    const steps = match && line === indentStart(Number(match[1])) ? Number(match[1]) : 0;
    if (steps) {
      const end = lines.indexOf(indentEnd,i+1);
      if (end < 0) break;
      i = end;
    } else {
      if (/^\s*(?:\/\/|#(?:set|let|show|import|include|pagebreak|parbreak)\b|#layout\(|\]\) \/\/ SatzUndFeder-Einzug)/.test(line)) continue;
      if (!line.trim() && !targets.some(t=>t.empty && t.first===i)) continue;
      if (!boundary(line)) while (i+1 < lines.length && !boundary(lines[i+1])) i++;
    }
    if (!targets.some(t=>t.first<=i && t.last>=first)) continue;
    const start = doc.line(first+1), end = doc.line(i+1);
    const limit = delta > 0 ? indentLimit(source.slice(0,start.from)) : 0;
    const next = delta < 0 ? Math.max(0,steps-1) : Math.max(steps,Math.min(limit,steps+1));
    if (steps===next) { if (delta>0) limited=true; continue; }
    if (!steps) {
      changes.push({from:start.from,insert:indentStart(next)+"\n"});
      changes.push({from:end.to,insert:"\n"+indentEnd});
    } else if (next) {
      changes.push({from:start.from,to:start.to,insert:indentStart(next)});
    } else {
      changes.push({from:start.from,to:start.to+1});
      changes.push({from:end.from-1,to:end.to});
    }
  }
  if (changes.length) {
    const set = editor.state.changes(changes);
    const mapped = selection.ranges.map(range => {
      const at = range.from;
      const emptyLine = range.empty && doc.lineAt(at).length===0;
      const opening = emptyLine && changes.find(c=>c.from===at && c.insert);
      if (opening) return EditorSelection.cursor(set.mapPos(at,-1)+opening.insert.length);
      const from = set.mapPos(at,1);
      const to = range.empty ? from : set.mapPos(range.to,-1);
      return range.anchor<=range.head ? EditorSelection.range(from,to) : EditorSelection.range(to,from);
    });
    editor.dispatch({changes:set, selection:EditorSelection.create(mapped,selection.mainIndex),
      userEvent:"input.indent", scrollIntoView:true});
  }
  if (limited) new Notice("Maximaler Absatzeinzug erreicht.");
  editor.focus();
}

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
    if (action.kind === "indent" || action.kind === "outdent") {
      adjustIndent(editor, action.kind === "indent" ? 1 : -1);
      return;
    }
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
      signal, timeout: pdf ? 120000 : 3500, maxBuffer: 1024 * 1024,
      env: {...process.env, LANG: "C", LC_ALL: "C", LANGUAGE: "C"}
    };
    if (process.env.APPIMAGE) {
      delete options.env.LD_LIBRARY_PATH;
      delete options.env.LD_PRELOAD;
    }
    const child = require("child_process").execFile(program, args, options, (error, stdout, stderr) => {
      if (!error) return resolve(stdout.trim());
      if (error.code === "ENOENT" || error.code === "EACCES") {
        reject(Object.assign(Error(program + " nicht verfügbar"), {missingClient:true}));
        return;
      }
      const detail = stderr.trim().slice(0, 400);
      if (pdf) {
        const failure = Error("CUPS hat den Druckauftrag nicht bestätigt. Bitte vor einem neuen Versuch die Warteschlange prüfen. " + detail);
        failure.confirmed = true;
        reject(failure);
      } else {
        reject(Error(detail || error.message));
      }
    });
    // The exit status and stderr provide the CUPS diagnostic if the pipe closes early.
    child.stdin.on("error", () => {});
    child.stdin.end(pdf ? new Uint8Array(pdf) : undefined);
  });
}

// Some packaged versions of Obsidian can reach CUPS but lack its command-line tools.
// Use the local IPP endpoint only. Printer names never determine the network host.
function ippPacket(operation, job) {
  const {Buffer} = require("buffer");
  const parts = [Buffer.from([1,1,operation >> 8,operation & 255,0,0,0,1,1])];
  function field(tag, key, value) {
    const name = Buffer.from(key);
    const data = Buffer.from(value);
    parts.push(Buffer.from([tag,0,name.length]), name, Buffer.from([data.length >> 8,data.length & 255]), data);
  }
  field(0x47,"attributes-charset","utf-8");
  field(0x48,"attributes-natural-language","de");
  if (job) {
    field(0x45,"printer-uri","ipp://localhost" + job.path);
    field(0x42,"requesting-user-name",require("os").userInfo().username);
    field(0x42,"job-name",job.title);
    field(0x49,"document-format","application/pdf");
    parts.push(Buffer.from([2]));
    field(0x21,"copies",[0,0,0,job.count]);
    if (job.sides) field(0x44,"sides",job.sides);
    if (job.range) {
      job.range.split(",").forEach((range,index) => {
        const [first,last=first] = range.split("-").map(Number);
        const data = Buffer.alloc(8);
        data.writeUInt32BE(first,0);
        data.writeUInt32BE(last,4);
        field(0x33,index ? "" : "page-ranges",data);
      });
    }
  } else {
    field(0x44,"requested-attributes","printer-name");
    field(0x44,"","printer-is-accepting-jobs");
    field(0x44,"","printer-type");
  }
  parts.push(Buffer.from([3]));
  return Buffer.concat(parts);
}

function ippResponse(data) {
  const invalid = () => Error("Ungültige IPP-Antwort");
  if (data.length < 9 || data.readUInt32BE(4) !== 1) throw invalid();
  const status = data.readUInt16BE(2);
  if (status >= 256) throw Error("CUPS-Status 0x" + status.toString(16));
  const groups = [];
  let pos = 8, current;
  function read() {
    if (pos+2 > data.length) throw invalid();
    const length = data.readUInt16BE(pos);
    pos += 2;
    if (pos+length > data.length) throw invalid();
    pos += length;
    return data.subarray(pos-length,pos);
  }
  while (pos < data.length) {
    const tag = data[pos++];
    if (tag === 3) return groups;
    if (tag < 16) {
      current = {tag};
      groups.push(current);
      continue;
    }
    if (!current) throw invalid();
    const key = read().toString();
    const value = read();
    if (key === "printer-name") current.name = value.toString();
    if (key === "printer-is-accepting-jobs") current.accepting = value[0] === 1;
    if (key === "printer-type" && value.length === 4) current.type = value.readUInt32BE();
    if (key === "job-id" && value.length === 4) current.id = value.readUInt32BE();
  }
  throw invalid();
}

function localIpp(server,signal,job,bytes) {
  const {Buffer} = require("buffer");
  const header = ippPacket(job ? 2 : 0x4002,job);
  const target = server.startsWith("/") ? {socketPath:server} : {host:"127.0.0.1",port:631};
  return new Promise((resolve,reject) => {
    const req = require("http").request({
      ...target, signal, method:"POST", path:job?.path || "/", agent:false,
      headers:{"Host":"localhost:631","Content-Type":"application/ipp","Content-Length":header.length+(bytes?.byteLength || 0)}
    }, response => {
      const chunks = [];
      let size = 0;
      response.on("error", reject);
      response.on("data", chunk => {
        size += chunk.length;
        if (size > 2097152) response.destroy(Error("IPP-Antwort zu groß"));
        else chunks.push(chunk);
      });
      response.on("end", () => {
        try {
          if (response.statusCode !== 200) throw Error("CUPS HTTP " + response.statusCode);
          resolve(ippResponse(Buffer.concat(chunks)));
        } catch (error) { reject(error); }
      });
    });
    req.on("error",reject);
    req.setTimeout(job ? 120000 : 3500, () => req.destroy(Error("Zeitüberschreitung")));
    req.write(header);
    req.end(bytes ? new Uint8Array(bytes) : undefined);
  });
}

async function cupsDestinations(signal) {
  const failures = [];
  const local = ["/run/cups/cups.sock", "/var/run/cups/cups.sock", "127.0.0.1:631"];
  const runtime = process.env.XDG_RUNTIME_DIR;
  if (/^\/run\/user\/\d+$/.test(runtime)) local.unshift(runtime + "/cups/cups.sock");
  let cli = true;
  for (const server of ["", ...local]) {
    if (signal.aborted) throw Error("Abgebrochen");
    const label = server || "Systemvorgabe";
    const prefix = server ? ["-h",server] : [];
    if (cli) {
      try {
        const queues = await cupsCommand("/usr/bin/lpstat", [...prefix,"-a"], signal);
        const names = queues.split(/\r?\n/).flatMap(line => {
          const match = /^(\S+)\s+accepting requests\b/.exec(line);
          return match ? [match[1]] : [];
        });
        if (names.length) {
          const defaults = await cupsCommand("/usr/bin/lpstat", [...prefix,"-d"], signal).catch(() => "");
          const preferred = /^system default destination:\s*(\S+)/m.exec(defaults)?.[1];
          return {names, preferred:names.find(n=>n.toLowerCase()===preferred?.toLowerCase()),prefix,label};
        }
        failures.push(label + " · keine annehmende Warteschlange");
      } catch (error) {
        if (error.missingClient) cli = false;
        failures.push(label + " · " + error.message);
      }
    }
    if (!server) continue;
    try {
      const groups = await localIpp(server, signal);
      const queues = groups.filter(q => q.tag===4 && q.accepting && q.name && !/[\s/#\x00-\x1f]/.test(q.name) && ![".",".."].includes(q.name));
      if (queues.length) {
        return {names:queues.map(q=>q.name), preferred:queues.find(q=>q.type & 0x20000)?.name,
          queues, server, label:"IPP · "+server};
      }
      failures.push(label+" · IPP erreichbar, keine annehmende Warteschlange");
    } catch (error) {
      failures.push(label+" · IPP · "+error.message);
    }
  }
  const packaging = process.env.FLATPAK_ID ? "Flatpak" : process.env.SNAP ? "Snap" : process.env.APPIMAGE ? "AppImage" : "Linux";
  throw Error("Kein CUPS-Drucker verfügbar ("+packaging+"). Zugriff auf den Druckdienst prüfen.\n"+failures.join("\n"));
}

function cupsCheck(container) {
  const button = el(container,"button","CUPS-Verbindung testen");
  const report = el(container,"pre",null,"sf-cups-report");
  report.setAttribute("role","status");
  button.onclick = async () => {
    button.disabled = true;
    report.textContent = "Suche Drucker …";
    try {
      const result = await cupsDestinations(new AbortController().signal);
      report.textContent = "Erreichbar über "+result.label+"\n"+result.names.join("\n");
    } catch (error) {
      report.textContent = error.message;
    } finally { button.disabled = false; }
  };
}

class CupsDialog extends Modal {
  ask(name, destinations, signal) {
    return new Promise(resolve => {
      this.finish = resolve;
      this.open();
      const root = this.contentEl;
      el(root, "h2", "Drucken mit CUPS");
      el(root, "p", name + " · " + destinations.label);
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
  if (destinations.server) {
    const queue = destinations.queues.find(q => q.name === job.printer);
    const path = (queue.type & 1 ? "/classes/" : "/printers/") + encodeURIComponent(queue.name);
    try {
      const result = await localIpp(destinations.server, signal, {...job,path,title:name}, bytes);
      const id = result.find(group => group.tag === 2 && group.id)?.id;
      new Notice("CUPS hat den Auftrag angenommen: " + job.printer + (id ? "-" + id : ""));
    } catch (error) {
      throw Object.assign(Error("Übertragung nicht bestätigt. Bitte vor einem neuen Versuch die Warteschlange prüfen. " + error.message), {confirmed:true});
    }
    return;
  }
  const args = [...destinations.prefix, "-d", job.printer, "-n", String(job.count), "-t", name];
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
  if (Platform.isDesktopApp && process.platform === "linux") cupsCheck(container);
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
  async loadImage(filename) {
    const dir = this.manifest?.dir;
    if (!dir) return null;
    try {
      const bytes = await this.app.vault.adapter.readBinary(dir + "/" + filename);
      const url = URL.createObjectURL(new Blob([bytes], {type: "image/png"}));
      this.register(() => URL.revokeObjectURL(url));
      return url;
    } catch (error) {
      console.warn("SatzUndFeder: Bild konnte nicht geladen werden", filename, error);
      return null;
    }
  }
  async onload() {
    [this.settingsLogo, this.ribbonIcon] = await Promise.all([
      this.loadImage("logo.png"), this.loadImage("federspitze.png")
    ]);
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
    if (this.ribbonIcon) {
      const nib = ribbon.ownerDocument.createElement("img");
      nib.src = this.ribbonIcon;
      nib.alt = "";
      nib.width = 24;
      nib.height = 25;
      ribbon.replaceChildren(nib);
    }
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
    if (p.settingsLogo) logo.src = p.settingsLogo;
    else logo.hidden = true;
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
