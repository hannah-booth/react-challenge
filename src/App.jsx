import { useState } from "react";
import NavigationBar from "./components/navigation/NavigationBar";
import View from "./components/View";
// import Dashboard from "./components/dashboard/Dashboard";

import "./App.css";

function App() {
  const [selectedTab, setSelectedTab] = useState("dashboard");

  return (
    <>
      <NavigationBar setSelectedTab={setSelectedTab} />
      <View selectedTab={selectedTab} />
      {/* <Dashboard /> */}
    </>
  );
}

export default App;
