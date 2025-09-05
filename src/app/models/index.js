const { Sequelize } = require("sequelize");
const sequelize = require("../../config/database");
const config = require("../../config");
const bcrypt = require("bcryptjs");
const User = require("./User");
const UserDetails = require("./UserDetails");

User.hasOne(UserDetails, { foreignKey: "user_id", as: "details" });
UserDetails.belongsTo(User, { foreignKey: "user_id", as: "user" });

const syncDB = async () => {
  try {
    await sequelize.sync();
    const adminExists = await User.findOne({
      where: { email: "admin@gmail.com" },
    });
    if (!adminExists) {
      const password = await bcrypt.hash(config.password, 10);

      const user = await User.create({
        name: "Super Admin",
        email: "admin@gmail.com",
        password: password,
      });
      await UserDetails.create({
        mobile: "7007976332",
        user_id: user.id,
      });
    }
    console.log("Database synced successfully");
  } catch (error) {
    console.error("Error syncing database:", error);
  }
};

module.exports = {
  sequelize,
  User,
  UserDetails,
  syncDB,
};
