# Tag 10 Spring Aufbau - Frontend Demos

[![Java](https://img.shields.io/badge/Java-21-orange.svg)](https://openjdk.java.net/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Vue.js](https://img.shields.io/badge/Vue.js-3-green.svg)](https://vuejs.org/)
[![Angular](https://img.shields.io/badge/Angular-17-red.svg)](https://angular.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Multi-Module Maven Projekt** mit 3 modernen Frontend-Frameworks integriert mit Spring Boot!

Jedes Projekt zeigt die **gleiche Personen-Liste** - perfekt zum Vergleichen!

> 💡 **Lernprojekt** aus dem Java Fleet - Spring Boot Aufbau Kurs Tag 10  
> 📚 Alle Frameworks nutzen das gleiche Spring Boot Backend  
> ⭐ Wenn hilfreich, gib dem Projekt einen Stern!

Von **Java Fleet** - Spring Boot Aufbau Kurs Tag 10

---

## 🏗️ Multi-Module Maven Parent Structure

```
tag10-springAufbau-frontend-demos/
├── pom.xml                    ← PARENT POM (Multi-Module!)
├── react-demo/                ← React Module (Backend + frontend/)
├── vue-demo/                  ← Vue.js Module (Backend + frontend/)
└── angular-demo/              ← Angular Module (nur Backend, Frontend per Anleitung)
```

**Ein Befehl baut alles:** `mvn clean install` im Root-Verzeichnis!

---

## 📦 Projekte

| Framework | Backend Port | Frontend Port | Ordner | Beschreibung |
|-----------|--------------|---------------|--------|--------------|
| **React** | 8080 | 3000 | `react-demo` | Beliebteste Library, von Meta |
| **Vue.js** | 8081 | 5173 | `vue-demo` | Progressive Framework, einfach |
| **Angular** | 8082 | 4200 | `angular-demo` | Enterprise Framework, von Google |

---

## 🚀 Schnellstart

### Einzelnes Projekt starten

Für jedes Projekt:

**1. Backend starten (Terminal 1):**
```bash
cd react-demo   # oder vue-demo / angular-demo
mvn spring-boot:run
```

**2. Frontend installieren & starten (Terminal 2):**

#### React:
```bash
cd react-demo/frontend
npm install
npm start
# Öffne: http://localhost:3000
```

#### Vue.js:
```bash
cd vue-demo/frontend
npm install
npm run dev
# Öffne: http://localhost:5173
```

#### Angular:
Für Angular liegt **nur das Backend** im Repository – einen Ordner `angular-demo/frontend` gibt es nicht.
Das Frontend erzeugst du selbst mit der Angular CLI; die Schritte und den kompletten Code findest du in
[`angular-demo/README.md`](angular-demo/README.md). Das Backend kannst du sofort testen:
```bash
curl http://localhost:8082/api/persons
```

---

## 📋 Was bietet jedes Projekt?

### Backend (alle gleich):
- ✅ **50 zufällige Personen** via DataFaker
- ✅ **REST API** (`/api/persons`)
- ✅ **CORS konfiguriert** für das jeweilige Frontend
- ✅ **Spring Boot 3.2.0** mit Java 21
- ✅ **Person Model & Service**

### Frontend (unterschiedlich):
- ✅ **Personen-Tabelle** mit schönem Design
- ✅ **HTTP-Client** (Axios/Fetch/HttpClient)
- ✅ **Responsive Layout**
- ✅ **Loading & Error States**
- ✅ **Framework-spezifische Patterns**

---

## 🎯 Framework-Vergleich

### React
**Philosophie:** "Library, keine Framework"
- 📦 **Paketgröße:** Klein (~44 KB)
- 🎓 **Lernkurve:** Mittel
- 🏢 **Verwendet von:** Facebook, Netflix, Airbnb
- 💚 **Gut für:** SPAs, mobile Apps (React Native)
- ⚠️ **Herausforderung:** Viele Entscheidungen nötig (Routing, State Management)

**Warum React?**
- Riesiges Ökosystem
- Viele Jobs
- Flexibel
- Virtual DOM Performance

### Vue.js
**Philosophie:** "Progressive Framework"
- 📦 **Paketgröße:** Sehr klein (~33 KB)
- 🎓 **Lernkurve:** Flach (am einfachsten!)
- 🏢 **Verwendet von:** Alibaba, GitLab, Adobe
- 💚 **Gut für:** Schrittweise Migration, schnelle Prototypen
- ⚠️ **Herausforderung:** Kleinere Community als React

**Warum Vue?**
- Einfachste Syntax
- Beste Dokumentation
- Weniger boilerplate
- Kann schrittweise integriert werden

### Angular
**Philosophie:** "Vollständige Platform"
- 📦 **Paketgröße:** Größer (~144 KB)
- 🎓 **Lernkurve:** Steil (komplex)
- 🏢 **Verwendet von:** Google, Microsoft, Forbes
- 💚 **Gut für:** Enterprise, große Teams, komplexe Apps
- ⚠️ **Herausforderung:** Steile Lernkurve, viel Boilerplate

**Warum Angular?**
- Alles inklusive (Routing, Forms, HTTP, etc.)
- TypeScript by default
- Opinionated (klare Strukturen)
- Google-Support

---

## 📊 Technische Details

### API Endpoints (alle gleich)

```bash
GET  /api/persons      # Alle 50 Personen
GET  /api/persons/{id} # Person nach ID
```

### Beispiel Response:
```json
[
  {
    "id": 1,
    "firstName": "Max",
    "lastName": "Mustermann",
    "email": "max@example.com",
    "phone": "+49 123 456789",
    "city": "Berlin",
    "country": "Deutschland",
    "jobTitle": "Software Developer",
    "company": "Tech GmbH",
    "fullName": "Max Mustermann"
  }
]
```

---

## 🔧 Voraussetzungen

- **Java 21**
- **Maven 3.8+**
- **Node.js 18+** & npm
- (Optional) IDE wie VS Code oder IntelliJ IDEA

---

## 📁 Projekt-Struktur (Beispiel React)

```
react-demo/
├── pom.xml                          # Maven Backend
├── src/main/java/                   # Spring Boot Code
│   └── com/javafleet/demo/
│       ├── model/Person.java
│       ├── service/PersonService.java
│       ├── controller/PersonController.java
│       └── ReactDemoApplication.java
└── frontend/                         # React App
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── index.js
        └── components/
            └── PersonList.js
```

---

## 🎓 Lernpfad-Empfehlung

Wenn du neu in Frontend-Frameworks bist:

1. **Start:** Vue.js (einfachste Syntax, beste Docs)
2. **Dann:** React (am gefragtesten im Job-Markt)
3. **Falls Enterprise:** Angular (vollständige Platform)

---

## 💡 Tipps

### Parallel alle 3 testen:
Du kannst alle 3 Backends parallel starten (verschiedene Ports 8080/8081/8082) und alle 3 Frontends (verschiedene Ports 3000/5173/4200) - perfekt zum Vergleichen!

### Backend-API testen ohne Frontend:
```bash
# Backend starten
mvn spring-boot:run

# In anderem Terminal (React 8080, Vue 8081, Angular 8082):
curl http://localhost:8080/api/persons
```

---

## 📝 Lizenz

MIT License - Frei verwendbar für Lern- und Portfolio-Zwecke!

---

**Von Java Fleet** - Spring Boot Aufbau Kurs  
Website: https://java-developer.online

🚀 Viel Erfolg mit den Frontend-Frameworks!

---

## 📚 Weitere Ressourcen

- **React:** https://react.dev/
- **Vue.js:** https://vuejs.org/
- **Angular:** https://angular.io/
