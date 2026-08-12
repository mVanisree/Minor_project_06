const fs = require("fs");
const path = require("path");

const postsFilePath = path.join(__dirname, "../data/posts.json");

// Read posts from JSON file
const getPosts = () => {
  const data = fs.readFileSync(postsFilePath, "utf-8");

  if (!data) {
    return [];
  }

  return JSON.parse(data);
};

// Save posts to JSON file
const savePosts = (posts) => {
  fs.writeFileSync(
    postsFilePath,
    JSON.stringify(posts, null, 2)
  );
};

// CREATE POST
const createPost = (req, res) => {
  try {
    const { title, content, author, category } = req.body;

    const posts = getPosts();

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      author,
      category,
      createdDate: new Date().toISOString()
    };

    posts.push(newPost);

    savePosts(posts);

    res.status(201).json({
      message: "Blog post created successfully",
      post: newPost
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating blog post",
      error: error.message
    });
  }
};

// GET ALL POSTS
const getAllPosts = (req, res) => {
  try {
    const posts = getPosts();

    res.status(200).json({
      count: posts.length,
      posts
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving blog posts"
    });
  }
};

// GET SINGLE POST
const getPostById = (req, res) => {
  try {
    const posts = getPosts();

    const post = posts.find(
      (post) => post.id === req.params.id
    );

    if (!post) {
      return res.status(404).json({
        message: "Blog post not found"
      });
    }

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving blog post"
    });
  }
};

// UPDATE POST
const updatePost = (req, res) => {
  try {
    const { title, content, author, category } = req.body;

    const posts = getPosts();

    const postIndex = posts.findIndex(
      (post) => post.id === req.params.id
    );

    if (postIndex === -1) {
      return res.status(404).json({
        message: "Blog post not found"
      });
    }

    posts[postIndex] = {
      ...posts[postIndex],
      title,
      content,
      author,
      category,
      updatedDate: new Date().toISOString()
    };

    savePosts(posts);

    res.status(200).json({
      message: "Blog post updated successfully",
      post: posts[postIndex]
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating blog post"
    });
  }
};

// DELETE POST
const deletePost = (req, res) => {
  try {
    const posts = getPosts();

    const postIndex = posts.findIndex(
      (post) => post.id === req.params.id
    );

    if (postIndex === -1) {
      return res.status(404).json({
        message: "Blog post not found"
      });
    }

    const deletedPost = posts[postIndex];

    posts.splice(postIndex, 1);

    savePosts(posts);

    res.status(200).json({
      message: "Blog post deleted successfully",
      deletedPost
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting blog post"
    });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost
};