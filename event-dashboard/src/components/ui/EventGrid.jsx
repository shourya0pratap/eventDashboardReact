import { useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";

const EventGrid = () => {
  const { dashboardData } = useContext(DashboardContext);

  return (
    <div className="flex-1">
      <div className="border-b border-cyan-900 pb-4 mb-8 flex justify-between items-end">
        <h2 className="text-cyan-500 text-2xl font-['Orbitron'] tracking-tighter uppercase italic">
          Active_Transmissions
        </h2>
        <span className="text-pink-500 font-mono text-sm">
          [ COUNT: {dashboardData.length} ]
        </span>
      </div>

      {dashboardData.length === 0 ? (
        <div className="h-64 border-2 border-dashed border-cyan-900/30 rounded-lg flex flex-col items-center justify-center text-cyan-800 animate-pulse">
          <p className="font-mono uppercase tracking-[0.2em]">
            No Data Detected
          </p>
          <p className="text-xs mt-2">Awaiting system input...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {dashboardData.map((ev, idx) => (
            <div key={idx} className="relative group">
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-pink-500"></div>
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-500"></div>
              <Card id={idx} event={ev} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventGrid;
