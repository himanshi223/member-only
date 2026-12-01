const { Client } = require("pg");

const createTables = `
CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY, 
firstname VARCHAR( 255 ), 
lastname VARCHAR( 255 ),
username VARCHAR( 255 ), 
password VARCHAR( 255 ),
member BOOLEAN,
admin BOOLEAN
);

CREATE TABLE IF NOT EXISTS messages (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
title VARCHAR( 255 ),
addedOn TIMESTAMP,
message VARCHAR( 1000 ),
userId INTEGER REFERENCES users(id)
);
`

async function main() {
    console.log("seeding");
    const client = new Client({
        connectionString: process.argv[2]
    });
    await client.connect();
    await client.query(createTables);
    await client.end();
    console.log("done");
}

main();

