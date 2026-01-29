import{pool} from "../config/db.js";

const createUserTable = async () => {
    const queryText = `
    CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
    )`;
    try{
        pool.query(queryText);
        console.log("User Table created successfully");
    }catch(err){
        console.error('Error creating users table', err);
    }
}

export default createUserTable;