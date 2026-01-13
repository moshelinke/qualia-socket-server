const http = require("http");
const { Server } = require("socket.io");

const PORT = process.env.PORT || 3000;

// Erstellt einen Standard-HTTP-Server, damit Render (und Pinger) eine Antwort erhalten
const httpServer = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Socket Server is running...");
});

// Verbindet Socket.io mit dem HTTP-Server
const io = new Server(httpServer, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("Verbunden: " + socket.id);

  socket.on("send_trigger", (eventName) => {
    console.log("Signal erhalten: " + eventName);
    socket.broadcast.emit("receive_trigger", eventName);
  });

  socket.on("disconnect", () => {
    console.log("Getrennt: " + socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log("Server läuft auf Port: " + PORT);
});