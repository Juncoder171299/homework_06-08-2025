import React, { useState } from 'react';
// import './App.css';
import ComponentCon from './components/componentCon';


function App() {
  const [count, setCount] = useState(0);
  const useName = [
    { name: "Hoang Long" },
    { name: "Khanh Linh" },
  ];
  return (
    <div className="App">
      <ComponentCon count={count} useName={useName} />
     
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
    </div>
  );
}

export default App;
