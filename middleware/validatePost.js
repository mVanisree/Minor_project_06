const validatePost = (req, res, next) => {
  const { title, content, author, category } = req.body;

  if (!title || !content || !author || !category) {
    return res.status(400).json({
      message: "Title, content, author, and category are required"
    });
  }

  if (title.trim().length < 3) {
    return res.status(400).json({
      message: "Title must contain at least 3 characters"
    });
  }

  if (content.trim().length < 10) {
    return res.status(400).json({
      message: "Content must contain at least 10 characters"
    });
  }

  next();
};

module.exports = validatePost;