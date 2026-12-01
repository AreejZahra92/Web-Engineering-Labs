function BrokenCounter() {
  let count = 0;
  return (
    <div>
      <h2>Warm-up — Broken Counter</h2>
      <p className="muted">Click 5 times. Open the console (F12) and compare it with the page.</p>
      <button
        type="button"
        onClick={() => {
          count++;
          console.log(count);
        }}
      >
        {count}
      </button>
    </div>
  );
}

export default BrokenCounter;