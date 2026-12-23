import ActionSection from "./ActionSection";
export default function ActionLists({ actions, setConfiguredActionId }) {
  const groupNames = ["once", "daily", "weekly"];
  return (
    <>
      <ul className="groupUl">
        {groupNames.map((groupName) => (
          <ActionSection
            key={groupName}
            title={groupName}
            actions={actions}
            setConfiguredActionId={setConfiguredActionId}
          />
        ))}
      </ul>
    </>
  );
}
