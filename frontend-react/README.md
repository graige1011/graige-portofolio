# Graige Portfolio React Frontend

Frontend voor mijn persoonlijke portfolio, gemaakt voor WPFW Opdracht 5.

Deze React-app gebruikt mijn bestaande ASP.NET Core API uit Opdracht 3 en 4. Projecten en blogposts worden opgehaald uit de API en opgeslagen in SQL Server.

## Technologie

- React
- Vite
- JavaScript
- React Router
- Fetch API
- ASP.NET Core Web API
- ASP.NET Core Identity
- SQL Server

## Functionaliteiten

De frontend ondersteunt:

- publieke lijst van Projects
- publieke detailpagina van een Project
- publieke lijst van Blogposts
- publieke detailpagina van een Blogpost
- loading-meldingen
- foutmeldingen
- melding bij onbekend id
- onbekende React-routes
- registratie
- login
- logout
- ingelogde gebruiker blijft bekend na refresh
- rollen Gast, Editor en Admin
- beheerknoppen alleen zichtbaar voor Editor/Admin
- Project toevoegen
- Project wijzigen
- Project verwijderen met bevestiging
- Blogpost toevoegen
- Blogpost wijzigen
- Blogpost verwijderen met bevestiging

## Projectstructuur

```text
frontend-react/
├── src/
│   ├── api/
│   │   ├── authApi.js
│   │   ├── projectsApi.js
│   │   └── blogpostsApi.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── NewProject.jsx
│   │   ├── EditProject.jsx
│   │   ├── Blogposts.jsx
│   │   ├── BlogpostDetail.jsx
│   │   ├── NewBlogpost.jsx
│   │   ├── EditBlogpost.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── vite.config.js
```

## Frontend starten

Open een terminal in:

```text
frontend-react
```

Installeer eerst de dependencies:

```bash
npm install
```

Start daarna de ontwikkelserver:

```bash
npm run dev
```

De frontend is normaal beschikbaar op:

```text
http://localhost:5173
```

## Backend starten

Open een tweede terminal in:

```text
backend/GraigePortfolioApi
```

Start de API met:

```bash
dotnet run
```

De API draait lokaal op het adres dat in de terminal wordt weergegeven.

In mijn lokale omgeving gebruik ik:

```text
http://localhost:5249
```

Swagger is beschikbaar via:

```text
http://localhost:5249/swagger
```

## Database

De backend gebruikt SQL Server LocalDB.

De database heet:

```text
GraigePortfolioDb
```

De database bevat onder andere:

- Projects
- Blogposts
- AspNetUsers
- AspNetRoles
- AspNetUserRoles

Databasewijzigingen worden uitgevoerd met Entity Framework Core migrations.

Vanuit de backendmap:

```bash
dotnet ef database update
```

## Lokale koppeling tussen React en API

De React-app stuurt HTTP-requests naar de ASP.NET Core API.

Voorbeeld:

```text
React component
↓
API-functie in src/api
↓
fetch()
↓
ASP.NET Core Controller
↓
Service
↓
AppDbContext
↓
Entity Framework Core
↓
SQL Server
```

De API-aanroepen staan in aparte bestanden in:

```text
src/api/
```

Hierdoor blijven de React-componenten overzichtelijk.

## Projects

De React-app gebruikt de volgende backendroutes:

```text
GET    /api/Projects
GET    /api/Projects/{id}
POST   /api/Projects
PUT    /api/Projects/{id}
DELETE /api/Projects/{id}
```

GET-routes zijn publiek.

POST, PUT en DELETE zijn alleen toegestaan voor Editor en Admin.

## Blogposts

De React-app gebruikt:

```text
GET    /api/Blogposts
GET    /api/Blogposts/{id}
POST   /api/Blogposts
PUT    /api/Blogposts/{id}
DELETE /api/Blogposts/{id}
```

Ook hier zijn GET-routes publiek en schrijfacties alleen voor Editor/Admin.

## Authenticatie

De frontend gebruikt de Identity-routes van de backend:

```text
POST /api/Auth/register
POST /api/Auth/login
POST /api/Auth/logout
GET  /api/Auth/me
```

Een nieuw account krijgt automatisch de rol:

```text
Gast
```

Na een succesvolle login gebruikt de backend een authenticatiecookie.

In React worden requests die deze cookie nodig hebben uitgevoerd met:

```javascript
credentials: "include"
```

Hierdoor kan de browser de Identity-cookie meesturen naar de API.

## Rollen

De applicatie gebruikt:

```text
Gast
Editor
Admin
```

### Gast

Een Gast kan Projects en Blogposts bekijken.

Een Gast mag geen inhoud toevoegen, wijzigen of verwijderen.

### Editor

Een Editor kan Projects en Blogposts toevoegen, wijzigen en verwijderen.

### Admin

Een Admin kan ook Projects en Blogposts toevoegen, wijzigen en verwijderen.

## Beheerknoppen

React controleert de rollen van de ingelogde gebruiker.

Alleen Editor en Admin zien knoppen zoals:

```text
Nieuw project
Nieuwe blogpost
Wijzigen
Verwijderen
```

De frontend verbergt deze knoppen voor Gast-gebruikers.

De echte beveiliging blijft in de backend zitten met:

```csharp
[Authorize(Roles = "Editor,Admin")]
```

Hierdoor kan een gebruiker de beveiliging niet omzeilen door alleen frontendcode te wijzigen.

## 401 en 403

De frontend verwerkt beveiligingsfouten uit de API.

```text
401 Unauthorized
```

betekent dat de gebruiker niet is ingelogd.

```text
403 Forbidden
```

betekent dat de gebruiker wel is ingelogd, maar niet de juiste rol heeft.

De API-functies geven hiervoor begrijpelijke foutmeldingen terug aan de React-interface.

## Refresh en huidige gebruiker

Na het opnieuw laden van de React-app roept de frontend aan:

```text
GET /api/Auth/me
```

Hiermee controleert React:

- of de gebruiker nog is ingelogd
- welk e-mailadres bij de gebruiker hoort
- welke rollen de gebruiker heeft

De login blijft hierdoor na een browserrefresh beschikbaar zolang de Identity-cookie geldig is.

## CORS

De API staat lokaal requests toe vanaf:

```text
http://localhost:5173
```

In `Program.cs` wordt hiervoor een CORS-policy gebruikt.

Omdat Identity-cookies worden gebruikt, staat de policy ook credentials toe.

## Wachtwoorden en secrets

Er worden geen wachtwoorden of geheime sleutels opgeslagen in de frontendcode.

Wachtwoorden worden alleen ingevoerd in het login- of registratieformulier en naar de backend gestuurd.

Wachtwoorden worden niet opgeslagen in:

```text
localStorage
sessionStorage
frontend source code
```

## Testrollen

Voor lokaal testen kunnen normale gebruikers via de registratiepagina worden aangemaakt.

Een nieuwe gebruiker krijgt standaard de rol `Gast`.

Editor- en Admin-rollen worden lokaal in SQL Server toegewezen.

Na het wijzigen van een rol moet de gebruiker opnieuw inloggen zodat de nieuwe rol in de authenticatiecookie beschikbaar is.

## Build uitvoeren

Controleer of de React-app correct kan worden gebouwd met:

```bash
npm run build
```

Een succesvolle build eindigt zonder errors.

## Backendtests uitvoeren

Ga naar:

```text
backend
```

Voer uit:

```bash
dotnet test .\GraigePortfolioApi.Tests
```

De bestaande backendtests moeten blijven slagen.

## Lokale ontwikkelvolgorde

Gebruik twee terminals.

Terminal 1:

```bash
cd backend/GraigePortfolioApi
dotnet run
```

Terminal 2:

```bash
cd frontend-react
npm run dev
```

Open daarna:

```text
http://localhost:5173
```

## Cookie- en CSRF-aandacht bij deployment

Voor deze opdracht draait de frontend lokaal naast de API.

Bij een latere deployment moeten cookie-instellingen opnieuw worden gecontroleerd, bijvoorbeeld:

- HTTPS
- Secure cookies
- SameSite-instellingen
- toegestane origins
- CSRF-beveiliging

De huidige instellingen zijn bedoeld voor lokale ontwikkeling.

## Samenvatting

De frontend en backend werken nu samen als één portfolio-applicatie.

React verzorgt de interface en routes.

De ASP.NET Core API verzorgt:

- databasehandelingen
- Identity
- authenticatie
- autorisatie
- validatie

SQL Server bewaart de gegevens persistent.