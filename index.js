const http = require("http");
const { Server } = require("socket.io");

const PORT = process.env.PORT || 3000;

// Simple HTTP landing page
const httpServer = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Socket Server is running...");
});

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  },
  // Mobile devices handle pure WebSockets much more reliably than polling
  transports: ["websocket"]
});

io.on("connection", (socket) => {
  console.log(`User Connected: ${socket.id}`);

  // Ping handler
  socket.on("ping", () => {
    console.log(`Ping from ${socket.id}`);
    socket.emit("pong");
  });

  // Trigger handler
  socket.on("trigger", (eventName) => {
    console.log(`Broadcast trigger: ${eventName} from ${socket.id}`);
    
    // Broadcast to everyone EXCEPT the sender
    socket.broadcast.emit("trigger", eventName);
  });

  socket.on("disconnect", (reason) => {
    console.log(`User Disconnected: ${socket.id} Reason: ${reason}`);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
