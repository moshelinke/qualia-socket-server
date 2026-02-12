const http = require("http");
const { Server } = require("socket.io");

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Socket Server is running...");
});

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  },

  // Force WebSocket (better for mobile)
  transports: ["websocket"]
});

io.on("connection", (socket) => {

  console.log("Connected:", socket.id);

  // Receive from client
  socket.on("trigger", (eventName) => {

    console.log("Received:", eventName);

    // Send to everyone except sender
    socket.broadcast.emit("trigger", eventName);
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log("Server running on port:", PORT);
});
