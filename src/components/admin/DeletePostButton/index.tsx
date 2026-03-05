"use client";
import clsx from "clsx";
import { Trash2Icon } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "react-toastify";
import { deletePostAction } from "@/actions/post/delete-post-action";
import { Dialog } from "@/components/Dialog";

type DeletePostButtonProps = {
  id: string;
  title: string;
};

export function DeletePostButton({ id, title }: DeletePostButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [showDialog, setShowDialog] = useState(false);

  function handleClick() {
    setShowDialog(true);
  }

  function handleConfirm() {
    toast.dismiss();
    startTransition(async () => {
      const result = await deletePostAction(id);
      setShowDialog(false);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("post successfully deleted");
    });
  }

  return (
    <>
      <button
        type="button"
        className={clsx(
          "text-red-500 cursor-pointer transition [&_svg]:w-4 [&_svg]:h-4 hover:scale-120 hover:text-red-700",
          "disabled:text-slate-300 disabled:cursor-not-allowed",
        )}
        aria-label={`Delete post: ${title}`}
        title={`Delete post: ${title}`}
        onClick={handleClick}
        disabled={isPending}
      >
        <Trash2Icon />
      </button>
      <Dialog
        isVisible={showDialog}
        title="Delete Post?"
        content={`Are you sure you want to delete the post: ${title} ?`}
        onCancel={() => setShowDialog(false)}
        onConfirm={handleConfirm}
        disabled={isPending}
      />
    </>
  );
}
