import { fork } from "node:child_process";

const [, , path] = process.argv;

if (!path) {
  throw "No path provided";
}

const child = fork("./child.js", { env: { DIRPATH: path } });

child.on("message", (data) => console.log(data));

child.on("exit", (code) => console.log("\nProcess exited with the code " + code));
