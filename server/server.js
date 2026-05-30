
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

    require("dotenv").config();

const app = express();

      app.use(cors());
      app.use(express.json());

     /* TEMP ROOM STORAGE */

const rooms = [];

     /* CREATE ROOM API */

app.post("/create-room", (req, res) => {

  const { roomId, password } = req.body;
  const existingRoom = rooms.find(
    (room) => room.roomId === roomId
  );

  if (existingRoom) {

    return res.status(400).json({
      message: "Room already exists",
    });

  }
  rooms.push({
    roomId,
    password,
  });

  res.json({
    success: true,
    message: "Room Created",
  });

});

/* JOIN ROOM API */

app.post("/join-room", (req, res) => {

  const { roomId, password } = req.body;

  const room = rooms.find(
    (room) =>
      room.roomId === roomId &&
      room.password === password
    );

  if (!room) {

    return res.status(400).json({
      message:
        "Invalid Room ID or Password",
    });

  }

  res.json({
    success: true,
    message: "Room Joined",
  });

});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

/* SOCKET CONNECTION */

io.on("connection", (socket) => {

  console.log("User Connected:", socket.id);

  socket.on("join-room", (roomId) => {

    socket.join(roomId);

    console.log("Joined Room:", roomId);

    socket.to(roomId).emit("user-joined");

  });

  socket.on("offer", (data) => {

    socket.to(data.roomId).emit("offer", {
      offer: data.offer,
    });

  });

  socket.on("answer", (data) => {

    socket.to(data.roomId).emit("answer", {
      answer: data.answer,
    });

  });

  socket.on("ice-candidate", (data) => {

    socket.to(data.roomId).emit(
      "ice-candidate",
      {
        candidate: data.candidate,
      }
    );

  });

  socket.on("disconnect", () => {

    console.log("User Disconnected");

  });

});

/* SERVER */

server.listen(process.env.PORT, () => {

  console.log(
    `Server running on port ${process.env.PORT}`
  );

});

