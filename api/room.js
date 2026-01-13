import { v4 as uuidv4 } from 'uuid';

const createRoom = () => {
  return { roomId: uuidv4() };
};

export default createRoom;
