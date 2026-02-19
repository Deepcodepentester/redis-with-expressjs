# 🚦 Node.js Redis Rate Limiter Middleware

A simple, production-ready rate limiting middleware for Node.js and Express applications using Redis.

This middleware limits the number of requests an IP address can make within a specified time window. It is designed to prevent abuse, brute force attacks, and API overuse.

---

## ✨ Features

- ✅ IP-based rate limiting
- ✅ Redis-backed (works across multiple server instances)
- ✅ Automatic expiration window
- ✅ Lightweight and easy to integrate
- ✅ Production-ready design

---

## 📦 Installation

```bash
npm install 
npm start


## 📦 Installation

## Make sure you have a Redis server running locally or remotely.

```
How It Works

Each request increments a Redis key based on the user's IP address.

If the key is new, an expiration time is set.

If the request count exceeds the defined limit:

The server responds with HTTP 429 (Too Many Requests).

Otherwise, the request proceeds normally.

```

## Test with this endpoint
GET /api/data

Hit this endpoint more than 5 times in a minute to get 429 status code  error