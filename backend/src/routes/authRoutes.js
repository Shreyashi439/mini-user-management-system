const { body } = require("express-validator");
const validate = require("../middlewares/validate");
const express = require("express");
const router = express.Router();

const { signup, login, getProfile, logout } = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

// alias to match STEP 4.3 wording without changing existing middleware
const auth = authMiddleware;

router.post(
  "/signup",
  [
    body("fullName").notEmpty().withMessage("Full name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters"),
  ],
  validate,
  signup
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  login
);

router.get("/me", authMiddleware, getProfile);

/* ✅ STEP 4.3 — Logout Route (protected) */
router.post("/logout", auth, logout);

module.exports = router;
