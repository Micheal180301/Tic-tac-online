const startTimer = (delay, timeOut, roomId, fn) => {
  let points = 0;

  fn(roomId, points);

  const interval = setInterval(() => {
    points++;
    fn(roomId, points);
  }, delay * 1000);

  setTimeout(() => {
    clearInterval(interval);
  }, timeOut * 1000);
};

export default startTimer;
