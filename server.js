const express = require("express");
const app = express();
const PORT = 3000;

// In-memory array
const items = [
  {
    id: 1,
    title: "A backend",
    type: "note",
    content: "Backend is not for the weak",
  },
  {
    id: 2,
    title: "LinkedIn",
    type: "link",
    content: "https://linkedin.com",
  },
  {
    id: 3,
    title: "WhatsApp",
    type: "link",
    content: "https://whatsapp.com",
  },
  {
    id: 4,
    title: "Frontend",
    type: "note",
    content: "Never trust your frontend",
  },
  {
    id: 5,
    title: "Hackathon",
    type: "note",
    content: "E remain small make person faint on top fieldwork",
  },
];


// Controllers
const homePage = (req, res) => {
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

const allItems = (req, res) => {
  try {
    if (!req.query.type) {
      return res.status(200).json({
        message: `All items found and the total is ${items.length}`,
        data: items
      });
    }

    const { type } = req.query;
    const gottenItems = items.filter((item) => item.type == type);

    if (gottenItems.length == 0) {
      return res.status(404).json({
        message: "Item type must be inputted and must be note or link",
      });
    }

    if (gottenItems) {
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
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve or filter items",
      error: error.message,
    });
  }
};

const oneItem = (req, res) => {
  try {
    const { id } = req.params;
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

const stats = (req, res) => {
  try {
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

// Routes
app.get("/", homePage);
app.get("/api/items", allItems);
app.get("/api/items/:id", oneItem);
app.get("/api/stats", stats)



app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});
