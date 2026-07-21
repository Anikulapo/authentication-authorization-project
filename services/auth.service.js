const bcrypt = require("bcrypt");
const userRepository = require("../repositories/user.repository");

async function register(userData) {
  const existingUser = userRepository.findByEmail(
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
    id: Date.now(),
    name: userData.name,
    email: userData.email,
    password: hashedPassword,
  };

  userRepository.create(user);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

async function login(userData) {
  const user = userRepository.findByEmail(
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

  return {
    message: "Login successful",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}

module.exports = {
  register,
  login,
};