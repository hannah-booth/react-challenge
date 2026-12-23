export default function ActionItem({ action, setConfiguredActionId }) {
  return (
    <li
      onClick={() => setConfiguredActionId(action.id)}
      style={{ fontSize: "24px" }}
    >
      {action.icon}
    </li>
  );
}
