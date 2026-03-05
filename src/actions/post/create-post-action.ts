"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { uuidv4 } from "zod";
import { makePartialPublicPost, type PublicPost } from "@/dto/post/dto";
import { verifyLoginSession } from "@/lib/login/manage-login";
import { PostCreateSchema } from "@/lib/posts/validations";
import type { PostModel } from "@/models/post/post-model";
import { postRepository } from "@/repositories/post";
import { getZodErrorMessage } from "@/utils/get-zod-error-message";
import { makeSlugFromText } from "@/utils/make-slug-from-text";

type CreatePostActionState = {
  formState: PublicPost;
  errors: string[];
  success?: string;
};

export async function createPostAction(
  prevState: CreatePostActionState,
  formData: FormData,
): Promise<CreatePostActionState> {
  const isAuthenticated = await verifyLoginSession();

  if (!(formData instanceof FormData)) {
    return {
      formState: prevState.formState,
      errors: ["Invalid Data"],
    };
  }

  const formDataToObj = Object.fromEntries(formData.entries());
  const postShchema = PostCreateSchema.safeParse(formDataToObj);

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

  const newPost: PostModel = {
    ...validData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    id: String(uuidv4()),
    slug: makeSlugFromText(validData.title),
  };

  try {
    await postRepository.create(newPost);
  } catch (e: unknown) {
    if (e instanceof Error) {
      return {
        errors: [e.message],
        formState: newPost,
      };
    }

    return {
      errors: ["unknown error"],
      formState: newPost,
    };
  }

  updateTag(`post-admin`);
  updateTag(`posts`);
  redirect(`/admin/posts/${newPost.id}?created=1`);
}
