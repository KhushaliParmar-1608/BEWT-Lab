// 10. Write a Node.js program that prints:
// ● Number of CPU cores
// ● Model name of each core
// ● Network interface details
const os = require("os");
const cpu = os.cpus();

console.log("Number of CPU Cores:", cpu.length);
console.log("\nCPU Model Name:");

cpu.forEach((core, index) => {
  console.log(`Core ${index + 1}: ${core.model}`);
});

console.log("\nNetwork Interface Details:");

const network = os.networkInterfaces();

console.log(network);
