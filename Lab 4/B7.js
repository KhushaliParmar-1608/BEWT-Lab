//7. Write a program that prints the total memory and free memory in GB
const os = require("os");
const totalMemory = os.totalmem();
const freeMemory = os.freemem();
console.log("Total Memory : ", totalMemory / (1024 * 1024 * 1024), "GB");
console.log("Free Memory : ", freeMemory / (1024 * 1024 * 1024), "GB");
