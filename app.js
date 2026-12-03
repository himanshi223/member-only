const express = require("express");
const session = require("express-session");
const passport = require("passport");
const bcrypt = require("bcrypt");
const indexRouter = require("./routes/indexRouter.js")
const app = express();
const PORT = process.env.PORT || 3000;
const path = require("node:path");
const userDb = require("./db/queries/users.js");
const messageRouter = require("./routes/messageRouter.js");
const LocalStrategy = require("passport-local").Strategy;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(session({secret:"cats", resave: false, saveUninitialized:false}));
app.use(passport.session());
app.use(express.urlencoded({extended: false}));

passport.use(
    new LocalStrategy(async (username, password, done)=>{
        try {
            const user = await userDb.getUserByUsername(username);
            if(!user){
                return done(null, false, {message: "Incorrect Username"});
            }
            const match = bcrypt.compare(password, user.password);
            if(!match){
                return done(null, false, {message: "Incorrect Password"});
            }
            return done(null, user);
        } catch(err) {
            done(err);
        }
    })
);

passport.serializeUser((user, done)=>{
    done(null, user.id);
});

passport.deserializeUser(async(id, done)=>{
    try {
        const user = await userDb.getUserById(id);
        done(null, user)
    } catch (err){
        done(err);
    }
});

app.use((req, res, next)=>{
    res.locals.currentUser = req.user;
    next();
})

app.use("/", indexRouter);
app.use("/messages", messageRouter);

app.listen(PORT, (err)=>{
    if(err){
        console.error(err);
    }
    else{
        console.log("Listening on PORT "+PORT)
    }
})