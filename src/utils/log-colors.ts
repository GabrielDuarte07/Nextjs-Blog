import { styleText } from "node:util";

export function logColor(...msg: (string | number)[]) {
  const messages = msg
    .map((m) => styleText(["bgGreen", "whiteBright"], `${m}`))
    .join(" ");

  console.log(messages);
}
