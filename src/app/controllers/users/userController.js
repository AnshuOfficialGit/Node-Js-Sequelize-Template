const helpers = require("../../helpers");
const { User, UserDetails } = require("../../models");
const bcrypt = require("bcryptjs");
const redisClient = require("../../../config/redis");
const Response = require("../../response/");
/**
 * List all users with details
 */
module.exports.list = async (req, res) => {
  try {
    const cacheKey = "users:list";
    const cacheData = await redisClient.get(cacheKey);
    if (cacheData) {
      return helpers.response(
        res,
        200,
        true,
        "User list (from cache)",
        JSON.parse(cacheData)
      );
    }
    const users = await User.findAll({
      attributes: ["id", "name", "email"],
      include: [
        {
          model: UserDetails,
          as: "details",
          attributes: ["mobile", "profile_image"],
        },
      ],
    });
    const usersList = Response.userList(req, users);
    await redisClient.setEx(cacheKey, 60, JSON.stringify(usersList));
    return helpers.response(res, 200, true, "User list fetched", usersList);
  } catch (error) {
    return helpers.response(
      res,
      500,
      false,
      "Something went wrong!!",
      error.message
    );
  }
};
/**
 * Create user with details
 */
module.exports.store = async (req, res) => {
  try {
    const { name, email, password, mobile, status } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return helpers.response(res, 400, false, "Email already registered");
    }
    const user = await User.create(
      {
        name,
        email,
        password: await bcrypt.hash(password, 10),
        status,
        UserDetail: { mobile },
      },
      {
        include: [
          {
            model: UserDetails,
            as: "details",
          },
        ],
      }
    );
    await redisClient.del("users:list");
    return helpers.response(res, 201, true, "User created successfully", {});
  } catch (error) {
    return helpers.response(
      res,
      500,
      false,
      "Something went wrong!!",
      error.message
    );
  }
};
/**
 * Get single user with details
 */
module.exports.details = async (req, res) => {
  try {
    const { id } = req.params;
    const cacheKey = "users:details";
    const cacheData = await redisClient.get(cacheKey);
    if (cacheData) {
      return helpers.response(
        res,
        200,
        true,
        "User Detail (from cache)",
        JSON.parse(cacheData)
      );
    }
    const user = await User.findByPk(id, {
      attributes: ["id", "name", "email"],
      include: [
        {
          model: UserDetails,
          as: "details",
          attributes: ["mobile", "profile_image"],
        },
      ],
    });
    if (!user) {
      return helpers.response(res, 404, false, "User not found");
    }
    const usersList = Response.userList(req, user);
    await redisClient.setEx(cacheKey, 60, JSON.stringify(usersList));
    return helpers.response(res, 200, true, "User details fetched", usersList);
  } catch (error) {
    return helpers.response(
      res,
      500,
      false,
      "Something went wrong!!",
      error.message
    );
  }
};
