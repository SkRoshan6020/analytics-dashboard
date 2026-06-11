import { useState } from "react";
import "./App.css";

import BarChartCard from "./components/BarChartCard";
import LineChartCard from "./components/LineChartCard";
import PieChartCard from "./components/PieChartCard";
import DonutChartCard from "./components/DonutChartCard";

import { weekData, monthData } from "./data/analyticsData";

function App() {
  const [view, setView] = useState("week");

  const data = view === "week" ? weekData : monthData;

  return (
    <div className="container">
      <h1>Analytics Dashboard</h1>

      <button onClick={() => setView("week")}>
        1 Week
      </button>

      <button onClick={() => setView("month")}>
        1 Month
      </button>

      <div className="grid">
        <div className="card">
          <BarChartCard data={data} />
        </div>

        <div className="card">
          <LineChartCard data={data} />
        </div>

        <div className="card">
          <PieChartCard data={data} />
        </div>

        <div className="card">
          <DonutChartCard data={data} />
        </div>
      </div>
    </div>
  );
}

export default App;