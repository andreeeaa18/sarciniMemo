import { useState, memo, useCallback } from "react";

const SearchButton = memo(function SearchButton({ onClick }) {
  console.log("SearchButton rendered");
  return (
    <button onClick={onClick} style={{ marginRight: "5px" }}>
      Cauta
    </button>
  );
});

function SearchTask() {
  const [query, setQuery] = useState("");
  const [contor, setContor] = useState(0);

  const handleSearch = useCallback(() => {
    console.log("Cautare:", query);
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginRight: "5px" }}
      />
      <SearchButton onClick={handleSearch} />
      <button onClick={() => setContor(contor + 1)}>Contor: {contor} </button>
    </div>
  );
}

export default SearchTask;
