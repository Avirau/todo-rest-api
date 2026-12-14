# To-Do List REST API

A REST API for a collaborative To-Do List application, built with **Node.js**, **Express 5**,
and **MongoDB (Mongoose)**.

## Features

- Full CRUD for tasks: `POST`, `GET` (all and one), `PUT`/`PATCH`, and `DELETE`
- Filtering with `GET /api/tasks?completed=true|false`
- Request validation with clear `400 Bad Request` responses
- `404 Not Found` responses for missing tasks and unknown routes
- Global error handler that returns a clean `500` without leaking stack traces
- Automatic `createdAt` and `updatedAt` timestamps

## Project structure

```
├── server.js                    # Entry point: loads .env, connects to DB, starts server
├── src/
│   ├── app.js                   # Express app: middleware, routes, error handlers
│   ├── config/db.js             # MongoDB connection (Mongoose)
│   ├── models/Task.js           # Task schema / data model
│   ├── routes/taskRoutes.js     # /api/tasks routes
│   ├── controllers/taskController.js  # Route handler logic
│   └── middleware/
│       ├── validateTask.js      # Request body validation
│       ├── validateObjectId.js  # :id format validation
│       ├── notFound.js          # 404 for unknown routes
│       └── errorHandler.js      # Global error catcher (500)
├── api.http                     # Sample requests (VS Code REST Client)
├── postman/ToDo_API.postman_collection.json  # Postman collection
├── DATABASE_SETUP.md            # Environment and database setup guide
└── .env.example                 # Environment variable template
```

## Quick start

```bash
npm install
cp .env.example .env     # then set MONGODB_URI
npm start
```

See [DATABASE_SETUP.md](DATABASE_SETUP.md) for full database instructions.

## Task model

| Field         | Type     | Rules                                         |
|---------------|----------|-----------------------------------------------|
| `id`          | ObjectId | Generated automatically                       |
| `title`       | String   | Required, trimmed, max 100 characters         |
| `description` | String   | Optional                                      |
| `isCompleted` | Boolean  | Defaults to `false`                           |
| `dueDate`     | Date     | Optional                                      |
| `createdAt`   | Date     | Set automatically                             |
| `updatedAt`   | Date     | Set automatically                             |

## Endpoints

| Method   | Endpoint          | Description                     | Success | Errors     |
|----------|-------------------|---------------------------------|---------|------------|
| `POST`   | `/api/tasks`      | Create a task                   | 201     | 400        |
| `GET`    | `/api/tasks`      | List tasks (`?completed=true`)  | 200     | 400        |
| `GET`    | `/api/tasks/:id`  | Get one task                    | 200     | 400, 404   |
| `PUT`    | `/api/tasks/:id`  | Replace a task (title required) | 200     | 400, 404   |
| `PATCH`  | `/api/tasks/:id`  | Update some fields              | 200     | 400, 404   |
| `DELETE` | `/api/tasks/:id`  | Delete a task                   | 200     | 400, 404   |

Any unexpected server or database failure returns:

```json
{ "error": "Internal Server Error", "message": "Something went wrong on the server. Please try again later." }
```

### Example

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","dueDate":"2026-12-20"}'
```

```json
{
  "title": "Buy groceries",
  "description": "",
  "isCompleted": false,
  "dueDate": "2026-12-20T00:00:00.000Z",
  "createdAt": "2026-12-14T18:00:00.000Z",
  "updatedAt": "2026-12-14T18:00:00.000Z",
  "id": "6760c8f2a1b2c3d4e5f60718"
}
```
