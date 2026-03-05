import Link from "next/link";
import type { ReactNode } from "react";

type PostHeadingProps = {
  children: ReactNode;
  url: string;
  as?: "h1" | "h2";
};

export function PostHeading({
  children,
  url,
  as: Tag = "h2",
}: PostHeadingProps) {
  const headingClassesMap = {
    h1: "text-2xl/tight sm:text-4xl font-extrabold",
    h2: "text-2xl/tight font-bold",
  };

  const commonClasses = "";

  return (
    <Tag
      className={`group-hover:text-slate-600 transition ${headingClassesMap[Tag]} ${commonClasses}`}
    >
      <Link href={url}>{children}</Link>
    </Tag>
  );
}
