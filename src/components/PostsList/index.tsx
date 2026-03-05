import { findAllPublicPostsCached } from "@/lib/posts/queries/public";
import { PostImageCover } from "../PostImageCover";
import { PostSummary } from "../PostSummary";

export async function PostsList() {
  const posts = await findAllPublicPostsCached();

  if (posts.length < 1) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 mb-16 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.slice(1).map((post) => {
        const postLink = `/post/${post.slug}`;
        return (
          <div key={post.id} className="flex flex-col gap-4 group">
            <PostImageCover
              imageProps={{
                width: 1200,
                height: 720,
                src: post.coverImageUrl,
                priority: true,
                alt: post.title,
              }}
              linkProps={{
                href: `/post/${post.slug}`,
              }}
            />
            <PostSummary
              title={post.title}
              createdAt={post.createdAt}
              postLink={postLink}
              excerpt={post.excerpt}
              postHeading="h2"
            />
          </div>
        );
      })}
    </div>
  );
}
