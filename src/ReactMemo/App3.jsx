import { useState, memo } from "react";

const Simplu = memo(function Simplu({ text }) {
  console.log("simplu rendered");
  return <p>Simplu: {text}</p>;
});

const Complex = memo(function Complex({ config }) {
  console.log("complex rendered");
  return <p>Complex tema: {config.tema}</p>;
});

function App3() {
  const [contor, setContor] = useState(0);

  return (
    <div>
      <button onClick={() => setContor(contor + 1)}>Contor: {contor}</button>
      <Simplu text="salut" />
      <Complex config={{ tema: "dark" }} />
    </div>
  );
}

export default App3;
