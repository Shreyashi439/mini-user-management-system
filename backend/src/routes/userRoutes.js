const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const validate = require("../middlewares/validate");


const auth = require("../middlewares/authMiddleware");
const admin = require("../middlewares/adminMiddleware");

const {
  getAllUsers,
  updateUserStatus,
  updateProfile,
  changePassword,
} = require("../controllers/userController");

// ADMIN ROUTES
router.get("/all", auth, admin, getAllUsers);
router.put("/status/:userId", auth, admin, updateUserStatus);

// USER ROUTES
router.put(
  "/update-profile",
  auth,
  [
    body("fullName").notEmpty().withMessage("Full name required"),
    body("email").isEmail().withMessage("Valid email required"),
  ],
  validate,
  updateProfile
);

router.put(
  "/change-password",
  auth,
  [
    body("oldPassword").notEmpty().withMessage("Old password required"),
    body("newPassword")
      .isLength({ min: 8 })
      .withMessage("New password must be at least 8 characters"),
  ],
  validate,
  changePassword
);


module.exports = router;
