import ActionItem from "./ActionItem";

export default function ActionList({ actions }) {
  return (
    <>
      <h2>Actions</h2>
      <ul>
        {actions.map((action) => (
          <ActionItem action={action} />
        ))}
      </ul>
    </>
  );
}
