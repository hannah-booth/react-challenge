import NavigationTab from "./NavigationTab";

export default function NavigationBar({ selectedTab, setSelectedTab }) {
  const names = ["widget", "dashboard", "statistics"];

  return (
    <nav>
      <ul>
        {names.map((name) => (
          <NavigationTab
            name={name}
            key={name}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
        ))}
      </ul>
    </nav>
  );
}
