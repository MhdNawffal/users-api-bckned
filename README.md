# Express Users API

Simple in-memory REST API with 4 routes:

| Method | Route        | Description              |
|--------|--------------|---------------------------|
| GET    | `/`          | Health check / welcome    |
| GET    | `/users`     | List all users            |
| POST   | `/users`     | Create a user             |
| DELETE | `/users/:id` | Delete a user by id       |

## Run it locally

1. **Install Node.js** (v18+) if you don't have it: `node -v` to check.

2. **Install dependencies**
   ```bash
   cd express-users-api
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   You should see: `Server running at http://localhost:3000`

   For auto-restart on file changes during dev: `npm run dev`

## Test the routes

```bash
# Welcome route
curl http://localhost:3000/

# List users
curl http://localhost:3000/users

# Create a user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Nawffal","email":"naw@example.com"}'

# Delete a user (replace 1 with a real id)
curl -X DELETE http://localhost:3000/users/1
```

Or just hit these in your browser / Postman / Thunder Client (VS Code extension).

## Notes

- Data lives **in memory** (a plain JS array) — restarting the server resets it. That's intentional for this beginner project; swap in a real DB (Mongo/Postgres) later once this is comfortable.
- `PORT` env var overrides the default `3000`, e.g. `PORT=4000 npm start`.

## Natural next steps (once this feels easy)

1. Add `PUT /users/:id` for updates.
2. Swap the in-memory array for MongoDB or Postgres.
3. Add input validation (e.g. `express-validator`).
4. Containerize it with a Dockerfile — good practice since you're already comfortable with Docker/Kubernetes.
5. Wire it into a Jenkins/Forgejo Actions pipeline like your other practice apps.
