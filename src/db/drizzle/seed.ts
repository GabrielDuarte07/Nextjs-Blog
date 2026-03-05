import { JsonPostRepository } from "@/repositories/post/json-post-repository";
import { drizzleDB } from ".";
import { postsTable } from "./schemas";

(async () => {
  const objPosts = new JsonPostRepository();
  const posts = await objPosts.findAll();
  try {
    await drizzleDB.delete(postsTable);
    await drizzleDB.insert(postsTable).values(posts);
  } catch (e) {
    console.log(e);
  }
})();
