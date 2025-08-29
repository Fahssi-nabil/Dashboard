import React from "react";
import { menu } from "@/lib/menu";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = ({ isOpen }) => {
  const Menulist = menu();
  const pathname = usePathname();

  return (
    <aside
      className={`bg-white shadow-2xl min-h-screen transition-all duration-300 hidden lg:block 
      ${isOpen ? "w-64" : "w-16"} overflow-y-auto`}
    >
      {/* Logo */}
      <Link href="/">
        <div
          className={`flex items-center py-4 gap-3 border-b border-gray-200 transition-all duration-300 ${
            isOpen ? "px-5 justify-start" : "justify-center"
          }`}
        >
          <Image src="/favicon.svg" alt="logo" width={30} height={30} />
          {isOpen && <span className="text-2xl font-bold">Mantis</span>}
        </div>
      </Link>

      {/* Navigation */}
      <nav
        className={`py-6 transition-all duration-300 ${
          isOpen ? "px-5 space-y-15" : "space-y-15"
        }`}
      >
        {Menulist.map((menuSection, index) => (
          <div
            key={index}
            className={`flex flex-col transition-all duration-300 ${
              isOpen
                ? "items-start space-y-3 w-full"
                : "items-center space-y-2"
            }`}
          >
            {/* Section title */}
            {isOpen && (
              <div className="text-xs text-gray-400 uppercase font-medium w-full">
                {menuSection.title}
              </div>
            )}

            {/* Links */}
            <div className={`flex flex-col ${isOpen ? "w-full" : ""}`}>
              {menuSection.links.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center rounded hover:bg-gray-100 transition-all duration-300 ${
                      isOpen
                        ? "gap-3 px-3 py-2 justify-start w-full"
                        : "p-2 justify-center"
                    } ${
                      pathname === link.href
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700"
                    } `}
                  >
                    {/* Icon always visible */}
                    <Icon className="w-5 h-5" />

                    {/* Text only when open */}
                    {isOpen && <span className="text-sm">{link.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;