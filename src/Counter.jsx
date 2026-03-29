import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [log, setArr] = useState([]);
  function handleClick() {
    setCount((count) => count + 1);
    setArr((log) => [...log, `Новое значение: ${count + 1}`]);
  }
  return (
    <div>
      <button onClick={handleClick}>Увеличить count</button>
      <span>Count: {count}</span>
      {console.log(log)}
    </div>
  );
};

export default Counter;
