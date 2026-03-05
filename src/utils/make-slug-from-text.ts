import slugify from "slugify";
import { makeRandomString } from "./make-random-string";

export function makeSlugFromText(text: string) {
  const slug = slugify(text, {
    trim: true,
    lower: true,
    strict: true,
  });

  return `${slug}-${makeRandomString()}`;
}
