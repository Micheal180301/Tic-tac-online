import { useState, useEffect } from 'react';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { useNavigate } from 'react-router-dom';

import style from '../styles/Status.module.css';
import socket from '../socket';
import startTimer from '../../../api/timer';

const Status = ({ isWinner, isCross, currentPlayer, moveEnd, roomId }) => {
  const [timeStart, setTimeStart] = useState();
  const navigate = useNavigate();

  const handleGoLobby = (e) => {
    e.preventDefault();
    navigate('/');
  };
  const status = () => {
    if (isWinner === 'Winner x!' && isCross) {
      return (
        <div className={style.status}>
          <h1>Your Winner!!!</h1>
          <button className={style.btn} onClick={handleGoLobby}>
            <RiArrowLeftSLine className={style.ri} />
            Lobby
          </button>
        </div>
      );
    }

    if (isWinner === 'Winner x!' && !isCross) {
      return (
        <div className={style.status}>
          <h1>Loss (</h1>
          <button className={style.btn} onClick={handleGoLobby}>
            <RiArrowLeftSLine className={style.ri} />
            Lobby
          </button>
        </div>
      );
    }

    if (isWinner === 'Winner 0!' && !isCross) {
      return (
        <div className={style.status}>
          <h1 className={style.o}>Winner!!!</h1>
          <button className={style.btn} onClick={handleGoLobby}>
            <RiArrowLeftSLine className={style.ri} />
            Lobby
          </button>
        </div>
      );
    }

    if (isWinner === 'Winner 0!' && isCross) {
      return (
        <div className={style.status}>
          <h1>Loss...</h1>
          <button className={style.btn} onClick={handleGoLobby}>
            <RiArrowLeftSLine className={style.ri} />
            Lobby
          </button>
        </div>
      );
    }

    if (currentPlayer && moveEnd !== 9) {
      return <h1>Make Move!!! </h1>;
    }
    if (!currentPlayer && moveEnd !== 9) {
      return <h1>Opponent's move </h1>;
    }

    if (moveEnd === 9 && isCross) {
      return (
        <div className={style.status}>
          <h1>Tie</h1>
          <button className={style.btn} onClick={handleGoLobby}>
            <RiArrowLeftSLine className={style.ri} />
            Lobby
          </button>
        </div>
      );
    }
    if (moveEnd === 9 && !isCross) {
      return (
        <div className={style.status}>
          <button className={style.btn} onClick={handleGoLobby}>
            <RiArrowLeftSLine className={style.ri} />
            Lobby
          </button>
          <h1>Drow</h1>
        </div>
      );
    }
  };
  return <div>{status()}</div>;
};

export default Status;
