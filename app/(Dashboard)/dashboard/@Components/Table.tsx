import React from "react";

const MyTable = () => {
  const orders = [
    { trackingNo: "13256498", productName: "Keyboard", totalOrder: 125, status: "Rejected", totalAmount: "$70,999" },
    { trackingNo: "13286564", productName: "Computer Accessories", totalOrder: 100, status: "Approved", totalAmount: "$83,348" },
    { trackingNo: "84564564", productName: "Camera Lens", totalOrder: 40, status: "Rejected", totalAmount: "$40,570" },
    { trackingNo: "86739658", productName: "TV", totalOrder: 99, status: "Pending", totalAmount: "$410,780" },
    { trackingNo: "98652366", productName: "Handset", totalOrder: 50, status: "Approved", totalAmount: "$10,239" },
    { trackingNo: "98753263", productName: "Mouse", totalOrder: 89, status: "Rejected", totalAmount: "$10,570" },
    { trackingNo: "98753275", productName: "Desktop", totalOrder: 185, status: "Approved", totalAmount: "$98,063" },
    { trackingNo: "98753291", productName: "Chair", totalOrder: 100, status: "Pending", totalAmount: "$14,001" },
    { trackingNo: "98756325", productName: "Mobile", totalOrder: 355, status: "Approved", totalAmount: "$90,989" },
    { trackingNo: "98764564", productName: "Laptop", totalOrder: 300, status: "Pending", totalAmount: "$180,139" },
  ];

  // Function to determine status color
  const getStatusColor = (status) => {
    switch(status) {
      case "Approved": return "text-green-500";
      case "Rejected": return "text-red-500";
      case "Pending": return "text-yellow-500";
      default: return "text-gray-500";
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 border-2 border-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">TRACKING NO.</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PRODUCT NAME</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">TOTAL ORDER</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">STATUS</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">TOTAL AMOUNT</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.trackingNo}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.productName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">{order.totalOrder}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                  <span className={`inline-flex items-center ${getStatusColor(order.status)}`}>
                    <span className="mr-1">●</span> {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right">{order.totalAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTable;