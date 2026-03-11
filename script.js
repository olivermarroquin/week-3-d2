"use strict";

function makeUser(name, score) {
  return { userName: name, userScore: score };
}

// function makeUser2(name, score) {
//   this.userName = name;
//   this.userScore = score;
// }

const user1 = makeUser("Oliver", 15);
const user2 = makeUser("Bob", 22);
// const prompt1 = makeUser(prompt("What is your name"), 55);

console.log(user1, user2);

// const user4 = new makeUser2("Fred", 23);
// console.log(user4);

const user6 = {
  userName: "George",
  userScore: 22,
  talk: function () {
    console.log("Hi my name is " + this.userName + "!");
  },
};

const user7 = {
  userName: "Fred",
  userScore: 22,
  talk: function () {
    console.log("Hi my name is " + this.userName + "!");
  },
};

const user8 = {
  userName: "Ron",
  userScore: 22,
  talk() {
    console.log("Hi my name is " + this.userName + "!");
  },
};

function getData() {
  console.log("Getting data....");
}

const alsoGetData = function () {
  console.log("Hey!");
};

const getDataAgain = () => {
  console.log("hello");
};

const jsonExample = {
  color: "red",
  priceNumber: 100,
};

const jsonExample2 = '{"color": "red", "priceNumber": 100}';

const objectJson = JSON.parse(jsonExample2);

const jsonStringed = JSON.stringify(jsonExample);
console.log(jsonStringed);
