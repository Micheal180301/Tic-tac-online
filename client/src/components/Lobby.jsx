import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { useDispatch } from 'react-redux';

import { setCurrentPlayer } from '../redux/currentPlayerSlice';
import ThemSwitch from './ThemSwitch';
import { setIsCross } from '../redux/isCrossSlice';
import socket from '../socket';

import style from '../styles/lobby.module.css';

const Lobby = () => {
  const [online, setOnline] = useState(null);
  // const [playerId, setPlayerId] = useState('');
  // const [roomId, setRoomId] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    socket.emit('req-online');
    socket.on('online', (data) => {
      setOnline(data.online);
    });

    return () => {
      socket.off('online');
    };
  }, []);

  useEffect(() => {
    socket.on('status', ({ status }) => {
      if (status === 'expectation') {
        setIsLoading(true);
      }
      if (status === 'initial') {
        setIsLoading(false);
      }
    });
  }, []);

  useEffect(() => {
    socket.on(
      'initial-game',
      ({ data: { isCross, roomId, currentPlayer } }) => {
        console.log('Current Player?', currentPlayer);
        dispatch(setCurrentPlayer(currentPlayer));

        dispatch(setIsCross(isCross));

        navigate(`/play?roomId=${roomId}`);
      }
    );
  }, []);

  const handleGoQueue = (e) => {
    e.preventDefault();
    socket.emit('go-queue');
  };

  const handleLeaveQueue = (e) => {
    e.preventDefault();
    socket.emit('leave-queue');
  };

  const handleToggleChange = (value) => {
    setIsEnabled(value);
  };

  return (
    <div>
      <div className={style.them}>
        <ThemSwitch initialOn={isEnabled} onChange={handleToggleChange} />
      </div>

      <div className={style.main}>
        <div className={style.online}>
          <label>Online: </label>
          {online}
        </div>
        {isLoading ? (
          <button className={style.btnLoad} onClick={handleLeaveQueue}>
            <RiArrowLeftSLine className={style.ri} />
            <div className={style.spinner}></div>
          </button>
        ) : (
          <button className={style.btn} onClick={handleGoQueue}>
            Go
          </button>
        )}
      </div>
    </div>
  );
};

export default Lobby;
