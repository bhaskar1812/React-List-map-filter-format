import { useState } from 'react';
import './App.css';
import DriverList from './DriversList';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <DriverList />
    </>
  );
}

export default App;
