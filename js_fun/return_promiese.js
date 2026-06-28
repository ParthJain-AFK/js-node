let r = [1, 2, 3, 4, 5, 6, "hi", 7, 8];

function start(v) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("starting");
      resolve(v);
    }, 2000);
  });
}

function print(v) {
  v.forEach((e) => {
    console.log(e);
  });
}

async function run(v) {
  const s = await start(v);
  const p = await print(s);
  await setTimeout(() => {
    console.log("done");
  }, 1000);
}

run(r);
