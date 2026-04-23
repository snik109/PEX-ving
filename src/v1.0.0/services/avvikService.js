const avvikRepo = require("../repositories/avvikRepository");

const VALID_STATUSES = ["OPEN", "IN_PROGRESS", "CLOSED"];

async function createAvvik(data) {
  const {
    kategoriId,
    avdelingId,
    beskrivelse,
    navn,
    prioritering,
  } = data;

  if (!kategoriId || !avdelingId) {
    throw new Error("Kategori and Avdeling are required");
  }

  if (prioritering && (prioritering < 1 || prioritering > 5)) {
    throw new Error("Prioritering must be between 1 and 5");
  }

  return avvikRepo.createAvvik({
    kategoriId,
    avdelingId,
    beskrivelse,
    navn,
    prioritering,
    status: "OPEN",
  });
}

async function updateStatus(id, status) {
  if (!VALID_STATUSES.includes(status)) {
    throw new Error("Invalid status");
  }

  const existing = await avvikRepo.getAvvikById(id);
  if (!existing) {
    throw new Error("Avvik not found");
  }

  return avvikRepo.updateStatus(id, status);
}

async function getAllAvvik() {
  return avvikRepo.getAllAvvik();
}

async function deleteAvvik(id) {
  const existing = await avvikRepo.getAvvikById(id);
  if (!existing) {
    throw new Error("Avvik not found");
  }

  return avvikRepo.deleteAvvik(id);
}

module.exports = {
  createAvvik,
  updateStatus,
  getAllAvvik,
  deleteAvvik,
};