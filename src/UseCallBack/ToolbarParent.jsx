import { useState, memo, useCallback } from "react";

const Toolbar = memo(function Toolbar({ onSave, onDelete, onEdit }) {
  console.log("Toolbar rendered");
  return (
    <div>
      <button onClick={onSave} style={{ marginRight: "5px", marginTop: "5px" }}>
        Save
      </button>
      <button onClick={onDelete} style={{ marginRight: "5px" }}>
        Delete
      </button>
      <button onClick={onEdit}>Edit</button>
    </div>
  );
});

function ToolbarParent() {
  const [contor, setContor] = useState(0);

  const onSave = useCallback(() => {
    console.log("save");
  }, []);

  const onDelete = useCallback(() => {
    console.log("delete");
  }, []);

  const onEdit = () => {
    console.log("edit");
  };

  // memo compară TOATE props-urile, deci o singură referință instabilă (onEdit)
  // e suficientă pentru a "strica" optimizarea, adica Toolbar se re-renderează mereu.

  return (
    <div>
      <button onClick={() => setContor(contor + 1)}>Contor: {contor}</button>
      <Toolbar onSave={onSave} onDelete={onDelete} onEdit={onEdit} />
    </div>
  );
}

export default ToolbarParent;
