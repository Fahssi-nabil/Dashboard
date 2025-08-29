import React from "react";

const Help = () => {
  const images = [
    { title: "avatar-1.png" },
    { title: "avatar-2.png" },
    { title: "avatar-3.png" },
    { title: "avatar-4.png" },
    { title: "avatar-5.png" },
  ];

  return (
    <div className="Help mt-5 bg-white shadow-sm border border-gray-200 p-4 rounded-lg w-full">
      <div className="side1 flex items-center justify-between">
        {/* Left Text */}
        <div className="part1">
          <h1 className="text-base font-semibold text-gray-800">
            Help & Support Chat
          </h1>
          <p className="text-xs text-gray-500">
            Typical replay within 5 min
          </p>
        </div>

        {/* Avatars */}
        <div className="part2 flex -space-x-2">
          {images.map((img, index) => (
            <img
              key={index}
              className="w-8 h-8 rounded-full border-2 border-white"
              src={img.title}
              alt={img.title}
            />
          ))}
        </div>
      </div>

      {/* Button */}
      <div className="side2 mt-4">
        <button className="bg-blue-500 hover:bg-blue-600 transition text-white text-sm font-medium w-full py-2 rounded-md cursor-pointer">
          Need Help?
        </button>
      </div>
    </div>
  );
};

export default Help;
