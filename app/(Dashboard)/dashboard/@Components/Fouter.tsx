import Link from "next/link";
import React from "react";

const Fouter = () => {
  
  return (
    <div className="footer flex items-center justify-between">
      <div className="side1 flex items-center justify-center w-full tracking-wide">
        <h1>
          &copy; All rights reserved{" "}
          <span className="text-blue-500">Privacy Policy</span>.Distributed by{" "}
          <span className="text-blue-500">ThemeWagon</span>
        </h1>
      </div>
    </div>
  );
};

export default Fouter;
