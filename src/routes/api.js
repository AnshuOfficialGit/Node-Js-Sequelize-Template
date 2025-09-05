const express = require("express");
const router = express.Router();
const authController = require("../app/controllers/auth/authController");
const userController = require("../app/controllers/users/userController");
const helpers = require("../app/helpers");
const verifyToken = require("../app/middleware/VerifyToken");
const validate = require("../app/middleware/Validation");
const { userSchema } = require("../app/request/index");
const rateLimiter = require("../app/middleware/RateLimit");
router.get("/test", (req, res) => {
  return helpers.response(
    res,
    200,
    true,
    "API's are running successfully!",
    {}
  );
});

router.use(rateLimiter);
/**
 * Auth Routes
 */
router.post("/auth/register", authController.register);
router.post("/auth/login", authController.login);

/**
 * User Routes
 */
router.use(verifyToken);
router.get("/users/", userController.list);
router.post("/user/save", validate(userSchema), userController.store);
router.get("/user/:id", userController.details);

module.exports = router;
