const EventEmitter = require("events");
const server = require("./8_http_web");
const customEmitter = new EventEmitter();

function wait(time) {
  setTimeout(() => {
    let greeting = `hi, it took ${time / 1000} seconds for this to run`;
    customEmitter.emit("ready", greeting);
  }, time);
}
customEmitter.on("ready", (data) => {
  console.log(`got the signal`);
  console.log(data);
});

wait(1000);
