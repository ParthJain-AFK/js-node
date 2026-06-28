const print = require("./testers/print");
const path = require("path");
// print(path.sep);

const path_to_name = path.join(".", "NODE", "/testers", "/name.js");
// print(path_to_name);
// const peter = require(path_to_name);

const abs_path = path.resolve(__dirname, "testers", "name.js");
// print(abs_path);
// const name = require(abs_path);
// print(name.peter);
