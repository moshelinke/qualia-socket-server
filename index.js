const PORT = process.env.PORT || 3000;
const io = require("socket.io")(PORT, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

console.log("Server läuft auf Port: " + PORT);

io.on("connection", (socket) => {
  console.log("Verbunden: " + socket.id);

  socket.on("send_trigger", (eventName) => {
    console.log("Signal: " + eventName);
    socket.broadcast.emit("receive_trigger", eventName);
  });
});