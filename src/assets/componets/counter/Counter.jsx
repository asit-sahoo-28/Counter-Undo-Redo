import React, { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  const handleAction = (value) => {
    const before = count;
    const after = count + value;

    setCount(after);

    const newEntry = {
      action: value > 0 ? `+${value}` : `${value}`,
      before,
      after,
    };

  
    setHistory((prev) => [newEntry, ...prev]);

   
    setRedoStack([]);
  };

  const handleUndo = () => {
    if (history.length === 0) return;

    const [last, ...rest] = history;
    setCount(last.before);

    setHistory(rest);
    setRedoStack([last, ...redoStack]);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;

    const [last, ...rest] = redoStack;
    setCount(last.after);

    setHistory([last, ...history]);
    setRedoStack(rest);
  };

  return (
    <div className="container">
      <h1>Undoable Counter</h1>

      <div className="controls">
        <button onClick={handleUndo} disabled={history.length === 0}>
          Undo
        </button>
        <button onClick={handleRedo} disabled={redoStack.length === 0}>
          Redo
        </button>
      </div>

      <div className="buttons">
        <button onClick={() => handleAction(-100)}>-100</button>
        <button onClick={() => handleAction(-10)}>-10</button>
        <button onClick={() => handleAction(-1)}>-1</button>
      </div>

      <div className="count">{count}</div>

      <div className="buttons">
        <button onClick={() => handleAction(+1)}>+1</button>
        <button onClick={() => handleAction(+10)}>+10</button>
        <button onClick={() => handleAction(+100)}>+100</button>
      </div>

      <h2>History</h2>
      <ul className="history">
        {history.map((entry, index) => (
          <li key={index}>
            {entry.action} (before: {entry.before}, after: {entry.after})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Counter;
