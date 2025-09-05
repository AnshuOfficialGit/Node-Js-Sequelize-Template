const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const helpers = require("../../helpers");
const { User } = require("../../models");
const config = require("../../../config");
/**
 * Login Logic
 */
module.exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return helpers.response(res, false, 404, "User not found");
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return helpers.response(res, false, 401, "Invalid credentials");
    }
    const token = jwt.sign({ id: user.id }, config.JWT_SECRET, {
      expiresIn: "1d",
    });
    user.token = token;
    await user.save();
    return helpers.response(res, 200, true, "Login successful", {
      id: user.id,
      name: user.name,
      email: user.email,
      token: token,
    });
  } catch (error) {
    return helpers.response(res, 500, true, "Something went wrong!!", {
      error: error.message,
    });
  }
};
/**
 * Register Logic
 */
module.exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return helpers.response(res, 400, false, "Email already registered");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    return helpers.response(res, 201, true, "User registered successfully", {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  } catch (error) {
    return helpers.response(res, 500, false, "Something went wrong!!", {
      error: error.message,
    });
  }
};
