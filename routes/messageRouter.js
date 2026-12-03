const Router = require("express");
const messageRouter = new Router();
const messageController = require("../controllers/messageController")

messageRouter.get("/", messageController.getAllMessages);
messageRouter.get("/add", messageController.addNewMessageGet);
messageRouter.post("/add", messageController.addNewMessagePost);
messageRouter.get("/update/:msgId", messageController.updateMessageGet);
messageRouter.post("/update/:msgId", messageController.updateMessagePost);


module.exports =  messageRouter;