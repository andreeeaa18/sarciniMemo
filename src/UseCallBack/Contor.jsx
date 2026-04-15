import { useState, memo, useCallback } from "react";

const Buton = memo(function Buton({ onClick }) {
  console.log("button rendered");
  return <button onClick={onClick}>Click me</button>;
});

function Contor() {
  const [contor, setContor] = useState(0);

  const handleClick = useCallback(() => {
    console.log("button clicked");
  }, []);

  return (
    <div>
      <p>Contor: {contor}</p>
      <button
        onClick={() => setContor(contor + 1)}
        style={{ marginRight: "5px" }}
      >
        Increment
      </button>
      <Buton onClick={handleClick} />
    </div>
  );
}

export default Contor;
