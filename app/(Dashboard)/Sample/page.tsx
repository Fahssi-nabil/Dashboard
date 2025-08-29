"use client";
import { usePathname } from "next/navigation";
import React from "react";

const page = () => {
  const pathname = usePathname();
  return (
    <div className="px-6 py-8 ">
      {/* Breadcrumb */}
      <div className="flex space-x-2 text-sm text-gray-500 mb-4">
        <span>Home</span>
        <span>/</span>
        <span>Others</span>
        <span className="text-gray-800 font-medium">{pathname}</span>
      </div>

      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Sample Page</h1>
      </div>

      {/* Card */}
      <div className="border border-gray-200  shadow-sm bg-white pb-5">
        <div className="mb-4">
          <p className="font-semibold text-gray-800 border-b border-gray-200  p-5">Simple Title</p>
        </div>
        <div>
          <p className="text-gray-700 leading-relaxed px-5 py-3">
            Lorem ipsum dolor sit amen, consenter nipissing eli, sed do elusion
            tempos incident ut laborers et doolie magna alissa. Ut enif ad minim
            venice, quin nostrum exercitation illampu laborings nisi ut liquid
            ex ea commons construal. Duos aube grue dolor in reprehended in
            voltage veil esse colum doolie eu fujian bulla parian. Exceptive sin
            ocean cuspidate non president, sunk in culpa qui officiate descent
            molls anim id est labours.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
