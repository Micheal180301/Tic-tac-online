import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

// import startTimer from './timer.js';
import { createPlayRoom, addRoom, deleteRoom, findRoom } from './playRoom.js';
import { addPlayerQueue, deletePlayerQueue } from './queue.js';
import isThereWinner from './isWinner.js';
import startTimer from './timer.js';
// Используйте socket.broadcast.to(room), чтобы отправить сообщение всем в комнате, кроме одного конкретного клиента (обычно отправителя).
//Используйте io.to(room), чтобы отправить сообщение всем клиентам, находящимся в комнате, без исключений.
const PORT = 5000;

const IP = '26.89.170.248'; //127.0.0.1

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

let online = 0;

const roomTimers = new Map();

io.on('connection', (socket) => {
  online++;
  console.log(`Connect player: ${socket.id} :), online: ${online}`);

  socket.on('req-online', () => {
    socket.emit('online', { online });
    socket.broadcast.emit('online', { online });
  });

  socket.on('join-room', (data) => {
    const isRoom = findRoom(data.roomId);
    if (isRoom) {
      socket.join(data.roomId);
      socket.roomId = data.roomId;
    } else {
      socket.emit('not-room');
    }
  });

  socket.on('go-queue', () => {
    addPlayerQueue(socket.id);
    socket.emit('status', { status: 'expectation' });

    let playRoom;

    while ((playRoom = createPlayRoom()) !== null) {
      const { roomId, player1, player2, stateGame } = playRoom;

      io.sockets.sockets.get(player1.socketId)?.join(roomId); // подсоединяем кокретных игроков в комнату
      io.sockets.sockets.get(player2.socketId)?.join(roomId);

      if (player1) {
        io.to(player1.socketId).emit('initial-game', {
          // отпавляем конкретному игроку его данные
          data: {
            isCross: player1.isCross,
            roomId: roomId,
            currentPlayer: true,
          },
        });
      }
      if (player2) {
        io.to(player2.socketId).emit('initial-game', {
          data: {
            isCross: player2.isCross,
            roomId: roomId,
            currentPlayer: false,
          },
        });
      }
    }
  });

  socket.on('make-move', (data) => {
    const { gameState, roomId } = data;

    const isWinner = isThereWinner(gameState);

    socket.emit('block', { currentPlayer: false });
    socket.to(roomId).emit('your-move', { currentPlayer: true });

    io.to(roomId).emit('game-update', {
      newGameState: gameState,
      isWinner: isWinner,
    });
  });

  socket.on('play-end', (data) => {
    deleteRoom(data.roomId);
  });

  socket.on('leave-queue', () => {
    deletePlayerQueue(socket.id);
    socket.emit('status', { status: 'initial' });

    let playRoom;

    while ((playRoom = createPlayRoom()) !== null) {
      const { roomId, player1, player2, stateGame } = playRoom;

      io.sockets.sockets.get(player1.socketId)?.join(roomId);
      io.sockets.sockets.get(player2.socketId)?.join(roomId);

      if (player1) {
        io.to(player1.socketId).emit('initial-game', {
          data: {
            isCross: player1.isCross,
            roomId: roomId,
          },
        });
      }
      if (player2) {
        io.to(player2.socketId).emit('initial-game', {
          data: {
            isCross: player2.isCross,
            roomId: roomId,
          },
        });
      }
    }
  });

  socket.on('disconnect', () => {
    online--;
    // Отправь всем остальным
    socket.broadcast.emit('online', { online });
    console.log(`Disconnect player: ${socket.id} :(, online: ${online}`);
    if (socket.roomId) {
      const roomId = socket.roomId;
      const room = io.sockets.adapter.rooms.get(roomId);
      const playerCount = room ? room.size : 0;

      if (playerCount <= 1) {
        deleteRoom(roomId);
      }
    }
  });
});

server.listen(PORT, IP, () =>
  console.log(`Server is runing on http://${IP}:${PORT}`)
);
