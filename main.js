const prompt= require("readline-sync");

// ------ Start Quiz Welcome Message ------
const QuizStart = {
  start(message) {
    console.log("*************************************");
    console.log("*                                   *");
    console.log("*  " + message + "  *");
    console.log("*                                   *");
    console.log("*************************************");
  }
};

QuizStart.start("Multiple Choice!");

console.log("help");

console.log("this sucks ");