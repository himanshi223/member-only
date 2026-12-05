const messageDb = require("../db/queries/messages");
const userDb = require("../db/queries/users");
const {body, validationResult, matchedData} = require("express-validator");

async function getAllMessagesWithUsers() {
    const messages = await messageDb.getMessages();
    console.log(messages);
    for(const msg of messages){
        const user = await userDb.getUserById(msg.userid);
        msg.user = user.username;
    }
    return messages;
}

async function getAllMessages(req, res){
    try{
        const messages = await getAllMessagesWithUsers();
        res.render("messages", {messages});
    } catch(err){
        console.error(err);
        res.status(500).send("Internal Server Error");
    }
}

function addNewMessageGet(req, res){
    res.render("new-message-form");
}

const messageValidation = [
    body("title").trim().notEmpty().withMessage("Title can not be empty"),
    body("message").trim().notEmpty().withMessage("Message can not be empty.")
]

const addNewMessagePost = [
    messageValidation,
    async (req, res) => {
        const errors = {msg: validationResult(req).array()};
        if(errors.msg.length !== 0){
            return res.status(400).render("new-message-form", {errors});
        }
        const {title, message} = matchedData(req);
        const userid = req.user.id;
        await messageDb.createMessage(title, new Date(), message, userid);
        res.redirect("/messages");
    }
];

async function updateMessageGet(req, res){
    try {
        const {msgId} = req.params;
        const messageDetails = await messageDb.getMessageById(msgId);
        if(messageDetails.userid === req.user.id)
            return res.render("update-message-form", {messageDetails});
        else 
            return res.send("You cannot edit this message")
    } catch {
        res.status(404).send("Internal Sever Error");
    }
}

const updateMessagePost = [
    messageValidation, 
    async (req, res) => {
        const errors = {msg: validationResult(req).array()};
        if(errors.msg.length !== 0){
            return res.status(400).render("new-message-form", {errors});
        }
        const {msgId} = req.params;
        const {title, message} = matchedData(req);
        await messageDb.updateMessage(msgId, title, message);
        res.redirect("/messages");
    }
]

async function deleteMessageGet(req, res){
    if(req.user.admin){
        const {msgId} = req.params;
        return res.render("delete-message-form", {msgId});
    }
    else{
        res.status(403).send("You do not have access to this page");
    }
}

const confirmationValidation = [
    body("confirmation").notEmpty().withMessage("Please select a option")
];

const deleteMessagePost = [
    confirmationValidation,
    async (req, res)=>{
        console.log(validationResult(req).array());
        const errors = validationResult(req).array();
        if(errors.length !== 0){
            return res.status(400).render("delete-message-form", {errors});
        }
        const {confirmation} = matchedData(req);
        if(confirmation === "yes"){
            const {msgId} = req.params;
            await messageDb.deleteMessage(msgId);
        }
        res.redirect("/messages");
    }
]

module.exports = {getAllMessages, addNewMessageGet, addNewMessagePost, updateMessageGet, updateMessagePost, deleteMessageGet, deleteMessagePost}