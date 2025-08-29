import React from "react";
import { Gift, MessageCircleMore, Settings } from "lucide-react";

const Transaction = () => {
  const Orders = [
    {
      title: "Order #002434",
      date: "Today, 2:00 AM",
      number: "+ $1,430",
      porcentage: "78%",
      icon: Gift,
      color: "bg-green-100 text-green-500",
    },
    {
      title: "Order #984947",
      date: "5 August, 1:45 PM",
      number: "+ $302",
      porcentage: "8%",
      icon: MessageCircleMore,
      color: "bg-blue-100 text-blue-500",
    },
    {
      title: "Order #988784",
      date: "7 hours ago",
      number: "+ $682",
      porcentage: "16%",
      icon: Settings,
      color: "bg-red-100 text-red-500",
    },
  ];

  return (
    <div className="all">
      <div className="title">
        <h2 className="text-xl font-semibold mb-4">Transaction History</h2>
      </div>
      <div className=" bg-white rounded-lg shadow-md border border-gray-200">
        {Orders.map((order, index) => {
          const Icon = order.icon;
          return (
            <div
              key={index}
              className={`flex items-center justify-between px-4 py-3 ${
                index !== Orders.length - 1 ? "border-b border-gray-200" : ""
              }`}
            >
              {/* Left side */}
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-full flex items-center justify-center ${order.color}`}
                >
                  <Icon size={18} />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-sm font-medium text-gray-800">
                    {order.title}
                  </h3>
                  <h5 className="text-xs text-gray-500">{order.date}</h5>
                </div>
              </div>

              {/* Right side */}
              <div className="flex flex-col text-right">
                <span className="text-sm font-semibold text-gray-800">
                  {order.number}
                </span>
                <span className="text-xs text-gray-500">
                  {order.porcentage}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Transaction;
