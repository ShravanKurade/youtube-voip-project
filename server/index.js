import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join-call", (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit("user-joined", socket.id);
  });

  socket.on("offer", (data) => {
    socket.to(data.to).emit("offer", data);
  });

  socket.on("answer", (data) => {
    socket.to(data.to).emit("answer", data);
  });

  socket.on("ice-candidate", (data) => {
    socket.to(data.to).emit("ice-candidate", data);
  });
});

server.listen(5000, () => console.log("Server running on 5000"));
