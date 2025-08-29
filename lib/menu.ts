import {
  LayoutDashboard,
  UserLock,
  FileText,
  Type,
  Paintbrush,
  FlipVertical2,
  ChartNoAxesGantt,
  Chrome,
  Barcode,
} from "lucide-react";
export function menu() {
  const Links = [
    {
      title: "Navigation",
      links: [
        {
          label: "Dashboard",
          href: "/dashboard",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "Authentication",
      links: [
        {
          label: "Login",
          href: "/Signin",
          icon: UserLock,
        },
        {
          label: "Register",
          href: "/SingUp",
          icon: FileText,
        },
      ],
    },
    {
      title: "Utilities",
      links: [
        {
          label: "Typography",
          href: "/Typography",
          icon: Type,
        },
        {
          label: "Color",
          href: "/Color",
          icon: Paintbrush,
        },
        {
          label: "Shadow",
          href: "/Shadow",
          icon: FlipVertical2,
        },
        {
          label: "Ant Icons",
          href: "/Ant",
          icon: ChartNoAxesGantt,
        },
      ],
    },
    {
      title: "Support",
      links: [
        {
          label: "Sample Page",
          href: "/Sample",
          icon: Chrome,
        },
        {
          label: "Documentation",
          href: "https://codedthemes.gitbook.io/mantis-vuetify/",
          icon: Barcode,
        },
      ],
    },
  ];
  return Links;
}
