const print = require("./testers/print");
const path = require("path");
/*
const fs = require("fs");
const readFileSync = fs.readFileSync;
const writeFileSync = fs.writeFileSync;
*/
const { readFileSync, writeFileSync } = require("fs");
const pat_to_fir = path.resolve(__dirname, "text", "1.txt");
const pat_to_sec = path.resolve(__dirname, "text", "2.txt");
const first = readFileSync(pat_to_fir, "utf-8");
const second = readFileSync(pat_to_sec, "utf-8");
// print(second, first);

writeFileSync(
  path.join(__dirname, "text", "both.txt"),
  `${first}-- , ${second}--`,
  //{ flag: "a" },
);
