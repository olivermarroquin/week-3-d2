"use strict";

// const user1Name = "Ada";
// let user1Score = 10;

// const user2Name = "Grace";
// let user2Score = 20;

const user1 = {
  userName: "Ada",
  userScore: 10,
};

const user2 = {
  userName: "Grace",
  userScore: 20,
};

console.log(user1.userName + " " + user1.userScore);
console.log(user2.userName, user2.userScore);

user1.userScore = user1.userScore + 5;
user1.userScore = user1.userScore + 5;
user1.userScore = user1.userScore + 5;

console.log(user1.userName, user1.userScore);

function displayText() {
  document.writeln("Hello there!");
  console.log("Hi!!");
  console.table(["Hello", "Hi"]);
}

displayText();
