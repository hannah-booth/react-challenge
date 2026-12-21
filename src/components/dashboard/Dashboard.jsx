import { useState } from "react";
import GroupForm from "../dashboard/groups/GroupForm";
import ActionPicker from "../dashboard/actions/ActionPicker";
import GroupList from "../dashboard/groups/GroupList";
import ActionList from "../dashboard/actions/ActionList";
import "../../App.css";

export default function Dashboard() {
  const [groups, setGroups] = useState([]);
  const [actions, setActions] = useState([]);

  function handleAddGroup(group) {
    setGroups((groups) => [...groups, group]);
  }

  function handleAddAction(action) {
    setActions((actions) => [...actions, action]);
  }

  function handleDeleteGroup(id) {
    setGroups((groups) => groups.filter((group) => group.id !== id));
  }

  //   console.log(actions);

  return (
    <>
      <h1>Dashboard</h1>
      <GroupForm onAddGroup={handleAddGroup} />
      <ActionPicker onAddAction={handleAddAction} />
      <GroupList groups={groups} onDeleteGroup={handleDeleteGroup} />
      <ActionList actions={actions} onAddAction={handleAddAction} />
    </>
  );
}
