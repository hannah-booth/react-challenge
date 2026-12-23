import { useState } from "react";
import ActionLists from "../groups/ActionLists";
import ActionConfiguration from "./configuration/ActionConfiguration";

export default function ActionManager({
  groups,
  onDeleteGroup,
  actions,
  onAddAction,
  onUpdateAction,
}) {
  const [configuredActionId, setConfiguredActionId] = useState(undefined);

  return (
    <div className="actionManager">
      <ActionLists
        groups={groups}
        onDeleteGroup={onDeleteGroup}
        actions={actions}
        onAddAction={onAddAction}
        setConfiguredActionId={setConfiguredActionId}
      />
      <ActionConfiguration
        actions={actions}
        configuredActionId={configuredActionId}
        onUpdateAction={onUpdateAction}
      />
    </div>
  );
}
