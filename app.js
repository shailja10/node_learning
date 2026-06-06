const fs = require('fs');

setImmediate(() => console.log("setImmediate"));

setTimeout(() => console.log("Timer expired"),0);

Promise.resolve("Promise").then(console.log);

fs.readFile('./file.txt', 'utf-8', (err, data) => {
    console.log("File reading CB");
});


process.nextTick(() => { 
    process.nextTick(() => {console.log("Inner Next Tick");
    process.nextTick(() => console.log("3rd next tick"));
});
    console.log("Process nextTick")
    Promise.resolve("Promise2").then(console.log);

});
Promise.resolve("Promise3").then(console.log);

console.log("i am the last line");