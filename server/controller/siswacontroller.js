const TambahSiswa = require("../model/Siswa");

const fetchSiswa = async (req, res) => {
  const siswa = await TambahSiswa.find();
  res.json({ siswa: siswa });
};

const findSiswa = async (req, res) => {
  const siswaId = req.params.id;
  const siswa = await TambahSiswa.findById(siswaId);
  res.json({ siswa: siswa });
};

const createSiswa = async (req, res) => {
  const name = req.body.name;
  const bday = req.body.bday;
  const gender = req.body.gender;

  const siswa = await TambahSiswa.create({
    name: name,
    bday: bday,
    gender: gender,
  });

  res.json({ siswa: siswa });
};

const updateSiswa = async (req, res) => {
  const siswaId = req.params.id;
  const name = req.body.name;
  const bday = req.body.bday;
  const gender = req.body.gender;

  const siswa = await TambahSiswa.findByIdAndUpdate(siswaId, {
    name: name,
    bday: bday,
    gender: gender,
  });

  res.json({ siswa: siswa });
};

const delSiswa = async (req, res) => {
  const siswaId = req.params.id;

  await TambahSiswa.deleteOne({ id: siswaId });

  reqs.json({ succes: "Data terhapus" });
};

module.exports = {
  fetchSiswa: fetchSiswa,
  findSiswa: findSiswa,
  createSiswa: createSiswa,
  updateSiswa: updateSiswa,
  delSiswa: delSiswa,
};
