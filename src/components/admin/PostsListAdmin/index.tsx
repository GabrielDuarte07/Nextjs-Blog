import clsx from "clsx";
import Link from "next/link";
import { findAllPostsAdmin } from "@/lib/posts/queries/admin";
import { ErrorMessage } from "../../ErrorMessage";
import { DeletePostButton } from "../DeletePostButton";

export async function PostsListAdmin() {
  const posts = await findAllPostsAdmin();

  if (posts.length <= 0) {
    return (
      <ErrorMessage
        contentTitle="Oops"
        content="None posts registered. Time to create one!"
      />
    );
  }
  return (
    <div className="py-16">
      {posts.map((post) => (
        <div
          key={post.id}
          className={clsx(
            "py-2 px-2 flex gap-2 items-center justify-between",
            !post.published && "bg-slate-300",
          )}
        >
          <Link href={`/admin/post/${post.id}`}>{post.title}</Link>

          {!post.published && (
            <span className="text-xs text-slate-600 italic">
              (não publicado)
            </span>
          )}

          <DeletePostButton id={post.id} title={post.title} />
        </div>
      ))}
    </div>
  );
}
