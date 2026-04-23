const kategoriRepo = require("../repositories/kategoriRepository");

async function getAllKategorier() {
  return kategoriRepo.getAllKategorier();
}

async function createKategori(navn) {
  if (!navn || navn.trim() === "") {
    throw new Error("Kategori name is required");
  }

  return kategoriRepo.createKategori(navn);
}

module.exports = {
  getAllKategorier,
  createKategori,
};