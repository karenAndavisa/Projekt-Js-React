## 📌 Beschreibung
Abfrage, Registrierung und Bearbeitung von Mitarbeiterdaten.  
Die Datenabfragen und -manipulationen werden in verschiedenen Bildschirmen als Tabellen dargestellt, wodurch ein dynamischer Prozess entsteht.

---

## 🏗 Architektur
(Vite + React + Redux Toolkit + React Router + React Hook Form + Material UI + json-server)

---

## 💻 Frontend (React)
- React mit Vite → schnell und modern  
- Redux Toolkit → ideal zur Verwaltung von globalem State wie:
  - registrierte Mitarbeiter
  - zugewiesene Aufgaben
  - Benachrichtigungen (z. B. Vertragsablauf)
- React Router → für verschiedene Seiten / Ansichten  
- React Hook Form → für Formulare und Validierungen  
- Material UI oder Mantine → für dynamische Tabellen und ein professionelles UI  

---

## 🗄 Simuliertes Backend
- json-server → zur Simulation von:
  - Mitarbeitern  
  - Aufgaben  
  - Kategorien  
  - Prioritäten  
- Unterstützt CRUD-Operationen:
  - GET / POST / PUT / DELETE  

---

## 🧱 Projektstruktur
Die Struktur sorgt für klare Verantwortlichkeiten und Skalierbarkeit.

- Komponenten: Mitarbeiterliste, Formular, Tabelle, Karten, Alerts, Navbar  
- Two-Way Data Flow: Formulare + kontrollierte States + Redux  
- Formulare: Mitarbeiter erstellen, bearbeiten, Aufgaben erstellen  
- Validierung: React Hook Form (Pflichtfelder, gültige Daten usw.)  
- Routing: mehrere Seiten mit React Router  
- HTTP Requests: CRUD mit json-server  
- Optional: dynamische Tabellen mit Material UI DataGrid oder react-table
