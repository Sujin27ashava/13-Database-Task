const express = require('express');
const mongoose = require('mongoose');
const Post = require('./models/Post');

const app = express();
app.use(express.json());

// Connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/blogDB')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// i) GET - Display all posts - find()
app.get('/getPosts', async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ii) POST - Add a post - save()
app.post('/addPosts', async (req, res) => {
  try {
    const newPost = new Post({
      title: req.body.title,
      content: req.body.content,
      author: req.body.author
    });
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// iii) DELETE - Delete a post - findByIdAndDelete()
app.delete('/delPosts', async (req, res) => {
  try {
    // Pass id in body: { "id": "...." }
    const deletedPost = await Post.findByIdAndDelete(req.body.id);
    if (!deletedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json({ message: 'Post deleted successfully', deletedPost });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// iv) PATCH - Update a particular post
app.patch('/post/:id', async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));