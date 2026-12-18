const db = require("../db/queries");

function joinClubGet(req, res){
    res.render("join-club", {error: []});
}

async function joinClubPost(req, res, next) {
  try {
    const { passcode } = req.body;
    const userId = res.locals.currentUser.id;

    if (passcode === process.env.MEMBER_PASSCODE) {
      await db.updateMembershipStatus(userId);
      return res.redirect("/");
    }
    // Handle incorrect passcode
    return res.status(400).render("join-club", {
      error: "Incorrect passcode.",
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
    joinClubGet,
    joinClubPost
}