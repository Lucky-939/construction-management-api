const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const DPR = sequelize.define(
  "DPR",
  {
    date: { type: DataTypes.DATEONLY, allowNull: false },
    work_description: { type: DataTypes.TEXT },
    weather: { type: DataTypes.STRING },
    worker_count: { type: DataTypes.INTEGER },
    project_id: { type: DataTypes.INTEGER },
  },
  { tableName: "daily_reports", timestamps: false },
);

module.exports = DPR;
