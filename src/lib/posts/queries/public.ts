import { cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { postRepository } from "@/repositories/post";

// export const findAllPublicPostsCached = cache(
//   async () => await postRepository.findAllPublic(),
// );

export const findAllPublicPostsCached = async () => {
  "use cache";
  cacheTag("posts");
  return await postRepository.findAllPublic();
};

// export const findPostsBySlugCached = cache(async (slug: string) => {
//   const post = await postRepository
//     .findBySlugPublic(slug)
//     .catch(() => undefined);

//   if (!post) notFound();

//   return post;
// });

export const findPublicPostBySlugCached = async (slug: string) => {
  "use cache";
  cacheTag(`post-${slug}`);
  const post = await postRepository
    .findBySlugPublic(slug)
    .catch(() => undefined);

  if (!post) notFound();

  return post;
};
