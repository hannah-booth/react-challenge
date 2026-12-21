export default function ActionItem({ action }) {
  return (
    <li>
      <h3>{action.native}</h3>
      {/* <button onClick={() => onDeleteGroup(group.id)}>X</button> */}
    </li>
  );
}
