// create a file
const { writeFileSync, readFileSync } = require("fs");

const fs = require("fs");
// const write = fs.writeFileSync
// const read = fs.readFileSync

for (let i = 0; i < 500; i++) {
  writeFileSync(`text/bigFile.txt`, `hello world ${i + 1} \n`, { flag: "a" });
}
