const Router = require("express");
const indexController = require("../controllers/indexController.js")
const indexRouter = new Router();

indexRouter.get("/", indexController.getHomePage);
indexRouter.get("/sign-up", indexController.getSignUpForm);
indexRouter.post("/sign-up", indexController.postSignUpForm);

module.exports = indexRouter;
