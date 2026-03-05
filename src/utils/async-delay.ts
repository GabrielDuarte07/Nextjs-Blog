import { logColor } from "./log-colors";

export async function asyncDelay(milliseconds = 0, verbose = false) {
  if (milliseconds <= 0) return;

  if (verbose) {
    logColor(`delaying from ${milliseconds}ms`);
  }

  await new Promise((resolve) => setTimeout(resolve, milliseconds));
}
