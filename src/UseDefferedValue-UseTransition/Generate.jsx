import { useState, useTransition } from "react";

function Generate() {
  const [input, setInput] = useState("");
  const [lista, setLista] = useState([]);
  const [isPending, startTransition] = useTransition();

  const handleGenerate = () => {
    startTransition(() => {
      const elemente = [];

      for (let i = 0; i < 10000; i++) {
        elemente.push(`${input} - element ${i + 1}`);
      }
      setLista(elemente);
    });
  };

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleGenerate}>Generează</button>
      {isPending && <p>Se procesează...</p>}
      <ul>
        {lista.slice(0, 50).map((el, i) => (
          <li key={i}>{el}</li>
        ))}
      </ul>
    </div>
  );
}

export default Generate;
