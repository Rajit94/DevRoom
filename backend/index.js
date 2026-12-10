require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const express = require("express");
const cors = require("cors");

const socketController = require("./socketController");
const redis = require("./services/redis");
const { getRuntimes, executeCode } = require("./services/codeExecution");
const { createAdapter } = require("@socket.io/redis-streams-adapter");

const app = express();
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",").map((url) => url.trim().replace(/\/$/, ""))
  : "*";

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "devroom-backend" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/runtimes", async (req, res) => {
  try {
    const runtimes = await getRuntimes();
    res.json(runtimes);
  } catch (error) {
    console.error("Failed to fetch runtimes:", error);
    res.status(502).json({ message: error.message || "Failed to fetch runtimes" });
  }
});

app.post("/api/execute", async (req, res) => {
  try {
    const { language, sourceCode, stdin } = req.body || {};
    const result = await executeCode({ language, sourceCode, stdin });
    res.json(result);
  } catch (error) {
    console.error("Code execution failed:", error);
    const status = error.message?.startsWith("Source code") || error.message?.startsWith("Unsupported")
      ? 400
      : 502;
    res.status(status).json({ message: error.message || "Code execution failed" });
  }
});

const server = http.createServer(app);

const port = process.env.PORT || 3001;

const io = new Server(server, {
  adapter: createAdapter(redis),
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
  },
});

socketController(io);

// Log Redis connection for main Redis client
redis.on("connect", async () => {
  console.log(`Connected to Redis from ${port}`);
});

// Start server
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
