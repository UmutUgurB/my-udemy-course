import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount(count + 1);
  };

  const handleDecrease = () => {
    setCount(count - 1);
  };
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <h1>useState Sayaç Örneği</h1>

      <h2 className="counter-display">{count}</h2>
      <div className="button-group">
        <button onClick={handleIncrease}>Arttır (+)</button>
        <button onClick={handleDecrease}>Azalt (-)</button>
        <button onClick={handleReset}>Sıfırla</button>
      </div>
    </div>
  );
}

export default App;
