import NavigationTab from "./NavigationTab";

export default function NavigationBar({ setSelectedTab }) {
  const names = ["widget", "dashboard", "statistics"];

  return (
    <ul>
      {names.map((name) => (
        <NavigationTab name={name} key={name} setSelectedTab={setSelectedTab} />
      ))}
    </ul>
  );
}
