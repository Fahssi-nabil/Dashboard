import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { menu } from "@/lib/menu";

export function SheetDemo() {
  const Menulist = menu();

  return (
    <div className="block md:block lg:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <button className="p-2">
            <Menu className="w-6 h-6" />
          </button>
        </SheetTrigger>
       
        <SheetContent side="left" className="p-0">
           <SheetHeader className="hidden">
              <SheetTitle className="hidden">Menu</SheetTitle>
           </SheetHeader>
          <aside className="min-h-screen">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center py-4 gap-3 border-b border-gray-200 px-5">
                <Image src="/favicon.svg" alt="logo" width={30} height={30} />
                <span className="text-2xl font-bold">Mantis</span>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="py-6 px-5 space-y-10">
              {Menulist.map((menuSection, index) => (
                <div key={index} className="flex flex-col items-start space-y-4 w-full">
                  {/* Section title */}
                  <div className="text-xs text-gray-400 uppercase font-medium w-full">
                    {menuSection.title}
                  </div>

                  {/* Links */}
                  <div className="flex flex-col w-full">
                    {menuSection.links.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100 transition-all duration-300 w-full"
                        >
                          <Icon className="w-5 h-5 text-gray-600" />
                          <span className="text-sm text-gray-800">{link.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </aside>
        </SheetContent>
      </Sheet>
    </div>
  );
}
