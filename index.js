const http = require("http");
const { Server } = require("socket.io");

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Socket Server is running...");
});

const io = new Server(httpServer, {
  cors: { origin: "*", methods: ["GET", "POST"] },
  transports: ["websocket"]
});

io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  // Unity sends 'send_trigger'
  socket.on("send_trigger", (eventName) => {
    console.log("Received send_trigger:", eventName);
    
    // Server broadcasts to everyone else as 'receive_trigger'
    socket.broadcast.emit("receive_trigger", eventName);
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log("Server running on port:", PORT);
});
