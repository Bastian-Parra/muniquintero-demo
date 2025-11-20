import { useState } from "react";
import { RefreshIcon } from "./icons/AdminIcons";
import "../assets/styles/stats.css"

function RefreshButton({ onRefresh }) {
  const [isRotating, setIsRotating] = useState(false);

  const handleClick = () => {
    if (isRotating) return;

    setIsRotating(true);
    onRefresh();

    // duracion de la animación (1 segundo)
    setTimeout(() => setIsRotating(false), 1000);
  };

  return (
    <button
      className={`refresh-btn ${isRotating ? "rotating" : ""}`}
      onClick={handleClick}
    >
      <RefreshIcon />
    </button>
  );
}

export default RefreshButton;
