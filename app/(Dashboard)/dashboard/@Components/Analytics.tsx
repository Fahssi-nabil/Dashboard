import React from "react";
import { ChartLineDots } from "./Chart_line";

const Analytics = () => {
  const Infos = [
    {
      title: "Company Finance Growth",
      number: "+45.14%",
    },
    {
      title: "Company Expenses Ratio",
      number: "0.58%",
    },
    {
      title: "Business Risk Cases",
      number: "Low",
    },
  ];
  return (
    <div className="Analytics">
      <div className="title mb-4">
        <h2 className="text-xl font-semibold">Analytics Report</h2>
      </div>

      <div className="table w-full bg-white  rounded-b-xl border-2 border-gray-200">
        <div className="side1">
          {Infos.map((info, index) => (
            <div
              key={index}
              className="line flex items-center justify-between py-[8px] border-b border-gray-200 last:border-b-0 px-2"
            >
              <div className="t1 text-gray-700">{info.title}</div>
              <div
                className={`n1 font-medium ${
                  info.title.includes("Growth")
                    ? "text-green-600"
                    : info.title.includes("Expenses")
                    ? "text-blue-600"
                    : "text-gray-700"
                }`}
              >
                {info.number}
              </div>
            </div>
          ))}
        </div>
        <div className="side2">
          <div className="border-t border-gray-200">
            <ChartLineDots />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
