const path =require('path')
const fs = require('fs')
const os = require('os');
const {EventEmitter} = require('events')
const event = new EventEmitter()
console.log("1/Write a function that logs the current file path and directory.")
console.log("===============================================================")
function logPathInfo() {
  console.log({file: __filename, dir: __dirname});
}
logPathInfo();
console.log("===============================================================")
console.log("2/Write a function that takes a file path and returns its file name.")
console.log("===============================================================")
function fName(filePath){
return path.basename(filePath)
}
console.log(fName("/user/files/report.pdf"))
console.log("===============================================================")
console.log("3/Write a function that builds a path from an object")
console.log("===============================================================")
function fObj(fileObj){
    return path.format(fileObj)
}
console.log(fObj({ dir: "/folder", name: "app", ext: ".js"}))
console.log("===============================================================")
console.log("4/Write a function that returns the file extension from a given file path.")
console.log("===============================================================")
function fExt(filePath){
    return path.extname(filePath)
}
console.log(fExt("/docs/readme.md"))
console.log("===============================================================")
console.log("5/Write a function that parses a given path and returns its name and ext.")
console.log("===============================================================")
function nameExt(filePath){
nameFile=path.basename(filePath)
Fobj = path.parse(nameFile)
const {ext,name}=Fobj
console.log("name:"+name+" ext:"+ext)
}
nameExt("/home/app/main.js")
console.log("===============================================================")
console.log("6/Write a function that checks whether a given path is absolute.")
console.log("===============================================================")
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath)
}
console.log(isAbsolutePath("/home/user/file.txt"))
console.log("===============================================================")
console.log("7/Write a function that joins multiple segments")
console.log("===============================================================")
function segment(...segments) {
  return path.join(...segments)
}
console.log(segment("src", "components", "App.js"))
console.log("===============================================================")
console.log("8/Write a function that resolves a relative path to an absolute one.")
console.log("===============================================================")
function toAbsolute(filePath) {
  return path.resolve(filePath)
}
console.log(toAbsolute("./index.js"))
console.log("===============================================================")
console.log("9/Write a function that joins two paths.")
console.log("===============================================================")
function twoPaths(p1, p2) {
  return path.join(p1, p2)
}
console.log(twoPaths("/folder1, folder2/file.txt", "/folder1/folder2/file.txt"))
console.log("===============================================================")
console.log("10/Write a function that deletes a file asynchronously.")
console.log("===============================================================")
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error deleting file:", err)
      return;
    }
    console.log("File deleted successfully!")
  });
}
//console.log(deleteFile("/Users/abdelrhmangaber/Desktop/Assignment2_route/ffff"))
console.log("===============================================================")
console.log("11/Write a function that creates a folder synchronously.")
console.log("===============================================================")
function createFolder(folderPath) {
  try {
    fs.mkdirSync(folderPath);
    console.log("Folder created successfully!")
  } catch (err) {
    console.error("Error creating folder:", err)
  }
}
createFolder("/Users/abdelrhmangaber/Desktop/Assignment2_route/ffff")
console.log("===============================================================")
console.log("12/Create an event emitter that listens for a start event and logs a welcome message.")
console.log("===============================================================")
event.on("start", () => {
  console.log("Welcome! The start event has been triggered.")
});

event.emit("start")
console.log("===============================================================")
console.log("13/Emit a custom login event with a username parameter.")
console.log("===============================================================")
event.on("login", (username) => {
  console.log(`User logged in: ${username}`)
});
event.emit("login", "Ahmed")
console.log("===============================================================")
console.log("14/Read a file synchronously and log its contents.")
console.log("===============================================================")
function readFile(filePath) {
  const data = fs.readFileSync(filePath, 'utf8')
  console.log(data)
}
readFile("test.json")
console.log("===============================================================")
console.log("15/Write asynchronously to a file.")
console.log("===============================================================")
function writeFile(filePath, data) {
  const obj = JSON.stringify(data, null, 2)
  fs.writeFile(filePath, obj, 'utf8', (err) => {
    if (err) {
      console.error("Error", err)
      return;
    }
    console.log("successfully")
  })
}
writeFile("test.json", {name:"Omar"})
console.log("===============================================================")
console.log("16/Check if a directory exists.")
console.log("===============================================================")
function check(path) {
  return fs.existsSync(path)
}
console.log(check("./test.json"))
console.log("===============================================================")
console.log("17/Write a function that returns the OS platform and CPU architecture.")
console.log("===============================================================")
function getSystem() {
  return {
    platform: os.platform(),  
    arch: os.arch()           
  };
}
console.log(getSystem())