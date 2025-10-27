const Member = require("../models/Member");
const generateToken = require("../utils/generateToken");
const bcrypt = require("bcrypt");

// @desc    Register a new member
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { email, password, name, YOB, gender } = req.body;

    // Validate input
    if (!email || !password || !name || !YOB || !gender) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide all required fields: email, password, name, YOB, gender",
      });
    }

    // Check if user already exists
    const existingMember = await Member.findOne({ email });
    if (existingMember) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new member
    const member = await Member.create({
      email,
      password: hashedPassword,
      name,
      YOB,
      gender,
      isAdmin: false,
    });

    // Generate token
    const token = generateToken(member._id);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        member: {
          _id: member._id,
          email: member.email,
          name: member.name,
          YOB: member.YOB,
          gender: member.gender,
          isAdmin: member.isAdmin,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      success: false,
      message: "Error registering user",
      error: error.message,
    });
  }
};

// @desc    Login member
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    // Check if member exists
    const member = await Member.findOne({ email });
    if (!member) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Check password
    const isPasswordMatch = await bcrypt.compare(password, member.password);
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // Generate token
    const token = generateToken(member._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        member: {
          _id: member._id,
          email: member.email,
          name: member.name,
          YOB: member.YOB,
          gender: member.gender,
          isAdmin: member.isAdmin,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Error logging in",
      error: error.message,
    });
  }
};

// @desc    Get current logged in member
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const member = await Member.findById(req.user._id).select("-password");

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error getting user information",
      error: error.message,
    });
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Validate input
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide current password and new password",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters",
      });
    }

    // Get member with password
    const member = await Member.findById(req.user._id);

    // Check current password
    const isPasswordMatch = await bcrypt.compare(
      currentPassword,
      member.password
    );
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    member.password = hashedPassword;
    await member.save();

    res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({
      success: false,
      message: "Error changing password",
      error: error.message,
    });
  }
};

// @desc    Update profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, YOB, gender } = req.body;

    // Validate input
    if (!name || !YOB || !gender) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields: name, YOB, gender",
      });
    }

    // Validate YOB
    const currentYear = new Date().getFullYear();
    if (YOB < 1900 || YOB > currentYear) {
      return res.status(400).json({
        success: false,
        message: `Invalid year of birth. Must be between 1900 and ${currentYear}`,
      });
    }

    // Validate gender
    if (!["Male", "Female", "Other"].includes(gender)) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender. Must be Male, Female, or Other",
      });
    }

    // Update member profile
    const updatedMember = await Member.findByIdAndUpdate(
      req.user._id,
      {
        name,
        YOB,
        gender,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updatedMember) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        member: updatedMember,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating profile",
      error: error.message,
    });
  }
};

exports.logout = (req, res) => {
  try {
    // For JWT, just respond success (client should clear token)
    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).json({
      success: false,
      message: "Logout failed",
      error: error.message,
    });
  }
};
