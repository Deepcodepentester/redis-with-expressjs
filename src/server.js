const express = require("express");
const redis = require("redis");
const rateLimiter = require("./middleware/rateLimiter")

const app = express();

app.get("/", (req, res) => {
  return res.send("Hello World");
});


app.get("/api/data", rateLimiter, (req, res) => {
    res.json({
      message: "Here is your protected data 🚀",
    });
  });
  
app.listen(5000, () => {
  console.log("Server running on port 5000");
});




// create redis client
const redisClient = redis.createClient();

redisClient.connect();

redisClient.on("connect", () => {
  console.log("Connected to Redis");
});

redisClient.on("error", (err) => {
  console.error("Redis error:", err);
});
