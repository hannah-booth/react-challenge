import GroupItem from "./GroupItem";

export default function GroupList({ groups, onDeleteGroup }) {
  return (
    <>
      <h2>Groups</h2>
      <ul>
        {groups.map((group) => (
          <GroupItem group={group} onDeleteGroup={onDeleteGroup} />
        ))}
      </ul>
    </>
  );
}
