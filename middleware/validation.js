
const validateItem = async (req, res, next) => {
  try {
    const { title, content, type } = req.body;
    const item = { title, content, type };
    
      if (!item.title) {
        return res.status(400).json({
          message: "Title is required",
        });
      }
    
      if (item.title.length >= 100) {
        return res.status(400).json({
          message: "Title must be under 100 characters",
        });
      }
    
      if (item.type != "note" && item.type != "link") {
        return res.status(400).json({
          message: "Type must be either note or link",
        });
      }

      if (item.type == "link") {
        if (item.content) {
          const protocol = item.content.split(":")[0];
          if (protocol != "http" && protocol != "https") {
            return res.status(400).json({
              message: "The link must start with 'http' or 'https'",
            });
          }
        }

        if (!item.content) {
          return res.status(400).json({
            message: "Content must be inputted",
          });
        }
      }

    next();
  } catch (error) {
    res.status(500).json({
      message: "Failed to validate input",
      error: error.message,
    });
  }
};

module.exports = validateItem;