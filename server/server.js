require("dotenv").config();
require("./database/mongodb").apply();

const express = require("express");
const cors = require("cors");
const app = express();
const WaliModel = require("./model/Wali");
const TambahSiswa = require("./model/Siswa");
const siswacontroller = require("./controller/siswacontroller");
const waliController = require("./controller/waliscontroller");

app.use(cors());
app.use(express.json()); // Middleware untuk parsing JSON body

app.use("/authentication", waliController);

TambahSiswa();

app.listen(5000, () => {
  console.log("App is running on port 5000");
});
