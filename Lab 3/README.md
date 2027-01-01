1. Create a new folder npm-lab-1 and initialize a Node project using npm.
2. Compare the difference between npm init and npm init -y
   ==>npm init
   ->Creates package.json step by step.
   ->Asks questions from the user.
   ->Asks questions from the user.
   ->Used when we want to customize project details.
   ->Command : npm init

==>npm init -y
->Creates package.json automatically.
->Does not ask any questions.
->Uses default values.
->Used when we want quick initialization.
->Command : npm init -y

3. Install the package named “cors” using npm.
   ->Command : npm install cors / npm i cors
   ->CORS (Cross-Origin Resource Sharing) is a security feature that allows a frontend application to access data from a backend server running on a different origin (domain or port).

4. Install the package named “nodemon” globally using npm.
   ->Command : npm install -g nodemon / npm i -g nodemon
   ->Nodemon is a tool used in Node.js that automatically restarts the server whenever we make changes and save our code.

5. Install the package named “express” with version “4.21.1” locally
   ->Command : npm install express@4.21.1 / npm i express@4.21.1
   ->Express helps us handle requests and responses between the client (frontend) and server (backend).
   ->Express.js is a web framework for Node.js that makes it easy to create web servers and APIs.

6. Update the previously installed old version of express
   ->Command : npm update express

7. Uninstall all the packages that are locally installed in this lab.
   ->Command : npm uninstall express cors / npm uninstall \*(all locally package uninstall)

8. Uninstall globally installed “nodemon” package.
   ->Command : npm uninstall -g nodemon

9. practice installing multiple packages using package.json
10. write a detailed note on package.json
    ->package.json is an important file in Node.js projects. It contains information about the project, such as project name, version, description, dependencies, scripts, author, and other settings.
    ->We create package.json file using npm init or npn init -y commands

    ->Dependencies : These are packages required for the application to work.
    ->DevDependencies : These are packages required only during development.

11. List all local packages.
    ->Command : npm list
    1.express
    2.cors
    3.nodemon

==>^ , ~ signs in js
->The caret symbol ^ allows npm to install newer compatible versions, without changing the major version.
->The tilde symbol ~ allows npm to install newer patch versions, without changing the major or minor version.
