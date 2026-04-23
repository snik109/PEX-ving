const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userRepo = require("../repositories/userRepository");

const SALT_ROUNDS = 10;

function generateToken(user) {
  return jwt.sign(
    {
      id: user.BrukerID,
      username: user.Username,
      role: user.IsAdmin ? "admin" : "user"
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
}

async function registerUser({ username, password, displayName }) {
  if (!username || !password) {
    throw new Error("Username and password are required");
  }

  const existingUser = await userRepo.getUserByUsername(username);
  if (existingUser) {
    throw new Error("Username already exists");
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const newUser = await userRepo.createUser({
    username,
    passwordHash,
    displayName,
    isAdmin: false,
  });

  const token = generateToken(newUser);

  return {
    user: newUser,
    token
  };
}

async function loginUser({ username, password }) {
  const user = await userRepo.getUserByUsername(username);

  if (!user) {
    throw new Error("Invalid username or password");
  }

  const match = await bcrypt.compare(password, user.PasswordHash);
  if (!match) {
    throw new Error("Invalid username or password");
  }

  const token = generateToken(user);

  return {
    user,
    token
  };
}

async function getAllUsers() {
  return userRepo.getAllUsers();
}

async function deleteUser(id) {
  const user = await userRepo.getUserById(id);
  if (!user) {
    throw new Error("User not found");
  }

  return userRepo.deleteUser(id);
}

module.exports = {
  registerUser,
  loginUser,
  getAllUsers,
  deleteUser,
};