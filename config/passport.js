const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const pool = require("../db/pool");

passport.use(
  new LocalStrategy({usernameField: 'email'}, async (email, password, done) => {
    try {
        const normalizedEmail = email.trim().toLowerCase();
      const { rows } = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [normalizedEmail]
      );
      const user = rows[0];

      if (!user) {
        return done(null, false, { message: "Incorrect username or password." });
      }

      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return done(null, false, { message: "Incorrect username or password." });
      }

      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);


// Serialize and deserialize user objects to maintain user sessions
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser( async (id, done) => {
    const { rows } = await pool.query(
        "SELECT * FROM users WHERE id = $1",
        [id]
      );
    const user = rows[0];
    return done(null, user);
});