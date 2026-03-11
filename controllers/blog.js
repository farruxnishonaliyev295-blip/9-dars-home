const express = require("express");
const path = require("node:path");
const router = express.Router();

const { readFileCustom, writeFileCustom } = require("../helpers/fs");

const blogsPath = path.join(process.cwd(), "data", "blogs.json");


router.post("/blogs", (req, res) => {
  const { title, content, userId } = req.body;

  const blogs = readFileCustom(blogsPath);

  const newBlog = {
    id: blogs.length + 1,
    title,
    content,
    userId,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  blogs.push(newBlog);

  writeFileCustom(blogsPath, blogs);

  res.status(201).json(newBlog);
});


router.get("/blogs", (req, res) => {
  const blogs = readFileCustom(blogsPath);
  res.json(blogs);
});


router.get("/blogs/:id", (req, res) => {
  const { id } = req.params;

  const blogs = readFileCustom(blogsPath);

  const blog = blogs.find(b => b.id == id);

  if (!blog) {
    return res.status(404).json({ message: "Blog topilmadi" });
  }

  res.json(blog);
});


router.patch("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const blogs = readFileCustom(blogsPath);

  const index = blogs.findIndex(b => b.id == id);

  if (index === -1) {
    return res.status(404).json({ message: "Blog topilmadi" });
  }

  blogs[index] = {
    ...blogs[index],
    title: title || blogs[index].title,
    content: content || blogs[index].content,
    updatedAt: new Date()
  };

  writeFileCustom(blogsPath, blogs);

  res.json(blogs[index]);
});


router.delete("/blogs/:id", (req, res) => {
  const { id } = req.params;

  const blogs = readFileCustom(blogsPath);

  const filtered = blogs.filter(b => b.id != id);

  writeFileCustom(blogsPath, filtered);

  res.json({ message: "Blog ochirildi" });
});

module.exports = router;