import { useState } from 'react';
import './App.css';
import DriverList from './DriversList';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Forms</h1>
      <DriverList />
    </>
  );
}

export default App;
