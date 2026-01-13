import io from 'socket.io-client';

const socket = io.connect('http://26.89.170.248:5000');

export default socket;
