const express = require('express');
const http = require('http');
const cors = require('cors');
const path = require('path');
const { Server } = require("socket.io");
require('dotenv').config({path : path.join(__dirname, ".env")});
const app = express();
const httpServer = http.createServer(app);
const io = new Server(httpServer)


app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, './index.html'))
})

io.on('connection', (socket) => {
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });

  // رسالة لكل الناس في "my room"
  socket.on('sendToRoom', () => {
    io.to("my room").emit("hello", "Message to all in 'my room'");
  });

  // رسالة لكل الناس ماعدا "their room"
  socket.on('sendExceptRoom', () => {
    io.except("their room").emit("hello", "Message to everyone except 'their room'");
  });

  // ينضم لغرفة
  socket.on('joinRoom', (roomName) => {
    socket.join(roomName);
    console.log(`${socket.id} joined ${roomName}`);
  });

});

 

  


httpServer.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}.........`);
})




