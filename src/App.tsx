import React from 'react';
import MapWithSelection from './selmp';

const App: React.FC = () => {
  return (
    <center><div>
      <h1>Карта</h1>
      <p><b>ЛКМ</b> — добавить точку, <b>ПКМ</b> — получить координаты (Удалить точки, если меньше 3)</p>
      <MapWithSelection />
    </div></center>
  );
};

export default App;