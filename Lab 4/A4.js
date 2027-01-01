// 4. Write a program that checks whether the given path is absolute or relative paths.
// let inputPath1 = "c://users/arjun";
// let inputPath2 = "/users/arjun";
// let inputPath3 = "users/arjun";
const path = require("path");
function chackAbsoluteOrRelative(p1) {
  if (path.isAbsolute(p1)) {
    console.log(`${p1} is Absolute path `);
  } else {
    console.log(`${p1} is Relative path `);
  }
}
chackAbsoluteOrRelative("c://users/arjun");
chackAbsoluteOrRelative("/users/arjun");
chackAbsoluteOrRelative("users/arjun");
