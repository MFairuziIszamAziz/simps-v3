const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const wali = new Schema(
  {
    username: String,
    nohp: {
      type: String,
      unique: true,
      validate: {
        validator: function (v) {
          // Regex untuk memeriksa apakah input hanya terdiri dari angka
          return /^\d+$/.test(v);
        },
        message: (props) => `${props.value} bukan nomor HP yang valid!`,
      },
    },
    password: String,
    created_at: Number,
    updated_at: Number,
  },
  {
    collection: "walis",
    versionKey: false,
  }
);

const WaliModel = mongoose.model("walis", wali);
module.exports = WaliModel;
