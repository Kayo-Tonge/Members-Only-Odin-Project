const db = require("../db/queries");
const bcrypt = require("bcrypt");
const passport = require("passport");
require("../config/passport");
const LocalStrategy = require('passport-local').Strategy;


const { body, validationResult, matchedData } = require("express-validator");
const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters.";

const validateUser = [
    body("firstName").trim()
        .isAlpha().withMessage(`First name ${alphaErr}`)
        .isLength({ min: 1, max: 10 }).withMessage(`First name ${lengthErr}`),
    body("lastName").trim()
        .isAlpha().withMessage(`Last name ${alphaErr}`)
        .isLength({ min: 1, max: 10 }).withMessage(`Last name ${lengthErr}`),
    body("email").trim()
  .isEmail()
  .withMessage("Please enter a valid email address.")
  .custom(async (value) => {
    const existingUser = await db.getUserByEmail(value.trim().toLowerCase());
    if (existingUser) {
      throw new Error("An account with this email already exists.");
    }
    return true;
  }),
body("password")
  .isLength({ min: 8 })
  .withMessage("Password must be at least 8 characters long.")
  .matches(/[a-z]/)
  .withMessage("Password must contain at least one lowercase letter.")
  .matches(/[A-Z]/)
  .withMessage("Password must contain at least one uppercase letter.")
  .matches(/[0-9]/)
  .withMessage("Password must contain at least one number.")
  .matches(/[!@#$%^&*(),.?":{}|<>]/)
  .withMessage("Password must contain at least one special character."),
body("confirmPassword")
  .notEmpty()
  .withMessage("Please confirm your password.")
  .custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match.");
    }
    return true;
  }),

];

function displaySignup(req, res){
    const errors = validationResult(req);
    res.render("sign-up", 
        {errors: [],
            first_name: "",
            last_name: "",
            email: ""
        }
    );
    
}



const signupAuthentication = [
    validateUser,
    async (req, res, next) => {
        try {   
            const errors = validationResult(req);
            if (!errors.isEmpty()){
                return res.status(400).render("sign-up", {
                title: "Create user",
                errors: errors.array(),
                first_name: req.body.firstName || "",
                last_name: req.body.lastName || "",
                email: req.body.email || "",
                
            });
                }
            const hashedPassword = await bcrypt.hash(req.body.password, 10);
            const { firstName, lastName, email, } = req.body;
            const normalizedEmail = email.trim().toLowerCase();
            const user = await db.createUser({firstName, lastName, email: normalizedEmail, hashedPassword});
            req.login(user, (err) => {
            if (err) return next(err);
            res.redirect("/");
            });
        
        } catch(error) {
            console.error(error);
            next(error);
        }
    }
];

function displayLogin(req, res){
    res.render("log-in", {error: []})
}

const loginAuthentication = [
  passport.authenticate("local", {
    failureRedirect: "/log-in",
    failureMessage: true,
  }),
  (req, res) => {
    res.redirect("/");
  },
];

function logOut(req, res, next){
  req.logout((err) => (err ? next(err) : res.redirect('/')));
};


module.exports = {
    displaySignup,
    signupAuthentication,
    displayLogin,
    loginAuthentication,
    logOut
}
