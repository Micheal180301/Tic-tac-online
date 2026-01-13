import { trimStr } from './utils.js';

let playersQueue = [];

const findPlayer = (socketId) => {
  return playersQueue.find((plr) => plr.socketId === socketId);
};

const addPlayerQueue = (socketId) => {
  const isFoundPlayer = findPlayer(socketId);

  !isFoundPlayer && playersQueue.push({ socketId: socketId });
};

const deletePlayerQueue = (socketId) => {
  const foundPlayer = findPlayer(socketId);

  if (foundPlayer) {
    playersQueue = playersQueue.filter((plr) => plr.socketId !== socketId);
  }
};

export { findPlayer, addPlayerQueue, deletePlayerQueue, playersQueue };
