import { useState, useDeferredValue, useMemo } from "react";

const elemente = [];

for (let i = 0; i < 5000; i++) {
  elemente.push(`Element ${i + 1}`);
}

function Task12Search() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const listaFiltrata = useMemo(() => {
    return elemente.filter((el) => el.includes(deferredQuery));
  }, [deferredQuery]);

  const isStale = query !== deferredQuery;

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {isStale && <p>Se caută...</p>}
      <div>
        <p>Rezultate: {listaFiltrata.length}</p>
        <ul>
          {listaFiltrata.slice(0, 50).map((el, i) => (
            <li key={i}>{el}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Task12Search;
