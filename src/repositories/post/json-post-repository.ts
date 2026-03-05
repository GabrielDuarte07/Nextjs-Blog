import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { PostModel } from "@/models/post/post-model";
import type { PostRepository } from "./post-repository";

const ROOT_DIR = process.cwd();
const JSON_POSTS_FILE_PATH = resolve(
  ROOT_DIR,
  "src",
  "db",
  "seed",
  "posts.json",
);

const simulateWaitMs = Number(process.env.simulateWaitMs) || 0;

export class JsonPostRepository implements PostRepository {
  create(post: PostModel): Promise<PostModel> {
    throw new Error("Method not implemented.");
  }

  delete(id: string): Promise<PostModel> {
    throw new Error("Method not implemented.");
  }

  update(
    id: string,
    newPostData: Omit<PostModel, "id" | "slug" | "createdAt" | "updatedAt">,
  ): Promise<PostModel> {
    throw new Error("Method not implemented.");
  }
  async simulateWait() {
    if (simulateWaitMs <= 0) return;

    return new Promise((resolve) => setTimeout(resolve, simulateWaitMs));
  }

  private async readFromDisk(): Promise<PostModel[]> {
    const jsonContent = await readFile(JSON_POSTS_FILE_PATH, "utf-8");
    const parsedJson = JSON.parse(jsonContent);
    const { posts } = parsedJson;
    return posts;
  }

  async findAll(): Promise<PostModel[]> {
    await this.simulateWait();
    const posts = await this.readFromDisk();
    return posts;
  }

  async findAllPublic(): Promise<PostModel[]> {
    await this.simulateWait();
    const posts = await this.readFromDisk();
    return posts.filter((post) => post.published);
  }
  async findById(id: string): Promise<PostModel> {
    const posts = await this.findAllPublic();
    const post = posts.find((p) => p.id === id);

    if (!post) throw new Error("Post not found by id");

    return post;
  }

  async findBySlugPublic(slug: string): Promise<PostModel> {
    const posts = await this.findAllPublic();
    const post = posts.find((p) => p.slug === slug);

    if (!post) throw new Error("Post not found by slug");

    return post;
  }
}
