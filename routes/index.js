// routes/index.js
const { Router } = require("express");
const indexRouter = Router();
const postController = require("../controllers/posts");
const clubController = require("../controllers/club");
const authController = require("../controllers/auth");


indexRouter.get("/", postController.displayPosts);
indexRouter.get("/sign-up", authController.displaySignup);
indexRouter.post("/sign-up", authController.signupAuthentication);
indexRouter.get("/new-post", postController.displayNewPostForm);
indexRouter.post("/new-post", postController.createNewPost);
indexRouter.get("/log-in", authController.displayLogin);
indexRouter.post("/log-in", authController.loginAuthentication);
indexRouter.post("/log-out", authController.logOut);
indexRouter.get("/join-club", clubController.joinClubGet);
indexRouter.post("/join-club", clubController.joinClubPost);
indexRouter.post("/new-post/:id/delete", postController.usersDeletePost);

module.exports = indexRouter;
