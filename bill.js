// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

const eachShare = (bill - leftover) / friends;

const isEven = friends % 2 === 0;

const canPay = wallet >= eachShare && bill > 0;

console.log("ანგარიში:", bill);
console.log("მეგობრების რაოდენობა:", friends);
console.log("თითოეულის წილი:", eachShare);
console.log("დარჩენილი თანხა:", leftover);
console.log("მეგობრების რაოდენობა ლუწია:", isEven);
console.log("შეუძლია გადახდა:", canPay);

// Number("ten") ვერ გარდაიქმნება რიცხვად,
// ამიტომ აბრუნებს NaN-ს.
console.log("Number ten:", Number("ten"));
