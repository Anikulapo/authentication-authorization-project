const authService = require("../services/auth.service");

async function register(req, res) {
  try {
    const user = await authService.register(req.body);

    res.status(201).json({
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
}

async function login(req, res) {
  try {
    const result = await authService.login(req.body);

    res.status(200).json(result);
  } catch (error) {
    res.status(401).json({
      message: error.message,
    });
  }
}

function getCurrentUser(req, res) {

    res.json({
        user: req.user,
    });

}

module.exports = {
  register,
  login,
  getCurrentUser
};