const Perfume = require("../models/Perfume");
const Brand = require("../models/Brand");

// @desc    Get all perfumes with filters and search
// @route   GET /api/perfumes
// @access  Public
exports.getAllPerfumes = async (req, res) => {
  try {
    const { search, brand, targetAudience, concentration, sortBy } = req.query;

    // Build query
    let query = {};

    // Search by perfume name
    if (search) {
      query.perfumeName = { $regex: search, $options: "i" };
    }

    // Filter by brand
    if (brand) {
      query.brand = brand;
    }

    // Filter by target audience
    if (targetAudience) {
      query.targetAudience = targetAudience.toLowerCase();
    }

    // Filter by concentration
    if (concentration) {
      query.concentration = concentration;
    }

    // Filter by price range
    const { minPrice, maxPrice } = req.query;
    if (minPrice && maxPrice) {
      query.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
    } else if (minPrice) {
      query.price = { $gte: Number(minPrice) };
    } else if (maxPrice) {
      query.price = { $lte: Number(maxPrice) };
    }

    // Build sort
    let sort = {};
    if (sortBy === "price-asc") {
      sort.price = 1;
    } else if (sortBy === "price-desc") {
      sort.price = -1;
    } else if (sortBy === "name-asc") {
      sort.perfumeName = 1;
    } else if (sortBy === "name-desc") {
      sort.perfumeName = -1;
    } else {
      sort.createdAt = -1; // Default: newest first
    }

    const perfumes = await Perfume.find(query)
      .populate("brand", "brandName")
      .populate("comments.author", "name email")
      .sort(sort);

    res.status(200).json({
      success: true,
      count: perfumes.length,
      data: perfumes,
    });
  } catch (error) {
    console.error("Get perfumes error:", error);
    res.status(500).json({
      success: false,
      message: "Error getting perfumes",
      error: error.message,
    });
  }
};

// @desc    Get single perfume by ID
// @route   GET /api/perfumes/:id
// @access  Public
exports.getPerfumeById = async (req, res) => {
  try {
    const perfume = await Perfume.findById(req.params.id)
      .populate("brand", "brandName")
      .populate("comments.author", "name email YOB gender");

    if (!perfume) {
      return res.status(404).json({
        success: false,
        message: "Perfume not found",
      });
    }

    res.status(200).json({
      success: true,
      data: perfume,
    });
  } catch (error) {
    console.error("Get perfume error:", error);
    res.status(500).json({
      success: false,
      message: "Error getting perfume",
      error: error.message,
    });
  }
};

// @desc    Create new perfume
// @route   POST /api/perfumes
// @access  Private/Admin
exports.createPerfume = async (req, res) => {
  try {
    const {
      perfumeName,
      uri,
      price,
      concentration,
      description,
      ingredients,
      volume,
      targetAudience,
      brand,
    } = req.body;

    // Validate required fields
    if (
      !perfumeName ||
      !uri ||
      !price ||
      !concentration ||
      !description ||
      !ingredients ||
      !volume ||
      !targetAudience ||
      !brand
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Check if brand exists
    const brandExists = await Brand.findById(brand);
    if (!brandExists) {
      return res.status(404).json({
        success: false,
        message: "Brand not found",
      });
    }

    const perfume = await Perfume.create({
      perfumeName,
      uri,
      price,
      concentration,
      description,
      ingredients,
      volume,
      targetAudience: targetAudience.toLowerCase(),
      brand,
    });

    // Populate brand info
    await perfume.populate("brand", "brandName");

    res.status(201).json({
      success: true,
      message: "Perfume created successfully",
      data: perfume,
    });
  } catch (error) {
    console.error("Create perfume error:", error);
    res.status(500).json({
      success: false,
      message: "Error creating perfume",
      error: error.message,
    });
  }
};

// @desc    Update perfume
// @route   PUT /api/perfumes/:id
// @access  Private/Admin
exports.updatePerfume = async (req, res) => {
  try {
    let perfume = await Perfume.findById(req.params.id);

    if (!perfume) {
      return res.status(404).json({
        success: false,
        message: "Perfume not found",
      });
    }

    // If brand is being updated, check if it exists
    if (req.body.brand) {
      const brandExists = await Brand.findById(req.body.brand);
      if (!brandExists) {
        return res.status(404).json({
          success: false,
          message: "Brand not found",
        });
      }
    }

    // If targetAudience is provided, convert to lowercase
    if (req.body.targetAudience) {
      req.body.targetAudience = req.body.targetAudience.toLowerCase();
    }

    perfume = await Perfume.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("brand", "brandName");

    res.status(200).json({
      success: true,
      message: "Perfume updated successfully",
      data: perfume,
    });
  } catch (error) {
    console.error("Update perfume error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating perfume",
      error: error.message,
    });
  }
};

// @desc    Delete perfume
// @route   DELETE /api/perfumes/:id
// @access  Private/Admin
exports.deletePerfume = async (req, res) => {
  try {
    const perfume = await Perfume.findById(req.params.id);

    if (!perfume) {
      return res.status(404).json({
        success: false,
        message: "Perfume not found",
      });
    }

    await Perfume.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Perfume deleted successfully",
      data: {},
    });
  } catch (error) {
    console.error("Delete perfume error:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting perfume",
      error: error.message,
    });
  }
};

// @desc    Add comment/rating to perfume
// @route   POST /api/perfumes/:id/comments
// @access  Private (Member only)
exports.addComment = async (req, res) => {
  try {
    const { rating, content } = req.body;
    const perfumeId = req.params.id;
    const userId = req.user._id;

    // Validate input
    if (!rating || !content) {
      return res.status(400).json({
        success: false,
        message: "Please provide rating and content",
      });
    }

    if (rating < 1 || rating > 3) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 3",
      });
    }

    const perfume = await Perfume.findById(perfumeId);

    if (!perfume) {
      return res.status(404).json({
        success: false,
        message: "Perfume not found",
      });
    }

    // Check if user already commented on this perfume
    const existingComment = perfume.comments.find(
      (comment) => comment.author.toString() === userId.toString()
    );

    if (existingComment) {
      return res.status(400).json({
        success: false,
        message: "You have already commented on this perfume",
      });
    }

    // Add comment
    perfume.comments.push({
      rating,
      content,
      author: userId,
    });

    await perfume.save();

    // Populate the new comment
    await perfume.populate("comments.author", "name email");

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      data: perfume,
    });
  } catch (error) {
    console.error("Add comment error:", error);
    res.status(500).json({
      success: false,
      message: "Error adding comment",
      error: error.message,
    });
  }
};

// @desc    Update member's own comment
// @route   PUT /api/perfumes/:id/comments/:commentId
// @access  Private (Comment owner only)
exports.updateComment = async (req, res) => {
  try {
    const { rating, content } = req.body;
    const { id: perfumeId, commentId } = req.params;
    const userId = req.user._id;

    const perfume = await Perfume.findById(perfumeId);

    if (!perfume) {
      return res.status(404).json({
        success: false,
        message: "Perfume not found",
      });
    }

    const comment = perfume.comments.id(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    // Check if user is the comment owner
    if (comment.author.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own comments",
      });
    }

    // Update comment
    if (rating) {
      if (rating < 1 || rating > 3) {
        return res.status(400).json({
          success: false,
          message: "Rating must be between 1 and 3",
        });
      }
      comment.rating = rating;
    }

    if (content) {
      comment.content = content;
    }

    await perfume.save();
    await perfume.populate("comments.author", "name email");

    res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      data: perfume,
    });
  } catch (error) {
    console.error("Update comment error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating comment",
      error: error.message,
    });
  }
};

// @desc    Delete member's own comment
// @route   DELETE /api/perfumes/:id/comments/:commentId
// @access  Private (Comment owner only)
exports.deleteComment = async (req, res) => {
  try {
    const { id: perfumeId, commentId } = req.params;
    const userId = req.user._id;

    const perfume = await Perfume.findById(perfumeId);

    if (!perfume) {
      return res.status(404).json({
        success: false,
        message: "Perfume not found",
      });
    }

    const comment = perfume.comments.id(commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    // Check if user is the comment owner
    if (comment.author.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own comments",
      });
    }

    // Remove comment
    comment.deleteOne();
    await perfume.save();

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
      data: {},
    });
  } catch (error) {
    console.error("Delete comment error:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting comment",
      error: error.message,
    });
  }
};
