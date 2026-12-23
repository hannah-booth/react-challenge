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
    const newAction = {
      icon: action.native,
      id: action.id + Date.now(),
      name: "",
      dateAdded: Date.now(),
      group: "selected actions",
      frequency: "once",
      numberOfTimes: 1,
      complete: false,
    };
    // send newAction to Express API
    setActions((actions) => [...actions, newAction]);
  }

  function updateAction(id, updates) {
    setActions((previous) =>
      previous.map((action) =>
        action.id === id ? { ...action, ...updates } : action,
      ),
    );
  }

  function handleDeleteGroup(id) {
    setGroups((groups) => groups.filter((group) => group.id !== id));
  }

  return (
    <>
      {/* <GroupForm onAddGroup={handleAddGroup} /> */}
      <ActionPicker onAddAction={handleAddAction} />
      <ActionManager
        groups={groups}
        onDeleteGroup={handleDeleteGroup}
        actions={actions}
        onAddAction={handleAddAction}
        onUpdateAction={updateAction}
        className="actionManager"
      />
    </>
  );
}
