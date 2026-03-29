import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [log, setArr] = useState([]);
  function handleClick() {
    const newCount = count + 1;
    setCount(newCount);
    setArr((log) => [...log, `Новое значение: ${newCount}`]);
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
