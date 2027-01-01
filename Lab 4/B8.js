// 8. Write a Node.js program that prints details about the currently logged-in user in
// operating system.
const os = require("os");
const user = os.userInfo();
console.log("UserName :", user.username);
console.log("Homedir :", user.homedir);
console.log("Shell :", user.shell);
console.log("UID :", user.uid);
console.log("GID :", user.gid);
