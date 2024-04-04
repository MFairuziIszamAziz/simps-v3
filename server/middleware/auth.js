const Wali = require("../model/Wali");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const JwtStrategy = require("passport-jwt").Strategy;
const ExtractJwt = require("passport-jwt").ExtractJwt;

const opts = {};
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = process.env.SECRET_KEY;

// verified bearer token
passport.use(
  new JwtStrategy(opts, function (jwt_payload, done) {
    Wali.findOne({
      _id: jwt_payload._id,
    })
      .then((wali) => {
        // verify user found and token is equals with database
        if (wali) {
          return done(null, wali);
        } else {
          return done(null, false);
          // or you could create a new account
        }
      })
      .catch((err) => {
        return done(err, false);
      });
  })
);
