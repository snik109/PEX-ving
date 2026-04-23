const avvikService = require("../services/avvikService");

async function create(req, res) {
  try {
    const avvik = await avvikService.createAvvik(req.body);

    res.status(201).json({
      message: "Avvik created",
      data: avvik,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getAll(req, res) {
  try {
    const avvik = await avvikService.getAllAvvik();
    res.json(avvik);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await avvikService.updateStatus(id, status);

    res.json({ message: "Status updated" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;

    await avvikService.deleteAvvik(id);

    res.json({ message: "Avvik deleted" });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

module.exports = {
  create,
  getAll,
  updateStatus,
  remove,
};