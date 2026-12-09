Fotodokumentation PWA
Projektbeschreibung
Die Fotodokumentation PWA ist eine Progressive Web App (PWA) zur einfachen Erstellung von Fotodokumentationen auf iPhone, iPad, Android und Windows.

Die Anwendung ermöglicht die Erfassung von:

Beschreibung
Personalnummer (optional)
Datum und Uhrzeit (automatisch)
mehreren Fotos
Aus den erfassten Daten wird ein Microsoft Word Dokument (.docx) mit eingebetteten Bildern erzeugt.

Projektstatus
Version: 2.0

Status: Funktionsfähig

Aktuell umgesetzt:

Automatische Datumserfassung
Automatische Uhrzeiterfassung
Beschreibung als Pflichtfeld
Personalnummer optional
Mehrere Fotos pro Dokumentation
Fotovorschau
Löschen einzelner Fotos
DOCX-Erzeugung
Einbettung der Fotos in das Word-Dokument
Automatische Bildskalierung
PWA-Unterstützung
GitHub Pages Bereitstellung
GitHub Pages
Produktivsystem:

https://haemmar.github.io/fotodokumentation/

Verzeichnisstruktur
fotodokumentation
│
├── index.html
├── app.js
├── style.css
├── manifest.webmanifest
├── sw.js
│
├── icons
│   ├── icon-192.png
│   └── icon-512.png
│
└── DOKUMENTATION
    ├── Projektdokumentation.docx
    ├── Roadmap.docx
    └── Copilot_Prompt.txt
Verwendete Technologien
Frontend

HTML5
CSS3
JavaScript
Bibliotheken

docx.js
FileSaver.js
Bereitstellung

GitHub Pages
Installation auf dem iPhone
Safari öffnen
GitHub Pages URL aufrufen
Teilen-Symbol auswählen
"Zum Home-Bildschirm" wählen
App hinzufügen
Danach kann die Anwendung wie eine normale App gestartet werden.

Bedienung
Beschreibung eingeben
Optional Personalnummer erfassen
Fotos aufnehmen oder auswählen
Bericht erstellen
DOCX-Datei herunterladen
Dokument in Microsoft Word öffnen
Bekannte Einschränkungen
Keine PDF-Erzeugung
Keine Cloud-Speicherung
Keine OneDrive-Anbindung
Keine Benutzerverwaltung
Keine Datenbank
Daten werden lokal verarbeitet
Geplante Weiterentwicklung
Version 2.1
Bildkomprimierung
Optimierung der DOCX-Dateigröße
Verbesserte Benutzeroberfläche
Version 2.2
Firmenlogo
Kopf- und Fußzeilen
Automatische Bildnummerierung
Version 3.0
PDF-Erzeugung
Version 4.0
OneDrive-Anbindung
SharePoint-Anbindung
Version 5.0
Mehrbenutzerbetrieb
Benutzerverwaltung
Zentrale Datenspeicherung
Wartungshinweis
Vor Änderungen immer eine Sicherung der folgenden Dateien erstellen:

index.html
app.js
style.css
manifest.webmanifest
sw.js
Empfohlenes Versionsschema:

v2.0-stabil
v2.1
v2.2
v3.0
Lizenz
Privates Projekt.

Alle Rechte vorbehalten.

Ansprechpartner
Projektinhaber:

Martin Hämmerle

Erstellt mit Unterstützung von Microsoft Copilot.
