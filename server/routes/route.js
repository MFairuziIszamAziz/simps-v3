const express = require("express");
const router = express.Router();
// const passport = require("passport");
const WaliController = require("../controller/waliscontroller");
const siswacontroller = require("../controller/siswacontroller");
require("../middleware/auth");

// welcome api
router.get("/", (req, res) => {
  return res.send(`Welcome to ${process.env.APP_NAME} Application`);
});

// authentication
router.post("/authentication/sign-up", WaliController.register);
router.post("/authentication/sign-in", WaliController.login);

//siswa
app.get("/siswa", siswacontroller.fetchSiswa);
app.get("/siswa/:id", siswacontroller.findSiswa);
app.post("/siswa", siswacontroller.createSiswa);
app.put("/siswa/:id", siswacontroller.updateSiswa);
app.delete("siswa/:id", siswacontroller.delSiswa);
