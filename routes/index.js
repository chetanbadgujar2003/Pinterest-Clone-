var express = require('express');
var router = express.Router();

const User = require('./users');
const passport = require('passport');

router.get("/", function(req, res) {
   res.render("index");
});


router.get("/login", function(req, res, next) {
   res.render("login");
});

router.get("/profile", isloggedin, function(req, res, next) {
   res.render("profile");
});

router.post("/register", function(req, res, next) {
   const newUser = new User({
       username: req.body.username,
       email: req.body.email,
       fullName: req.body.fullName
   });

   User.register(newUser, req.body.password, function(err, user) {
      if (err) {
         console.log("Registration error:", err);
         return res.status(400).send(err);
      }
      passport.authenticate("local")(req, res, function() {
         res.redirect("/profile");
      });
   });
});

router.post(
   "/login",
   passport.authenticate("local", {
      successRedirect: "/profile",
      failureRedirect: "/"
   })
);

router.get("/logout", function(req, res, next) {
   req.logout(function(err) {
      if (err) {
         return next(err);
      }
      res.redirect("/");
   });
});

function isloggedin(req, res, next) {
   if (req.isAuthenticated()) {
      return next();
   }
   res.redirect("/");
}

module.exports = router;