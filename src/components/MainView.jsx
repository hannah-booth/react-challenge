import Widget from "./widget/Widget";
import Dashboard from "./dashboard/Dashboard";
import Statistics from "./statistics/Statistics";

export default function MainView({ selectedTab }) {
  return (
    <main className="view">
      {selectedTab === "widget" && <Widget />}
      {selectedTab === "dashboard" && <Dashboard />}
      {selectedTab === "statistics" && <Statistics />}
    </main>
  );
}
