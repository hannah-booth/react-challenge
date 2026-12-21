import { useState } from "react";

export default function GroupForm({ onAddGroup }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!name) return;

    const newGroup = { name, id: Date.now() };

    onAddGroup(newGroup);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Action Group</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>
      <button>Add</button>
    </form>
  );
}
