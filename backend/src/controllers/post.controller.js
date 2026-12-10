import { Post } from "../models/post.model.js";

export const createPost = async (req, res) => {
  try {
    const { name, description, age } = req.body;

    if (!name || !description || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingPost = await Post.findOne({ name: name });

    if (existingPost) {
      return res.status(400).json({ message: "Post already exists" });
    }

    const post = new Post({ name, description, age });
    await post.save();
    return res.status(201).json({
      message: "Post created successfully",
      post: post,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const getAll = async (req, res) => {
  try {
    const getAllPosts = await Post.find();
    res.status(200).json({
      message: "Returning all posts",
      posts: getAllPosts,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const updatePost = async (req, res) => {
  try {
    // basic validation
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "No data to update",
      });
    }

    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!post) {
      return res.status(400).json({
        message: "Post not found",
      });
    }

    res.status(200).json({
      message: "Post updated",
      post,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export const deletePost = async (req, res) => {
  try {
    if (!req.params.id) {
      res.status(400).json({
        message: "Post id is required",
      });
    }

    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      return res.status(400).json({
        message: "Post not found or might be already deleted",
      });
    }
    res.status(200).json({
      message: "Post deleted",
      deletedPost,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
