import GroupBox from "./GroupBox";

export default function CustomGroupItem({ group, onDeleteGroup }) {
  return (
    <li>
      <h2>{group.name}</h2>
      <GroupBox></GroupBox>
      <button onClick={() => onDeleteGroup(group.id)}>X</button>
    </li>
  );
}
