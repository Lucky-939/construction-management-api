const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

app.use("/auth", authRoutes);
app.use("/projects", projectRoutes);
const PORT = process.env.PORT || 5000;

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected...");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log("Error: " + err));
