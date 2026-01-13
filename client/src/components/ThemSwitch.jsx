import { useState } from 'react';
import style from '../styles/toggleSwitch.module.css';

const ToggleSwitch = ({ initialOn = false, onChange }) => {
  const [isOn, setIsOn] = useState(initialOn);

  const handleToggle = () => {
    const newState = !isOn;
    setIsOn(newState);
    if (onChange) onChange(newState); // вызываем обратный вызов, если передан
  };

  return (
    <label className={style.toggleSwitch}>
      <input
        type="checkbox"
        className={style.toggleSwitchCheckbox}
        checked={isOn}
        onChange={handleToggle}
        aria-label="Toggle switch"
      />
      <span className={style.toggleSwitchSlider}></span>
    </label>
  );
};

export default ToggleSwitch;
