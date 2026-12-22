export default function ActionItem({ action }) {
  // make action into an object
  // actions needs to be an object before it's inserted
  return (
    <li>
      {action.icon}

      {/* <button onClick={() => onDeleteGroup(group.id)}>X</button> */}
    </li>
  );
}
