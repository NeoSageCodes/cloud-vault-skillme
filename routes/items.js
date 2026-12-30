const {
  createItem,
  updateItem,
  deleteItem,
  allItems,
  oneItem
} = require("../controller");

const validateItem = require("../middleware/validation");

const router = require("express").Router();

router.get("/", allItems);
router.get("/:id", oneItem);
router.post("/", validateItem, createItem);
router.put("/:id", validateItem, updateItem);
router.delete("/:id", deleteItem);

module.exports = router;
