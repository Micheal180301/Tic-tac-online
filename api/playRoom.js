import { playersQueue, deletePlayerQueue } from './queue.js';
import { v4 as uuidv4 } from 'uuid';
// import createRoom from './room.js';

let currentRoom = [];

const findRoom = (roomId) => {
  return currentRoom.find((room) => room.roomId === roomId);
};

const addRoom = (roomId) => {
  const foundRoom = findRoom(roomId);

  if (foundRoom) return;
  currentRoom.push({ roomId: roomId });
};

const deleteRoom = (roomId) => {
  const foundRoom = findRoom(roomId);

  if (foundRoom) {
    currentRoom = currentRoom.filter((room) => room.roomId !== roomId);
  }
  console.log(currentRoom);
};

const createPlayRoom = () => {
  if (playersQueue.length === 0) {
    console.log('В очереди пусто (');
    return null;
  }
  if (playersQueue.length % 2 === 0 && playersQueue.length > 0) {
    const index1 = Math.floor(Math.random() * playersQueue.length);
    let index2 = Math.floor(Math.random() * playersQueue.length);

    while (index1 === index2) {
      index2 = Math.floor(Math.random() * playersQueue.length);
    }

    const firstPlayer = playersQueue[index1];
    const secondPlayer = playersQueue[index2];
    const roomId = uuidv4();

    addRoom(roomId);
    deletePlayerQueue(firstPlayer.socketId);
    deletePlayerQueue(secondPlayer.socketId);

    return {
      roomId: roomId,
      player1: { socketId: firstPlayer.socketId, isCross: true },
      player2: { socketId: secondPlayer.socketId, isCross: false },
      stateGame: [
        ['_', '_', '_'],
        ['_', '_', '_'],
        ['_', '_', '_'],
      ],
    };
  }
  console.log('Количество игроков не четное');
  return null;
};

export { createPlayRoom, addRoom, deleteRoom, findRoom };
