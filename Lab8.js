const express = require("express");
const app = express();

app.use(express.json());

let posts = [];
let postIdCounter = 1;

// GET all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET post by id
app.get("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post);
});

// POST create post
app.post("/posts", (req, res) => {
  const newPost = {
    id: postIdCounter++,
    content: req.body.content,
    comments: []
  };
  posts.push(newPost);
  res.json(newPost);
});

// PUT update post
app.put("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ message: "Post not found" });
  post.content = req.body.content;
  res.json(post);
});

// DELETE post
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: "Post deleted successfully" });
});

// POST add comment
app.post("/posts/:id/comments", (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ message: "Post not found" });
  post.comments.push(req.body.comment);
  res.json(post.comments);
});

// GET comments
app.get("/posts/:id/comments", (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post.comments);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
