import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ManagePostForm } from "@/components/admin/ManegePostForm";
import { makePublicPostFromDB } from "@/dto/post/dto";
import { findPostsByIdAdmin } from "@/lib/posts/queries/admin";

type AdminPostIdPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateMetadata(): Metadata {
  return {
    title: "Edit Post",
  };
}

export default async function AdminPostIdPage({
  params,
}: AdminPostIdPageProps) {
  const { id } = await params;

  const post = await findPostsByIdAdmin(id).catch(() => undefined);

  if (!post) notFound();

  const publicPost = makePublicPostFromDB(post);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-extrabold">Edit Post</h1>
      <ManagePostForm post={publicPost} mode="update" />
    </div>
  );
}
