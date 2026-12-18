# Members Only

A members-only clubhouse built with Node.js, Express, Passport, and PostgreSQL.
Anyone can read posts, but only club members can see who wrote them and when.

## Features

- Sign up with validation (unique email, strong password, duplicate-email check)
- Passwords hashed with bcrypt; emails normalized to lowercase
- Log in / log out with Passport local strategy and PostgreSQL-backed sessions
- Auto-login immediately after sign-up
- Create posts while logged in
- Join the club with a secret passcode to reveal post authors and dates
- Admin users can delete any post

## Tech stack

- Node.js + Express
- EJS templates
- Passport.js (local strategy) + express-session + connect-pg-simple
- PostgreSQL (pg)
- express-validator
- bcrypt

## Setup

1. Clone the repo and install dependencies:

   npm install

2. Create a PostgreSQL database with two tables:

   - `users`: id, first_name, last_name, email (unique), password,
     is_member (boolean, default false), is_admin (boolean, default false)
   - `posts`: id, title, text, user_id (references users), created_at

3. Create a `.env` file in the project root:

   DATABASE_URL=your_postgres_connection_string
   SESSION_SECRET=your_session_secret
   MEMBER_PASSCODE=your_secret_passcode

4. Start the server:

   node --watch app.js

5. Open http://localhost:3000

## Becoming an admin

Admin status is set directly in the database, the way real sites do it.
Update your own user row and set `is_admin` to true. Admins see a delete
button on every post.
