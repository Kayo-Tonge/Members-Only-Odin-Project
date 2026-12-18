/// app.js
require("dotenv").config({quiet: true});
const path = require("node:path");
const indexRouter = require("./routes/index");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const pool = require('./db/pool');
const pgSession = require('connect-pg-simple')(session);
require('./config/passport');



const app = express();
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.use(session({
  store: new pgSession({ pool: pool, createTableIfMissing: true }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 86400000 }
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));


app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  next();
});
app.use("/", indexRouter);


const PORT = 3000;


app.listen(PORT, (error) => {
    if (error) {
    throw error;
  }
  console.log(`Server running on http://localhost:${PORT}`);
});