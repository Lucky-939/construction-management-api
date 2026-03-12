const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Project = sequelize.define(
  "Project",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    status: {
      type: DataTypes.ENUM("planned", "active", "completed"),
      defaultValue: "planned",
    },
    location: { type: DataTypes.STRING },
  },
  { tableName: "projects", timestamps: false },
);

module.exports = Project;
