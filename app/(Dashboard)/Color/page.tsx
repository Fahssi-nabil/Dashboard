"use client"
import { usePathname } from 'next/navigation'
import React from 'react'
import { Colors } from '@/lib/Colors'

const Page = () => {
    const pathname = usePathname();
    const colors = Colors();

    return (
        <div className="color px-10">
            {/* Breadcrumb */}
            <div className="path space-x-1 text-lg pb-5">
                <span className="text-gray-500 font-medium">Home</span>
                <span className="font-semibold text-gray-800">{pathname}</span>
            </div>

            {/* Title */}
            <div className="title mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Color</h1>
            </div>

            {/* Color Palette Table */}
            <div className="bg-white shadow-md rounded-lg  py-4 border border-gray-200">
                <div className="title pb-4 px-6">
                    <h4 className="text-xl font-semibold text-gray-800">Color Palette</h4>
                </div>

                <div className="colors grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-5 px-6 border-t border-gray-200 w-full">
                    {colors.map((item, index) => (
                        <div 
                            key={index} 
                            className="single flex flex-col items-center justify-center rounded-md overflow-hidden border  border-gray-200"
                        >
                            <div 
                                className={`w-full px-20 py-15 text-center ${item.color} ${item.t_c}`}
                            >
                                 {item.title}
                            </div>
                            
                        </div>
                    ))}
                </div>  
            </div> 
        </div>
    )
}

export default Page