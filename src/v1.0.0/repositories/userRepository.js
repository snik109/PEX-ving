const db = require("../data/databaseConnector");

async function getAllUsers() {
  const [rows] = await db.query("SELECT * FROM Brukere");
  return rows;
}

async function getUserById(id) {
  const [rows] = await db.query(
    "SELECT * FROM Brukere WHERE BrukerID = ?",
    [id]
  );
  return rows[0];
}

async function getUserByUsername(username) {
  const [rows] = await db.query(
    "SELECT * FROM Brukere WHERE Username = ?",
    [username]
  );
  return rows[0];
}

async function createUser(user) {
  const { username, passwordHash, displayName, isAdmin } = user;

  const [result] = await db.query(
    `INSERT INTO Brukere (Username, PasswordHash, DisplayName, IsAdmin)
     VALUES (?, ?, ?, ?)`,
    [username, passwordHash, displayName, isAdmin ?? false]
  );

  return { id: result.insertId, ...user };
}

async function deleteUser(id) {
  await db.query("DELETE FROM Brukere WHERE BrukerID = ?", [id]);
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByUsername,
  createUser,
  deleteUser,
};