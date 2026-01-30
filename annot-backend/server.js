const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // 🔥 MUST BE AT TOP

const authRoutes = require("./routes/auth");
const annotationRoutes = require("./routes/annotations");

const app = express();

app.use(cors());
app.use(express.json());

 
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.error("Mongo error:", err));

app.use("/auth", authRoutes);
app.use("/annotations", annotationRoutes);

app.listen(5000, () => {
  console.log("Server running on 5000");
});
