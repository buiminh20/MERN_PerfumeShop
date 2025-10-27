const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const perfumechema = new Schema(
  {
    perfumeName: { type: String, required: true },
    uri: [{ type: String, required: true }], // Changed from String to Array of Strings
    price: { type: Number, required: true },
    concentration: { type: String, required: true }, // nồng độ của nước hoa: Extrait, EDP, EDT,…
    description: { type: String, required: true },
    ingredients: { type: String, required: true },
    volume: { type: Number, required: true },
    targetAudience: { type: String, required: true }, // male, female, unisex
    comments: [
      {
        rating: { type: Number, min: 1, max: 3, required: true },
        content: { type: String, required: true },
        author: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Members",
          required: true,
        },
      },
    ],
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Perfume", perfumechema);
