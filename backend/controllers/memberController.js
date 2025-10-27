const Member = require('../models/Member');

// @desc    Get all members (collectors)
// @route   GET /api/members
// @access  Private/Admin
exports.getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members
    });
  } catch (error) {
    console.error('Get members error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting members',
      error: error.message
    });
  }
};

// @desc    Get single member by ID
// @route   GET /api/members/:id
// @access  Private (Owner or Admin)
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).select('-password');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    res.status(200).json({
      success: true,
      data: member
    });
  } catch (error) {
    console.error('Get member error:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting member',
      error: error.message
    });
  }
};

// @desc    Update member profile
// @route   PUT /api/members/:id
// @access  Private (Owner only - NOT even admin)
exports.updateMemberProfile = async (req, res) => {
  try {
    const { name, YOB, gender } = req.body;
    
    // Only allow updating certain fields
    const allowedUpdates = {};
    if (name) allowedUpdates.name = name;
    if (YOB) allowedUpdates.YOB = YOB;
    if (gender !== undefined) allowedUpdates.gender = gender;

    // Prevent updating email, password, isAdmin through this route
    if (req.body.email || req.body.password || req.body.isAdmin !== undefined) {
      return res.status(400).json({
        success: false,
        message: 'Cannot update email, password or admin status through this route'
      });
    }

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      allowedUpdates,
      { new: true, runValidators: true }
    ).select('-password');

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: member
    });
  } catch (error) {
    console.error('Update member error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating member profile',
      error: error.message
    });
  }
};

// @desc    Delete member account
// @route   DELETE /api/members/:id
// @access  Private (Owner only - NOT even admin)
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }

    await Member.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
      data: {}
    });
  } catch (error) {
    console.error('Delete member error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting member',
      error: error.message
    });
  }
};

