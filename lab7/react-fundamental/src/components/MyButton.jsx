import { useState } from "react";

export default function MyButton({ label }) {
  const [counter, setCounter] = useState(0);

  function handleClick() {
    setCounter(prev => prev + 1);
  }

  return (
    <button
      onClick={handleClick}
      style={{ height: "50px", width: "150px", fontSize: "1.2rem" }}
    >
      {label}: {counter}
    </button>
  );
}