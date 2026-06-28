const name = require("./testers/name");
const print = require("./testers/print");

const data = require("./testers/items_arr");
const items = data.items;

print(name.peter);
print(data.p1.last_name);
print(items[2]);
