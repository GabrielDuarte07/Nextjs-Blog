"use server";

import { updateTag } from "next/cache";
import { verifyLoginSession } from "@/lib/login/manage-login";
import { postRepository } from "@/repositories/post";
import { logColor } from "@/utils/log-colors";

export async function deletePostAction(id: string) {
  const isAuthenticated = await verifyLoginSession();
  if (!isAuthenticated) {
    return {
      errors: ["Sign in at a diffrent tab before deleting"],
    };
  }

  if (!id || typeof id !== "string") {
    return {
      error: "Invalid Data",
    };
  }

  let post = null;
  try {
    post = await postRepository.delete(id);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        errors: [e.message],
      };
    }

    return {
      errors: ["unknown error"],
    };
  }

  updateTag(`post-admin`);
  updateTag(`posts`);
  updateTag(`post-admin-${id}`);
  updateTag(`post-${post.slug}`);

  return {
    error: "",
  };
}
