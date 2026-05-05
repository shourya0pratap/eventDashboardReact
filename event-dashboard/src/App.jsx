import React from "react";
import { DashboardProvider } from "./components/context/DashboardContext";
import LayoutWrapper from "./components/ui/LayoutWrapper";

const App = () => {
  return (
    <>
      <DashboardProvider>
        <LayoutWrapper />
      </DashboardProvider>
    </>
  );
};

export default App;
