const db = require("../data/databaseConnector");

async function getAllAvvik() {
  const [rows] = await db.query(`
    SELECT a.*, k.Navn AS KategoriNavn, av.Navn AS AvdelingNavn
    FROM Avvik a
    JOIN Kategori k ON a.KategoriID = k.KategoriID
    JOIN Avdeling av ON a.AvdelingID = av.AvdelingID
    ORDER BY a.TidLaget DESC
  `);

  return rows;
}

async function getAvvikById(id) {
  const [rows] = await db.query(
    `SELECT * FROM Avvik WHERE AvvikID = ?`,
    [id]
  );
  return rows[0];
}

async function createAvvik(avvik) {
  const {
    kategoriId,
    avdelingId,
    beskrivelse,
    navn,
    prioritering,
    status,
  } = avvik;

  const [result] = await db.query(
    `INSERT INTO Avvik 
     (KategoriID, AvdelingID, Beskrivelse, Navn, Prioritering, Status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [kategoriId, avdelingId, beskrivelse, navn, prioritering, status]
  );

  return { id: result.insertId, ...avvik };
}

async function updateStatus(id, status) {
  await db.query(
    `UPDATE Avvik SET Status = ? WHERE AvvikID = ?`,
    [status, id]
  );
}

async function deleteAvvik(id) {
  await db.query("DELETE FROM Avvik WHERE AvvikID = ?", [id]);
}

module.exports = {
  getAllAvvik,
  getAvvikById,
  createAvvik,
  updateStatus,
  deleteAvvik,
};