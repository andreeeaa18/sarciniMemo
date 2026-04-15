import { useState, useMemo } from "react";

const studenti = [
  { nume: "Ana", nota: 9 },
  { nume: "Bogdan", nota: 7 },
  { nume: "Clara", nota: 10 },
  { nume: "Dan", nota: 6 },
  { nume: "Elena", nota: 8 },
  { nume: "Florin", nota: 5 },
  { nume: "Gabi", nota: 9 },
  { nume: "Ion", nota: 4 },
];

function Task4() {
  const [sortare, setSortare] = useState("az");
  const [contor, setContor] = useState(0);

  const studentiSortati = useMemo(() => {
    console.log("sortare executata");
    const copie = [...studenti];
    switch (sortare) {
      case "az":
        return copie.sort((a, b) => a.nume.localeCompare(b.nume));
      case "za":
        return copie.sort((a, b) => b.nume.localeCompare(a.nume));
      case "nota":
        return copie.sort((a, b) => b.nota - a.nota);
      default:
        return copie;
    }
  }, [sortare]);

  return (
    <div>
      <select value={sortare} onChange={(e) => setSortare(e.target.value)}>
        <option value="az">A-Z</option>
        <option value="za">Z-A</option>
        <option value="nota">Dupa nota (desc)</option>
      </select>
      <button
        onClick={() => setContor(contor + 1)}
        style={{ marginLeft: "5px" }}
      >
        Contor: {contor}
      </button>
      <ul>
        {studentiSortati.map((s, i) => (
          <li key={i}>
            {s.nume} - nota {s.nota}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Task4;
