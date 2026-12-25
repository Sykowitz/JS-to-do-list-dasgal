//1
// let colors = ["Улаан", "Ногоон", "Цэнхэр"];
// for (const color of colors) {
//   console.log(color);
// }

//2
// let nums = [4, 7, 10, 3];
// let sum = 0;
// for (const num of nums) {
//   sum += num;
// }
// console.log(sum);

//3
// let ages = [12, 18, 25, 15, 30];
// for (const age of ages) {
//   if (age >= 18) {
//     console.log(age);
//   }
// }

//4
// let words = ["муур", "нохой", "морь"];
// for (const word of words) {
//   console.log(word.toUpperCase());
// }

//5
// let book = { title: "JavaScript сурах", pages: 250, year: 2024 };
// for (const key in book) {
//   console.log(key + ":" + book[key]);
// }

//6
// let scores = { math: 90, english: 75, history: 85 };
// let sum = 0;
// for (const score in scores) {
//   sum += scores[score];
// }
// console.log(sum);

//7
// let scores = { math: 90, english: 75, history: 85 };
// for (const score in scores) {
//   if (scores[score] >= 80) {
//     console.log(score);
//   }
// }

//8
// let book = { title: "JavaScript сурах", pages: 250, year: 2024 };
// let count = 0;
// for (const keys in book) {
//   count += 1;
// }
// console.log(count);

//9
// let products = [
//   { name: "Дэвтэр", price: 2500 },
//   { name: "Бал", price: 800 },
//   { name: "Харандаа", price: 500 },
// ];
// for (const product of products) {
//   console.log(product.name + " - " + product.price + "₮");
// }

//10
let products = [
  { name: "Дэвтэр", price: 2500 },
  { name: "Бал", price: 800 },
  { name: "Харандаа", price: 500 },
];
for (const product of products) {
  for (const item in product) {
    console.log(item + " : " + product[item]);
  }
}
