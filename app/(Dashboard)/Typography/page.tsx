"use client";
import React from "react";
import { List } from "@/lib/list";
import { usePathname } from "next/navigation";

const Page = () => {
  const pathname = usePathname();
  const Item_List = List();
  return (
    <div className="Typography px-10">
      <div className="path space-x-3 text-lg pb-5">
        <span className=" text-gray-500">Home</span>
        <span>{pathname}</span>
      </div>
      {/* Title */}
      <div className="title text-3xl font-bold mb-8">Typography</div>

      {/* Sections */}
      <div className="space-y-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {Item_List.map((item, index) => (
          <div
            key={index}
            className="table border rounded-xl shadow-sm p-6 bg-white"
          >
            {/* Section Title */}
            <div className="titre text-xl font-semibold mb-4">{item.title}</div>
            {/* Attributes */}
            <div className="Attributes">
              {item.items.map((value, idx) => (
                <div
                  key={idx}
                  className="All border-b pb-4 flex flex-col gap-1"
                >
                  <div className="big text-lg font-medium">{value.text1}</div>
                  <div className="second text-gray-500 text-sm">
                    {value.text2}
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
