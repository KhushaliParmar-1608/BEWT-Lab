// 1. Write a Node.js program that prints the directory name, file name, file extension,
// and full path of the code file.
const path = require("path");
const fullpath = __filename;
const dirName = path.dirname(fullpath);
const baseName = path.basename(fullpath);
const extname = path.extname(fullpath);
console.log("Fullpath :", fullpath);
console.log("DirName : ", dirName);
console.log("BaseName :", baseName);
console.log("ExtName :", extname);
