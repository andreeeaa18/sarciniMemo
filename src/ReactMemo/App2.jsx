import { useState, memo } from "react";

const produse = ["laptop", "telefon", "tableta", "casti", "monitor"];

const ListaProduse = memo(function ListaProduse({ produse }) {
  console.log("list rendered");
  return (
    <ul>
      {produse.map((produs, index) => (
        <li key={index}>{produs}</li>
      ))}
    </ul>
  );
});

function App2() {
  const [contor, setContor] = useState(0);

  return (
    <div>
      <button onClick={() => setContor(contor + 1)}>Contor: {contor}</button>
      <ListaProduse produse={produse} />
    </div>
  );
}

export default App2;
