import CoreGroupItem from "./CoreGroupItem";
import CustomGroupItem from "./CustomGroupItem";
import ActionList from "../actions/ActionList";

export default function GroupList({
  groups,
  onDeleteGroup,
  actions,
  handleAddAction,
}) {
  return (
    <>
      {/* <h2>Groups</h2> */}
      <ul className="groupUl">
        <ActionList actions={actions} onAddAction={handleAddAction} />
        <CoreGroupItem groupName="weekly" />
        <CoreGroupItem groupName="monthly" />
        {groups.map((group) => (
          <CustomGroupItem group={group} onDeleteGroup={onDeleteGroup} />
        ))}
      </ul>
    </>
  );
}
