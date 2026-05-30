const express = require('express');
const path =require("path");
const http = require('http');
const cors = require('cors');
const {Server} =require('socket.io');

const app = express();
 app.use(cors());
 app.use(express.json());


const server = http.createServer(app);

const io= new Server(server,{
    cors:{origin:"*",methods:["GET","POST"]}
     });
const rooms = new Map();

app.post('/api/create-room',(req,res)=>{
const roomId= Math.random().toString(36).substring(2,8);
       rooms.set(roomId,{users:[]});
       res.json({roomId});
       });
app.get('/api/room/:roomId',(req,res)=>{
       res.json({exists:rooms.has(req.params.roomId)});
       });
io.on('connection',(socket)=>{
    console.log('User connected:',socket.id);
        socket.on('join-room',(roomId)=>{
        socket.join(roomId);
        socket.to(roomId).emit('user-connected',socket.id);
        socket.on('disconnect',()=>{
        socket.to(roomId).emit('user-disconnected',socket.id);
        });
        });
        socket.on('offer',(data)=>{
        socket.to(data.to).emit('offer',{ from:socket.id,offer:data.offer});
        });
        socket.on('answer',(data)=>{
        socket.to(data.to).emit('answer',{ from:socket.id,answer:data.answer});
         });
        socket.on('ice-candidate',(data)=>{
        socket.to(data.to).emit('ice-candidate',{from:socket.id,candidate:data.candidate});
        });
}
);

server.listen(3000,()=>{
console.log('Server is on http://localhost:3000 par');
});