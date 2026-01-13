import { Routes, Route } from 'react-router-dom';
import Lobby from './lobby';
import Field from './Field';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Lobby />} />
      <Route path="/play" element={<Field />} />
    </Routes>
  );
};

export default AppRoutes;
