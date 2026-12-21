export default function NavigationTab({ name, setSelectedTab }) {
  return <li onClick={() => setSelectedTab(name)}>{name}</li>;
}
