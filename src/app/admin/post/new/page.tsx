import type { Metadata } from "next";
import { ManagePostForm } from "@/components/admin/ManegePostForm";

export function generateMetadata(): Metadata {
  return {
    title: "New Post",
  };
}

export default async function AdminPostNewPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-extrabold">New Post</h1>
      <ManagePostForm mode="create" />
    </div>
  );
}
