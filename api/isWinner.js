const isThereWinner = (pos) => {
  const functions = [
    horizontalWinner,
    verticalWinner,
    leftDiagonallWinner,
    rigthDiagonallWinner,
  ];

  const winner = functions.find((fn) => fn(pos) !== undefined)?.(pos);

  if (winner) {
    return winner;
  }
  return 'is not winner';
};

const horizontalWinner = (pos) => {
  for (let i = 0; i < pos.length; i++) {
    if (
      pos[i][0] === pos[i][1] &&
      pos[i][1] === pos[i][2] &&
      pos[i][0] !== '_'
    ) {
      const winner = `Winner ${pos[i][0]}!`;
      return winner;
    }
  }
};

const verticalWinner = (pos) => {
  for (let i = 0; i < pos.length; i++) {
    if (
      pos[0][i] === pos[1][i] &&
      pos[1][i] === pos[2][i] &&
      '_' !== pos[i][i]
    ) {
      const winner = `Winner ${pos[0][i]}!`;
      return winner;
    }
  }
};

const leftDiagonallWinner = (pos) => {
  if (pos[0][0] === pos[1][1] && pos[1][1] === pos[2][2] && '_' !== pos[1][1]) {
    const winner = `Winner ${pos[1][1]}!`;
    return winner;
  }
};

const rigthDiagonallWinner = (pos) => {
  if (pos[0][2] === pos[1][1] && pos[1][1] === pos[2][0] && '_' !== pos[1][1]) {
    const winner = `Winner ${pos[1][1]}!`;
    return winner;
  }
};

export default isThereWinner;
