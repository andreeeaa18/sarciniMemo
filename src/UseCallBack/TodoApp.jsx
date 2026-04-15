import { useState, memo, useCallback } from "react";

const todouriInitiale = [];

for (let i = 0; i < 10; i++) {
  todouriInitiale.push({
    id: i,
    text: `Todo ${i + 1}`,
  });
}

const TodoItem = memo(function TodoItem({ todo, onDelete }) {
  console.log(`TodoItem rendered: ${todo.text}`);
  return (
    <li style={{ marginBottom: "5px" }}>
      {todo.text} <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
});

function TodoApp() {
  const [todos, setTodos] = useState(todouriInitiale);
  const [text, setText] = useState("");

  const onDelete = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addTodo = () => {
    setTodos((prev) => [...prev, { id: Date.now(), text }]);
    setText("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ marginRight: "5px" }}
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
