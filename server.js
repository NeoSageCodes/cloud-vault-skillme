const express = require("express");
const app = express();
const { homePage, stats } = require("./controller");
const itemsRouter = require("./routes/items");
const logger = require("./middleware/logger");
const PORT = 3000;

app.use(express.json());
app.use(logger);
app.use("/api/items", itemsRouter);


app.get("/", homePage);
app.get("/api/stats", stats)


app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});
