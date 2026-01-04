const User = require("../models/User");
const bcrypt = require("bcrypt");
const AppError = require("../utils/AppError");

/**
 * Admin: Get all users with pagination
 */
const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const users = await User.find({ role: { $ne: "admin" } })
      .select("-password")
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const totalUsers = await User.countDocuments({ role: { $ne: "admin" } });

    res.status(200).json({
      users,
      totalPages: Math.ceil(totalUsers / limit),
      currentPage: Number(page),
      totalUsers,
    });
  } catch (error) {
    return next(new AppError(error.message, 500));
  }
};

/**
 * Admin: Activate/Deactivate User
 */
const updateUserStatus = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { status } = req.body;

    if (!["active", "inactive"].includes(status)) {
      return next(new AppError("Invalid status", 400));
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { status },
      { new: true }
    ).select("-password");

    if (!user) {
      return next(new AppError("User not found", 404));
    }

    res.status(200).json({ message: "Status updated successfully", user });
  } catch (error) {
    return next(new AppError(error.message, 500));
  }
};

/**
 * User: Update profile fullName/email
 */
const updateProfile = async (req, res, next) => {
  try {
    const { fullName, email } = req.body;

    const emailExist = await User.findOne({
      email,
      _id: { $ne: req.user.id },
    });

    if (emailExist) {
      return next(new AppError("Email already in use", 409));
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { fullName, email },
      { new: true }
    ).select("-password");

    res.status(200).json({ message: "Profile updated successfully", user });
  } catch (error) {
    return next(new AppError(error.message, 500));
  }
};

/**
 * User: Change password
 */
const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return next(new AppError("Incorrect old password", 401));
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedNewPassword;

    await user.save();

    res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    return next(new AppError(error.message, 500));
  }
};

module.exports = {
  getAllUsers,
  updateUserStatus,
  updateProfile,
  changePassword,
};
