// 1. Write a Node.js program using child_process.exec() to run the shell command to
// check the current version of node.
const child_process = require("child_process");

// exec() method is used to execute shell commands
child_process.exec("node -v", (error, stdout, stderr) => {
  if (error) {
    console.log("Error:", error.message);
    return;
  }

  console.log("Current Node.js Version:", stdout);

  if (stderr) {
    console.log("Standard Error:", stderr);
  }
});
