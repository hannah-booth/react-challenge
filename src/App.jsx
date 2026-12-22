import { useState } from "react";
import NavigationBar from "./components/navigation/NavigationBar";
import MainView from "./components/MainView";

import "./App.css";

function App() {
  const [selectedTab, setSelectedTab] = useState("dashboard");

  return (
    <>
      <header>
        <NavigationBar
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </header>
      <MainView selectedTab={selectedTab} />
    </>
  );
}

export default App;
