const c = require("../config/config");
const mysql = require('mysql2/promise');

const dbConfig = {
  host: c.Database.Host,
  user: c.Database.Username,
  password: c.Database.Password,
  database: c.Database.Database
};

async function logdata(username, discord_id, agreement, actionDate, status) {
  const pool = await mysql.createPool(dbConfig);
  const connection = await pool.getConnection();
  try {
    const query = `
      INSERT INTO agreements (username, discord_id, agreement, action_date, status)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [rows] = await connection.execute(query, [username, discord_id, agreement, actionDate, status]);
    console.log('Data inserted successfully');
    console.log(`${username} (${discord_id}) just ${status} the agreement named "${agreement}" at ${actionDate}`);
  } catch (error) {
    console.error('Error inserting data:', error.message);
  } finally {
    connection.release();
  }
}

module.exports = logdata;
