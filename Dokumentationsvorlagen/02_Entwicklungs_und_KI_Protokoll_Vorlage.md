# 02 – Prozessbegleitendes Entwicklungs- & KI-Protokoll

> **Ziel dieses Protokolls:** Dokumentiert hier fortlaufend euer schrittweises Vorgehen, eure Arbeitsteilung zwischen **manueller Entwicklung**, **Chat-based KI** und **Agent-based Coding** sowie eure Reflexion zu den Ergebnissen. Diese Dokumentation bildet die Grundlage für eure Kursvorstellungen und eure Abschlusspräsentation.

---

## Checkliste: Git- & Qualitäts-Workflow pro Arbeitspaket
1. **Branch anlegen:** Aus aktuellem `main` einen neuen Feature-Branch erstellen (`git checkout -b feature/<name>`).
2. **Klein & gezielt prompten:** Klare Spezifikation statt „Mega-Prompt“ nutzen (Dateien, Versionen, CRS & Schnittstellen benennen).
3. **Testen & Prüfen:** Anwendung im *Live Server* + Browser-DevTools (`F12`: Console & Network) testen; Koordinaten- und CRS-Check durchführen.
4. **Code verstehen (*Explain-Before-Commit*):** Generierten Code Zeile für Zeile nachvollziehen und bei Unklarheiten im Chat erklären lassen.
5. **Commit & Merge:** Sauberen Commit mit aussagekräftiger Nachricht setzen, Protokolleintrag ergänzen und in `main` integrieren.

---

## Protokolleintrag #1: [Titel des Arbeitspakets / Features]
* **Datum:** [TT.MM.JJJJ]
* **Bearbeitet von:** [Name(n)]
* **Git-Branch & Commit-Referenz:** `feature/[branch-name]` (Commit: `[kurzer Hash oder Commit-Titel]`)

### 1. Aufgabenstellung & Arbeitsteilung (Manuell vs. KI)
* **Ziel dieses Inkrements:** [Was sollte konkret umgesetzt werden?]
* **Manuelle Anteile:** [z. B. GeoJSON-Daten aufbereitet, WMS-URL im GeoServer rausgesucht, CSS-Feintuning, DevTools-Debugging]
* **KI-Einsatz (Tool & Modus):**
  * [ ] **Chat-based KI** (z. B. KI:Connect) für: *[Ideenfindung / API-Planung / Fehleranalyse]*
  * [ ] **Agent-based Coding** (z. B. Copilot Agent / Cline) für: *[Multi-File-Implementierung / Refactoring]*

### 2. Eingesetzte Prompting-Technik & Kern-Prompt
* **Angewandte Technik:** [z. B. Rollen- & Kontext-Prompting / Few-Shot / Plan-First / Constraint-Prompting]
* **Verwendeter Prompt (gekürzt auf das Wesentliche):**
  ```text
  [Hier euren tatsächlichen Prompt einfügen]
  ```

### 3. Ergebnis & Reflexion (Erwartet vs. Unerwartet)
* **Was hat wie erwartet funktioniert? (Positive Erfahrungen):**
  * [z. B. Trennung in HTML/CSS/JS wurde dank `.github/copilot-instructions.md` sauber eingehalten.]
* **Was lief unerwartet / fehlerhaft? (Stolpersteine & Halluzinationen):**
  * [z. B. KI hat Koordinaten als `[Lon, Lat]` an `L.marker()` übergeben -> Marker landete im Indischen Ozean; oder fehlende Fehlerbehandlung bei leerer API-Antwort.]
* **Wie haben wir das Problem gelöst & was haben wir daraus gelernt?**
  * [z. B. Prompt um expliziten Hinweis auf `[Lat, Lon]` ergänzt und `try/catch`-Block eingebaut. Erkenntnis: Schnittstellenformate immer vorab im Prompt festnageln.]

### 4. Code-Verständnis-Check
* **Welche neu generierte Funktion / Logik haben wir aktiv durchdrungen?**
  * [z. B. `fetchCampusIsochrones()` in `script.js` – wir können erklären, wie `async/await`, `fetch()` und `L.geoJSON()` zusammenspielen.]

---

## Protokolleintrag #2: [Titel des nächsten Arbeitspakets]
* **Datum:** [TT.MM.JJJJ]
* **Bearbeitet von:** [Name(n)]
* **Git-Branch & Commit-Referenz:** `feature/[branch-name]`

### 1. Aufgabenstellung & Arbeitsteilung (Manuell vs. KI)
* **Ziel dieses Inkrements:**
* **Manuelle Anteile:**
* **KI-Einsatz (Tool & Modus):**
  * [ ] **Chat-based KI** für:
  * [ ] **Agent-based Coding** für:

### 2. Eingesetzte Prompting-Technik & Kern-Prompt
* **Angewandte Technik:**
* **Verwendeter Prompt:**
  ```text
  [Prompt einfügen]
  ```

### 3. Ergebnis & Reflexion (Erwartet vs. Unerwartet)
* **Was hat wie erwartet funktioniert?**
* **Was lief unerwartet / fehlerhaft?**
* **Wie haben wir das Problem gelöst & was haben wir daraus gelernt?**

### 4. Code-Verständnis-Check
* **Welche neu generierte Funktion / Logik haben wir aktiv durchdrungen?**

---

*(Kopiert den Block „Protokolleintrag“ für jedes weitere Arbeitspaket bis zur Abschlusspräsentation!)*
