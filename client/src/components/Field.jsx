import { useState, useEffect } from 'react';
import { MdOutlineCircle, MdOutlineClose } from 'react-icons/md';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';

import Status from './Status';
import {
  selectCurrentPlayer,
  setCurrentPlayer,
} from '../redux/currentPlayerSlice';
import { selectIsCross } from '../redux/isCrossSlice';
import socket from '../socket';

import style from '../styles/Field.module.css';

const Field = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const roomId = params.get('roomId');

  const dispatch = useDispatch();
  const [error, setError] = useState(null);
  const currentPlayer = useSelector(selectCurrentPlayer);
  const isCross = useSelector(selectIsCross);
  const [isWinner, setIsWinner] = useState('is not winner');
  const [gameState, setGameState] = useState([
    ['_', '_', '_'],
    ['_', '_', '_'],
    ['_', '_', '_'],
  ]);

  const moveEnd = gameState.flat().filter((c) => c !== '_').length;

  useEffect(() => {
    if (roomId) {
      socket.emit('join-room', { roomId: roomId });
    }
  }, [roomId]);

  useEffect(() => {
    const handleNotRoom = () => {
      setError('Not Room');
    };

    socket.on('not-room', handleNotRoom);

    return () => {
      socket.off('not-room', handleNotRoom);
    };
  }, []);

  useEffect(() => {
    const handleGameUpdate = (data) => {
      setGameState(data.newGameState);
      setIsWinner(data.isWinner);
    };

    socket.on('game-update', handleGameUpdate);

    return () => {
      socket.off('game-update', handleGameUpdate);
    };
  }, []);

  useEffect(() => {
    const handleBlock = (data) => {
      dispatch(setCurrentPlayer(data.currentPlayer));
    };

    socket.on('block', handleBlock);

    return () => {
      socket.off('block', handleBlock);
    };
  }, [dispatch]);

  useEffect(() => {
    const handleYourMove = (data) => {
      dispatch(setCurrentPlayer(data.currentPlayer));
    };

    socket.on('your-move', handleYourMove);

    return () => {
      socket.off('your-move', handleYourMove);
    };
  }, [dispatch]);

  if (error === 'Not Room') return <h1 className={style.main}>Not Room (</h1>;

  const handleMoveMake = (row, col) => (e) => {
    e.preventDefault();

    if (!currentPlayer) return;

    if (gameState[row][col] === 'x' || gameState[row][col] === '0') return;

    setGameState((prevState) => {
      const newGameState = prevState.map((r) => [...r]);

      if (isCross) {
        if (newGameState[row][col] === '_') {
          newGameState[row][col] = 'x';
        }
      } else {
        if (newGameState[row][col] === '_') {
          newGameState[row][col] = '0';
        }
      }

      socket.emit('make-move', {
        gameState: newGameState,
        roomId: roomId,
      });
      return newGameState;
    });
  };

  useEffect(() => {
    if (isWinner === 'Winner x!' || isWinner === 'Winner 0!' || moveEnd === 9) {
      socket.emit('play-end', { roomId: roomId });
    }
  }, [isWinner, moveEnd, roomId]);

  return (
    <div className={style.main}>
      <Status
        isWinner={isWinner}
        isCross={isCross}
        currentPlayer={currentPlayer}
        moveEnd={moveEnd}
        roomId={roomId}
      />
      <div className={style.field}>
        <div className={style.cell} onClick={handleMoveMake(0, 0)}>
          {gameState[0][0] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[0][0] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(0, 1)}>
          {gameState[0][1] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[0][1] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(0, 2)}>
          {gameState[0][2] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[0][2] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(1, 0)}>
          {gameState[1][0] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[1][0] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(1, 1)}>
          {gameState[1][1] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[1][1] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(1, 2)}>
          {gameState[1][2] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[1][2] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(2, 0)}>
          {gameState[2][0] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[2][0] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(2, 1)}>
          {gameState[2][1] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[2][1] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
        <div className={style.cell} onClick={handleMoveMake(2, 2)}>
          {gameState[2][2] === 'x' ? (
            <MdOutlineClose className={style.cross} />
          ) : gameState[2][2] === '0' ? (
            <MdOutlineCircle className={style.zero} />
          ) : (
            <MdOutlineCircle className={style.empty} />
          )}
        </div>
      </div>
      <div className={style.info}>
        {isCross ? (
          <MdOutlineClose className={style.cross} />
        ) : (
          <MdOutlineCircle className={style.zero} />
        )}
      </div>
    </div>
  );
};

export default Field;
