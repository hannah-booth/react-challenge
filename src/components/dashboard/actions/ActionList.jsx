import ActionItem from "./ActionItem";
import GroupBox from "../groups/GroupBox";

export default function ActionList({ actions }) {
  console.log(actions);
  return (
    <>
      <h2>selected actions</h2>
      <GroupBox>
        {actions.map((action) => (
          <ActionItem key={action.id} action={action} />
        ))}
      </GroupBox>
    </>
  );
}
