const {body, matchedData, validationResult} = require("express-validator");
const usersDb = require("../db/queries/users.js");
const bcrypt = require("bcrypt");
function getHomePage(req, res){
    res.render("index");
}

function getSignUpForm(req, res){
    res.render("sign-up-form");
}

const validateUser = [
    body('firstName').trim().notEmpty().withMessage("First name is required"),
    body('lastName').trim().optional(),
    body('email').trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Email format is incorrect"), 
    body('password').trim().notEmpty().withMessage("Password is required").isLength({min:8}).withMessage("Password must be 8 characters long"),
    body('confirmPassword').custom((value, {req}) => {
        return value === req.body.password;
    }).withMessage("Password must match the confirm password field."), 
]

const postSignUpForm = [validateUser,  async(req, res)=>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        console.log(errors);
        return res.status(404).render("sign-up-form", {errors: errors.array()})
    }
    const {firstName, lastName, username, password} = matchedData(req);
    try {
        const hashedPassword  = await bcrypt.hash(password, 10)
        console.log(hashedPassword)
        await usersDb.addUser({firstName, lastName, username, hashedPassword});
        res.redirect("/");
    } catch(error) {
        console.error(error);
        res.status(500).send("internal server error")
    }
}];

module.exports = { getHomePage, getSignUpForm, postSignUpForm}