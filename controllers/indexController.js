const {body, matchedData, validationResult} = require("express-validator");
const usersDb = require("../db/queries/users.js");
const bcrypt = require("bcrypt");
const passport = require("passport");

function getHomePage(req, res){
    res.render("index");
}

function getSignUpForm(req, res){
    res.render("sign-up-form");
}

const validateUser = [
    body('firstName').trim().notEmpty().withMessage("First name is required"),
    body('lastName').trim().optional(),
    body('username').trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Email format is incorrect"), 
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

function getLogInForm(req, res){
    const errors = {msg: req.session.messages}
    res.render("log-in-form", errors);
}

function getMembership(req, res){
    res.render("membership-form");
}

async function postMembership(req, res){
    if(req.body.code === process.env.MEMBER_SECRET_CODE){
        await usersDb.updateMembershipStatus(req.user.id);
        res.redirect("/")
    }
    else{
        const errors = [{msg: "Your code is incorrect"}]
        res.render("membership-form", {errors});
    }
}

function getAdmin(req, res){
    res.render("admin-form");
}

async function postAdmin(req, res){
    if(req.body.code === process.env.ADMIN_SECRET_CODE){
        await usersDb.updateAdminStatus(req.user.id);
        res.redirect("/")
    }
    else{
        const errors = [{msg: "Your code is incorrect"}]
        res.render("admin-form", {errors});
    }
}

module.exports = { getHomePage, getSignUpForm, postSignUpForm, getLogInForm, getMembership, postMembership, getAdmin, postAdmin}