import { useState, useTransition } from "react";

const elementeGrele = [];

for (let i = 0; i < 3000; i++) {
  elementeGrele.push(`Statistica ${i + 1}`);
}

function Statistici() {
  return (
    <ul>
      {elementeGrele.map((el, i) => (
        <li key={i}>{el}</li>
      ))}
    </ul>
  );
}

function Tabs() {
  const [tab, setTab] = useState("acasa");
  const [isPending, startTransition] = useTransition();

  const schimbaTab = (nouTab) => {
    startTransition(() => {
      setTab(nouTab);
    });
  };

  return (
    <div>
      <div>
        <button
          onClick={() => schimbaTab("acasa")}
          style={{
            fontWeight: tab === "acasa" ? "bold" : "normal",
            marginRight: "5px",
          }}
        >
          Acasa
        </button>
        <button
          onClick={() => schimbaTab("statistici")}
          style={{
            fontWeight: tab === "statistici" ? "bold" : "normal",
            marginRight: "5px",
          }}
        >
          Statistici
        </button>
        <button
          onClick={() => schimbaTab("setari")}
          style={{ fontWeight: tab === "setari" ? "bold" : "normal" }}
        >
          Setari
        </button>
      </div>
      {isPending && <p>Se incarca...</p>}
      <div>
        {tab === "acasa" && <p>Tab acasa</p>}
        {tab === "statistici" && <Statistici />}
        {tab === "setari" && <p>Tab setari</p>}
      </div>
    </div>
  );
}

export default Tabs;
