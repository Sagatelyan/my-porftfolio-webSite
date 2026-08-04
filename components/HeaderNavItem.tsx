import Link from "next/link";

export interface HeaderMenuItemProps {
  id?: number;
  title: string;
  path: string;
}

export default function HeaderMenuItem({
  title,
  path,
  id,
}: HeaderMenuItemProps) {
  return (
    <li className="list-none">
      <Link
        href={path}
        className="text-sm/6 p-2 font-semibold text-black dark:text-white"
      >
        {title}
      </Link>
    </li>
  );
}
