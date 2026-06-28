const print = require("./testers/print");
const os = require("os");
const http = require("http");
const server = http.createServer((req, res) => {
  // req = request
  // res = responce
  if (req.url === "/") {
    return res.end(`<h1>this page is landing page </h1>
      <a href='/about'> about us  </a> 
      <br>
      <a href = '/idea'> Our Idea </a>`);
  }
  if (req.url === "/about") {
    return res.end(`<h1>about us page</h1>
      <a href='/'> back home  </a> 
      <br>
      <a href = '/idea'> Our Idea </a>
      `);
  }
  if (req.url === "/idea") {
    return res.end(`<h1> these are our ideas </h1>
      <a href='/'> back home  </a>
      <br>
      <a href='/about'> about us  </a>
      `);
  }
  res.end(`<h1>this page dose not exist</h1>
    <p>try going back to the home page</p>
    <a href='/'> back home  </a>
    <p>${Math.floor(os.freemem / 124 / 124)}</p>`);
});

// to the main.js
module.exports = server;

// server.listen(5000);
