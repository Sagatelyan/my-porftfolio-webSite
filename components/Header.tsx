import { HeaderMenuItemProps } from "./HeaderNavItem";
import HeaderMenu from "./HeaderNav";
import { useTranslations } from "next-intl";

export default function Header() {
  const l = useTranslations("Header");

  const menuItems: HeaderMenuItemProps[] = [
    { id: 1, title: `${l("headeritem_1")}`, path: "#home" },
    { id: 3, title: `${l("headeritem_3")}`, path: "#about" },
    { id: 2, title: `${l("headeritem_2")}`, path: "#skills" },
    { id: 4, title: `${l("headeritem_4")}`, path: "#contact" },
  ];

  return (
    <header className="bg-gray-900 w-full fixed z-50 left-1/4096">
      <div className="">
        <HeaderMenu navItems={menuItems} />
      </div>
    </header>
  );
}
