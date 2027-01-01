// 2. Create a program that joins "users", "arjun", "documents", "project" into a single
// path using path.join().
const path = require("path");
const joinPath = path.join("users", "arjun", "documents", "project");
console.log("Joined Path :", joinPath);
