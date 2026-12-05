const pool = require("../pool.js");

async function addUser(userDetails){
    await pool.query(
        "INSERT INTO users(firstname, lastname, username, password, member, admin) VALUES ($1, $2, $3, $4, $5, $6)",
        [
            userDetails.firstName, 
            userDetails.lastName,
            userDetails.username,
            userDetails.hashedPassword,
            false,
            false
        ]
    )
}

async function getUserByUsername(username){
    const {rows} = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    return rows[0];
}


async function getUserById(id){
    const {rows} = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    console.log(rows[0]);
    return rows[0];
}

async function updateMembershipStatus(id){
    await pool.query("UPDATE users SET member = true WHERE id = $1", [id]);
}

async function updateAdminStatus(id){
    await pool.query("UPDATE users SET admin = true WHERE id = $1", [id]);
}

module.exports = {addUser, getUserByUsername, getUserById, updateMembershipStatus, updateAdminStatus}