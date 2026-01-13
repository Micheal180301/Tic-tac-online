import { v4 as uuidv4 } from 'uuid';

const createPlayer = () => {
  return { playerId: uuidv4() };
};

export default createPlayer;
