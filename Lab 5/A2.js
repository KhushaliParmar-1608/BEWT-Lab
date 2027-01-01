// 2. Write a program that uses child_process.spawn() to run the command to print
// files and folders of current directory.
const child_process = require("child_process");

// spawn() method is used to execute a command
const child = child_process.spawn("cmd", ["/c", "dir"]);

child.stdout.on("data", (data) => {
  console.log("Files and Folders:");
  console.log(data.toString());
});

child.stderr.on("data", (data) => {
  console.log("Error:", data.toString());
});

child.on("close", (code) => {
  console.log("Process finished with code:", code);
});
