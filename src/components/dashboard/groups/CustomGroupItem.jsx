import ActionList from "./ActionList";

export default function CustomGroupItem({ group, onDeleteGroup }) {
  return (
    <li>
      <h2>{group.name}</h2>
      <ActionList></ActionList>
      <button onClick={() => onDeleteGroup(group.id)}>X</button>
    </li>
  );
}
