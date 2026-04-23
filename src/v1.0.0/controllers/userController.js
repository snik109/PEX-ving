const userService = require("../services/userService");

async function register(req, res) {
  try {
    const result = await userService.registerUser(req.body);

    res.status(201).json({
      message: "Registration successful",
      ...result
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function login(req, res) {
  try {
    const result = await userService.loginUser(req.body);

    res.json({
      message: "Login successful",
      ...result
    });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}

async function getAll(req, res) {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;

    await userService.deleteUser(id);

    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

module.exports = {
  register,
  login,
  getAll,
  remove,
};