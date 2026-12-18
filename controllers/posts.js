const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

async function displayPosts(req, res){
    const results = await db.getAllPosts();
    const posts = results.rows || results; 
    res.render("index", { title: "Posts", posts: posts });
};

function displayNewPostForm(req, res){
    res.render("new-post", {errors: [], values: {title: "", text: ""}})
}

async function createNewPost(req, res, next){
    try {
        const errors = validationResult(req);
                    if (!errors.isEmpty()){
                        return res.status(400).render("new-post", {errors: errors.array(), values: {
                        title: req.body.title,
                        text: req.body.text
              }});
                    }
                    const { title, text } = req.body;
                    const user_id = res.locals.currentUser.id;
                    await db.insertNewPost(title,text, user_id);
                    res.redirect("/");
                
                } catch(error) {
                    console.error(error);
                    next(error);
                
    }
}

async function usersDeletePost(req, res, next) {
    try{
        const id = req.params.id;
        await db.deletePost(id);
        res.redirect("/");
    }
    catch(err){
        next(err);
    }
    
};

module.exports = {
    displayPosts,
    displayNewPostForm,
    createNewPost,
    usersDeletePost
};

