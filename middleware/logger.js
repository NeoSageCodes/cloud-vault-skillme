const fs = require("fs");

const appendLog = (data) => {
  return new Promise((resolve, reject) => {
    fs.appendFile("./logs.txt", "\n" + data, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

const logger = async (req, res, next) => {
  try {
    const date = new Date();
    const formattedDate = date.toLocaleString();
    const URL = req.originalUrl;
    const method = req.method;
    const data = `At ${formattedDate}, an API with URL:${URL} was called with the HTTP Method:${method} `;
    await appendLog(data);
    console.log(data)
    next();
  } catch (error) {
    console.log(error.message);
    next()
  }
};

module.exports = logger;
