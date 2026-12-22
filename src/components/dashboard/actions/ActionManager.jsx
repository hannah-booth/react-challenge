import GroupList from "../groups/GroupList";
import ActionConfiguration from "./ActionConfiguration";

export default function ActionManager({
  groups,
  handleDeleteGroup,
  actions,
  handleAddAction,
}) {
  return (
    <div className="actionManager">
      <GroupList
        groups={groups}
        onDeleteGroup={handleDeleteGroup}
        actions={actions}
        onAddAction={handleAddAction}
      />
      <ActionConfiguration />
    </div>
  );
}
