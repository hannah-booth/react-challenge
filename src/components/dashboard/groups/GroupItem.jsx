export default function GroupItem({ group, onDeleteGroup }) {
  return (
    <li>
      <h3>{group.name}</h3>
      <div></div>
      <button onClick={() => onDeleteGroup(group.id)}>X</button>
    </li>
  );
}
