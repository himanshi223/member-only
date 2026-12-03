const pool = require("../pool.js");

async function getMessages(){
    const { rows } = await pool.query("SELECT * FROM messages");
    return rows;
}

async function getMessageById(id){
    const { rows } = await pool.query("SELECT * FROM messages WHERE id=$1", [id]);
    return rows[0];
}

async function createMessage(title, time, message, userid){
    await pool.query("INSERT INTO messages(title, addedon, message, userid) VALUES ($1, $2, $3, $4)", [title, time, message, userid]);
}

async function updateMessage(id, title, message){
    await pool.query("UPDATE messages SET title = $1, message = $2 WHERE id=$3", [title, message, id]);
}

async function deleteMessage(id){
    await pool.query("DELETE FROM messages WHERE id=$1", [id]);
}

module.exports = {getMessages, getMessageById, createMessage, updateMessage, deleteMessage}