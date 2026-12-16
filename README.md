# Cafeteria menu app

A website for a cafeteria. Guests can see today's dish, hot snacks and the weekly menu,
each with price and allergens. Admins manage dishes, hot snacks and allergens, as well as scheduling of the weekly menu.

**Status: v1 backend.** The admin API works, but lacks authentication for the time beeing.
(see Security)

## Tech stack
- Next.js 16 (App Router) with React and TypeScript
- PostgreSQL, via the `postgres` module. See dependencies in package.json.
- Zod for input validation

## Requirements
- Node.js v26.12.1
- PostgreSQL version 12.1.0
- A client for testing the API. Ex. Postman

## Getting started

1. Install dependencies with the command:
   ```bash
   npm install
   ```
2. Create a PostgreSQL database. Ex. named `cafeteria`
3. (Optional step. Only applies if you are creating a db locally.) Run the SQL files in `db/` on that database, in this order:
   1. `schema.sql`: tables and indexes
   2. `seed.sql`: the 14 allergens
   3. `roles.sql`: a restricted app user (local development only)
   4. `dev-data.sql`: sample dishes, snacks and a weekly schedule (local development only)

   Run them as the `postgres` user. `schema.sql` fails with "already exists" if run twice,
   so to start over, drop and recreate the database.
4. Copy `.env.example` to `.env.local` and fill in the values.
5. Start the dev server:
   ```bash
   npm run dev
   ```
   Restart it whenever `.env.local` changes. Environment files are read only at startup.

## Environment variables
| Variable          | Description: PostgreSQL connection string, e.g. |
| `DATABASE_URL`  = `postgres://user:password@localhost:5432/cafeteria` |

Note: Special characters in the password must be URL-encoded (`@` becomes `%40`, `%` becomes
`%25`, and so on). Never commit `.env.local`.

## Project structure

```
app/                    Next.js routes. The route files under app/api/ only forward to controllers.
src/backend/
  config/               Environment validation
  controllers/          Request handling: authorize, validate, call a service, map to status codes
  lib/                  db.ts, schemas.ts (all Zod rules), dates.ts, menu-types.ts, require-admin.ts
  middleware/           AdminGuard (authorization, currently placeholder)
  models/               Domain classes (Allergen, Dish, HotSnack, ScheduleEntry)
  services/             Business logic and SQL
  container.ts          Creates the objects and connects them
src/frontend/           UI (owned by the frontend developer)
db/                     For local development only. SQL files (schema, seed, dev data and roles)
```

Rules the code follows:
- Controllers contain no SQL and no validation rules. SQL and validation are done in schemas and services files.
- All validation is done with zod and the rules live in `src/backend/lib/schemas.ts`.
- Server files import `server-only` module, so they can't end up in the browser bundle.
- Data passed to client components must be plain objects. Class instances lose their methods.

## Data model
- **allergens**: the allergen list. Names are unique, and case insensitive.
- **dishes** and **hot_snacks**: libraries of items, each with a name (unique within its table,
  also case insensitive), a description, a price and a set of allergens.
- **scheduled_dishes** and **scheduled_hot_snacks**: Contain which weekday each item is served on. (1 = Monday ... 7 = Sunday) The same item can't be on the same weekday twice, but a day can have
  several items. The schedule has no dates: it is a weekly template that repeats until changed.
- Prices are stored as `NUMERIC(8,2)`. The driver returns them as strings such as `"129.00"`.

## Admin API

Responses are JSON. Errors look like `{ "error": "message" }`.

| Endpoint | Methods |
|---|---|
| `/api/` | `GET` |
| `/api/admin/allergens` | `GET`, `POST` |
| `/api/admin/allergens/[id]` | `PUT`, `DELETE` |
| `/api/admin/dishes` | `GET`, `POST` |
| `/api/admin/dishes/[id]` | `GET`, `PUT`, `DELETE` |
| `/api/admin/hot-snacks` | `GET`, `POST` |
| `/api/admin/hot-snacks/[id]` | `GET`, `PUT`, `DELETE` |
| `/api/admin/schedule` | `GET` (the whole weekly plan), `DELETE` (clear the week) |
| `/api/admin/schedule/dishes` | `POST` `{ "dishId", "weekday" }` |
| `/api/admin/schedule/dishes/[id]` | `PUT` `{ "weekday" }`, `DELETE` (`id` is the scheduled entry's id) |
| `/api/admin/schedule/snacks` | `POST` `{ "hotSnackId", "weekday" }` |
| `/api/admin/schedule/snacks/[id]` | `PUT` `{ "weekday" }`, `DELETE` |

To create and update bodies for dishes and snacks the json needs the following format: name, description, price and allergenIds. Ex:

```json
{ "name": "Fiskegrateng", "description": "Med gulrøtter", "price": 129, "allergenIds": [3, 4] }
```

Status codes: `200` OK, `201` created, `204` deleted, `400` invalid input, `401` unauthorized,
`404` not found, `409` conflict (duplicate name, already scheduled, allergen in use, or a
confirmation is required).

**Confirmation pattern.** Deleting a dish or snack that is on the weekly menu, and clearing
the week, should first return `409` with `requiresConfirmation: true`. Repeat the request by entering `?confirm=true` in the url to go through with it. Removing a single entry from the weekly menu never prompts a confirmation.

## Testing
API testing has been done with Postman against `http://localhost:3000/api/admin/...`. To reset sample data between test rounds, rerun: `db/dev-data.sql` (as `postgres`) It will empty the dish and snack tables, so use it on a local database only. Server Actions can't be tested this way, but the admin API routes can.

## Security
- **No authentication yet.** In development, `requireAdmin()` does nothing. In
  production it should throw, so a deployed build refuses admin writes by design.
- Every controller method that changes data calls `AdminGuard`. Real authentication
  only needs to replace `requireAdmin()`. The plan is JWT and bcrypt with a seeded admin
  account from the db.
- Deployment, share a tunnel to, or point a shared copy at real data until this is done is not recommended.

## Known gaps / next steps
- Real authentication and the login and logout pages
- Get frontend to show correct data from local database
- Admin lists (Dagens meny, Hot Snacks, Alle retter) still show test data – connect them to `/api/admin/dishes`, `/api/admin/hot-snacks` and `/api/admin/schedule`
- "+ Legg til / Fjern" per day, to put a dish on a specific weekday
- **Endre** (edit) and **Slett** (delete) for dishes – the buttons exist but do nothing yet
- Form for adding new Hot Snacks (Ny rett only saves dishes)
- Editing allergens (adding works, editing does not)
- Error page for `/skjerm` when the backend can't be reached (it shows a Next.js error today)

## Frontend

Next.js 16 (App Router) with CSS Modules. Frontend-code is in `src/frontend/` (components in `components/skjerm` and `components/admin`, helper functions in `lib/`).

### Pages

| Page | For | What |
|---|---|---|
| `/skjerm` | The TV screen in the canteen | Today's menu, Hot Snacks and the week's menu |
| `/admin` | Canteen staff | Add new dishes, see all dishes and the weekly plan |
| `/admin/allergener` | Canteen staff | See and add allergens |

### /skjerm - the info screen

- Clock and date at the top.
- **Dagens meny:** today's dishes with price and allergens.
- **Hot Snacks:** today's hot snacks, or «Ingen Hot Snacks i dag».
- **Ukens meny:** the days after today up to Friday. On Fridays and weekends it shows «Ny meny kommer mandag».
- Fetches everything in one request from the backend (`GET /api`) through `hentSkjermData()` in `src/frontend/lib/hentMeny.js`.
- Refreshes itself every 60 seconds, so changes made in admin appear without anyone touching the screen.

### /admin – editing the menu

- Navigation at the top: **Meny** and **Allergener**.
- **Ny rett:** name, price, description (optional) and checkboxes for allergens. **Lagre** sends the dish to the backend (`POST /api/admin/dishes`).
- **Forhåndsvisning (preview):** shows how the dish will look on the screen while the form is being filled in.
- **Alle retter:** all dishes in alphabetical order, in a scrollable list.
- **Dagens meny** and **Hot Snacks:** what is on the menu Monday to Friday.

### /admin/allergener

- List of all allergens with descriptions (`GET /api/admin/allergens`).
- Form for adding a new allergen (`POST /api/admin/allergens`).
- Allergens cannot be deleted from admin. This is a deliberate choice, because dishes are linked to them.

### Environment variables used by the frontend

- `API_URL=http://localhost:3000` – where the frontend fetches data from. Required.
- `BRUK_TESTDATA=false` – set to `true` to use test data instead of the database.

Changes to `.env` require restarting the server.

### Working without a database

With `BRUK_TESTDATA=true` in `.env`, `/skjerm` and the allergen lists get their data from `src/frontend/lib/testdata.js` instead of the database. **Lagre** does not work in this mode.

