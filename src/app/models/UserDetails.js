const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");
const UserDetails = sequelize.define(
  "UserDetails",
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "users",
        key: "id",
      },
    },
    mobile: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    profile_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    created_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    timestamp: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    table: "user_details",
  }
);
module.exports = UserDetails;
