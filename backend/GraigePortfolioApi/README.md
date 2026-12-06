# Graige Portfolio API

Backend voor mijn persoonlijke portfoliosite, gemaakt voor WPFW Opdracht 4.

De API beheert projecten en blogposts en gebruikt ASP.NET Core Web API, Entity Framework Core, SQL Server en ASP.NET Core Identity.

Voor Opdracht 4 heb ik authenticatie, autorisatie en geautomatiseerde integratietests toegevoegd.

## Technologie

- .NET 10
- ASP.NET Core Web API
- Controllers
- Entity Framework Core
- SQL Server LocalDB
- ASP.NET Core Identity
- Cookie-authenticatie
- Swagger UI
- DTO's
- Dependency Injection
- xUnit
- WebApplicationFactory
- SQLite voor geïsoleerde tests

## API-stijl

Voor deze opdracht gebruik ik Controllers.

Controllers geven een duidelijke scheiding tussen HTTP-afhandeling en de rest van de applicatie. De Controllers ontvangen requests en geven HTTP-responses terug, terwijl de Services de applicatielogica en databasehandelingen uitvoeren.

Een alternatief is Minimal API. Daarbij worden routes bijvoorbeeld met `MapGet`, `MapPost`, `MapPut` en `MapDelete` geregistreerd.

## Codestructuur

De backend is verdeeld in verschillende onderdelen:

```text
backend/
├── graigeportfolioapi/
│   ├── Controllers/
│   │   ├── ProjectsController.cs
│   │   ├── BlogpostsController.cs
│   │   └── AuthController.cs
│   │
│   ├── Services/
│   │   ├── ProjectService.cs
│   │   └── BlogpostService.cs
│   │
│   ├── Data/
│   │   └── AppDbContext.cs
│   │
│   ├── Models/
│   │   ├── Project.cs
│   │   └── Blogpost.cs
│   │
│   ├── DTOs/
│   │   ├── ProjectCreateDto.cs
│   │   ├── ProjectUpdateDto.cs
│   │   ├── ProjectDto.cs
│   │   ├── BlogpostCreateDto.cs
│   │   ├── BlogpostUpdateDto.cs
│   │   ├── BlogpostDto.cs
│   │   ├── RegisterDto.cs
│   │   └── LoginDto.cs
│   │
│   ├── Migrations/
│   ├── Program.cs
│   └── appsettings.json
│
└── GraigePortfolioApi.Tests/
    ├── AuthTests.cs
    ├── ProjectsTests.cs
    ├── BlogpostsTests.cs
    └── TestWebApplicationFactory.cs
```

## Controllers

De Controllers verwerken HTTP-requests zoals GET, POST, PUT en DELETE.

De `AuthController` verwerkt registratie, login en logout.

## Services

De Services bevatten de logica voor projecten en blogposts en communiceren met de database via `AppDbContext`.

## Data

`AppDbContext` vormt de verbinding tussen Entity Framework Core en SQL Server.

Voor Identity erft `AppDbContext` van `IdentityDbContext<IdentityUser>`.

## Models

De Models zijn de entiteiten die in de database worden opgeslagen.

## DTOs

DTO's bepalen welke gegevens de API ontvangt en terugstuurt.

Hierdoor worden de EF Core-entiteiten niet rechtstreeks via de API gebruikt.

## Database

De applicatie gebruikt SQL Server LocalDB.

De connection string staat in `appsettings.json`.

Voorbeeld:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=(localdb)\\MSSQLLocalDB;Database=GraigePortfolioDb;Trusted_Connection=True;TrustServerCertificate=True"
}
```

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

De Identity-tabellen worden gebruikt voor gebruikers, rollen en authenticatie.

## Database en migrations

Ik gebruik EF Core Migrations om de database aan te maken en bij te werken.

Ga naar:

```text
backend/graigeportfolioapi
```

Voer daarna uit:

```bash
dotnet ef database update
```

Als er nieuwe databasewijzigingen zijn, kan eerst een migration worden aangemaakt:

```bash
dotnet ef migrations add NaamVanMigration
```

Daarna:

```bash
dotnet ef database update
```

De bestaande migrations in het project bevatten ook de Identity-tabellen.

## Applicatie starten

Open een terminal in:

```text
backend/graigeportfolioapi
```

Voer uit:

```bash
dotnet run
```

De terminal toont daarna het lokale adres van de API.

Swagger UI is beschikbaar via:

```text
http://localhost:PORT/swagger
```

Gebruik hierbij de poort die in de terminal wordt weergegeven.

## Authenticatie

Voor gebruikersaccounts gebruik ik ASP.NET Core Identity.

Een gebruiker kan zich registreren via:

```text
POST /api/Auth/register
```

Een nieuwe gebruiker krijgt automatisch de rol:

```text
Gast
```

Een gebruiker kan inloggen via:

```text
POST /api/Auth/login
```

Na een succesvolle login maakt ASP.NET Core Identity een authenticatiecookie aan.

Deze cookie wordt bij volgende requests gebruikt om te bepalen welke gebruiker is ingelogd.

Logout:

```text
POST /api/Auth/logout
```

## Rollen

De API gebruikt drie rollen:

```text
Gast
Editor
Admin
```

### Gast

Een nieuw geregistreerde gebruiker krijgt automatisch de rol `Gast`.

Een Gast mag publieke GET-routes gebruiken, maar mag geen projecten of blogposts toevoegen, wijzigen of verwijderen.

### Editor

Een Editor mag projecten en blogposts:

- toevoegen
- wijzigen
- verwijderen

### Admin

Een Admin heeft voor deze opdracht dezelfde schrijfrechten als een Editor.

## Editor en Admin lokaal instellen

Editor- en Admin-rollen worden niet via een publieke API-route toegekend.

Voor deze opdracht heb ik deze rollen lokaal in SQL Server ingesteld.

Voorbeeld voor Editor:

```sql
INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u, AspNetRoles r
WHERE u.Email = 'editor@test.com'
AND r.Name = 'Editor';
```

Voorbeeld voor Admin:

```sql
INSERT INTO AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM AspNetUsers u, AspNetRoles r
WHERE u.Email = 'admin@test.com'
AND r.Name = 'Admin';
```

Na het wijzigen van een rol moet de gebruiker opnieuw inloggen zodat de nieuwe rol in de authenticatiecookie wordt opgenomen.

Wachtwoorden worden niet in de repository opgeslagen.

## Autorisatie

De GET-routes voor Projects en Blogposts zijn publiek toegankelijk.

Schrijfacties zijn beveiligd met:

```csharp
[Authorize(Roles = "Editor,Admin")]
```

Dit geldt voor:

```text
POST
PUT
DELETE
```

Hierdoor wordt de beveiliging door de backend afgedwongen.

### Verwachte statuscodes

Niet ingelogd bij een beveiligde schrijfactie:

```text
401 Unauthorized
```

Wel ingelogd als Gast, maar zonder Editor/Admin-rechten:

```text
403 Forbidden
```

Ingelogd als Editor of Admin:

```text
toegang toegestaan
```

## API-endpoints en toegang

### Auth

```text
POST /api/Auth/register
POST /api/Auth/login
POST /api/Auth/logout
```

### Projects

```text
GET    /api/Projects        publiek
GET    /api/Projects/{id}   publiek
POST   /api/Projects        Editor/Admin
PUT    /api/Projects/{id}   Editor/Admin
DELETE /api/Projects/{id}   Editor/Admin
```

### Blogposts

```text
GET    /api/Blogposts        publiek
GET    /api/Blogposts/{id}   publiek
POST   /api/Blogposts        Editor/Admin
PUT    /api/Blogposts/{id}   Editor/Admin
DELETE /api/Blogposts/{id}   Editor/Admin
```

## Belangrijke HTTP-statuscodes

```text
200 OK             succesvolle GET/login/registratie
201 Created        item succesvol aangemaakt
204 No Content     succesvolle PUT of DELETE
400 Bad Request    ongeldige invoer
401 Unauthorized   gebruiker is niet ingelogd
403 Forbidden      gebruiker is ingelogd maar heeft niet de juiste rol
404 Not Found      item bestaat niet
```

## Persistentie

Projecten, blogposts en Identity-gegevens worden opgeslagen in SQL Server.

Ik heb getest dat gegevens na het stoppen en opnieuw starten van de applicatie nog steeds bestaan.

Hierdoor worden gegevens niet alleen tijdelijk in het geheugen opgeslagen.

## Swagger

Swagger UI wordt gebruikt om de API handmatig te testen.

Ik heb onder andere getest:

- publieke GET-routes zonder login
- registratie van een nieuwe gebruiker
- login
- 401 bij een schrijfactie zonder login
- 403 bij een schrijfactie als Gast
- succesvolle schrijfactie als Editor
- succesvolle schrijfactie als Admin
- CRUD voor Projects
- CRUD voor Blogposts
- 404 bij een onbekend id

## Geautomatiseerde tests

De geautomatiseerde tests staan in:

```text
backend/GraigePortfolioApi.Tests
```

De tests zijn gemaakt met:

```text
xUnit
WebApplicationFactory
HttpClient
SQLite
```

De tests starten de echte ASP.NET Core request pipeline en sturen HTTP-requests naar de API.

De productie-API gebruikt SQL Server.

De tests gebruiken een aparte tijdelijke SQLite-database.

Hierdoor veranderen de geautomatiseerde tests mijn echte portfolio-database niet.

## Tests uitvoeren

Ga naar:

```text
backend
```

Voer uit:

```bash
dotnet test .\GraigePortfolioApi.Tests
```

De testset controleert onder andere:

- registratie
- login
- publieke GET-routes
- 401 zonder login
- 403 als Gast
- toegestane schrijfacties voor Editor
- toegestane schrijfacties voor Admin
- POST Projects
- GET Projects
- PUT Projects
- DELETE Projects
- onbekend Project-id
- POST Blogposts
- GET Blogposts
- PUT Blogposts
- DELETE Blogposts
- onbekend Blogpost-id
- ongeldige invoer

De tests gebruiken duidelijk de stappen:

```text
Arrange
Act
Assert
```

## Beveiliging

De API gebruikt ASP.NET Core Identity voor gebruikersbeheer.

Wachtwoorden worden door Identity gehasht opgeslagen en niet als platte tekst.

De applicatie gebruikt authenticatie om vast te stellen wie de gebruiker is en autorisatie om te bepalen wat deze gebruiker mag uitvoeren.

De security-flow is:

```text
Client
↓
Authentication cookie
↓
ASP.NET Core Identity
↓
Role authorization
↓
Controller
↓
Service
↓
AppDbContext
↓
Entity Framework Core
↓
SQL Server
```

## Dependency Injection

Services en `AppDbContext` worden via Dependency Injection geregistreerd in `Program.cs`.

Hierdoor hoeven Controllers niet zelf objecten met `new` aan te maken.

ASP.NET Core levert de benodigde dependencies automatisch aan de Controllers.

## ORM

Entity Framework Core wordt gebruikt als ORM.

Dit betekent dat C#-objecten en databasehandelingen door EF Core worden vertaald naar SQL-operaties.

Hierdoor hoef ik niet voor iedere CRUD-operatie zelf SQL te schrijven.

## Samenvatting

De portfolio-API ondersteunt nu:

- CRUD voor Projects
- CRUD voor Blogposts
- SQL Server persistentie
- ASP.NET Core Identity
- registratie en login
- cookie-authenticatie
- rollen Gast, Editor en Admin
- backend-autorisatie
- Swagger
- DTO's
- Services
- Dependency Injection
- geautomatiseerde xUnit-integratietests
- aparte testdatabase