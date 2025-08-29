"use client";
import { usePathname } from "next/navigation";
import React from "react";
import { Shadow } from "@/lib/Shadows";

const Page = () => {
  const pathname = usePathname();
  const shadows = Shadow();

  return (
    <div className="color px-10">
      {/* Breadcrumb */}
      <div className="path space-x-1 text-lg pb-5">
        <span className="text-gray-500 font-medium">Home</span>
        <span className="font-semibold text-gray-800">{pathname}</span>
      </div>

      {/* Title */}
      <div className="title mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Shadows</h1>
      </div>

      {/* Color Palette Table */}
      <div className="Shadows grid grid-cols-1 gap-8">
         {shadows.map((item, index) => (
             <div key={index} className="all border border-gray-300 rounded-lg py-4">
                 <div className="title text-xl font-semibold mb-4 px-6 border-b-2 border-gray-300 pb-3 ">
                      {item.title}
                 </div>
                 <div className="grid grid-cols-6 gap-4 px-5">
                   {item.lists?.map((value, index) => (
                      <div key={index} className="box bg-white shadow-lg rounded-lg p-4 text-center border border-gray-200">
                          <div className="titre font-medium mb-2 ">
                              {value.titre}
                          </div>
                          <div className="number text-sm text-gray-600">
                              {value.number}
                          </div>
                      </div>
                   ))}
                   {item.items?.map((ite, index) => (
                      <div key={index} className="box text-center border border-gray-200 rounded-md">
                          <div className={`titre rounded-md py-5 ${ite.color} font-medium`}>
                              {ite.text}
                          </div>
                      </div>
                   ))}
                 </div>
             </div>
         ))}
      </div>
    </div>
  );
};

export default Page;