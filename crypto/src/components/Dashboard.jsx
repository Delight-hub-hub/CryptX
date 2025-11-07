import React from "react";
import StatBox from "./StatBox";
import StateBox1 from "./StateBox1";
import StateBox2 from "./StateBox2";
import StateBox3 from "./StateBox3";
import BTCChart from "./BTCChart";
import LiveMarket from "./LiveMarket";
import Transactions from "./Transactions";

const Dashboard = () => {
  return (
    <div className="flex flex-col p-4 gap-4 h-full">
      {/* Top Section: 4Boxes + BTC Chart */}
      <div className="flex gap-2 flex-wrap">
        <div className="grid space-2 grid-cols-2 shrink gap-x-[15px">
          <StatBox />
          <StateBox1 />
          <StateBox2 />
          <StateBox3 />
        </div>
        <BTCChart />
      </div>

      {/* Bottom Section: Live Market + Transactions */}
      <div className="flex gap-4 flex-wrap">
        <LiveMarket />
        <Transactions />
      </div>
    </div>
  );
};

export default Dashboard;
