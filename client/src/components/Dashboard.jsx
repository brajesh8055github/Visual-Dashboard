import React, { useEffect, useState } from "react";
import BarChart from "./BarChart";
import PieChart from "./PieChart";
import LineChart from "./LineChart";
import StackedBar from "./StackedBar";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/data")
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Visualization Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-xl shadow"><BarChart data={data} /></div>
        <div className="bg-white p-4 rounded-xl shadow"><PieChart data={data} /></div>
        <div className="bg-white p-4 rounded-xl shadow"><LineChart data={data} /></div>
        <div className="bg-white p-4 rounded-xl shadow"><StackedBar data={data} /></div>
      </div>
    </div>
  );
}