import { useState } from "react";
import "./LuckyNumber.css";
import { FaMagic, FaRedo } from "react-icons/fa";

function LuckyNumber() {
  const [number, setNumber] = useState(null);
  const [matched, setMatched] = useState(false);

  const luckyNumber = 7;

  const generate = () => {
    const rand = Math.floor(Math.random() * 100) + 1;
    setNumber(rand);
    setMatched(rand === luckyNumber);
  };

  const reset = () => {
    setNumber(null);
    setMatched(false);
  };

  return (
    <section className="lucky-card">
      {/* Header */}
      <header className="card-header">
        <h1>Lucky Number Generator</h1>
        <p>
          Your Lucky Number: <span>{luckyNumber}</span>
        </p>
      </header>

      {/* Rounded Luck Box */}
      <div className="luck-box-wrapper">
        <div className="luck-box">
          {number === null ? (
            <span className="waiting">Try your luck ✨</span>
          ) : (
            <span className="luck-number">{number}</span>
          )}
        </div>
      </div>

      {/* Rounded Buttons */}
      <nav className="action-container">
        <ul className="action-list">
          <li>
            <button className="btn primary" onClick={generate}>
              <FaMagic /> Try Luck
            </button>
          </li>
          <li>
            <button className="btn secondary" onClick={reset}>
              <FaRedo /> Reset
            </button>
          </li>
        </ul>
      </nav>

      { /* Circular Alert */}
      {matched && (
        <div className="success-box">
          <div className="success-circle">🎉</div>
          <p>You matched the Lucky Number!</p>
        </div>
      )}
    </section>
  );
}

export default LuckyNumber;


