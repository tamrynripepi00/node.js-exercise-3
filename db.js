import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
    user: process.env.USER,
    host: process.env.HOST,
    database: process.env.DATABASE,
    password: process.env.PASSWORD
});
