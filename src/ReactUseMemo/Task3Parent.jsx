import { useState, memo, useMemo } from "react";

const Task3Child = memo(function Task3Child({ stil }) {
  console.log("Task3Child rendered!");
  return (
    <p style={{ color: stil.culoare, fontSize: stil.marime }}>
      Text stilizat cu culoare: {stil.culoare}, marime: {stil.marime}
    </p>
  );
});

function Task3Parent() {
  const [contor, setContor] = useState(0);

  const stil = useMemo(() => ({ culoare: "rosu", marime: 16 }), []);

  return (
    <div>
      <button onClick={() => setContor(contor + 1)}>Contor: {contor}</button>
      <Task3Child stil={stil} />
    </div>
  );
}

export default Task3Parent;
