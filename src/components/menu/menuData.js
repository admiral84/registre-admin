import {
  Home,
  Users,
  CalendarX,
  LayoutGrid,
} from "lucide-react";

const menuItems = [
  {
    title: "القائمة",
    items: [
      {
        label: "الرئيسية",
        url: "/",
        icon: Home,
      },
      {
        label: "التلاميذ",
        url: "/eleve",
        icon: Users,
      },
      {
        label: "الغيابات",
        url: "/absence",
        icon: CalendarX,
      },
      {
        label: "الأقسام",
        url: "/classe",
        icon: LayoutGrid,
      },
      {
        label: "بطاقة دخول",
        url: "/billet",
        icon: LayoutGrid,
      },
     
    ],
  },
];

export default menuItems;
