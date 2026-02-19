const RATE_LIMIT = 5; // max requests
const WINDOW_SECONDS = 60;

module.exports  = async (req, res, next) => {
  const ip = req.ip;
  const key = `rate-limit:${ip}`;

  // increment request count
  const count = await redisClient.incr(key);

  // set expiry only when key is new
  if (count === 1) {
    await redisClient.expire(key, WINDOW_SECONDS);
  }

  if (count > RATE_LIMIT) {
    return res.status(429).json({
      message: "Too many requests. Please try again later.",
    });
  }

  next();
};
