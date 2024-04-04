const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const SiswaSchema = new Schema({
  name: String,
  bday: Date,
  gender: Boolean,
});

const TambahSiswa = mongoose.model("Siswa", SiswaSchema);

module.exports = TambahSiswa;
