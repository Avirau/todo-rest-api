# Database Setup

This API stores tasks in **MongoDB** through the **Mongoose** ODM. You can use a local
MongoDB server or a free cloud cluster on MongoDB Atlas.

## 1. Prerequisites

- Node.js 18 or newer (`node -v`)
- One of:
  - **Local:** MongoDB Community Server, from https://www.mongodb.com/try/download/community
  - **Cloud:** a free MongoDB Atlas account, at https://www.mongodb.com/cloud/atlas

## 2. Install dependencies

```bash
npm install
```

## 3. Configure environment variables

Copy the example file and edit it:

```bash
cp .env.example .env        # macOS / Linux / Git Bash
copy .env.example .env      # Windows Command Prompt
```

| Variable      | Required | Description                               | Example                               |
|---------------|----------|-------------------------------------------|---------------------------------------|
| `PORT`        | No       | Port the API listens on (default `3000`)  | `3000`                                |
| `MONGODB_URI` | Yes      | MongoDB connection string                 | `mongodb://127.0.0.1:27017/todo_app`  |

`.env` is listed in `.gitignore`, so your credentials are never pushed to GitHub.

### Option A: Local MongoDB

1. Install MongoDB Community Server. On Windows, choose "Install MongoD as a Service".
2. Make sure the service is running. On Windows, open `services.msc` and find **MongoDB Server**.
   On macOS, run `brew services start mongodb-community`.
3. Set the connection string in `.env`:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_app
   ```
   The `todo_app` database and `tasks` collection are created automatically on the first insert.

### Option B: MongoDB Atlas (cloud)

1. Create a free **M0** cluster.
2. **Database Access**: add a database user with a username and password.
3. **Network Access**: add your IP address. For testing only, you can use `0.0.0.0/0`.
4. Click **Connect → Drivers**, copy the connection string, and put it in `.env`.
   Replace `<password>` and add the database name `todo_app`:
   ```
   MONGODB_URI=mongodb+srv://myUser:myPassword@cluster0.xxxxx.mongodb.net/todo_app?retryWrites=true&w=majority
   ```

## 4. Start the server

```bash
npm start        # production
npm run dev      # restarts automatically when files change
```

Expected output:

```
MongoDB connected
Server running on http://localhost:3000
```

If the connection fails, the server prints `Failed to start server: ...` and exits.
Check that MongoDB is running and that `MONGODB_URI` is correct.

## 5. Test the live endpoints

- **Health check:** open http://localhost:3000/api/health. It should return `{"status":"ok"}`.
- **Postman:** import `postman/ToDo_API.postman_collection.json`. Run **1. Create Task** first;
  it saves the new id into the `taskId` collection variable for the other requests.
- **VS Code REST Client:** open `api.http`, send the CREATE request, paste the returned `id`
  into `@taskId`, then send the other requests.

## 6. Verify the data in the database

- **MongoDB Compass:** connect with the same URI, then open `todo_app → tasks`.
- **mongosh:**
  ```bash
  mongosh "mongodb://127.0.0.1:27017/todo_app"
  db.tasks.find().pretty()
  ```
