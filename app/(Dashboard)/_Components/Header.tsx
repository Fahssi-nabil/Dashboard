import React, { useState } from "react";
import { Menu, Search, Github, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SheetDemo } from "./Sheet";

const Header = ({toggleSidebar}) => {
    
  return (
    <header className="shadow-2xl w-full h-[70px]">
      <div className="flex items-center h-full justify-between px-[30px]">
        <div className="side1 flex items-center ">
          <div className="menu" onClick={toggleSidebar}>
            <Menu className="hidden md:hidden lg:block"/>
            <SheetDemo/>
          </div>
          <div className="Search relative flex items-center ml-[20px]">
            <Search className="w-4 h-4 absolute left-3 text-gray-400" />
            <Input placeholder="Search" className="pl-10" />
          </div>
        </div>
        <div className="side2 flex items-center gap-5 pl-[40px] md:pl-0">
          <div className="github">
            <Github />
          </div>
          <div className="bell">
            <Bell />
          </div>
          <div className="Avatar flex items-center gap-2 hover:bg-gray-100 p-2 rounded-md">
            <div className="img">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </div>
            <div className="text">
              <span className="text-[15px] hidden md:block">JWT User</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
