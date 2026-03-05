"use client";
import { ImageUpIcon } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { toast } from "react-toastify";
import { uploadImageAction } from "@/actions/upload/upload-image-action";
import { Button } from "@/components/Button";

type ImageUploaderProps = {
  disabled?: boolean;
};

export function ImageUploader({ disabled = false }: ImageUploaderProps) {
  const [imgURL, setImgURL] = useState("");
  const [isUploading, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileClick() {
    if (!fileInputRef.current) return;

    fileInputRef.current.click();
  }

  function handleChange() {
    toast.dismiss();
    if (!fileInputRef.current) {
      setImgURL("");
      return;
    }

    const fileInput = fileInputRef.current;
    const file = fileInput?.files?.[0];

    if (!file) {
      setImgURL("");
      return;
    }

    const uploadMaxSize =
      Number(process.env.NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE) || 921600;

    if (file.size > uploadMaxSize) {
      const readbleMaxSize = uploadMaxSize / 1024;
      toast.error(`Image is too big. Max size: ${readbleMaxSize}kb.`);
      fileInput.value = "";
      setImgURL("");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    startTransition(async () => {
      const result = await uploadImageAction(formData);

      if (result.error) {
        toast.error(result.error);
        fileInput.value = "";
        setImgURL("");
        return;
      }
      toast.success("Image uploaded");
      setImgURL(result.url);
    });

    fileInput.value = "";
  }

  return (
    <div className="flex flex-col gap-2 py-4">
      <Button
        type="button"
        onClick={handleFileClick}
        className="self-start"
        disabled={isUploading || disabled}
      >
        <ImageUpIcon />
        Upload Image
      </Button>

      {imgURL && (
        <div className="flex flex-col gap-4">
          <p>
            <b>URL: </b> {imgURL}
          </p>

          {/** biome-ignore lint/performance/noImgElement: <explanation> */}
          <img
            className="rounded-lg"
            src={imgURL}
            alt="preview"
            aria-label="preview"
          />
        </div>
      )}

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        name="file"
        accept="image/*"
        onChange={handleChange}
        disabled={isUploading || disabled}
      />
    </div>
  );
}
