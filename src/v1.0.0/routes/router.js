const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const avvikController = require("../controllers/avvikController");
const kategoriController = require("../controllers/kategoriController");
const { authToken, authAdmin } = require("../middleware/authMiddleware");

// Users
router.post("/users/register", userController.register, authToken, authAdmin);
router.post("/users/login", userController.login);
router.get("/users", userController.getAll, authToken, authAdmin);
router.delete("/users/:id", userController.remove, authToken, authAdmin);

// Avvik
router.post("/avvik", avvikController.create, authToken);
router.get("/avvik", avvikController.getAll, authToken);
router.patch("/avvik/:id/status", avvikController.updateStatus, authToken);
router.delete("/avvik/:id", avvikController.remove, authAdmin);

// Kategori
router.get("/kategori", kategoriController.getAll, authToken);
router.post("/kategori", kategoriController.create, authAdmin);

module.exports = router;