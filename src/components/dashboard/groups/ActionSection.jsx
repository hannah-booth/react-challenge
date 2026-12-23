import ActionItem from "../actions/ActionItem";
import ActionList from "./ActionList";

export default function ActionSection({
  title,
  actions,
  setConfiguredActionId,
}) {
  return (
    <li>
      <h2>{title}</h2>
      <ActionList>
        {actions.map(
          (action) =>
            action.frequency === title && (
              <ActionItem
                key={action.id + action.dateAdded}
                action={action}
                setConfiguredActionId={setConfiguredActionId}
              />
            ),
        )}
      </ActionList>
    </li>
  );
}
