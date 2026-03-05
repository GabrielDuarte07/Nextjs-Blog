import type { Metadata } from "next";
import { Suspense } from "react";
import { PostsListAdmin } from "@/components/admin/PostsListAdmin";
import { SpinLoader } from "@/components/SpinLoader";

export function generateMetadata(): Metadata {
  return {
    title: "Post admin",
  };
}

export default async function AdminPostPage() {
  return (
    <Suspense fallback={<SpinLoader />}>
      <PostsListAdmin />
    </Suspense>
  );
}
