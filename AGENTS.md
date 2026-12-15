# Backend CRUD

- Follow route → service → repository → SQLAlchemy model. Routes validate HTTP input through Pydantic schemas, construct a fresh service with the request session, and delegate to it.
- Use `RequestSession` for CRUD routes. The service opens one transaction for the request and shares its `AsyncSession` with its managers. The repository transaction context commits on success and rolls back on failure before the response is sent.
- Construct each concept's repository manager in the service constructor. The manager constructs all repositories for its concept up front using the same request session.
- Put each entity's `BaseRepository` subclass in `app/repositories/entities/` and each concept's manager in `app/repositories/managers/`. Managers construct the entity repositories for their concept.
- Keep business logic and Pydantic objects in the service. Convert inputs to SQLAlchemy objects before calling repositories and convert results to Pydantic before returning to routes.
- Keep SQL queries, ORM changes, and session operations such as add, flush, commit, and rollback in repositories. Reuse `CrudService` and `BaseRepository` for ordinary CRUD. Add entity-specific methods only when the generic operations are insufficient.
- Keep a multi-transaction workflow explicit when a use case requires it.
- The development envrionment does not require migrations, because the database can easily be torn down and built back up via `docker compose down --volumes` and `docker compose up --build`. Migrations should only be included in a built release. Build release is yet to be built.
- Use tab space 4, instead of 2 - this makes it easier to read for humans.
- Prefer CheckConstraints over native enums for ORM as it makes it easier to add and drop enum values without having to drop the entire enum.