const mongoose = require('mongoose');

// Creating Schema with title and content as String
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
}, { timestamps: true });

// Creating Model from Schema
const Post = mongoose.model('Post', postSchema);

module.exports = Post;