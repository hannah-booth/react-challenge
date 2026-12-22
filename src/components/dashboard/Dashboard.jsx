import { useState } from "react";
// import GroupForm from "../dashboard/groups/GroupForm";
import ActionPicker from "../dashboard/actions/ActionPicker";
import "../../App.css";
import ActionManager from "./actions/ActionManager";

export default function Dashboard() {
  const [groups, setGroups] = useState([]);
  const [actions, setActions] = useState([]);

  // function handleAddGroup(group) {
  //   setGroups((groups) => [...groups, group]);
  // }

  function handleAddAction(action) {
    console.log(action);
    const newAction = {
      icon: action.native,
      id: action.id,
      name: action.name,
      group: "selected actions",
      frequency: undefined,
    };
    // send newAction to Express API
    setActions((actions) => [...actions, newAction]);
  }

  function handleDeleteGroup(id) {
    setGroups((groups) => groups.filter((group) => group.id !== id));
  }
  //   groups,
  // handleDeleteGroup,
  // actions,
  // handleAddAction,
  return (
    <>
      {/* <GroupForm onAddGroup={handleAddGroup} /> */}
      <ActionPicker onAddAction={handleAddAction} />
      <ActionManager
        groups={groups}
        onDeleteGroup={handleDeleteGroup}
        actions={actions}
        onAddAction={handleAddAction}
        className="actionManager"
      />
    </>
  );
}
