const http = require("http");
const fs = require("fs");

const server = http.createServer((request, response) => {
  // const text = fs.readFileSync(`text/bigFile.text`, "utf8");
  // response.end(text);

  const readfilesteam = fs.createReadStream(`text/bigFile.txt`, "utf8");
  readfilesteam.on("open", () => {
    readfilesteam.pipe(response);
  });
  readfilesteam.on("error", (err) => {
    console.log(err);
  });
});

server.listen(5000);
