import { createContext, useEffect, useState } from "react";

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [dashboardData, setDashboardData] = useState(() => {
    const data = localStorage.getItem("dashboard-data");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("dashboard-data", JSON.stringify(dashboardData));
  }, [dashboardData]);

  return (
    <DashboardContext.Provider value={{ dashboardData, setDashboardData }}>
      {children}
    </DashboardContext.Provider>
  );
};
