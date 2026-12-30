const fs = require("fs");


// Helpers
const writeDB = (data) => {
  return new Promise((resolve, reject) => {
    fs.writeFile("./database.json", data, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

const readDB = () => {
  return new Promise((resolve, reject) => {
    fs.readFile("./database.json", "utf8", (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
};

exports.readDB = readDB;


exports.homePage = (req, res) => {
  try {
    res.status(200).json({
      message: "CloudVault API is running",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch homepage",
      error: error.message,
    });
  }
};


exports.allItems = async (req, res) => {
  try {
    const items = JSON.parse(await readDB())
    if (!req.query.type && !req.query.tag) {
      return res.status(200).json({
        message: `All items found and the total is ${items.length}`,
        data: items,
      });
    }

    const { type, tag } = req.query;

    if (type) {
      const gottenItems = items.filter((item) => item.type == type);

      if (gottenItems.length == 0) {
        return res.status(404).json({
          message: "Item type must be inputted and must be note or link",
        });
      }

      if (gottenItems.length > 0) {
        if (type == "note") {
          return res.status(200).json({
            message: `All notes gotten and the total is ${gottenItems.length}`,
            data: gottenItems,
          });
        }

        if (type == "link") {
          return res.status(200).json({
            message: `All links gotten and the total is ${gottenItems.length}`,
            data: gottenItems,
          });
        }
      }
    }    

    if (tag) {
      const taggedItems = items.filter((item) => item.tags);
      const result =  taggedItems.filter((item) => item.tags.includes(`${tag}`));
    
      if (result.length == 0) {
        return res.status(404).json({
          message: `Item with ${tag} tag not found`,
        });
      }

      if (result.length > 0) {
        return res.status(200).json({
          message: `All notes with ${tag} tag gotten and the total is ${result.length}`,
          data: result,
        });
      }
    }
    
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve or filter items",
      error: error.message,
    });
  }
};

exports.oneItem = async (req, res) => {
  try {
    const { id } = req.params;
    const items = JSON.parse(await readDB())
    const item = items.find((item) => item.id == id);

    if (!item) {
      return res.status(404).json({
        error: "Item not found",
      });
    }

    res.status(200).json({
      message: "Item found",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get item",
      error: error.message,
    });
  }
};


exports.stats = async (req, res) => {
  try {
    const items = JSON.parse(await readDB())
    const links = items.filter((item) => item.type == "link");
    const notes = items.filter((item) => item.type == "note");
    const linkStats = links.length;
    const noteStats = notes.length;

    res.status(200).json({
      message: "Stats gotten",
      data: `Notes - ${noteStats} & Links - ${linkStats}`,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to get stats",
      error: error.message,
    });
  }
};


exports.createItem = async (req, res) => {
  try {
    const { title, type, content, tags } = req.body;
    const items = JSON.parse(await readDB());
    const IDs = [];
    items.forEach((item) => IDs.push(item.id))

    const id = Math.max(...IDs) + 1;
    const item = { id: id, title: title, type: type, content: content };

    if (tags) {
      if (tags.length > 0) {
        item.tags = tags;
      }
    }
    items.push(item);

    await writeDB(JSON.stringify(items, null, 2));

    res.status(201).json({
      message: "Item added",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add item",
      error: error.message,
    });
  }
};


exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, content, tags } = req.body;

    const items = JSON.parse(await readDB());
    const item = items.find((item) => item.id == id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    if (title) {
      item.title = title;
    }

    if (type) {
      item.type = type;
    }

    if (content) {
      item.content = content;
    }

    if (tags) {
      const newTags = item.tags.concat(tags)
      item.tags = newTags
    }

    await writeDB(JSON.stringify(items, null, 2));

    res.status(200).json({
      message: "Item updated",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update item",
      error: error.message,
    });
  }
};


exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const items = JSON.parse(await readDB());

    const item = items.findIndex((item) => item.id == id);

    if (item == -1) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    items.splice(item, 1);

    await writeDB(JSON.stringify(items, null, 2));

    res.status(200).json({
      message: "Item deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete item",
      error: error.message,
    });
  }
};


