const os = require("os");
const print = require("./testers/print");

const up_time = os.uptime() / 60;
// print(os.userInfo());
// print(Math.floor(up_time));
const curr_os = {
  name: os.type(),
  release: os.release(),
  totalmem: Math.floor(os.totalmem() / 1024 / 1024),
  freemem: Math.floor(os.freemem() / 1024 / 1024),
};

// print(curr_os);
