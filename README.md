# EVORA

EVORA is an event discovery and hosting application. Visitors can browse events, while registered users can host events, manage their listings, and register to participate.

## Live demo

Visit the deployed app: [https://evora-xv26.onrender.com]

## Features

- Browse event listings and view event details.
- Create, edit, and delete events.
- Sign up and log in with a username and password.
- Register for events and view registrations from a user dashboard.
- Let event owners view the participant list for their events.
- Validate event submissions and protect owner-only event actions.
- Persist application data and sessions in MongoDB, with MongoDB Atlas support.

## Tech stack

- Node.js 24.13.1
- Express 5
- MongoDB Atlas (or a local MongoDB instance) and Mongoose
- EJS with EJS-Mate templates
- Passport Local and Passport Local Mongoose
- Joi validation
- Express sessions stored in MongoDB

## Requirements

- Node.js 24.13.1 (the version specified in `package.json`)
- npm
- A MongoDB database available to the application, either locally or through MongoDB Atlas

## Getting started

1. Clone the repository and enter the project directory:

   ```sh
   git clone https://github.com/SahanaRKumar/Evora.git
   cd Evora
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Create a `.env` file in the project root:

   ```dotenv
   ATLAS_DB_URL=mongodb://127.0.0.1:27017/Evora
   SECRET=replace-this-with-a-long-random-secret
   ```

   `ATLAS_DB_URL` is the MongoDB connection string used by both the application and its session store. Replace the local example with your Atlas connection string if you use Atlas. `SECRET` is used to sign sessions and encrypt session-store data. Keep it private and do not commit `.env`.

4. Start the server:

   ```sh
   node app.js
   ```

5. Open [http://localhost:3000](http://localhost:3000).

The application currently listens on port `3000`. There is no `start` script in `package.json`, so use `node app.js` to run it.

## Main routes

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/` | Home page |
| `GET` | `/events` | Browse events |
| `GET` | `/events/new` | Show the event creation form (login required) |
| `POST` | `/events` | Create an event (login required) |
| `GET` | `/events/:id` | View an event |
| `GET` | `/events/:id/edit` | Show the edit form (login required) |
| `PUT` | `/events/:id` | Update an event (owner required) |
| `DELETE` | `/events/:id` | Delete an event (owner required) |
| `POST` | `/events/:id/registrations` | Register for an event (login required) |
| `GET` | `/events/:id/registrations` | View an event's participants (owner required) |
| `GET`, `POST` | `/user/signup` | Show the signup form and create an account |
| `GET`, `POST` | `/user/login` | Show the login form and log in |
| `GET` | `/user` | View the user dashboard (login required) |
| `GET` | `/user/logout` | Log out |

## Project structure

```text
controllers/  Request handlers for events and users
init/         Sample event data and database initialization script
models/       Mongoose models for users, events, and registrations
public/       CSS stylesheets and image assets
routes/       Express route definitions
utils/        Middleware, async wrapper, and error helper
views/        EJS page templates and shared layout
app.js        Express app configuration and server startup
schema.js     Joi validation schema for event submissions
```

## Architecture

EVORA follows the MVC (Model-View-Controller) pattern:

- **Models** in `models/` define users, events, and registrations with Mongoose.
- **Views** in `views/` render pages with EJS templates.
- **Controllers** in `controllers/` handle requests and coordinate database operations and rendered responses.
- **Routes** in `routes/` map URLs to controllers and apply authentication, validation, and ownership middleware from `utils/`.

<!-- ## Sample data

The optional initializer is `init/index.js`. **Use it only with a disposable local database:** it connects to `mongodb://127.0.0.1:27017/Evora` and deletes all existing event documents in that database before inserting the sample events. It also assigns a fixed owner ID, so that user should exist in the database for the sample event pages to display correctly. Review the script before running it.

## Tests

No automated test suite is configured yet. The `npm test` command in `package.json` is a placeholder and exits with an error. -->
