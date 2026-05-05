import React, { useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";

const Card = ({ id, event }) => {
  const { eventName, eventDate, eventCat, eventDesc } = event;
  const { setDashboardData } = useContext(DashboardContext);

  const catStyles = {
    Conference: "bg-blue-500/20 text-blue-300 border-blue-500/50",
    Workshop: "bg-emerald-500/20 text-emerald-300 border-emerald-500/50",
    Social: "bg-purple-500/20 text-purple-300 border-purple-500/50",
  };

  const removeCard = (indexToRemove) => {
    setDashboardData((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  return (
    <div className="flex flex-col bg-slate-950/50 border border-indigo-500/20 p-5 rounded-xl shadow-lg backdrop-blur-sm hover:border-pink-500/50 transition-all group">
      <div className="flex justify-between items-start mb-4 mt-8">
        <button
          className="hover:scale-120 bg-green-500/80 absolute top-3 right-2 text-amber-50 hover:bg-red-500/80 rounded-full transition-all duration-100"
          onClick={() => removeCard(id)}
        >
          <span className="p-2">X</span>
        </button>
        <span
          className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded border ${catStyles[eventCat] || "bg-slate-500/20 text-slate-300"}`}
        >
          {eventCat}
        </span>
        <span className="text-indigo-400 text-xs font-mono">{eventDate}</span>
      </div>
      <h1 className="text-xl font-bold text-white group-hover:text-pink-400 transition-colors mb-2">
        {eventName}
      </h1>
      <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
        {eventDesc}
      </p>
    </div>
  );
};

export default Card;
