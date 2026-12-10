# Whisker & Wag — Java Web Application

This package upgrades your existing HTML/CSS/JavaScript website into a Java Servlet + JDBC + MySQL web application. The original five pages and stylesheet are retained.

## Implemented in this starter

- Java 17, Maven WAR project, Jakarta Servlet 6 (Tomcat 10.1+).
- `Pet`, `Person`, `User`, `Admin`, and `AdoptionRequest` model classes.
- OOP examples: inheritance (`User extends Person`, `Admin extends User`), polymorphism (`getRole()` override), encapsulation, interfaces (`GenericDao<T, ID>`), and a custom checked validation exception.
- JDBC DAOs using `PreparedStatement` and try-with-resources.
- MySQL tables for users, pets, and adoption requests with primary/foreign keys.
- Password hashing with BCrypt; login uses an HTTP session.
- Servlet endpoints: `GET /api/pets`, `POST /api/auth/register`, `POST /api/auth/login`, `DELETE /api/auth/logout`, `POST /api/adoptions`.
- Server-side adoption form validation and persistent request creation.

## Requirements

1. JDK 17 or later.
2. Apache Maven 3.9+.
3. MySQL 8+.
4. Apache Tomcat 10.1+ (Jakarta Servlet 6).

## Setup on macOS

### 1. Check tools
Open Terminal and run:

```bash
java -version
mvn -version
mysql --version
```

Install any missing tools. Eclipse is not mandatory; IntelliJ IDEA, VS Code with Java extensions, or terminal + Maven can be used.

### 2. Create the database

Start MySQL, then run:

```bash
mysql -u root -p < database/schema.sql
```

This creates `pet_adoption`, the three tables and four sample pets.

### 3. Configure the database password

Copy `src/main/resources/db.properties.example` to:

`src/main/resources/db.properties`

Edit `db.properties` and enter your MySQL username/password. **Do not commit your real password to GitHub.** The real `db.properties` is ignored by the included `.gitignore`.

### 4. Build

From the project folder:

```bash
mvn clean package
```

The WAR file will be created at:

`target/online-pet-adoption.war`

### 5. Deploy to Tomcat

Copy the WAR into Tomcat's `webapps` folder, start Tomcat, and open:

`http://localhost:8080/online-pet-adoption/`

Use the Account link to register, then open Adopt → View Details → Apply to Adopt. The application form requires a signed-in user.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/pets` | List available pets |
| POST | `/api/auth/register` | Create a user and sign in |
| POST | `/api/auth/login` | Authenticate and create session |
| DELETE | `/api/auth/logout` | Invalidate session |
| POST | `/api/adoptions` | Save an adoption request (login required) |

JSON request examples:

```json
{"name":"Asha","email":"asha@example.com","phone":"9876543210","password":"strongpass123"}
```

```json
{"email":"asha@example.com","password":"strongpass123"}
```

```json
{"petId":1,"housingType":"Apartment","address":"Bengaluru","otherPets":"One cat","experience":"I have cared for pets before."}
```

## Core Java concepts to explain in evaluation

- **Encapsulation:** model fields are private and exposed through getters.
- **Inheritance:** `User` extends `Person`; `Admin` extends `User`.
- **Polymorphism:** `getRole()` is overridden in subclasses.
- **Abstraction/interfaces:** `Person` is abstract and `GenericDao<T, ID>` defines a reusable DAO contract.
- **Generics/collections:** `GenericDao<Pet, Integer>` and `List<Pet>` in `PetDao`.
- **Exception handling:** custom `ValidationException`, SQL exception handling in Servlets, and try-with-resources for JDBC.

## Important notes before submission

- This is a working implementation starter, but you must configure MySQL/Tomcat and run it on your Mac before claiming it is tested.
- The original front-end pet cards are illustrative; the new `/api/pets` endpoint returns database-backed pet records. Extend the front end to render all API fields if you want to replace every sample card dynamically.
- Admin review/status-update UI is not included in this first version. Do not claim admin request management is implemented yet.
- The sample shelter address, contact details, pet descriptions and statistics in the original pages are demonstration content. Replace them with verified project information.
- Never upload database passwords or real adopter personal data to GitHub.
