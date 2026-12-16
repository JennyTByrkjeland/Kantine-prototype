# Cafeteria menu app

A website for a cafeteria. Guests can see today's dish, hot snacks and the weekly menu,
each with price and allergens. Admins manage dishes, hot snacks and allergens, as well as scheduling of the weekly menu.

**Status: v1 backend.** The API and authentication work. Admin interface for v1 is built as well as the screen page for the info-screen/ guest page. What remains: Login/ logout page for admin as well as testing authorization on the operations database.

## Tech stack
- Next.js 16 (App Router) with React and TypeScript
- PostgreSQL, via the `postgres` module. See dependencies in package.json.
- Zod for input validation
- `bcryptjs` for password hashing and `jsonwebtoken` for login tokens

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
5. Create a local admin account (see "First admin account").
6. Start the dev server:
   ```bash
   npm run dev
   ```
   Restart it whenever `.env.local` changes. Environment files are read only at startup.

## Environment variables

| Variable          | Description: PostgreSQL connection string | Required = yes
| `DATABASE_URL` = `postgres://user:password@localhost:5432/cafeteria`
| Variable    | Description: Signs login tokens. Minimum 32 characters. Keep it secret. 
                  Changing it logs everyone out. | Required = yes
| `JWT_SECRET` = your_jwt_secret
| Variable          | Description: How long a login lasts. Default `28800` (8 hours). | Required: no
| `JWT_TTL_SECONDS`=`28800`
| Variable     |  Description: Name stored in tokens. Ex: 'db_username'. 
                  Changing it logs everyone out | Required: no
| `JWT_ISSUER` = `cafeteria-app`

Generate a JWT secret with:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Special characters in the database password must be URL-encoded (`@` becomes `%40`, `%` becomes
`%25`, and so on). Never commit `.env.local`. `.env.example` lists the variable names without real values.


## Project structure

```
## Project structure

```
app/                    Next.js routes. The route files under app/api/ only forward to controllers.
src/backend/
  config/               Environment validation
  controllers/          Request handling: authorize, validate, call a service, map to status codes
  lib/                  db.ts, schemas.ts (all Zod rules), dates.ts, menu-types.ts
  middleware/           AdminGuard (checks the login cookie and the user's role)
  models/               Domain classes (Allergen, Dish, HotSnack, ScheduleEntry, User)
  services/             Business logic and SQL, plus AuthService, TokenService and UserService
  container.ts          Creates the objects and connects them
src/frontend/           UI (owned by the frontend developer)
db/                     SQL files (schema, seed, local-only dev data and roles)
```

Rules the code follows:
- Controllers contain no SQL and no validation rules. This is done in schemas and services files respectivly.
- All validation rules live in `src/backend/lib/schemas.ts`.
- Server files import `server-only`, so they can't end up in the browser bundle.
- Data passed to client components must be plain objects. Class instances lose their methods.

## Data model
- **allergens**: the allergen list. Names are unique, ignoring case.
- **dishes** and **hot_snacks**: libraries of items, each with a name (unique within its table,
  ignoring case), a description, a price and a set of allergens.
- **scheduled_dishes** and **scheduled_hot_snacks**: which weekday (1 = Monday ... 7 = Sunday)
  an item is served. The same item can't be scheduled on the same weekday twice, but a day can have
  several items. The schedule has no dates: it is a weekly template that repeats until changed.
- **users** and **roles**: accounts and application roles (tables within the database). The app only reads these tables.
- Prices are stored as `NUMERIC(8,2)`. The driver returns them as strings such as `"129.00"`.

## User rights
| Who                                      |  Access |
| Database admin (operations' team account)|  Everything, on all tables, directly in PostgreSQL |
| A logged-in user with the `admin` role   |  Create, read, update and delete on the menu tables
                                              through the API |
| Any other logged-in user                  | Can view 'skjerm'. Any admin requests return `403`. |
| Anyone | `GET /api/` and the login endpoints |

No endpoint reads or changes `users` or `roles`, apart from the login check. The database role
has no write permission on these tables either. A bug in the app should not be able to create accounts.

## API

Responses are JSON. Errors look like `{ "error": "message" }`.

### Public

| Endpoint | Methods | Description |
| `/api/` | `GET` | Today's dishes and hot snacks, plus the weekly dishes with weekday and allergens |
| `/api/auth/login` | `POST` | `{ "email", "password" }`. Sets the `session` cookie. |
| `/api/auth/logout` | `POST` | Clears the cookie |
| `/api/auth/me` | `GET` | The logged-in user, or `401` (used by the frontend to check the login) |

### Admin (requires login as an admin)

| Endpoint | Methods |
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

How json needs to look like to create and update bodies for dishes and snacks:
```
{ "name": "Fiskegrateng", "description": "Med gulrøtter", "price": 129, "allergenIds": [3, 4] }
```

Status codes: `200` OK, `201` created, `204` deleted, `400` invalid input, `401` not logged in,
`403` logged in without the admin role, `404` not found, `409` conflict (duplicate name, already
scheduled, allergen in use, or a confirmation is required).

**Confirmation pattern.** Deleting a dish or snack that is on the weekly menu, and clearing
the week, first return `409` with `requiresConfirmation: true`. Repeat the request and print
`?confirm=true` in the url to go through with the action. Removing a single entry from the weekly menu never prompts a confirmation.

## Authentication

- `POST /api/auth/login` checks the email and password (bcrypt) and sets an `HttpOnly` cookie named
  `session` (marked `Secure` in production, `SameSite=Lax`) that holds a signed JWT. The token
  contains only the user id.
- `POST /api/auth/logout` clears the cookie.
- Every admin controller method calls `AdminGuard`, which verifies the token, loads the user from
  the database on each request, and requires an active user with the `admin` role. Deactivating a
  user or changing their role takes effect on their next request, even with a valid token.
- Wrong email, wrong password and a deactivated account all return the same message.
- Logout only clears the cookie. A copied token stays valid until it expires, since JWTs can't be
  revoked. Keeping `JWT_TTL_SECONDS` short is recommended.
- Admin pages should check the session on the server with `getSessionUser()` from `AdminGuard`.
  Reading cookies in a page must be inside a `<Suspense>` boundary, because Cache Components is enabled.
- There is no sign-up, password reset or password change. This has to go through the Operations team.
- The site must be served over HTTPS in production, because the cookie is marked `Secure`.

### Not included
- Rate limiting of login attempts.

## First admin account

The app has no sign-up, and its database role can't write to `users` or `roles`. Accounts are created by the operations team with their own admin connection, after database setup. On local test this would be after `schema.sql` and `seed.sql` have run
(the seed creates the `admin` role), as `postgres`.

1. Choose a password of 12 to 72 characters. bcrypt ignores everything after 72 bytes.
2. Generate a bcrypt hash (cost 12 or higher). Any standard bcrypt tool works. With Node, run this
   from the project folder, so `bcryptjs` is found. It prompts for the password.

   macOS or Linux:
   ```bash
   read -s -p "Password: " PW; echo
   PW="$PW" node -e "require('bcryptjs').hash(process.env.PW, 12).then(console.log)"
   unset PW
   ```
   PowerShell (the typed password is visible):
   ```powershell
   $env:PW = Read-Host "Password"
   node -e "require('bcryptjs').hash(process.env.PW, 12).then(console.log)"
   Remove-Item Env:PW
   ```
   The result starts with `$2b$12$`.
3. Insert the chosen email and the hashed password to the account like so:
   ```sql
   INSERT INTO users (email, password_hash, role_id)
   SELECT 'anna@example.no', '<paste the hash>', id FROM roles WHERE name = 'admin';
   ```
4. Test the login with the account holder.

How to:
- Deactivate an account: `UPDATE users SET is_active = false WHERE email = '...';`
- Change a password: update `password_hash` with a new hash.

Never store or send the plain password. Don't commit local test accounts or hashes.

## Testing
Use Postman against `http://localhost:3000`. Rerun `db/dev-data.sql` (as `postgres`) to reset
the sample data between test rounds. It empties the dish and snack tables, so use it on a local
database only. Postman keeps cookies for `localhost`, so call `POST /api/auth/login` once before
testing the admin endpoints, and `POST /api/auth/logout` to end the session. Server Actions can't be tested this way, but the API routes can.

To check the database permissions, connect as the app role and confirm `current_user` first.
`SELECT` on `users` should work, and `INSERT`, `UPDATE` and `DELETE` on `users` and `roles` should
fail with "permission denied". `INSERT` into `allergens` should work.

## Deployment notes
- Set `DATABASE_URL`, `JWT_SECRET` and the optional variables in the host's settings. Never put them in the repository.
- Grants are per table. A new table needs its own `GRANT` for the app role.
- Run `npm audit --omit=dev` before release. The known warnings in the ESLint tooling are dev-only.

## Known gaps / next steps
<<<<<<< HEAD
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

=======
- The login/ logout page
- Login rate limiting
- Testing authorisation on the OPS database
- Removing the db folder end attached sql files when application works with external database.
>>>>>>> 6088bf9d122c1bc56388f2269da1bc4a8a90b8ae
