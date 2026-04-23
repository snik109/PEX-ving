const kategoriService = require("../services/kategoriService");

async function getAll(req, res) {
  try {
    const kategorier = await kategoriService.getAllKategorier();
    res.json(kategorier);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function create(req, res) {
  try {
    const { navn } = req.body;

    const kategori = await kategoriService.createKategori(navn);

    res.status(201).json({
      message: "Kategori created",
      data: kategori,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = {
  getAll,
  create,
};