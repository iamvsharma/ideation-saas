# 🏛️ Staff+ Clean Architecture Data-Flow & Authentication Lifecycle Specification

This specification documents the complete bounded context lifecycle for the **Enterprise Authentication Subsystem**. Designed with strict adherence to **Separation of Concerns (SoC)**, **Dependency Inversion (SOLID)**, **Domain-Driven Design (DDD - Lite)**, and **Functional Result Monads**, this architecture ensures zero framework coupling inside core business rules while supporting seamless offline testability.

---

## 🗺️ System Data-Flow Diagram

The diagram below outlines the concentric rings of the Clean Architecture implementation. Notice that all runtime dependencies point strictly **inward** toward the pure business domain.

```mermaid
sequenceDiagram
    autonumber
    actor User as Frontend Actor
    participant UI as AuthForm.tsx (Client UI)
    participant Proxy as actions/auth.ts (Server Proxy)
    participant Ctrl as auth.controller.ts (IO Adapter)
    participant DTO as register-user.validator.ts
    participant UC as register-user.use-case.ts
    participant Domain as Domain Entities & VOs
    participant Repo as postgres-auth.repository.ts
    participant DB as lib/db.ts (NeonSQL)
    participant Pres as auth.presenter.ts

    User->>UI: Submits Form (email, name, password)
    Note over UI: Client Zod Validation (signupSchema)
    UI->>Proxy: Trigger TanStack useMutation Hook
    Proxy->>Ctrl: executeUserRegistrationController(payload)
    Ctrl->>DTO: validateRegistrationAdapterInput(payload)
    DTO-->>Ctrl: Returns typed UseCase input struct
    Note over Ctrl: Instantiates DI Adapters (Repo, TokenSvc, Logger)
    Ctrl->>UC: execute({ email, name, password })
    
    UC->>Domain: Instantiate EmailValueObject & PasswordValueObject
    Domain-->>UC: Returns validated immutable strings
    UC->>Domain: UserEntity.create(...)
    Domain-->>UC: Returns deterministic entity instance
    
    UC->>Repo: upsertDomainUser(userEntity)
    Repo->>DB: saveUserProfile(email, name, company, password)
    Note over DB: Primary Gate: Commit to neon_auth."user" first
    Note over DB: Secondary Sync: Commit to custom "users" table second
    DB-->>Repo: SQL Lifecycle Sequenced Safely
    Repo-->>UC: Returns Promise void
    
    UC-->>Ctrl: Returns Result.ok({ user, auth })
    Note over Ctrl: Inject Next.js tracking session cookies
    Ctrl->>Pres: AuthPresenter.mapSuccess(output)
    Pres-->>Ctrl: Sanitized PublicAuthResponse JSON struct
    Ctrl-->>Proxy: Returns final payload
    Proxy-->>UI: Handoff completion markers to local state hooks
```

---

## 📂 Detailed File Index & Responsibilities

### 1. 🖥️ Presentation Layer (UI & Shared Schemas)
* **`src/components/AuthForm.tsx`**
  * **Role:** The frontend UI container managing React Hook Form lifecycles, real-time input tracking, dynamic CSS-in-JS micro-animations, and form error feedback states.
  * **Data Handling:** Consumes client input parameters, checks them against `signupSchema`, sets up non-blocking TanStack `useMutation` pending loops, catches resulting API server codes, and routes workspace contexts seamlessly.
* **`src/lib/validations.ts`**
  * **Role:** Shared client-side validation templates powered by Zod. Ensures fields match baseline format constraints (`min(8)` password lengths, regex formats, and string limits) before wasting backend network buffers.

---

### 2. 🔀 Server Action Gateway Proxy
* **`src/app/actions/auth.ts`**
  * **Role:** Next.js Server Action entry hook bridging React components to the backend bounded context. 
  * **Data Handling:** Implements absolute Separation of Concerns by operating purely as a parameter forwarder. Accepts frontend arguments and pipes them straight into the typed Interface Adapter Controller.

---

### 3. 🔌 Interface Adapters Layer
* **`src/modules/auth/adapters/controllers/auth.controller.ts`**
  * **Role:** The primary Core Integration Boundary. Converts outer HTTP/Server Action payloads into structured inputs, injects infrastructure dependencies, drives application use cases, sets Next.js framework state cookies (`neon_auth_session`), and dispatches Presenter wrappers.
  * **SoC Proof:** Contains **zero** live database connection statements, SQL formatting strings, or inline domain password hashing logic.
* **`src/modules/auth/adapters/validators/register-user.validator.ts`**
  * **Role:** Standalone adapter input parser mapping loose JSON interface bodies to strongly typed `RegisterUserUseCaseInput` criteria.
* **`src/modules/auth/adapters/presenters/auth.presenter.ts`**
  * **Role:** Presenter serialization layer converting operational domain response monads into formatted, client-safe JSON packages (`PublicAuthResponse`). Completely hides underlying database entities from escaping to the outer frontend scope.

---

### 4. ⚙️ Application Use Case Layer (Core Orchestration)
* **`src/modules/auth/application/use-cases/register-user.use-case.ts`**
  * **Role:** Orchestrates the core business workflows. Receives interface abstractions (`IAuthRepository`, `ITokenService`, `ILogger`) via **Constructor DI**. Evaluates identity invariants using domain objects, handles transaction steps sequentially, and outputs predictable **Result Monads**.
* **`src/modules/auth/application/interfaces/auth-repository.interface.ts`**
  * **Role:** Abstract storage contract (`IAuthRepository`) defining entity storage operations without coupling the application logic to SQL ORMs.
* **`src/modules/auth/application/interfaces/token-service.interface.ts`**
  * **Role:** Abstract cryptography protocol signature contract (`ITokenService`) generating user JWT base64 tokens.

---

### 5. 🛡️ Domain Layer (Pure Inward Core)
* **`src/modules/auth/domain/value-objects/email.value-object.ts`**
  * **Role:** Immutable self-validating Value Object ensuring all parsed email identities match corporate RFC standards deterministically.
* **`src/modules/auth/domain/value-objects/password.value-object.ts`**
  * **Role:** Immutable Value Object embedding compulsory validation thresholds ensuring secure string bounds (`length >= 8`) hold true natively.
* **`src/modules/auth/domain/entities/user.entity.ts`**
  * **Role:** Pure workspace Domain Entity encapsulating standard domain behaviors, identity keys, tracking variables, and compulsory credentials.

---

### 6. 💾 Infrastructure Layer (External System Concrete Drivers)
* **`src/modules/auth/infrastructure/repositories/postgres-auth.repository.ts`**
  * **Role:** Concrete database driver class implementing `IAuthRepository`. Dispatches valid entity identity strings directly down to localized SQL database utility executors.
* **`src/lib/db.ts`**
  * **Role:** Low-level Neon serverless execution connection file parsing raw SQL string interpolation statements targeting PostgreSQL tables (`users`).
* **`src/modules/auth/infrastructure/external-services/jwt-token.service.ts`**
  * **Role:** Concrete token string encryption class implementation fulfilling `ITokenService` requirements via Node buffer serializations.

---

### 7. 🛡️ Shared Observability & Functional Kernel
* **`src/shared/kernel/result.ts`**
  * **Role:** The **Functional Result Monad** wrapping outputs (`Result<T, E>`). Ensures operations return type-safe success/failure nodes rather than crashing the runtime environment via unhandled exceptions.
* **`src/shared/kernel/errors.ts`**
  * **Role:** Core BaseApplicationError taxonomies providing observable error logging trace codes.
* **`src/shared/kernel/logger.ts`**
  * **Role:** Mandatory structural logging abstraction contracts (`ILogger`) suppressing plain `console.log` statements inside core application layers.

---

### 8. 🧪 High-Fidelity Validation Suite
* **`src/modules/auth/tests/unit/register-user.use-case.test.ts`**
  * **Role:** Complete offline Jest automated suite testing Use Case logic isolation using pure memory-mocked repositories. Proves **100% test decoupling** without requiring external network stacks or simulated database files.

---

## 🛠️ Developer Guidance: How to Extend this Architecture

If you need to introduce new access features (such as SMS MFA verification or changing storage engines) in the future, follow these strict rules:

> [!IMPORTANT]
> **Extending the Domain:** Add new invariants directly inside Value Objects or private entity factory initializers. **Never** import external validation packages into `/domain`.

> [!TIP]
> **Swapping Databases:** To migrate from PostgreSQL to another storage tier, leave the Use Cases and Entities untouched. Create a new concrete file under `/infrastructure/repositories` that implements `IAuthRepository`, and swap the instantiated instance inside your Interface Adapter Controller!
