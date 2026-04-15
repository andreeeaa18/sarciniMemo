import { useState, useMemo } from "react";

const nums = [];
for (let i = 1; i <= 1000; i++) {
  nums.push(i);
}

function Task1() {
  const [darkMode, setDarkMode] = useState(false);

  const sum = useMemo(() => {
    console.time("calcul suma");
    const rezultat = nums.reduce((acc, n) => acc + n, 0);
    console.timeEnd("calcul suma");
    return rezultat;
  }, [nums]);

  return (
    <div
      style={{
        background: darkMode ? "#333" : "#fff",
        color: darkMode ? "#fff" : "#000",
        padding: 16,
      }}
    >
      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle dark mode ({darkMode ? "on" : "off"})
      </button>
      <p>Suma celor 1000 de numere: {sum}</p>
    </div>
  );
}

export default Task1;
