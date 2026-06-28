const print = require("./testers/print");
const path = require("path");
/*
const fs = require("fs");
const readFileSync = fs.readFileSync;
const writeFileSync = fs.writeFileSync;
*/
const { readFile, writeFile } = require("fs");
const { error } = require("console");
const { result } = require("lodash");

const pat_to_fir = path.resolve(__dirname, "text", "1.txt");
const pat_to_sec = path.resolve(__dirname, "text", "2.txt");

/*readFile(pat_to_fir, "utf8", (e, result) => {
  if (e) {
    print(e);
    return;
  } else {
    print(result);
  }
}); */

/*
readFile(pat_to_fir, "utf8", (e, r) => {
  if (e) {
    console.log(e);
    return;
  }
  const f = r;
  readFile(pat_to_sec, "utf8", (er, re) => {
    if (e) {
      console.log(e);
      return;
    }
    const s = re;
    writeFile(
      path.join(__dirname, "text", "nest.txt"),
      `${f} and ${s}`,
      (err, res) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log("done", res);
      },
    );
  });
});

*/

function read1(p) {
  readFile(p, "utf8", (e, result) => {
    if (e) {
      print(e);
      return;
    }
    return result;
  });
}

function read2(p) {
  readFile(p, "utf-8", (e, r) => {
    if (e) {
      print(e);
      return;
    }
    return r;
  });
}

function write(a, b) {
  writeFile(
    path.join(__dirname, "text", "asyn.txt"),
    `${a} and ${b}`,
    (e, r) => {
      (e) => {
        if (e) {
          print(e);
          return;
        }
        print("done", r);
      };
    },
  );
}

async function rrw(params) {
  pass;
}
console.log("next");
