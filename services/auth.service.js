const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userRepository = require("../repository/user.repository");

async function register(userData) {
  const existingUser = await userRepository.findByEmail(
    userData.email
  );

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(
    userData.password,
    10
  );

  const user = {
    name: userData.name,
    email: userData.email,
    password: hashedPassword,
  };

  const createdUser = await userRepository.create(user);

  return {
    id: createdUser.id,
    name: createdUser.name,
    email: createdUser.email,
  };
}

async function login(userData) {
  const user = await userRepository.findByEmail(
    userData.email
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(
    userData.password,
    user.password
  );

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign(
    {
        id: user.id,
        email: user.email,
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN,
    }
  );

  return {
    message: `User ${user.name} Login successful`,
    token,
    user: {
        id: user.id,
        name: user.name,
        email: user.email,
    },
  };
}

async function getCurrentUser(id) {
    const user = await userRepository.findById(id);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
}

module.exports = {
    register,
    login,
    getCurrentUser,
};