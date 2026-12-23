![SatzUndFeder – S&F mit goldener Federspitze](logo.png)

# SatzUndFeder für Obsidian · 0.9.8

Der Editor öffnet Typst-Quelldateien im lokalen Obsidian-Vault. Zum Schreiben genügt das Plugin. Auf dem Desktop stehen zusätzlich Syntaxprüfung, PDF-Erstellung und Live-Vorschau mit einem lokal installierten Typst-Compiler zur Verfügung.

## Autor und Kontakt

Michael Bussmann ist der Autor von SatzUndFeder. Kontakt über [typst.service-oh.de](https://typst.service-oh.de).

Dieses Plugin wurde mit Unterstützung einer künstlichen Intelligenz (KI) entwickelt.

## Softwarelizenz

SatzUndFeder steht unter der GNU General Public License, Version 3 oder einer späteren von der Free Software Foundation veröffentlichten Version (`GPL-3.0-or-later`). Der vollständige englische Lizenztext der Version 3 liegt in [COPYING](COPYING). [Lizenz bei GNU](https://www.gnu.org/licenses/gpl-3.0.html)

## Installation und Update

Der Paketname lautet **SatzFeder**. Installationsordner und Plugin-ID lauten `satzfeder`. In Obsidian erscheint das Plugin als **SatzUndFeder**. Das Manifest erlaubt Obsidian ab Version 1.5.0 auf Desktop, Android und iOS.

**Neuinstallation:** Den Ordner `satzfeder` aus der ZIP direkt nach `.obsidian/plugins/` entpacken. Die Datei `manifest.json` liegt danach in `.obsidian/plugins/satzfeder/`. Obsidian neu starten und **SatzUndFeder** unter **Community-Plugins** aktivieren.

**Android und iOS:** Kopiere den vollständigen Ordner `satzfeder` nach `.obsidian/plugins/` im mobilen Vault oder synchronisiere ihn mit deinem Desktop-Vault. Aktiviere SatzUndFeder auf dem Mobilgerät unter **Community-Plugins**. Öffne eine vorhandene Typst-Datei über die Befehlspalette oder verwende **Typst-Datei erstellen**. Formatierung, Bausteine und **Speichern unter …** funktionieren lokal. Bereits vorhandene PDFs öffnest du über die Dateiliste. Ein vom Desktop synchronisierter Live-Modus startet auf dem Mobilgerät keinen Compiler.

**Update von 0.7.11 bis 0.9.7:** Ersetze bei deaktiviertem Plugin die Programmdateien im bestehenden Ordner `satzfeder` und behalte deine `data.json`.

**Wechsel von 0.7.10 oder älter:**

1. Das bisherige Plugin deaktivieren und Obsidian schließen.
2. Den vorhandenen Ordner `.obsidian/plugins/typst-editor/` in `satzfeder` umbenennen. Falls es den Zielordner bereits gibt, beide Ordner vor dem Zusammenführen sichern und die gewünschte `data.json` auswählen.
3. Die ZIP nach `.obsidian/plugins/` entpacken und die Programmdateien ersetzen. Die vorhandene `data.json` enthält Einstellungen und eigene Textbausteine. Sie ist im Installationspaket nicht enthalten und bleibt beim Entpacken erhalten.
4. Obsidian öffnen und **SatzUndFeder** wieder aktivieren. Individuell zugewiesene Obsidian-Tastenkürzel für Pluginbefehle bei Bedarf neu zuordnen.

## Vorlage für neue Typst-Dokumente

Neue Dateien starten standardmäßig leer. Unter **Einstellungen → SatzUndFeder → Textbausteine → Vorlage für neue Typst-Dokumente** kannst du einen gespeicherten Baustein auswählen, etwa **DIN-Brief**. Die Auswahl gilt für alle Wege zum Erstellen einer neuen Datei. Änderungen am Baustein gelten ab dem nächsten Dokument. Wird die gewählte Vorlage gelöscht, gilt wieder **Leeres Dokument**.

## Typst-Dokument im neuen Tab erstellen

Öffne in Obsidian einen neuen Tab und klicke in dessen Startansicht auf **Neues Typst-Dokument**. Der Editor legt eine Datei im Vault an und öffnet sie direkt in diesem Tab. Ist der Dateiname `Typst.typ` bereits belegt, wird eine freie Nummer ergänzt. Die Aktion ergänzt die Standard-Startansicht von Obsidian. Plugins, die diese Ansicht ersetzen, können eine eigene Aktionsliste verwenden.

## Typst über die Seitenleiste starten

Klicke in der linken Symbolleiste von Obsidian auf die goldene Federspitze ![Federspitze](federspitze.png). Über **Neue Datei** erstellst du ein Typst-Dokument im Ordner der aktiven Datei. Ist keine Datei aktiv, wird es im Hauptordner des Vaults angelegt. **Typst-Datei öffnen …** zeigt eine durchsuchbare Auswahl der Typst-Dateien im Vault. Beide Aktionen sind auch aus einer Markdown-Notiz erreichbar.

## Dateien bearbeiten und speichern

Die goldene Federspitze kennzeichnet den Editor-Tab. Ein Klick auf dieses Symbol in der Menüleiste erstellt eine neue Typst-Datei.

Öffne eine `.typ`-Datei im Vault oder nutze den Befehl **Typst-Datei erstellen**. Falls ein anderes Plugin die Endung belegt, wähle im Dateikontextmenü **In SatzUndFeder öffnen**. Der Editor bietet Syntaxfarben, Zeilennummern, Rückgängig/Wiederholen und Befehlsvervollständigung.

Änderungen werden automatisch zum Speichern vorgemerkt. **Speichern** oder **Strg+S** (macOS **Cmd+S**) stößt das Speichern an. **Speichern unter …** legt eine neue Datei mit dem aktuellen Editorinhalt an und öffnet sie im selben Tab. Gib einen Vault-relativen Pfad in einen vorhandenen Ordner ein, etwa `Briefe/Antwort.typ`. Vorhandene Dateinamen werden abgewiesen. Relative Bildpfade und Einbindungen beziehen sich nach einem Ordnerwechsel auf den neuen Standort.

## Absätze einziehen

Setze den Cursor in einen Absatz oder markiere mehrere durch Leerzeilen getrennte Absätze. Wähle **Absatz → Einzug vergrößern (1,5 cm)** oder **Einzug verkleinern (1,5 cm)**. Jeder Klick verschiebt alle Zeilen des Absatzes um eine Stufe. Bei null entfernt der Editor die von ihm eingefügte Einzugsanweisung.

Der Einzug beginnt am linken Textrand. Typst begrenzt ihn beim Setzen auf volle Schritte mit mindestens 1,5 cm verbleibender Textbreite, soweit der Bereich so breit ist. Bei dynamischen Layouts kann die sichtbare Grenze früher erreicht sein als die im Editor hinterlegte Stufe. Die Funktion ist für Fließtext vorgesehen.

## Formatieren und Textbausteine einsetzen

Markiere Text und öffne in der Menüleiste **Zeichen**, **Absatz** oder **Seite**. Jede Gruppe hat ein eigenes Symbol und zeigt die zugehörigen Befehle. **Zeichen** enthält etwa Fett und Textfarbe, **Absatz** enthält Überschriften, Listen und Ausrichtung, **Seite** enthält Seitenumbruch, Spalten und weitere Layoutfunktionen. **Fett** umschließt beispielsweise die Auswahl mit `#strong[…]`. Bei leerer Auswahl markiert der Editor bei Textformatierungen einen Platzhalter. Das Terminalsymbol öffnet den Befehlskatalog. Die automatische Parameterhilfe erscheint bei bekannten Funktionen. **Strg+Umschalt+Leertaste** (macOS **Cmd+Umschalt+Leertaste**) ruft sie gezielt auf, **Esc** blendet sie aus.

Das Bausteinsymbol öffnet die gespeicherten Typst-Vorlagen. Für einen Geschäftsbrief füge **DIN-Brief** in ein leeres Dokument ein und ersetze Absender, Anschrift, Betreff und Brieftext.

Unter **Plugin-Einstellungen → Textbausteine** kannst du Namen und Typst-Code bearbeiten oder über **＋ Neuer Textbaustein** eine Vorlage ergänzen. Nach **Baustein speichern** ist die Änderung beim nächsten Öffnen des Menüs verfügbar. **Baustein endgültig löschen** entfernt die ausgewählte eigene oder mitgelieferte Vorlage sofort und ohne Papierkorb. Bereits in Dokumente eingefügter Text bleibt erhalten.

## Textbausteine übertragen

Öffne **Einstellungen → SatzUndFeder → Textbausteine**. **Textbausteine exportieren** schreibt alle gespeicherten Bausteine mit Namen und Typst-Code je nach Exportformat in eine datierte CSV- oder JSON-Datei im Hauptordner des Vaults. Diese Datei kannst du auf ein anderes Gerät übertragen. Speichere Änderungen im Formular vor dem Export.

Wähle auf dem Zielgerät **Textbausteine importieren** und öffne die CSV- oder JSON-Datei. Der Import ergänzt neue Einträge. Bei gleicher Kennung oder gleichem Namen bleibt der lokale Baustein erhalten. Die Rückmeldung zeigt die Anzahl der hinzugefügten und übersprungenen Einträge. Bei fehlerhafter Datei wird der gesamte Import verworfen. Referenzierte Bilder, Schriften und andere Projektdateien werden separat übertragen.

CSV ist voreingestellt. Die UTF-8-Datei enthält die Kopfzeile `id;label;template` (Kennung, Menüname, Typst-Code). Alle drei Spalten beim Öffnen in einer Tabellenkalkulation als Text einlesen. Mehrzeiliger Code und Anführungszeichen werden beim Export maskiert. Auch Komma als Spaltentrenner wird beim Import erkannt.

## Desktop: Prüfen, kompilieren und PDF anzeigen

- **Syntax prüfen** startet den Compiler und zeigt Diagnosen an. Eine vorhandene Ausgabe-PDF bleibt erhalten.
- **PDF erstellen** kompiliert das Hauptdokument. Erst ein erfolgreicher Lauf ersetzt die Zieldatei.
- **PDF-Vorschau** öffnet die erzeugte PDF in einer geteilten Ansicht.
- **Live an/aus** schaltet die automatische Kompilierung nach Änderungen um. Die Verzögerung ist in den Einstellungen anpassbar.

Standardmäßig verwendet der Editor die aktuelle Datei als Hauptdokument und legt die gleichnamige PDF daneben ab. Für mehrteilige Projekte kannst du Projektwurzel, Hauptdokument und PDF-Ausgabe Vault-relativ festlegen. Diese Einstellungen gelten auch nach **Speichern unter …**.

## Desktop: Compiler einrichten

Bei der Einstellung `typst` sucht das Plugin den Compiler automatisch. Einen eigenen absoluten Programmpfad außerhalb des Vaults gibst du in den Einstellungen auf diesem Gerät frei. **Testkompilierung** prüft die PDF-Erstellung mit einem kleinen Testdokument. Den Diagnosebericht kannst du als Markdown-Datei im Vault speichern.

## Tabellen erstellen und berechnen

**Tabelle** öffnet ein Zellraster. Die Startgröße ist 3 × 3. Zeilen und Spalten lassen sich hinzufügen oder am Ende entfernen. Wähle Kopfzeile, Rahmenlinien und Ausrichtung für die gesamte Tabelle. Gib Text oder Zahlen ein. Formeln beginnen mit einem Gleichheitszeichen. Die Rechenhilfe setzt ein Beispiel in die zuletzt gewählte Zelle ein. Passe die Bezüge anschließend an.

| Rechnung | Zellinhalt |
|---|---|
| Grundrechenarten mit Klammern | `=(A2+B2)*C2/2-1` |
| Prozentwert (19 für 19 Prozent) | `=PROZENT(A2;19)` |
| Direkter Dreisatz (A2 Stück kosten B2 Euro, Preis für C2 Stück) | `=DREISATZ(A2;B2;C2)` |
| Summe einer Zeile | `=SUMME(A2:C2)` |
| Summe einer Spalte | `=SUMME(B2:B5)` |

Beim Einfügen bzw. Aktualisieren werden alle Ergebnisse neu berechnet. In Summen zählen leere Zellen und Text als null. Rechenfehler verhindern das Einfügen. Der Dialog unterstützt bis zu 100 Zeilen und 26 Spalten. Für spätere Änderungen den Cursor in die erzeugte Tabelle setzen und **Tabelle** erneut öffnen. Die Formeln stehen im Kommentar über dem Typst-Code. Manuell geänderte oder fremde Typst-Tabellen werden nicht als bearbeitbares Raster eingelesen.

### Einheiten und Nachkommastellen

Klicke in eine Zelle. Wähle im Bereich **Zahlenformat** die Einheit und automatische oder 0 bis 10 feste Nachkommastellen. Für eigene Kürzel wähle **Eigene Einheit …**. Wähle vor dem Einstellen **Diese Zelle** oder **Ganze Spalte** und klicke auf **Format übernehmen**. Schließe mit **Tabelle einfügen** oder **Tabelle aktualisieren** ab. Neue Zeilen erben das Spaltenformat. Zellformate haben Vorrang. Mit **Spaltenformat erben** entfernst du eine Zell-Ausnahme.

Gib Zahlen ohne Einheit ein. Beispielsweise ergeben 5 Stück zu 12,50 €/Stk. mit `=A2*B2` den Wert 62,50 €, wenn die Ergebniszelle als € mit zwei Stellen formatiert ist. Die Rundung wirkt nur auf die Darstellung. Eine als % formatierte 19 bleibt für `PROZENT` der Zahlenwert 19. Einheiten werden von Hand zugewiesen. SUMME meldet unterschiedliche Einheiten bei numerischen Zellen im Summenbereich. Frühere Tabellen starten ohne Einheit.

### Tabellenansicht ab Version 0.9.2

Im Editor erscheinen berechnete Tabellen direkt mit ihren Werten. Über **Tabelle bearbeiten** öffnest du das Raster mit den Formeln. **Quelltext** zeigt den Typst-Code einschließlich des Datenkommentars. Bewege den Cursor aus dem Tabellenblock, um die Ansicht wieder einzublenden. Bei manuellen Änderungen am erzeugten Code bleibt der Quelltext sichtbar.

Am Desktop kannst du die rechte untere Fensterecke ziehen oder **Maximieren** und **Wiederherstellen** nutzen. Auf dem Smartphone kannst du im Zellraster seitlich und bei vielen Zeilen nach unten wischen. Die Schaltfläche zum Einfügen oder Aktualisieren sitzt am unteren Rand.

## Drucken

Öffne eine Typst-Datei und wähle **Drucken** in der Symbolleiste oder **SatzUndFeder → Drucken** in der Befehlspalette. Im Editor ist Strg+P (macOS Cmd+P) vorgesehen. Falls Obsidian die Kombination selbst belegt, kannst du dem Befehl unter Tastenkürzel eine freie Kombination zuweisen.

Am Desktop speichert SatzUndFeder standardmäßig die offenen Typst-Dateien, kompiliert das konfigurierte Hauptdokument und übergibt die PDF an den Druckdialog. Bei Fehlern stoppt der Vorgang. In **Einstellungen → SatzUndFeder → Drucken** kannst du eine Vorschau aktivieren oder eine externe PDF-App wählen. Bei deaktiviertem Speichern kompiliert Typst den gespeicherten Stand. Wenn du die Aktualisierung ausschaltest oder nach Compilerfehlern eine ältere PDF verwenden möchtest, bestätigst du das Öffnen separat.

- Linux verwendet automatisch CUPS. Unter **Einstellungen → SatzUndFeder → Drucken** aktiviert **Drucken über CUPS** den internen Auswahldialog. Die bisherige Einstellung für den Systemdruckdialog wird übernommen. Wenn sie ausgeschaltet ist, öffnet das Plugin die externe PDF-App.
  
  Der Dialog listet Drucker auf, deren Warteschlangen Aufträge annehmen. Der verfügbare Standarddrucker ist vorausgewählt. Wähle 1 bis 99 Exemplare, bei Bedarf einen Seitenbereich wie `1-3,5` und die gewünschte Duplexoption. Die Unterstützung der Optionen hängt vom Drucker ab. Erst **Drucken** im Dialog übergibt die PDF. Die Rückmeldung bestätigt die Annahme durch CUPS. Bei unklarer Übertragung prüfe die Warteschlange vor einem erneuten Versuch.

  **CUPS-Verbindung testen** unter Einstellungen → SatzUndFeder → Drucken prüft die Erreichbarkeit aus Obsidian, ohne etwas zu drucken. Zuerst wird die CUPS-Systemvorgabe abgefragt. Wenn diese keine nutzbaren Drucker liefert, prüft das Plugin lokale CUPS-Sockets und 127.0.0.1 auf Port 631. Fehlen die Kommandozeilenprogramme oder scheitert die Abfrage, versucht es eine direkte lokale IPP-Verbindung. Der Druckdialog zeigt den verwendeten Zugang an. Nach dem Absenden wird der Auftrag bei Fehlern nicht automatisch wiederholt.

  Falls das Terminal mit `lpstat -a` Drucker anzeigt und der Test in Obsidian scheitert, prüfe die Druckberechtigung der installierten Obsidian-Version. Bei Flatpak kann der Zugriff auf den CUPS-Socket eingeschränkt sein.
- Windows und macOS verwenden eine separate Druckansicht mit gerasterten PDF-Seiten. Für sehr große Dokumente oder maßstabgetreuen Ausdruck wähle die externe PDF-App.
- Android und iOS benötigen eine bereits erstellte PDF im Vault. Bei einem Dokument Brief.typ wird standardmäßig Brief.pdf im selben Ordner erwartet. Bestätige die Übergabe und wähle in der PDF-App den Druckbefehl. Falls nur die interne Ansicht verfügbar ist, teile die Datei über das Dateimenü.

Beim Abbrechen im Druckdialog wird kein weiterer Druckversuch ausgelöst.
