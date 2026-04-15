import { useState, memo } from "react";

const Salut = memo(function Salut({ nume }) {
  console.log("rendered");
  return <p>Salut, {nume}!</p>;
});

function App1() {
  const [text, setText] = useState("");

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <Salut nume="React" />
    </div>
  );
}

export default App1;
