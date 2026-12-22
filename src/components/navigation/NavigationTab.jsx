export default function NavigationTab({ name, selectedTab, setSelectedTab }) {
  return (
    <li onClick={() => setSelectedTab(name)}>
      {selectedTab === name ? (
        <h1 style={{ fontWeight: 700 }}>{name}</h1>
      ) : (
        name
      )}
    </li>
  );
}
