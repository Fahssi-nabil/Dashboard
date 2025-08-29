import React from "react";
import { ChartAreaInteractive } from "./@Components/ChartArea";
import { ChartBarInteractive } from "./@Components/ChartBar";
import MyTable from "./@Components/Table";
import Analytics from "./@Components/Analytics";
import { Sales } from "./@Components/Sales";
import Transaction from "./@Components/Transaction";
import Help from "./@Components/Help";
import Fouter from "./@Components/Fouter";


const Page = () => {
  const cards = [
    {
      title: "Total Page Views",
      montant: "4,42,236",
      percent: "59.3%",
      percentColor: "blue",
      made: "You made an extra 35,000 this year",
    },
    {
      title: "Total Users",
      montant: "78,250",
      percent: "70.5%",
      percentColor: "green",
      made: "You made an extra 8,900 this year",
    },
    {
      title: "Total Order",
      montant: "18,800",
      percent: "27.4%",
      percentColor: "orange",
      made: "You made an extra 1,943 this year",
    },
    {
      title: "Total Sales",
      montant: "$35,078",
      percent: "27.4%",
      percentColor: "red",
      made: "You made an extra $20,395 this year",
    },
  ];

  const percentClasses = {
    blue: "text-blue-500 bg-blue-100",
    green: "text-green-500 bg-green-100",
    orange: "text-orange-500 bg-orange-100",
    red: "text-red-500 bg-red-100",
  };

  return (
    <div className="p-6">
      <div className="side1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center justify-between">
                <div className="text-gray-500 text-sm font-medium">
                  {card.title}
                </div>
                <div
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    percentClasses[card.percentColor]
                  }`}
                >
                  {card.percent}
                </div>
              </div>
              <div className="mt-2 text-2xl font-bold text-gray-800">
                {card.montant}
              </div>
              <div className="mt-1 text-gray-400 text-sm">{card.made}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="side2 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
           <div className="part1">
               <ChartAreaInteractive/>
           </div>
          <div className="part2">
              <ChartBarInteractive/>
          </div> 
      </div>
      <div className="side3 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
          <div className="part1">
                <MyTable/>
          </div>
          <div className="part2">
             <Analytics/>
          </div>
      </div>
      <div className="side4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
          <div className="part1">
               <Sales/>
          </div>
          <div className="part2">
              <Transaction/>
              <Help/>
          </div>
      </div>
      <div className="footer mt-10">
          <Fouter/>
      </div>
    </div>
  );
};

export default Page;
