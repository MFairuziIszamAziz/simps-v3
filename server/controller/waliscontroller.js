const bcryptjs = require("bcryptjs");
const Joi = require("joi");
const jwt = require("jsonwebtoken");
const Wali = require("../model/Wali");
const salt = bcryptjs.genSaltSync(10);
const express = require("express");
const router = express.Router();

const login = async (req, res) => {
  try {
    // validation form data
    const { error } = Joi.object({
      username: Joi.string().max(14).required(),
      password: Joi.string().min(3).required(),
    }).validate(req.body);

    // if form data is invalid
    if (error) {
      return res.status(400).json({
        error: true,
        message: error.details[0].message,
      });
    }

    const { username, password } = req.body;

    // find user data
    const wali = await Wali.findOne({ username });

    if (!wali) {
      return res.status(400).json({
        error: true,
        message: "Username not found",
      });
    }

    // Check password
    const passwordMatch = bcryptjs.compareSync(password, wali.password);
    if (!passwordMatch) {
      return res.status(400).json({
        error: true,
        message: "Password incorrect",
      });
    }

    // Generate JWT token
    const token = jwt.sign({ _id: wali._id }, process.env.SECRET_KEY);

    return res.status(200).json({
      error: false,
      message: "Login successful",
      data: {
        waliId: wali._id,
        username: wali.username,
        nohp: wali.nohp,
        token: token,
      },
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).end();
  }
};

const register = async (req, res) => {
  try {
    // validation form data
    const { error } = Joi.object({
      username: Joi.string().max(50).required(),
      nohp: Joi.string().max(14).required(),
      password: Joi.string().min(3).required(),
    }).validate(req.body);

    // if form data is invalid
    if (error) {
      return res.status(400).json({
        error: true,
        message: error.details[0].message,
      });
    }

    const { username, nohp, password } = req.body;
    const created_at = Date.now();
    const updated_at = created_at;

    // check user
    const existingWali = await Wali.findOne({ nohp });

    // if nohp has already in database
    if (existingWali) {
      return res.status(400).json({
        error: true,
        message: "No Handphone already in use!",
      });
    }

    // create user
    await Wali.create({
      username,
      nohp,
      password: bcryptjs.hashSync(password, salt),
      created_at,
      updated_at,
    });

    // if user has already created
    return res.status(201).json({
      error: false,
      message: "User created successfully",
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).end();
  }
};

module.exports = router;

router.post("/sign-up", register);
router.post("/sign-in", login);
