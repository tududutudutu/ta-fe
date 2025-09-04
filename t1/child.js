import { readdir, stat, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const recurse = async (path) => {
  if (path.includes(".git")) {
    return 0;
  }

  const st = await stat(path);

  if (st.isDirectory()) {
    const files = await readdir(path, "utf8");

    let cnt = 0;

    for (const file of files) {
      cnt += await recurse(resolve(path, file));
    }

    return cnt;
  }

  const flines = (await readFile(path, "utf8"))
    .replace(/\n$/, "")
    // to get rid of LF right before EOF

    .replace(/^import [\w\{}";:@\/ ]+\n+/g, "")
    .split("\n")
    .length;

  process.send(path + ": " + flines);

  return flines;
}

(async () => {
  const { DIRPATH } = process.env;

  const lines = await recurse(DIRPATH);

  process.send(lines);
})();
