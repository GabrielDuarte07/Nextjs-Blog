"use client";

import clsx from "clsx";
import {
  CircleXIcon,
  FileTypeIcon,
  HourglassIcon,
  HouseIcon,
  LogOutIcon,
  MenuIcon,
  PlusIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { logoutAction } from "@/actions/login/logout-action";

export function MenuAdmin() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navClasses = clsx(
    "bg-slate-900 text-slate-100 rounded-lg",
    "flex flex-col overflow-hidden mb-8",
    "sm:flex-row sm:flex-wrap",
    !isOpen && "h-10",
    !isOpen && "overflow-hidden",
    "sm:overflow-visible sm:h-auto",
  );
  const linkClasses = clsx(
    "[&_svg]:w-[16px] [&_svg]:h-[16px] px-4",
    "flex items-center justify-start gap-2 rounded-lg",
    "transition hover:bg-slate-800 h-10 shrink-0 cursor-pointer",
  );

  const openCloseButton = clsx(
    linkClasses,
    "text-blue-200 italic",
    "sm:hidden",
  );

  function handleLogout(e: React.MouseEvent) {
    e.preventDefault();
    startTransition(async () => {
      await logoutAction();
    });
  }

  return (
    <nav className={navClasses}>
      <button
        type="button"
        onClick={() => setIsOpen((s) => !s)}
        className={openCloseButton}
      >
        {!isOpen && (
          <>
            <MenuIcon />
            Menu
          </>
        )}

        {isOpen && (
          <>
            <CircleXIcon />
            Close
          </>
        )}
      </button>
      <a href="/" target="_blank" rel="noopener" className={linkClasses}>
        <HouseIcon />
        Home
      </a>
      <Link className={linkClasses} href="/admin/post">
        <FileTypeIcon />
        Posts
      </Link>
      <Link className={linkClasses} href="/admin/post/new">
        <PlusIcon />
        New Post
      </Link>
      {/** biome-ignore lint/a11y/useValidAnchor: <explanation> */}
      <a onClick={handleLogout} href="#!" className={linkClasses}>
        {!isPending && (
          <>
            <LogOutIcon /> logout
          </>
        )}

        {isPending && (
          <>
            <HourglassIcon /> wait...
          </>
        )}
      </a>
    </nav>
  );
}
