"use client";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Button } from "../Button";

type DialogProps = {
  isVisible?: boolean;
  title: string;
  content: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
  disabled: boolean;
};

export function Dialog({
  isVisible = false,
  title,
  content,
  onCancel,
  onConfirm,
  disabled,
}: DialogProps) {
  if (!isVisible) return null;

  function handleCancel() {
    if (disabled) return;

    onCancel();
  }
  return (
    <div
      className={clsx(
        "fixed z-50 inset-0 flex justify-center",
        "items-center bg-black/50 backdrop-blur-sm",
      )}
      onClick={handleCancel}
    >
      <div
        className={clsx(
          "bg-slate-100 p-6 rounded-lg max-w-2xl mx-6",
          "flex flex-col gap-6",
          "shadow-lg shadow-black/50 text-center",
        )}
        aria-modal={true}
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
        role="dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="dialog-title" className="font-extrabold text-xl">
          {title}
        </h3>
        <div id="dialog-description">{content}</div>
        <div className="flex items-center justify-around">
          <Button
            variant="ghost"
            autoFocus
            type="button"
            onClick={handleCancel}
            disabled={disabled}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            type="button"
            onClick={onConfirm}
            disabled={disabled}
          >
            Ok
          </Button>
        </div>
      </div>
    </div>
  );
}
