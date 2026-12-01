import { useState } from "react";

function CounterActivity() {
  const [count, setCount] = useState(0);

  // Task 2: updater form called 3 times -> jumps by 3
  function addThree() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  // Comparison: normal form called 3 times -> only jumps by 1
  function addThreeWrong() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  // Task 3: state is a snapshot
  function logSnapshot() {
    console.log("Before setCount:", count);
    setCount(count + 1);
    console.log("After setCount:", count);
  }

  return (
    <div>
      <h2>Activity A — Working Counter</h2>
      <p className="big">{count}</p>
      <div className="row">
        <button type="button" onClick={() => setCount((c) => c + 1)}>+1</button>
        <button type="button" onClick={() => setCount((c) => c - 1)}>−1</button>
        <button type="button" onClick={() => setCount(0)}>Reset</button>
      </div>
      <div className="row">
        <button type="button" onClick={addThree}>+3 (updater form)</button>
        <button type="button" onClick={addThreeWrong}>+3 (wrong way)</button>
        <button type="button" onClick={logSnapshot}>Log snapshot</button>
      </div>
      <p className="muted">Open the console (F12) before clicking "Log snapshot".</p>
    </div>
  );
}

export default CounterActivity;