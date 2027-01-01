// 9. Write a program that prints how long the system has been running (uptime) in
// seconds and in hours.
const os = require("os");
const second = os.uptime();
const hours = second / 3600;
console.log("Second : ", second);
console.log("Hours : ", hours);
