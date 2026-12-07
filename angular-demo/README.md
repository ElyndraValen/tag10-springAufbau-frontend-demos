# Angular Demo

Spring Boot Backend mit **Angular** Frontend.

## 🚀 Start

### Backend
```bash
mvn spring-boot:run
```

### Frontend Setup (einmalig)

Der Ordner `frontend` ist **nicht im Repository enthalten** – das Angular-Projekt erzeugst du mit der Angular CLI
(im Ordner `angular-demo` ausführen):

```bash
npx -p @angular/cli@17 ng new frontend --routing=false --style=css --skip-git --standalone=false
```

`--standalone=false` erzeugt die klassische Struktur mit `app.module.ts`, auf die sich die Schritte unten beziehen
(Angular 17, wie im Kurs).

Dann `src/app` mit den Beispiel-Komponenten ersetzen (siehe Anleitung unten).

### Frontend starten
```bash
cd frontend
npm start
```

Öffne: `http://localhost:4200`

## 📋 Manuelle Setup-Schritte

Nach `ng new` musst du erstellen:

**1. Person Interface (`src/app/person.interface.ts`):**
```typescript
export interface Person {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  jobTitle: string;
  company: string;
}
```

**2. Person Service (`src/app/person.service.ts`):**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from './person.interface';

@Injectable({ providedIn: 'root' })
export class PersonService {
  private apiUrl = 'http://localhost:8082/api/persons';

  constructor(private http: HttpClient) {}

  getAllPersons(): Observable<Person[]> {
    return this.http.get<Person[]>(this.apiUrl);
  }
}
```

**3. App Module (`src/app/app.module.ts`) - HttpClient importieren:**
```typescript
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  imports: [
    BrowserModule,
    HttpClientModule  // Hinzufügen!
  ],
  // ...
})
```

**4. Person List Component generieren:**
```bash
ng generate component person-list
```

**5. Component Code (`src/app/person-list/person-list.component.ts`):**
```typescript
import { Component, OnInit } from '@angular/core';
import { PersonService } from '../person.service';
import { Person } from '../person.interface';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.css']
})
export class PersonListComponent implements OnInit {
  persons: Person[] = [];
  loading = true;

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.personService.getAllPersons().subscribe({
      next: (data) => {
        this.persons = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Fehler:', error);
        this.loading = false;
      }
    });
  }
}
```

**6. Template (`src/app/person-list/person-list.component.html`):**
```html
<div class="container">
  <h1>Personen-Verwaltung</h1>
  <p class="engine-badge">Framework: <strong>Angular</strong></p>
  
  <div *ngIf="loading" class="loading">Lädt...</div>
  
  <ng-container *ngIf="!loading">
    <div class="stats">
      <p>Gesamt: <strong>{{ persons.length }}</strong> Personen</p>
    </div>
    
    <table>
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Email</th><th>Telefon</th>
          <th>Stadt</th><th>Position</th><th>Firma</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let person of persons">
          <td>{{ person.id }}</td>
          <td>{{ person.fullName }}</td>
          <td>{{ person.email }}</td>
          <td>{{ person.phone }}</td>
          <td>{{ person.city }}</td>
          <td>{{ person.jobTitle }}</td>
          <td>{{ person.company }}</td>
        </tr>
      </tbody>
    </table>
  </ng-container>
</div>
```

**7. Styles (global `src/styles.css`):**
```css
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #dd0031 0%, #c3002f 100%);
  min-height: 100vh; padding: 20px;
}
.container {
  max-width: 1200px; margin: 0 auto; background: white;
  padding: 30px; border-radius: 12px;
}
h1 { color: #333; margin-bottom: 10px; }
.engine-badge {
  background: linear-gradient(135deg, #dd0031, #c3002f);
  color: white; padding: 10px 20px; border-radius: 20px;
  display: inline-block; margin-bottom: 20px;
}
.stats { background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
table { width: 100%; border-collapse: collapse; }
thead { background: #dd0031; color: white; }
th, td { padding: 12px; text-align: left; }
tbody tr:hover { background: #f8f9fa; }
.loading { text-align: center; padding: 40px; color: #dd0031; }
```

**8. App Component (`src/app/app.component.html`) - ersetzen mit:**
```html
<app-person-list></app-person-list>
```

## 🎯 Über Angular

Angular ist das vollständige Enterprise-Framework:
- TypeScript by default
- Alles inklusive (Routing, Forms, HTTP)
- Opinionated Architecture
- Von Google

**Von Java Fleet** - Spring Boot Aufbau Kurs
