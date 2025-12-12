// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const Connection = require('./db.js');
const Chat = require('./models/Chat.js');

const app = express();
app.use(express.json());

// 🧠 Load environment variables (or use default fallback)
const PORT = process.env.PORT || 3002;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// 🗄️ Connect to MongoDB
Connection();

// ⚙️ Create HTTP server
const server = http.createServer(app);

// 🔌 Setup Socket.IO with CORS configuration
const io = new Server(server, {
  cors: {
    origin: FRONTEND_URL,
    methods: ["GET", "POST"]
  }
});

// 🗨️ Handle socket connections
io.on("connection", (socket) => {
  console.log("✅ Client connected");

  // Load existing messages
  const loadMessages = async () => {
    try {
      const messages = await Chat.find().sort({ timeStamp: 1 }).exec();
      socket.emit("chat", messages); // Send all old chats
    } catch (err) {
      console.error("❌ Error loading messages:", err);
    }
  };

  loadMessages();

  // Handle new message
  socket.on("newMessage", async (msg) => {
    try {
      if (!msg.timeStamp) msg.timeStamp = new Date().toISOString();

      const newMessage = new Chat(msg);
      await newMessage.save();

      io.emit("message", msg);
      console.log("📤 Message broadcasted:", msg);
    } catch (err) {
      console.error("❌ Error saving message:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔌 Client disconnected");
  });
});

// 🚀 Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Allowing CORS from: ${FRONTEND_URL}`);
});
