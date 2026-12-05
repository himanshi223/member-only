const Router = require("express");
const indexController = require("../controllers/indexController.js")
const indexRouter = new Router();
const passport = require("passport");

indexRouter.get("/", indexController.getHomePage);
indexRouter.get("/sign-up", indexController.getSignUpForm);
indexRouter.post("/sign-up", indexController.postSignUpForm);
indexRouter.get("/login", indexController.getLogInForm);
indexRouter.post("/login", passport.authenticate("local", {
        successRedirect: "/", 
        failureRedirect: "/login", 
        failureMessage: true
    })
);
indexRouter.get("/logout", (req, res, next) => {
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        res.redirect("/");
    })
})
indexRouter.get("/membership", indexController.getMembership);
indexRouter.post("/membership", indexController.postMembership);

indexRouter.get("/admin", indexController.getAdmin);
indexRouter.post("/admin", indexController.postAdmin);

module.exports = indexRouter;
