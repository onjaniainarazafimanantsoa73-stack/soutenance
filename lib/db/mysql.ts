import mysql from "mysql2/promise"

// Configuration de la connexion MySQL
const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || "localhost",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "asmil_toliara",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export default pool
