import { useState, useMemo } from "react";

const produse = [];

for (let i = 0; i < 500; i++) {
  produse.push({
    nume: `Produs ${i + 1}`,
    pret: Math.floor(Math.random() * 1000) + 1,
  });
}

function Task2() {
  const [query, setQuery] = useState("");
  const [contor, setContor] = useState(0);

  const produseFiltrate = useMemo(() => {
    console.log("produse filtrate");
    return produse.filter((p) => p.nume.includes(query));
  }, [produse, query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginRight: "5px" }}
      />
      <button onClick={() => setContor(contor + 1)}>Contor: {contor}</button>
      <p>Rezultate: {produseFiltrate.length}</p>
      <ul>
        {produseFiltrate.slice(0, 20).map((p, i) => (
          <li key={i}>
            {p.nume} - {p.pret} lei
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Task2;
