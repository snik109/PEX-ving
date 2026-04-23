const db = require("../data/databaseConnector");

async function getAllKategorier() {
  const [rows] = await db.query("SELECT * FROM Kategori");
  return rows;
}

async function createKategori(navn) {
  const [result] = await db.query(
    "INSERT INTO Kategori (Navn) VALUES (?)",
    [navn]
  );

  return { id: result.insertId, navn };
}

module.exports = {
  getAllKategorier,
  createKategori,
};