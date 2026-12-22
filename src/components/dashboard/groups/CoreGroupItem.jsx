import GroupBox from "./GroupBox";

export default function CustomGroupItem({ groupName }) {
  return (
    <li>
      <h2>{groupName}</h2>
      <GroupBox></GroupBox>
    </li>
  );
}
