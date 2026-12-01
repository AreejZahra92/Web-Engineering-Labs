import { useState, useEffect } from "react";

function TitleCounter() {
  const [n, setN] = useState(0);

  useEffect(() => {
    document.title = "Count: " + n;
    console.log("Effect ran, n is", n);
  }, [n]);

  console.log("Component rendered, n is", n);

  return (
    <div>
      <h1>Count: {n}</h1>
      <button onClick={() => setN(n + 1)}>Add 1</button>
    </div>
  );
}

export default TitleCounter;