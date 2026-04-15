import { useState, memo } from "react";

const User = memo(
  function User({ user }) {
    console.log("user rendered");
    return (
      <div>
        <p>Nume: {user.nume}</p>
        <p>Email: {user.email}</p>
      </div>
    );
  },
  function areEqual(prevProps, nextProps) {
    return prevProps.user.nume === nextProps.user.nume;
  },
);

function App4() {
  const [nume, setNume] = useState("Andrei");
  const [email, setEmail] = useState("andrei@email.com");

  return (
    <div>
      <input
        value={nume}
        onChange={(e) => setNume(e.target.value)}
        placeholder="nume"
        style={{ marginRight: "5px" }}
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email"
      />
      <User user={{ nume, email }} />
    </div>
  );
}

export default App4;
