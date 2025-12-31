const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const vehicleRoutes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/vehicles", vehicleRoutes);

mongoose
  .connect("mongodb://127.0.0.1:27017/vehicleDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
