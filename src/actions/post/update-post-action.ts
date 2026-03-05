"use server";

import { updateTag } from "next/cache";
import {
  makePartialPublicPost,
  makePublicPostFromDB,
  type PublicPost,
} from "@/dto/post/dto";
import { verifyLoginSession } from "@/lib/login/manage-login";
import { PostUpdateSchema } from "@/lib/posts/validations";
import type { PostModel } from "@/models/post/post-model";
import { postRepository } from "@/repositories/post";
import { getZodErrorMessage } from "@/utils/get-zod-error-message";
import { makeRandomString } from "@/utils/make-random-string";

type UpdatePostActionState = {
  formState: PublicPost;
  errors: string[];
  success?: string;
};

export async function updatePostAction(
  prevState: UpdatePostActionState,
  formData: FormData,
): Promise<UpdatePostActionState> {
  const isAuthenticated = await verifyLoginSession();

  if (!(formData instanceof FormData)) {
    return {
      formState: prevState.formState,
      errors: ["Invalid Data"],
    };
  }

  const id = formData.get("id")?.toString() || "";

  if (!id || typeof id !== "string") {
    return {
      formState: prevState.formState,
      errors: ["Invalid ID"],
    };
  }

  const formDataToObj = Object.fromEntries(formData.entries());
  const postShchema = PostUpdateSchema.safeParse(formDataToObj);
  if (!isAuthenticated) {
    return {
      formState: makePartialPublicPost(formDataToObj),
      errors: ["Sign in at a diffrent tab before saving"],
    };
  }
  if (postShchema.error) {
    const errors = getZodErrorMessage(postShchema.error);
    return {
      errors,
      formState: makePartialPublicPost(formDataToObj),
    };
  }

  const validData = postShchema.data;

  const newPost = {
    ...validData,
  };

  let post = {} as PostModel;
  try {
    post = await postRepository.update(id, newPost);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        errors: [e.message],
        formState: makePartialPublicPost(formDataToObj),
      };
    }
  }

  updateTag(`post-admin`);
  updateTag(`posts`);
  updateTag(`post-admin-${id}`);
  if (post) updateTag(`post-${post.slug}`);

  return {
    formState: makePublicPostFromDB(post),
    errors: [],
    success: makeRandomString(),
  };
}
