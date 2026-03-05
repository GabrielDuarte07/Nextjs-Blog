"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { createPostAction } from "@/actions/post/create-post-action";
import { updatePostAction } from "@/actions/post/update-post-action";
import { Button } from "@/components/Button";
import { InputCheckbox } from "@/components/InputCheckbox";
import { InputText } from "@/components/InputText";
import { MarkdownEditor } from "@/components/MarkdownEditor";
import { makePartialPublicPost, type PublicPost } from "@/dto/post/dto";
import { ImageUploader } from "../ImageUploader";

type ManagePostFormUpdateProps = {
  mode: "update";
  post: PublicPost;
};

type ManagePostFormCreateProps = {
  mode: "create";
};

type ManagePostFormProps =
  | ManagePostFormCreateProps
  | ManagePostFormUpdateProps;

export function ManagePostForm(props: ManagePostFormProps) {
  const { mode } = props;

  const searchParams = useSearchParams();
  const created = searchParams.get("created");

  const router = useRouter();

  // biome-ignore lint/suspicious/noImplicitAnyLet: <explanation>
  let publicPost;
  if (mode === "update") {
    publicPost = props.post;
  }

  const actionsMap = {
    update: updatePostAction,
    create: createPostAction,
  };

  const initialValue = {
    formState: makePartialPublicPost(publicPost),
    errors: [],
  };

  const [state, action, isPending] = useActionState(
    actionsMap[mode],
    initialValue,
  );

  useEffect(() => {
    if (state.errors.length === 0) return;
    toast.dismiss();
    state.errors.forEach((e) => {
      toast.error(e);
    });
  }, [state.errors]);

  useEffect(() => {
    if (state.success) {
      toast.dismiss();
      toast.success("Post successfully updated");
    }
  }, [state.success]);

  useEffect(() => {
    if (created === "1") {
      toast.dismiss();
      toast.success("Post successfully created");
      const url = new URL(window.location.href);
      url.searchParams.delete("created");
      router.replace(url.toString());
    }
  }, [created, router]);

  const { formState } = state;
  const [postContent, setPostContent] = useState(publicPost?.content || "");
  return (
    <form action={action} className="mb-16">
      <InputText
        labelText="ID"
        name="id"
        placeholder="Auto. generated ID"
        type="text"
        defaultValue={formState.id}
        readOnly
        disabled={isPending}
      />

      <InputText
        labelText="Slug"
        name="slug"
        placeholder="Auto. generated Slug"
        type="text"
        defaultValue={formState.slug}
        readOnly
        disabled={isPending}
      />

      <InputText
        labelText="Author"
        name="author"
        placeholder="Type the author`s name"
        type="text"
        defaultValue={formState.author}
        disabled={isPending}
      />

      <InputText
        labelText="title"
        name="title"
        placeholder="Type the title"
        type="text"
        defaultValue={formState.title}
        disabled={isPending}
      />

      <InputText
        labelText="Excerpt"
        name="excerpt"
        placeholder="Type the excerpt"
        type="text"
        defaultValue={formState.excerpt}
        disabled={isPending}
      />

      <MarkdownEditor
        labelText="Content"
        value={postContent}
        setValue={setPostContent}
        textAreaName="content"
        disabled={isPending}
      />

      <ImageUploader disabled={isPending} />

      <InputText
        labelText="URL cover image"
        name="url"
        placeholder="Type the image URL"
        type="text"
        defaultValue={formState.coverImageUrl}
        disabled={isPending}
      />

      <InputCheckbox
        labelText="Publish?"
        name="published"
        type="checkbox"
        defaultChecked={formState.published || false}
        disabled={isPending}
      />
      <div className="mt-4">
        <Button type="submit" disabled={isPending}>
          Send
        </Button>
      </div>
    </form>
  );
}
