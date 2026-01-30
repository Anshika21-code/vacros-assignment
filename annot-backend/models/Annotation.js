const mongoose = require("mongoose");

const AnnotationSchema = new mongoose.Schema({
  userId: String,
  x: Number,
  y: Number,
  width: Number,
  height: Number
});

module.exports = mongoose.model("Annotation", AnnotationSchema);
