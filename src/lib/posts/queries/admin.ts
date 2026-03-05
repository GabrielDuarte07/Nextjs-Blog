import { cacheTag } from "next/cache";
import { postRepository } from "@/repositories/post";

export const findPostsByIdAdmin = async (id: string) => {
  "use cache";
  cacheTag(`post-admin-${id}`);
  return await postRepository.findById(id);
};

export const findAllPostsAdmin = async () => {
  "use cache";
  cacheTag(`post-admin`);
  return await postRepository.findAll();
};
