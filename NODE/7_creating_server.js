const print = require("./testers/print");
const path = require("path");
const http = require("http");

const { readfile, writefile } = require("fs");
const server = require("./8_http_web");

/*
let i = 0;
const server = http.createServer((req, res) => {
  // there are two requests first one is for favicon.ico and
  // the second one is for main page which we are respoing
  // i dont know what favicon.ico is but we can check if
  // the request if for favicon.ico we can ignore the main content
  i++;
  res.end(`<h1>hi this is working page ${i}</h1>`);
});
*/

const Server = http.createServer();
Server.on("request", (req, res) => {
  res.end("hello world");
});

server.listen(5000, () => {
  print("connected to local host : 5000");
});
