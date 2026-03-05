"use server";

import { redirect } from "next/navigation";
import { deleteLoginSession } from "@/lib/login/manage-login";
import { asyncDelay } from "@/utils/async-delay";

export async function logoutAction() {
  await asyncDelay(3000);
  await deleteLoginSession();
  redirect("/");
}
