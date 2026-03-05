import { eq } from "drizzle-orm";
import { drizzleDB } from "@/db/drizzle";
import { postsTable } from "@/db/drizzle/schemas";
import type { PostModel } from "@/models/post/post-model";
import { asyncDelay } from "@/utils/async-delay";
import { logColor } from "@/utils/log-colors";
import type { PostRepository } from "./post-repository";

const simulateWaitMs = Number(process.env.simulateWaitMs) || 0;

export class DrizzlePostRespository implements PostRepository {
  async findAllPublic(): Promise<PostModel[]> {
    await asyncDelay(simulateWaitMs, true);
    logColor(`findAllPublic`, Date.now());

    const posts = await drizzleDB.query.posts.findMany({
      orderBy: (post, { desc }) => desc(post.createdAt),
      where: (post, { eq }) => eq(post.published, true),
    });

    return posts;
  }

  async findBySlugPublic(slug: string): Promise<PostModel> {
    await asyncDelay(simulateWaitMs, true);
    const post = await drizzleDB.query.posts.findFirst({
      where: (post, { eq, and }) =>
        and(eq(post.published, true), eq(post.slug, slug)),
    });
    if (!post) throw new Error("Post not found by slug");
    return post;
  }

  async findAll(): Promise<PostModel[]> {
    await asyncDelay(simulateWaitMs, true);
    const posts = await drizzleDB.query.posts.findMany();
    return posts;
  }

  async findById(id: string): Promise<PostModel> {
    await asyncDelay(simulateWaitMs, true);
    const post = await drizzleDB.query.posts.findFirst({
      where: (post, { eq }) => eq(post.id, id),
    });
    if (!post) throw new Error("Post not found by id");
    return post;
  }

  async create(post: PostModel): Promise<PostModel> {
    const checkExists = await drizzleDB.query.posts.findFirst({
      where: (p, { eq, or }) => or(eq(p.id, post.id), eq(p.slug, post.slug)),
      columns: { id: true },
    });
    if (checkExists) {
      throw new Error("Post with this ID or Slug already exists");
    }

    await drizzleDB.insert(postsTable).values(post);
    return post;
  }

  async delete(id: string): Promise<PostModel> {
    const checkExists = await drizzleDB.query.posts.findFirst({
      where: (p, { eq }) => eq(p.id, id),
    });
    if (!checkExists) {
      throw new Error("Post not found");
    }

    await drizzleDB.delete(postsTable).where(eq(postsTable.id, id));
    return checkExists;
  }

  async update(
    id: string,
    newPostModel: Omit<PostModel, "id" | "slug" | "createdAt" | "updatedAt">,
  ): Promise<PostModel> {
    const checkExists = await drizzleDB.query.posts.findFirst({
      where: (p, { eq }) => eq(p.id, id),
    });
    if (!checkExists) {
      throw new Error("Post not found");
    }

    const now = new Date().toISOString();
    const postData = {
      author: newPostModel.author,
      content: newPostModel.content,
      coverImageUrl: newPostModel.coverImageUrl,
      excerpt: newPostModel.excerpt,
      published: newPostModel.published,
      title: newPostModel.title,
      updatedAt: now,
    };
    await drizzleDB
      .update(postsTable)
      .set(postData)
      .where(eq(postsTable.id, id));

    return {
      ...checkExists,
      ...postData,
    };
  }
}

// (async () => {
//   const obj = new DrizzlePostRespository();
//   const posts = await obj.findAllPublic();
//   posts.forEach((post) => {
//     console.log(post.slug, post.published);
//   });
// })();
