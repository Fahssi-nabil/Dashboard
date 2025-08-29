"use client";
import { useState } from "react";

import UiParentCard from "./UiPa";
import { usePathname } from "next/navigation";
export default function IconsPage() {
  const pathname = usePathname();
  const [page] = useState({ title: "Ant design Icons" });
  const [icons] = useState(
    '<iframe src="https://antdv.com/components/icon" frameborder="0" width="100%" height="600"></iframe>'
  );
  const [breadcrumbs] = useState([
    {
      title: "Ant design Icons",
      disabled: true,
      href: "#",
    },
  ]);

  return (
    <div className="px-5 py-3">
      <div className="path space-x-1 text-lg pb-5">
        <span className="text-gray-500 font-medium">Home</span>
        <span className="font-semibold text-gray-800">{pathname}</span>
      </div>
      <div className="title flex items-start justify-start pb-10">
          <h2 className="text-3xl font-bold">Ant design Icons</h2>
      </div>
      <div className="row">
        <div className="col-12">
          <UiParentCard title="Ant design Icons">
            <div dangerouslySetInnerHTML={{ __html: icons }}></div>
          </UiParentCard>
        </div>
      </div>
    </div>
  );
}
