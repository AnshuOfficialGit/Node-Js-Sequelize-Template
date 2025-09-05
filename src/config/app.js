const express = require("express");
const app = express();
const helmet = require("helmet");
const apiRoutes = require("../routes");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const csrf = require("csurf");
const helpers = require("../app/helpers");
app.use(cookieParser());
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const csrfProtection = csrf({
  cookie: true,
});
app.use(csrfProtection);
app.get("/csrf-token", (req, res) => {
  return helpers.response(res, 200, true, "CSRF Token", req.csrfToken());
});
app.use("/", apiRoutes);
module.exports = app;
