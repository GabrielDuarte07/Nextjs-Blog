"use server";

import { mkdir, writeFile } from "node:fs/promises";
import { extname, resolve } from "node:path";
import { verifyLoginSession } from "@/lib/login/manage-login";

type UploadImageActionResult = {
  url: string;
  error: string;
};

export async function uploadImageAction(
  formData: FormData,
): Promise<UploadImageActionResult> {
  const makeResult = ({ url = "", error = "" }) => ({ url, error });
  const isAuthenticated = await verifyLoginSession();
  if (!isAuthenticated) {
    makeResult({ error: "Sign in again" });
  }

  if (!(formData instanceof FormData)) {
    return makeResult({ error: "Invalid Data" });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return makeResult({ error: "Invalid file" });
  }

  const uploadMaxSize =
    Number(process.env.NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE) || 921600;

  if (file.size > uploadMaxSize) {
    return makeResult({ error: "File is too big" });
  }

  if (!file.type.startsWith("image/")) {
    return makeResult({ error: "Invalid Image" });
  }

  const imageExtension = extname(file.name);
  const uniqueImageName = `${Date.now()}${imageExtension}`;

  const uploadDir = process.env.IMAGE_UPLOAD_DIRECTORY || "uploads";

  const uploadFullPath = resolve(process.cwd(), "public", uploadDir);
  await mkdir(uploadFullPath, { recursive: true });

  const fileArrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(fileArrayBuffer);

  const fileFullPath = resolve(uploadFullPath, uniqueImageName);

  await writeFile(fileFullPath, buffer);

  const imgServerURL =
    process.env.IMAGE_SERVER_URL || "http://localhost:3000/uploads";

  const url = `${imgServerURL}/${uniqueImageName}`;

  return makeResult({ url });
}
